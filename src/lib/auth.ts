import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { UserRole } from "@prisma/client";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret && process.env.NODE_ENV === "production") {
  throw new Error(
    "JWT_SECRET is required in production. Set it in your .env file."
  );
}


export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: Record<string, unknown>) {
  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured. Set it in your .env file.");
  }

  return jwt.sign(payload, jwtSecret, { expiresIn: "7d" });
}

export type AuthTokenPayload = {
  userId: string;
  role: UserRole;
  iat?: number;
  exp?: number;
};

export function verifyToken(token: string): AuthTokenPayload | null {
  if (!jwtSecret) {
    return null;
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    if (!payload || typeof payload !== "object") {
      return null;
    }

    const tokenPayload = payload as Partial<AuthTokenPayload>;
    if (!tokenPayload.userId || !tokenPayload.role) {
      return null;
    }

    return {
      userId: tokenPayload.userId,
      role: tokenPayload.role,
      iat: tokenPayload.iat,
      exp: tokenPayload.exp,
    };
  } catch {
    return null;
  }
}
