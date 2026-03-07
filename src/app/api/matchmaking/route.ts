import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const matchmakingQuerySchema = z.object({
  commune: z.string().max(100).optional(),
  level: z.coerce.number().int().min(1).max(99).optional(),
  age: z.coerce.number().int().min(8).max(90).optional(),
});

export async function GET(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { searchParams } = new URL(request.url);
    const query = matchmakingQuerySchema.parse({
      commune: searchParams.get("commune") || undefined,
      level: searchParams.get("level") || undefined,
      age: searchParams.get("age") || undefined,
    });

    const profiles = await prisma.profile.findMany({
      where: {
        commune: query.commune,
        level: query.level
          ? { gte: query.level - 1, lte: query.level + 1 }
          : undefined,
        age: query.age ? { gte: query.age - 5, lte: query.age + 5 } : undefined,
      },
      include: { user: true },
      take: 50,
    });

    const teams = await prisma.team.findMany({
      where: query.commune ? { commune: query.commune } : undefined,
      include: { members: true },
      take: 50,
    });

    return NextResponse.json({ profiles, teams });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo ejecutar el matchmaking.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
