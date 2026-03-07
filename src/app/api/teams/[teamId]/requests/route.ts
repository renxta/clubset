import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import {
  badRequest,
  internalError,
  jsonError,
  notFound,
  zodMessage,
} from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const managerRoles = ["OWNER", "CAPTAIN"];

const teamParamsSchema = z.object({
  teamId: z.string().min(1, "teamId inválido."),
});

const moderateRequestSchema = z.object({
  requestId: z.string().min(1, "requestId inválido."),
  status: z.enum(["APPROVED", "REJECTED"]),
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
    const { teamId } = teamParamsSchema.parse(await params);

    const team = await prisma.team.findUnique({
      where: { id: teamId },
      select: {
        ownerId: true,
        members: {
          where: { userId: sessionUser.userId },
          select: { role: true },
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

    const requests = await prisma.teamJoinRequest.findMany({
      where: { teamId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            phone: true,
            profile: {
              select: {
                displayName: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(requests);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError(
      "No se pudieron cargar las solicitudes.",
      API_ERROR_CODES.INTERNAL_ERROR
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ teamId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { teamId } = teamParamsSchema.parse(await params);

    const membership = await prisma.teamMember.findUnique({
      where: {
        teamId_userId: {
          teamId,
          userId: sessionUser.userId,
        },
      },
      select: { id: true },
    });

    if (membership) {
      return jsonError(
        "Ya formas parte de este equipo.",
        409,
        API_ERROR_CODES.CONFLICT
      );
    }

    const joinRequest = await prisma.teamJoinRequest.upsert({
      where: {
        teamId_userId: {
          teamId,
          userId: sessionUser.userId,
        },
      },
      update: { status: "PENDING" },
      create: {
        teamId,
        userId: sessionUser.userId,
      },
    });

    return NextResponse.json(joinRequest, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError(
      "No se pudo crear la solicitud de ingreso.",
      API_ERROR_CODES.INTERNAL_ERROR
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ teamId: string }> }
) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const { teamId } = teamParamsSchema.parse(await params);
    const body = await request.json().catch(() => null);
    const payload = moderateRequestSchema.parse(body);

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

    const joinRequest = await prisma.teamJoinRequest.findFirst({
      where: { id: payload.requestId, teamId },
    });

    if (!joinRequest) {
      return notFound("Solicitud no encontrada.", API_ERROR_CODES.NOT_FOUND);
    }

    const updatedRequest = await prisma.teamJoinRequest.update({
      where: { id: joinRequest.id },
      data: { status: payload.status },
    });

    if (payload.status === "APPROVED") {
      await prisma.teamMember.upsert({
        where: {
          teamId_userId: {
            teamId,
            userId: joinRequest.userId,
          },
        },
        update: { role: "PLAYER" },
        create: {
          teamId,
          userId: joinRequest.userId,
          role: "PLAYER",
        },
      });
    }

    return NextResponse.json(updatedRequest);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError(
      "No se pudo moderar la solicitud.",
      API_ERROR_CODES.INTERNAL_ERROR
    );
  }
}
