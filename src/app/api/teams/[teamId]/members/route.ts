import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, notFound, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const managerRoles = ["OWNER", "CAPTAIN"];

const paramsSchema = z.object({
  teamId: z.string().min(1, "teamId inválido."),
});

const addMemberSchema = z.object({
  userId: z.string().min(1, "userId requerido."),
  role: z.string().min(2).max(30).optional(),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ teamId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { teamId } = paramsSchema.parse(await params);
    const body = await request.json().catch(() => null);
    const payload = addMemberSchema.parse(body);

    const team = await prisma.team.findUnique({
      where: { id: teamId },
      select: {
        ownerId: true,
        members: {
          where: { userId: sessionUser.userId },
          select: { role: true },
          take: 1,
        },
      },
    });

    if (!team) {
      return notFound("Equipo no encontrado.", API_ERROR_CODES.NOT_FOUND);
    }

    const membershipRole = team.members[0]?.role?.toUpperCase();
    const canManage =
      sessionUser.role === "ADMIN" ||
      team.ownerId === sessionUser.userId ||
      (membershipRole ? managerRoles.includes(membershipRole) : false);

    if (!canManage) {
      return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
    }

    const member = await prisma.teamMember.upsert({
      where: {
        teamId_userId: {
          teamId,
          userId: payload.userId,
        },
      },
      update: { role: payload.role || "PLAYER" },
      create: {
        teamId,
        userId: payload.userId,
        role: payload.role || "PLAYER",
      },
    });

    return NextResponse.json(member, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError(
      "No se pudo actualizar miembros del equipo.",
      API_ERROR_CODES.INTERNAL_ERROR
    );
  }
}
