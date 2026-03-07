import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, notFound, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const paramsSchema = z.object({
  teamId: z.string().min(1, "teamId inválido."),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ teamId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { teamId } = paramsSchema.parse(await params);

    const team = await prisma.team.findUnique({
      where: { id: teamId },
      include: {
        members: true,
        owner: true,
      },
    });

    if (!team) {
      return notFound("Equipo no encontrado.", API_ERROR_CODES.NOT_FOUND);
    }

    const canRead =
      sessionUser.role === "ADMIN" ||
      team.ownerId === sessionUser.userId ||
      team.members.some((member) => member.userId === sessionUser.userId);

    if (!canRead) {
      return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
    }

    return NextResponse.json(team);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo cargar el equipo.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
