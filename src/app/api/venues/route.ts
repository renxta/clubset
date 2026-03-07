import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError, zodMessage } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

/* ------------------------------------------------------------------ */
/*  GET /api/venues — List venues, optionally filter by commune        */
/* ------------------------------------------------------------------ */

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const commune = searchParams.get("commune");

    const where = commune ? { commune: { equals: commune, mode: "insensitive" as const } } : {};

    try {
        const venues = await prisma.venue.findMany({
            where,
            include: {
                slots: {
                    where: { available: true },
                    orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
                },
            },
            orderBy: { name: "asc" },
        });

        return NextResponse.json(venues);
    } catch {
        return internalError("No se pudieron cargar las canchas.");
    }
}

/* ------------------------------------------------------------------ */
/*  POST /api/venues — Create a venue (admin only in production)       */
/* ------------------------------------------------------------------ */

const createVenueSchema = z.object({
    name: z.string().min(2, "Nombre es requerido."),
    address: z.string().optional(),
    commune: z.string().optional(),
    imageUrl: z.string().url().optional(),
    rating: z.number().min(0).max(5).optional(),
    slots: z
        .array(
            z.object({
                dayOfWeek: z.number().min(0).max(6),
                startTime: z.string(),
                endTime: z.string(),
                price: z.number().min(0),
            })
        )
        .optional(),
});

export async function POST(request: Request) {
    const sessionUser = getSessionUser(request);
    if (!sessionUser) {
        return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
    }

    try {
        const body = await request.json().catch(() => null);
        const payload = createVenueSchema.parse(body);

        const venue = await prisma.venue.create({
            data: {
                name: payload.name,
                address: payload.address,
                commune: payload.commune,
                imageUrl: payload.imageUrl,
                rating: payload.rating,
                slots: payload.slots
                    ? { create: payload.slots }
                    : undefined,
            },
            include: { slots: true },
        });

        return NextResponse.json(venue, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return badRequest(zodMessage(error), API_ERROR_CODES.VALIDATION_ERROR);
        }
        return internalError("No se pudo crear la cancha.", API_ERROR_CODES.INTERNAL_ERROR);
    }
}
