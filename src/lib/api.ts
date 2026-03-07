import { NextResponse } from "next/server";
import { z } from "zod";

export const jsonError = (message: string, status: number, code?: string) =>
  NextResponse.json(
    code
      ? {
          ok: false,
          error: {
            code,
            message,
          },
        }
      : { message },
    { status }
  );

export const badRequest = (message: string, code?: string) =>
  jsonError(message, 400, code);
export const notFound = (message: string, code?: string) =>
  jsonError(message, 404, code);
export const internalError = (message = "Error interno del servidor.", code?: string) =>
  jsonError(message, 500, code);

export const zodMessage = (error: z.ZodError, fallback = "Datos inválidos.") =>
  error.issues[0]?.message || fallback;
