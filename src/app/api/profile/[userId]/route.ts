import { NextResponse } from "next/server";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, notFound, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const upsertProfileSchema = z.object({
  displayName: z.string().min(2).max(40).optional(),
  avatarUrl: z.string().url().optional().nullable(),
  position: z.string().max(50).optional().nullable(),
  playStyle: z.string().max(80).optional().nullable(),
  level: z.number().int().min(1).max(99).optional().nullable(),
  age: z.number().int().min(8).max(90).optional().nullable(),
  heightCm: z.number().int().min(80).max(260).optional().nullable(),
  weightKg: z.number().int().min(25).max(250).optional().nullable(),
  preferredFoot: z.string().max(30).optional().nullable(),
  commune: z.string().max(100).optional().nullable(),
  bio: z.string().max(500).optional().nullable(),
  skills: z.unknown().optional(),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  const { userId } = await params;

  if (sessionUser.userId !== userId && sessionUser.role !== "ADMIN") {
    return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
  }

  const profile = await prisma.profile.findUnique({
    where: { userId },
  });

  if (!profile) {
    return notFound("Perfil no encontrado.", API_ERROR_CODES.NOT_FOUND);
  }

  return NextResponse.json(profile);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  const { userId } = await params;

  if (sessionUser.userId !== userId && sessionUser.role !== "ADMIN") {
    return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
  }

  try {
    const body = await request.json().catch(() => null);
    const payload = upsertProfileSchema.parse(body);
    const skills = payload.skills as Prisma.InputJsonValue | undefined;

    const profile = await prisma.profile.upsert({
      where: { userId },
      update: {
        displayName: payload.displayName,
        avatarUrl: payload.avatarUrl,
        position: payload.position,
        playStyle: payload.playStyle,
        level: payload.level,
        age: payload.age,
        heightCm: payload.heightCm,
        weightKg: payload.weightKg,
        preferredFoot: payload.preferredFoot,
        commune: payload.commune,
        bio: payload.bio,
        skills,
      },
      create: {
        userId,
        displayName: payload.displayName || "Jugador",
        avatarUrl: payload.avatarUrl,
        position: payload.position,
        playStyle: payload.playStyle,
        level: payload.level,
        age: payload.age,
        heightCm: payload.heightCm,
        weightKg: payload.weightKg,
        preferredFoot: payload.preferredFoot,
        commune: payload.commune,
        bio: payload.bio,
        skills,
      },
    });

    return NextResponse.json(profile);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo actualizar el perfil.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
