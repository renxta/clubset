import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { internalError, jsonError } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

export async function GET(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  if (sessionUser.role !== "ADMIN") {
    return jsonError("Sin permisos para esta acción.", 403, AUTH_ERROR_CODES.FORBIDDEN);
  }

  try {
    const [users, teams, matches] = await Promise.all([
      prisma.user.count(),
      prisma.team.count(),
      prisma.match.count(),
    ]);

    return NextResponse.json({
      users,
      teams,
      matches,
    });
  } catch {
    return internalError("No se pudieron cargar las métricas.", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
