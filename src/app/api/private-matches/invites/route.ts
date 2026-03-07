import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

const managerRoles = ["OWNER", "CAPTAIN"];

const createInviteSchema = z.object({
  invitedTeamId: z.string().min(1, "invitedTeamId requerido."),
});

export async function GET(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  const invites = await prisma.privateMatchInvite.findMany({
    where: { createdById: sessionUser.userId },
    include: { invitedTeam: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(invites);
}

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const body = await request.json().catch(() => null);
    const payload = createInviteSchema.parse(body);

    if (sessionUser.role !== "ADMIN") {
      const managedTeam = await prisma.team.findFirst({
        where: {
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

      if (!managedTeam) {
        return badRequest(
          "Debes gestionar al menos un equipo para enviar invitaciones privadas.",
          API_ERROR_CODES.VALIDATION_ERROR
        );
      }
    }

    const expiresAt = new Date(Date.now() + 72 * 60 * 60 * 1000);

    const invite = await prisma.privateMatchInvite.create({
      data: {
        invitedTeamId: payload.invitedTeamId,
        createdById: sessionUser.userId,
        expiresAt,
      },
      include: { invitedTeam: true },
    });

    return NextResponse.json(invite, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
    }

    return internalError("No se pudo crear la invitación.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
