import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { AUTH_ERROR_CODES, API_ERROR_CODES } from "@/lib/error-codes";

const createSchema = z.object({
    title: z.string().min(1, "Título es requerido").optional(),
    commune: z.string().optional(),
    venueId: z.string().optional(),
    date: z.string().datetime("Fecha inválida"),
    maxPlayers: z.number().int().min(2).max(30).default(10),
    description: z.string().optional(),
});

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const commune = searchParams.get("commune");
        const status = searchParams.get("status") || "OPEN";

        const friendlyMatches = await prisma.friendlyMatch.findMany({
            where: {
                ...(commune ? { commune } : {}),
                status: status as "OPEN" | "FULL" | "IN_PROGRESS" | "COMPLETED" | "CANCELED",
            },
            include: {
                creator: {
                    select: { id: true, profile: { select: { displayName: true, avatarUrl: true } } },
                },
                venue: { select: { id: true, name: true, commune: true } },
            },
            orderBy: { date: "asc" },
            take: 50,
        });

        return NextResponse.json({ friendlyMatches });
    } catch {
        return internalError("No se pudieron obtener los amistosos");
    }
}

export async function POST(request: Request) {
    try {
        const user = await getSessionUser(request);
        if (!user) return jsonError("No autorizado", 401, AUTH_ERROR_CODES.UNAUTHORIZED);

        const body = await request.json();
        const parsed = createSchema.safeParse(body);
        if (!parsed.success) return badRequest(zodMessage(parsed.error));

        const friendlyMatch = await prisma.friendlyMatch.create({
            data: {
                creatorId: user.userId,
                title: parsed.data.title,
                commune: parsed.data.commune,
                venueId: parsed.data.venueId,
                date: new Date(parsed.data.date),
                maxPlayers: parsed.data.maxPlayers,
                description: parsed.data.description,
            },
        });

        return NextResponse.json({ friendlyMatch }, { status: 201 });
    } catch {
        return internalError("No se pudo crear el amistoso");
    }
}
