import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashPassword, signToken } from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/mailer";
import { setVerificationCode } from "@/lib/verification-store";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const registerSchema = z
  .object({
    email: z.string().email().optional(),
    phone: z.string().min(7).max(20).optional(),
    password: z.string().min(6),
    displayName: z.string().min(2).max(40).optional(),
  })
  .refine((data) => data.email || data.phone, {
    message: "Email o teléfono son requeridos.",
    path: ["email"],
  });

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const payload = registerSchema.parse(body);

    const { email, phone, password, displayName } = payload;

    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email: email || undefined }, { phone: phone || undefined }],
      },
    });

    if (existing) {
      return jsonError(
        "El usuario ya existe.",
        409,
        AUTH_ERROR_CODES.USER_ALREADY_EXISTS
      );
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email: email || null,
        phone: phone || null,
        passwordHash,
        profile: {
          create: {
            displayName: displayName || "Jugador",
          },
        },
      },
      include: { profile: true },
    });

    const token = signToken({ userId: user.id, role: user.role });

    const code = generateCode();
    const verificationStore = await setVerificationCode(user.id, code, 600);
    const emailDelivery = email
      ? await sendVerificationEmail({
          to: email,
          code,
          displayName: user.profile?.displayName,
        })
      : { sent: false as const };

    const canUseDebugCode = process.env.NODE_ENV !== "production";

    if (email && !emailDelivery.sent && !canUseDebugCode) {
      return jsonError(
        "No se pudo enviar el correo de verificación.",
        502,
        AUTH_ERROR_CODES.VERIFICATION_EMAIL_FAILED
      );
    }

    const response = NextResponse.json({
      token,
      verificationRequired: true,
      debugCode: canUseDebugCode ? code : undefined,
      debugVerificationStore:
        canUseDebugCode ? verificationStore : undefined,
      verificationDelivery: email
        ? emailDelivery.sent
          ? "email"
          : canUseDebugCode
            ? "debug"
            : "none"
        : "none",
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profile: user.profile,
      },
    });

    response.cookies.set("authToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo registrar el usuario.");
  }
}
