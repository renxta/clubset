"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Types & Constants                                                  */
/* ------------------------------------------------------------------ */

const MONTHS = [
    "ENE", "FEB", "MAR", "ABR", "MAY", "JUN",
    "JUL", "AGO", "SEP", "OCT", "NOV", "DIC",
];

const MONTH_NAMES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

type SeasonWeek = {
    week: number;
    label: string;
    status: "upcoming" | "active" | "completed";
};

/* ------------------------------------------------------------------ */
/*  Month Tab (SRP)                                                    */
/* ------------------------------------------------------------------ */

function MonthTab({
    label,
    active,
    onClick,
}: {
    label: string;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${active
                    ? "bg-[#ff5900] text-white shadow-[0px_0px_12px_rgba(255,89,0,0.5)]"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
                }`}
        >
            {label}
        </button>
    );
}

/* ------------------------------------------------------------------ */
/*  Week Row (SRP)                                                     */
/* ------------------------------------------------------------------ */

function WeekRow({ week }: { week: SeasonWeek }) {
    const statusColors = {
        completed: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
        active: "border-[#ff5900]/40 bg-[#ff5900]/10 text-[#ff5900]",
        upcoming: "border-white/10 bg-white/5 text-white/50",
    };

    const statusLabels = {
        completed: "Completada",
        active: "En curso",
        upcoming: "Próxima",
    };

    return (
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-[#ff5900]/60" />
                <div>
                    <p className="text-sm font-medium text-white">Semana {week.week}</p>
                    <p className="text-xs text-white/40">{week.label}</p>
                </div>
            </div>
            <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusColors[week.status]}`}
            >
                {statusLabels[week.status]}
            </span>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Generate Mock Weeks (DIP — can be replaced with API data)          */
/* ------------------------------------------------------------------ */

function generateWeeks(month: number): SeasonWeek[] {
    const weekLabels = [
        "1ra semana del mes",
        "2da semana del mes",
        "3ra semana del mes",
        "4ta semana del mes",
    ];

    return weekLabels.map((label, i) => ({
        week: i + 1,
        label,
        status:
            month < new Date().getMonth()
                ? "completed"
                : month === new Date().getMonth() && i < 2
                    ? "completed"
                    : month === new Date().getMonth() && i === 2
                        ? "active"
                        : "upcoming",
    }));
}

/* ------------------------------------------------------------------ */
/*  Temporadas Page                                                    */
/* ------------------------------------------------------------------ */

export default function TemporadasPage() {
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const weeks = generateWeeks(selectedMonth);

    return (
        <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
                {/* Header */}
                <div className="px-5 py-4 sm:px-8 sm:py-5">
                    <PageHeader />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col px-5 py-4 sm:px-8">
                    <div className="mx-auto w-full max-w-3xl">
                        {/* Title */}
                        <div className="mb-6 flex items-center gap-3">
                            <Link
                                href="/menu"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#ff5900]/40 hover:text-[#ff5900]"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Link>
                            <div>
                                <h1 className="flex items-center gap-2 font-[var(--font-koho)] text-[clamp(20px,4vw,28px)] font-semibold text-[#ff5900] drop-shadow-[0px_0px_10px_rgba(255,89,0,0.3)]">
                                    <Trophy className="h-6 w-6" />
                                    TEMPORADAS
                                </h1>
                                <p className="text-xs text-white/50 sm:text-sm">
                                    Elige que semana del mes ver fechas
                                </p>
                            </div>
                        </div>

                        {/* Month Selector */}
                        <section className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
                            <div className="flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedMonth((prev) => (prev > 0 ? prev - 1 : 11))
                                    }
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-[#ff5900]/40 hover:text-[#ff5900]"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <h2 className="text-lg font-semibold text-white">
                                    {MONTH_NAMES[selectedMonth]} 2026
                                </h2>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedMonth((prev) => (prev < 11 ? prev + 1 : 0))
                                    }
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-[#ff5900]/40 hover:text-[#ff5900]"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>

                            {/* Month Tabs */}
                            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                                {MONTHS.map((m, i) => (
                                    <MonthTab
                                        key={m}
                                        label={m}
                                        active={selectedMonth === i}
                                        onClick={() => setSelectedMonth(i)}
                                    />
                                ))}
                            </div>
                        </section>

                        {/* Weeks List */}
                        <section className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#ffe100]">
                                <CalendarDays className="h-4 w-4" />
                                Semanas de {MONTH_NAMES[selectedMonth]}
                            </h3>
                            <div className="flex flex-col gap-2">
                                {weeks.map((week) => (
                                    <WeekRow key={week.week} week={week} />
                                ))}
                            </div>
                        </section>

                        {/* Info */}
                        <p className="mt-4 text-center text-xs text-white/30">
                            Las temporadas y fechas se actualizan automáticamente según el calendario de partidos registrados.
                        </p>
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
