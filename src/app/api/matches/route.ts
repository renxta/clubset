import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const managerRoles = ["OWNER", "CAPTAIN"];

const getMatchesQuerySchema = z.object({
  commune: z.string().max(100).optional(),
});

const createMatchSchema = z.object({
  title: z.string().min(2, "title y scheduledAt son requeridos."),
  location: z.string().max(200).optional().nullable(),
  commune: z.string().max(100).optional().nullable(),
  scheduledAt: z.coerce.date(),
  teamIds: z.array(z.string().min(1)).optional(),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = getMatchesQuerySchema.parse({
      commune: searchParams.get("commune") || undefined,
    });

    const matches = await prisma.match.findMany({
      where: query.commune ? { commune: query.commune } : undefined,
      include: { teams: { include: { team: true } } },
      orderBy: { scheduledAt: "asc" },
    });

    return NextResponse.json(matches);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudieron cargar los partidos.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const body = await request.json().catch(() => null);
    const payload = createMatchSchema.parse(body);

    if (sessionUser.role !== "ADMIN" && payload.teamIds?.length) {
      const uniqueTeamIds = [...new Set(payload.teamIds)];

      const manageableTeams = await prisma.team.findMany({
        where: {
          id: { in: uniqueTeamIds },
          OR: [
            { ownerId: sessionUser.userId },
            {
              members: {
                some: {
                  userId: sessionUser.userId,
                  role: { in: managerRoles },
                },
              },
            },
          ],
        },
        select: { id: true },
      });

      if (manageableTeams.length !== uniqueTeamIds.length) {
        return jsonError(
          "No puedes crear partidos con equipos sin permisos de gestión.",
          403,
          AUTH_ERROR_CODES.FORBIDDEN
        );
      }
    }

    const match = await prisma.match.create({
      data: {
        title: payload.title,
        location: payload.location || null,
        commune: payload.commune || null,
        scheduledAt: payload.scheduledAt,
        createdById: sessionUser.userId,
        teams: payload.teamIds?.length
          ? {
              create: payload.teamIds.map((teamId: string) => ({
                teamId,
              })),
            }
          : undefined,
      },
      include: { teams: true },
    });

    return NextResponse.json(match, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(
        zodMessage(error, "title y scheduledAt son requeridos."),
        API_ERROR_CODES.VALIDATION_ERROR
      );
    }

    return internalError("No se pudo crear el partido.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
