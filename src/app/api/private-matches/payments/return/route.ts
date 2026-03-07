import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { commitWebpayTransaction } from "@/lib/transbank";
import { PAYMENT_ERROR_CODES } from "@/lib/error-codes";
import {
  PaymentError,
  paymentErrorResponse,
} from "@/lib/payment-errors";

const buildRedirectUrl = (
  request: Request,
  paymentId: string,
  status: string,
  errorCode?: string
) => {
  const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
  const redirectUrl = new URL("/partido-privado/pago/confirmado", origin);
  redirectUrl.searchParams.set("paymentId", paymentId);
  redirectUrl.searchParams.set("status", status);
  if (errorCode) {
    redirectUrl.searchParams.set("errorCode", errorCode);
  }
  return redirectUrl;
};

const getTokenFromRequest = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const tokenFromQuery = searchParams.get("token_ws");
  if (tokenFromQuery) return tokenFromQuery;

  const formData = await request.formData().catch(() => null);
  const tokenFromForm = formData?.get("token_ws");
  return typeof tokenFromForm === "string" ? tokenFromForm : null;
};

export async function POST(request: Request) {
  try {
    const token = await getTokenFromRequest(request);
    if (!token) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.TOKEN_MISSING,
        "Token de pago no recibido.",
        400
      );
    }

    const payment = await prisma.privateMatchPayment.findFirst({
      where: { token },
    });

    if (!payment) {
      throw new PaymentError(
        PAYMENT_ERROR_CODES.PAYMENT_NOT_FOUND,
        "Pago no encontrado.",
        404
      );
    }

    const response = await commitWebpayTransaction(token);
    const responseCode = Number(
      response.response_code ?? response.responseCode ?? -1
    );
    const status = responseCode === 0 ? "AUTHORIZED" : "FAILED";

    await prisma.privateMatchPayment.update({
      where: { id: payment.id },
      data: {
        status,
        responseCode,
        authorizationCode:
          response.authorization_code ?? response.authorizationCode ?? null,
        paidAt: status === "AUTHORIZED" ? new Date() : null,
      },
    });

    return NextResponse.redirect(buildRedirectUrl(request, payment.id, status));
  } catch (error) {
    if (error instanceof PaymentError) {
      return paymentErrorResponse(error, "No se pudo confirmar el pago.");
    }

    const token = await getTokenFromRequest(request);
    if (token) {
      const payment = await prisma.privateMatchPayment.findFirst({ where: { token } });
      if (payment) {
        await prisma.privateMatchPayment.update({
          where: { id: payment.id },
          data: { status: "FAILED" },
        });

        return NextResponse.redirect(
          buildRedirectUrl(
            request,
            payment.id,
            "FAILED",
            PAYMENT_ERROR_CODES.PROVIDER_COMMIT_FAILED
          )
        );
      }
    }

    return paymentErrorResponse(error, "No se pudo confirmar el pago.");
  }
}

export async function GET(request: Request) {
  return POST(request);
}
