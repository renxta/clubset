import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { AUTH_ERROR_CODES, API_ERROR_CODES } from "@/lib/error-codes";

const createSchema = z.object({
    venueId: z.string().optional(),
    matchId: z.string().optional(),
    content: z.string().min(1, "El comentario no puede estar vacío"),
    rating: z.number().int().min(1).max(5).optional(),
});

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const venueId = searchParams.get("venueId");
        const matchId = searchParams.get("matchId");

        const where: Record<string, string> = {};
        if (venueId) where.venueId = venueId;
        if (matchId) where.matchId = matchId;

        const comments = await prisma.comment.findMany({
            where,
            include: {
                author: {
                    select: { id: true, profile: { select: { displayName: true, avatarUrl: true } } },
                },
            },
            orderBy: { createdAt: "desc" },
            take: 50,
        });

        return NextResponse.json({ comments });
    } catch {
        return internalError("No se pudieron obtener los comentarios");
    }
}

export async function POST(request: Request) {
    try {
        const user = await getSessionUser(request);
        if (!user) return jsonError("No autorizado", 401, AUTH_ERROR_CODES.UNAUTHORIZED);

        const body = await request.json();
        const parsed = createSchema.safeParse(body);
        if (!parsed.success) return badRequest(zodMessage(parsed.error));

        const comment = await prisma.comment.create({
            data: {
                authorId: user.userId,
                ...parsed.data,
            },
            include: {
                author: {
                    select: { id: true, profile: { select: { displayName: true, avatarUrl: true } } },
                },
            },
        });

        return NextResponse.json({ comment }, { status: 201 });
    } catch {
        return internalError("No se pudo crear el comentario");
    }
}
