import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createWebpayTransaction } from "@/lib/transbank";
import { getSessionUser } from "@/lib/session";
import { PAYMENT_ERROR_CODES } from "@/lib/error-codes";
import {
  PaymentError,
  paymentErrorResponse,
} from "@/lib/payment-errors";

const createIntentSchema = z.object({
  inviteId: z.string().min(1, "inviteId requerido."),
  amount: z.number().int().positive().optional(),
});

const DEFAULT_AMOUNT = 30500;

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return paymentErrorResponse(
      new PaymentError(
        PAYMENT_ERROR_CODES.UNAUTHORIZED,
        "No autorizado.",
        401
      ),
      "No se pudo crear la intención de pago."
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = createIntentSchema.safeParse(body);
    if (!parsed.success) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.INVALID_PAYLOAD,
        parsed.error.issues[0]?.message || "Datos inválidos para crear pago.",
        400,
        parsed.error.issues
      );
    }

    const payload = parsed.data;

    const invite = await prisma.privateMatchInvite.findUnique({
      where: { id: payload.inviteId },
    });

    if (!invite) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.INVITE_NOT_FOUND,
        "Invitación no encontrada.",
        404
      );
    }

    const canPay =
      sessionUser.role === "ADMIN" || invite.createdById === sessionUser.userId;

    if (!canPay) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.FORBIDDEN,
        "Sin permisos para esta acción.",
        403
      );
    }

    if (invite.status !== "CONFIRMED") {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.INVITE_NOT_CONFIRMED,
        "La invitación aún no está confirmada.",
        400
      );
    }

    const amount = payload.amount ?? DEFAULT_AMOUNT;
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.INVALID_AMOUNT,
        "Monto inválido para el pago.",
        400
      );
    }

    const buyOrder = `PM${Date.now()}${invite.id.slice(-6)}`.slice(0, 26);
    const sessionId = invite.id;
    const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
    const returnUrl = `${origin}/api/private-matches/payments/return`;

    let response: { token: string; url: string };
    try {
      response = await createWebpayTransaction({
        buyOrder,
        sessionId,
        amount,
        returnUrl,
      });
    } catch (providerError) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.PROVIDER_CREATE_FAILED,
        "No se pudo crear la transacción en el proveedor de pago.",
        502,
        providerError
      );
    }

    let payment;
    try {
      payment = await prisma.privateMatchPayment.create({
        data: {
          inviteId: invite.id,
          amount,
          token: response.token,
          buyOrder,
          sessionId,
          returnUrl,
          status: "PENDING",
        },
      });
    } catch (databaseError) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.DATABASE_FAILED,
        "No se pudo guardar el estado del pago.",
        500,
        databaseError
      );
    }

    return NextResponse.json({
      ok: true,
      paymentId: payment.id,
      token: response.token,
      url: response.url,
    });
  } catch (error: unknown) {
    return paymentErrorResponse(error, "No se pudo crear la intención de pago.");
  }
}
