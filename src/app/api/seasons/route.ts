import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { internalError } from "@/lib/api";

export async function GET() {
    try {
        const seasons = await prisma.season.findMany({
            orderBy: { startDate: "desc" },
        });

        return NextResponse.json({ seasons });
    } catch {
        return internalError("No se pudieron obtener las temporadas");
    }
}
