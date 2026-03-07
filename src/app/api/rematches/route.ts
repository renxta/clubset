import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { AUTH_ERROR_CODES, API_ERROR_CODES } from "@/lib/error-codes";

const createSchema = z.object({
    originalMatchId: z.string().min(1, "ID del partido original es requerido"),
    proposedDate: z.string().datetime("Fecha inválida").optional(),
    message: z.string().optional(),
});

export async function GET(request: Request) {
    try {
        const user = await getSessionUser(request);
        if (!user) return jsonError("No autorizado", 401, AUTH_ERROR_CODES.UNAUTHORIZED);

        const rematches = await prisma.rematch.findMany({
            where: { requesterId: user.userId },
            include: {
                originalMatch: {
                    select: { id: true, title: true, scheduledAt: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json({ rematches });
    } catch {
        return internalError("No se pudieron obtener las revanchas");
    }
}

export async function POST(request: Request) {
    try {
        const user = await getSessionUser(request);
        if (!user) return jsonError("No autorizado", 401, AUTH_ERROR_CODES.UNAUTHORIZED);

        const body = await request.json();
        const parsed = createSchema.safeParse(body);
        if (!parsed.success) return badRequest(zodMessage(parsed.error));

        const originalMatch = await prisma.match.findUnique({
            where: { id: parsed.data.originalMatchId },
        });

        if (!originalMatch) {
            return jsonError("Partido original no encontrado", 404, API_ERROR_CODES.NOT_FOUND);
        }

        const rematch = await prisma.rematch.create({
            data: {
                requesterId: user.userId,
                originalMatchId: parsed.data.originalMatchId,
                proposedDate: parsed.data.proposedDate ? new Date(parsed.data.proposedDate) : null,
                message: parsed.data.message,
            },
        });

        return NextResponse.json({ rematch }, { status: 201 });
    } catch {
        return internalError("No se pudo crear la revancha");
    }
}
