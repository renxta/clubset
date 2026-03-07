import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { PAYMENT_ERROR_CODES } from "@/lib/error-codes";
import {
  PaymentError,
  paymentErrorResponse,
} from "@/lib/payment-errors";

const paymentParamsSchema = z.object({
  paymentId: z.string().min(1, "paymentId inválido."),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ paymentId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return paymentErrorResponse(
      new PaymentError(
        PAYMENT_ERROR_CODES.UNAUTHORIZED,
        "No autorizado.",
        401
      ),
      "No se pudo obtener el pago."
    );
  }

  const parsedParams = paymentParamsSchema.safeParse(await params);
  if (!parsedParams.success) {
    return paymentErrorResponse(
      new PaymentError(
        PAYMENT_ERROR_CODES.INVALID_PAYLOAD,
        parsedParams.error.issues[0]?.message || "paymentId inválido.",
        400,
        parsedParams.error.issues
      ),
      "No se pudo obtener el pago."
    );
  }

  const { paymentId } = parsedParams.data;

  const payment = await prisma.privateMatchPayment.findUnique({
    where: { id: paymentId },
    include: { invite: true },
  });

  if (!payment) {
    return paymentErrorResponse(
      new PaymentError(
        PAYMENT_ERROR_CODES.PAYMENT_NOT_FOUND,
        "Pago no encontrado.",
        404
      ),
      "No se pudo obtener el pago."
    );
  }

  const canRead =
    sessionUser.role === "ADMIN" || payment.invite.createdById === sessionUser.userId;

  if (!canRead) {
    return paymentErrorResponse(
      new PaymentError(
        PAYMENT_ERROR_CODES.FORBIDDEN,
        "Sin permisos para esta acción.",
        403
      ),
      "No se pudo obtener el pago."
    );
  }

  return NextResponse.json({ ok: true, payment });
}
