import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { signToken, verifyPassword } from "@/lib/auth";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const loginSchema = z
  .object({
    email: z.string().email().optional(),
    phone: z.string().min(7).max(20).optional(),
    password: z.string().min(1),
  })
  .refine((data) => data.email || data.phone, {
    message: "Email o teléfono y contraseña son requeridos.",
    path: ["email"],
  });

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const payload = loginSchema.parse(body);

    const { email, phone, password } = payload;

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: email || undefined }, { phone: phone || undefined }],
      },
      include: { profile: true },
    });

    if (!user || !user.passwordHash) {
      return jsonError(
        "Credenciales inválidas.",
        401,
        AUTH_ERROR_CODES.INVALID_CREDENTIALS
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return jsonError(
        "Credenciales inválidas.",
        401,
        AUTH_ERROR_CODES.INVALID_CREDENTIALS
      );
    }

    const token = signToken({ userId: user.id, role: user.role });
    const response = NextResponse.json({
      token,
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
      return badRequest(
        zodMessage(error, "Email o teléfono y contraseña son requeridos."),
        API_ERROR_CODES.VALIDATION_ERROR
      );
    }

    return internalError("No se pudo iniciar sesión.");
  }
}
