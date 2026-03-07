import { NextResponse } from "next/server";
import { PAYMENT_ERROR_CODES } from "@/lib/error-codes";

export type PaymentErrorCode =
  (typeof PAYMENT_ERROR_CODES)[keyof typeof PAYMENT_ERROR_CODES];

export class PaymentError extends Error {
  readonly code: PaymentErrorCode;
  readonly status: number;
  readonly details?: unknown;

  constructor(
    code: PaymentErrorCode,
    message: string,
    status = 500,
    details?: unknown
  ) {
    super(message);
    this.name = "PaymentError";
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export const paymentErrorResponse = (
  error: unknown,
  fallbackMessage: string
) => {
  if (error instanceof PaymentError) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: error.code,
          message: error.message,
          details: error.details,
        },
      },
      { status: error.status }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error: {
        code: PAYMENT_ERROR_CODES.INTERNAL_ERROR,
        message: fallbackMessage,
      },
    },
    { status: 500 }
  );
};
