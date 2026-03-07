import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, notFound, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const inviteParamsSchema = z.object({
  inviteId: z.string().min(1, "inviteId inválido."),
});

const updateInviteSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "REJECTED"]),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ inviteId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  const parsedParams = inviteParamsSchema.safeParse(await params);
  if (!parsedParams.success) {
    return badRequest(
      zodMessage(parsedParams.error),
      API_ERROR_CODES.VALIDATION_ERROR
    );
  }

  const { inviteId } = parsedParams.data;

  const invite = await prisma.privateMatchInvite.findUnique({
    where: { id: inviteId },
    include: {
      invitedTeam: {
        include: {
          members: {
            where: { userId: sessionUser.userId },
            select: { id: true },
          },
        },
      },
    },
  });

  if (!invite) {
    return notFound("Invitación no encontrada.", API_ERROR_CODES.NOT_FOUND);
  }

  const canRead =
    sessionUser.role === "ADMIN" ||
    invite.createdById === sessionUser.userId ||
    invite.invitedTeam.ownerId === sessionUser.userId ||
    invite.invitedTeam.members.length > 0;

  if (!canRead) {
    return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
  }

  return NextResponse.json(invite);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ inviteId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { inviteId } = inviteParamsSchema.parse(await params);
    const body = await request.json().catch(() => null);
    const payload = updateInviteSchema.parse(body);

    const currentInvite = await prisma.privateMatchInvite.findUnique({
      where: { id: inviteId },
      include: {
        invitedTeam: {
          include: {
            members: {
              where: { userId: sessionUser.userId },
              select: { id: true },
            },
          },
        },
      },
    });

    if (!currentInvite) {
      return notFound("Invitación no encontrada.", API_ERROR_CODES.NOT_FOUND);
    }

    const canUpdate =
      sessionUser.role === "ADMIN" ||
      currentInvite.createdById === sessionUser.userId ||
      currentInvite.invitedTeam.ownerId === sessionUser.userId ||
      currentInvite.invitedTeam.members.length > 0;

    if (!canUpdate) {
      return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
    }

    const invite = await prisma.privateMatchInvite.update({
      where: { id: inviteId },
      data: { status: payload.status },
      include: { invitedTeam: true },
    });

    return NextResponse.json(invite);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo actualizar la invitación.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
