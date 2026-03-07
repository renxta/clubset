import { NextResponse } from "next/server";
import type { UserRole } from "@prisma/client";
import { verifyToken } from "@/lib/auth";

export type SessionUser = {
  userId: string;
  role: UserRole;
};

const getCookieValue = (cookieHeader: string | null, name: string) => {
  if (!cookieHeader) return null;

  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const [key, ...valueParts] = pair.trim().split("=");
    if (key === name) {
      return decodeURIComponent(valueParts.join("="));
    }
  }

  return null;
};

export const getSessionUser = (request: Request): SessionUser | null => {
  const authHeader = request.headers.get("authorization");
  const bearerToken =
    authHeader && authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : null;

  const cookieToken = getCookieValue(request.headers.get("cookie"), "authToken");
  const token = bearerToken || cookieToken;

  if (!token) {
    return null;
  }

  const payload = verifyToken(token);
  if (!payload) {
    return null;
  }

  return {
    userId: payload.userId,
    role: payload.role,
  };
};

export const unauthorized = (message = "No autorizado.") =>
  NextResponse.json({ message }, { status: 401 });

export const forbidden = (message = "Sin permisos para esta acción.") =>
  NextResponse.json({ message }, { status: 403 });
