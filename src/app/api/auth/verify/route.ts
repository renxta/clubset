import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteVerificationCode,
  getVerificationCode,
} from "@/lib/verification-store";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const verifySchema = z.object({
  userId: z.string().min(1).optional(),
  code: z.string().min(4).max(8),
  newsletter: z.boolean().optional(),
});

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError(
      "No autorizado.",
      401,
      AUTH_ERROR_CODES.UNAUTHORIZED
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const payload = verifySchema.parse(body);

    const targetUserId = payload.userId ?? sessionUser.userId;

    if (targetUserId !== sessionUser.userId) {
      return jsonError(
        "Sin permisos para esta acción.",
        403,
        AUTH_ERROR_CODES.FORBIDDEN
      );
    }

    const storedCode = await getVerificationCode(targetUserId);

    if (!storedCode) {
      return jsonError(
        "El código expiró o no existe.",
        410,
        AUTH_ERROR_CODES.VERIFICATION_EXPIRED
      );
    }

    if (storedCode !== payload.code) {
      return badRequest(
        "Código inválido.",
        AUTH_ERROR_CODES.INVALID_VERIFICATION_CODE
      );
    }

    await deleteVerificationCode(targetUserId);

    return NextResponse.json({
      verified: true,
      newsletter: payload.newsletter ?? false,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo verificar la cuenta.");
  }
}
