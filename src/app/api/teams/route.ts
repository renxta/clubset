import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const createTeamSchema = z.object({
  name: z.string().min(2, "Nombre es requerido."),
  commune: z.string().max(100).optional().nullable(),
});

export async function GET() {
  const teams = await prisma.team.findMany({
    include: {
      owner: true,
      members: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(teams);
}

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const body = await request.json().catch(() => null);
    const payload = createTeamSchema.parse(body);

    const team = await prisma.team.create({
      data: {
        name: payload.name,
        commune: payload.commune || null,
        ownerId: sessionUser.userId,
        members: {
          create: [{ userId: sessionUser.userId, role: "OWNER" }],
        },
      },
    });

    return NextResponse.json(team, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo crear el equipo.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
