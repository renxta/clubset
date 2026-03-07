"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    MapPin,
    Star,
    Clock,
    ArrowLeft,
    Loader2,
    DollarSign,
    CalendarDays,
} from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type VenueSlot = {
    id: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    price: number;
    available: boolean;
};

type Venue = {
    id: string;
    name: string;
    address?: string | null;
    commune?: string | null;
    imageUrl?: string | null;
    rating?: number | null;
    slots: VenueSlot[];
};

/* ------------------------------------------------------------------ */
/*  Helpers (SRP)                                                      */
/* ------------------------------------------------------------------ */

const DAY_NAMES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

function formatPrice(price: number): string {
    return `$${price.toLocaleString("es-CL")}`;
}

/* ------------------------------------------------------------------ */
/*  Venue Card (SRP)                                                   */
/* ------------------------------------------------------------------ */

function VenueCard({
    venue,
    onSelect,
}: {
    venue: Venue;
    onSelect: (venue: Venue) => void;
}) {
    const lowestPrice = venue.slots.length
        ? Math.min(...venue.slots.map((s) => s.price))
        : null;

    return (
        <button
            type="button"
            onClick={() => onSelect(venue)}
            className="flex w-full flex-col gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-left transition hover:border-[#9dff00]/30 hover:bg-black/40 sm:p-5"
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                        {venue.name}
                    </h3>
                    {venue.address && (
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {venue.address}
                        </p>
                    )}
                    {venue.commune && (
                        <span className="mt-1.5 inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-white/60">
                            {venue.commune}
                        </span>
                    )}
                </div>

                {/* Rating */}
                {venue.rating != null && (
                    <div className="flex items-center gap-1 rounded-lg bg-[#ffe100]/10 px-2 py-1">
                        <Star className="h-4 w-4 fill-[#ffe100] text-[#ffe100]" />
                        <span className="text-sm font-semibold text-[#ffe100]">
                            {venue.rating.toFixed(1)}
                        </span>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/50">
                <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {venue.slots.length} horarios
                </span>
                {lowestPrice != null && (
                    <span className="flex items-center gap-1 font-semibold text-[#9dff00]">
                        <DollarSign className="h-3.5 w-3.5" />
                        Desde {formatPrice(lowestPrice)}
                    </span>
                )}
            </div>
        </button>
    );
}

/* ------------------------------------------------------------------ */
/*  Slot Card (SRP)                                                    */
/* ------------------------------------------------------------------ */

function SlotCard({ slot }: { slot: VenueSlot }) {
    return (
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-[#ffe100]/70" />
                <div>
                    <p className="text-sm font-medium text-white">
                        {DAY_NAMES[slot.dayOfWeek]}
                    </p>
                    <p className="text-xs text-white/50">
                        {slot.startTime} — {slot.endTime}
                    </p>
                </div>
            </div>
            <span className="rounded-full bg-[#9dff00]/10 px-3 py-1 text-sm font-bold text-[#9dff00]">
                {formatPrice(slot.price)}
            </span>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Canchas Page                                                       */
/* ------------------------------------------------------------------ */

export default function CanchasPage() {
    const [venues, setVenues] = useState<Venue[]>([]);
    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadVenues = async () => {
            try {
                const response = await fetch("/api/venues");
                if (!response.ok) throw new Error("Error cargando canchas");
                setVenues(await response.json());
            } catch {
                setError("No se pudieron cargar las canchas.");
            } finally {
                setLoading(false);
            }
        };
        loadVenues();
    }, []);

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
                {/* Header */}
                <div className="px-5 py-4 sm:px-8 sm:py-5">
                    <PageHeader />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col px-5 py-4 sm:px-8">
                    <div className="mx-auto w-full max-w-5xl">
                        {/* Title */}
                        <div className="mb-6 flex items-center gap-3">
                            <Link
                                href="/menu"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#9dff00]/40 hover:text-[#9dff00]"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                            <div>
                                <h1 className="font-[var(--font-koho)] text-[clamp(20px,4vw,28px)] font-semibold text-white">
                                    CANCHAS DISPONIBLES
                                </h1>
                                <p className="text-xs text-white/50 sm:text-sm">
                                    Encuentra canchas con horarios y precios
                                </p>
                            </div>
                        </div>

                        {/* Loading */}
                        {loading && (
                            <div className="flex items-center justify-center py-20">
                                <Loader2 className="h-8 w-8 animate-spin text-[#9dff00]" />
                            </div>
                        )}

                        {/* Error */}
                        {error && (
                            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                {error}
                            </div>
                        )}

                        {/* Grid */}
                        {!loading && !error && (
                            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
                                {/* Venue List */}
                                <section>
                                    <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#ffe100]">
                                        <MapPin className="h-4 w-4" />
                                        {venues.length} canchas encontradas
                                    </h2>
                                    {venues.length > 0 ? (
                                        <div className="flex flex-col gap-3">
                                            {venues.map((venue) => (
                                                <VenueCard
                                                    key={venue.id}
                                                    venue={venue}
                                                    onSelect={setSelectedVenue}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-black/30 py-12 text-center">
                                            <MapPin className="h-12 w-12 text-white/15" />
                                            <p className="text-sm text-white/40">
                                                No hay canchas disponibles aún
                                            </p>
                                            <p className="text-xs text-white/30">
                                                Las canchas se agregan desde el panel de administración
                                            </p>
                                        </div>
                                    )}
                                </section>

                                {/* Venue Detail / Horarios */}
                                <section className="rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                                    {selectedVenue ? (
                                        <>
                                            <h2 className="text-lg font-semibold text-white">
                                                {selectedVenue.name}
                                            </h2>
                                            {selectedVenue.address && (
                                                <p className="mt-1 flex items-center gap-1 text-sm text-white/50">
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    {selectedVenue.address}
                                                </p>
                                            )}

                                            <h3 className="mb-3 mt-6 flex items-center gap-2 text-sm font-semibold text-[#ffe100]">
                                                <Clock className="h-4 w-4" />
                                                HORARIOS DISPONIBLES
                                            </h3>

                                            {selectedVenue.slots.length > 0 ? (
                                                <div className="flex flex-col gap-2">
                                                    {selectedVenue.slots.map((slot) => (
                                                        <SlotCard key={slot.id} slot={slot} />
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-sm text-white/40">
                                                    Sin horarios disponibles
                                                </p>
                                            )}
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center gap-3 py-12 text-center">
                                            <Clock className="h-12 w-12 text-white/15" />
                                            <p className="text-sm text-white/40">
                                                Selecciona una cancha para ver horarios y precios
                                            </p>
                                        </div>
                                    )}
                                </section>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <footer className="pb-6 pt-4 sm:pb-8">
                    <SponsorBar />
                </footer>
            </div>
        </main>
    );
}
