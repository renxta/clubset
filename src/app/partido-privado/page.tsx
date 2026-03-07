"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, Users, Swords, ArrowLeft, Loader2 } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Team = {
  id: string;
  name: string;
  commune?: string | null;
};

/* ------------------------------------------------------------------ */
/*  Team Card (SRP)                                                    */
/* ------------------------------------------------------------------ */

function TeamInviteCard({ team, index }: { team: Team; index: number }) {
  return (
    <Link
      href={`/partido-privado/invitar?teamId=${team.id}`}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-5 transition hover:border-[#ff5900]/40 hover:bg-black/40 hover:shadow-[0px_0px_20px_rgba(255,89,0,0.2)]"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#ff5900]/10 text-[#ff5900] transition group-hover:bg-[#ff5900]/20">
        <Users className="h-8 w-8" />
      </div>
      <span className="text-lg font-bold text-[#9dff00]">
        #{80 + index * 2}
      </span>
      <span className="text-center text-sm font-semibold text-white">
        {team.name}
      </span>
      {team.commune && (
        <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-white/50">
          {team.commune}
        </span>
      )}
      <span className="mt-1 rounded-full bg-[#ff5900]/10 px-3 py-1 text-xs font-semibold text-[#ff5900] opacity-0 transition group-hover:opacity-100">
        Invitar →
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PartidoPrivadoPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTeams = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/teams");
        if (!response.ok) await throwApiError(response, "No se pudieron cargar equipos.");
        setTeams((await response.json()) as Team[]);
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Error inesperado");
      } finally {
        setLoading(false);
      }
    };
    loadTeams();
  }, []);

  const filteredTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teams;
    return teams.filter((t) => t.name.toLowerCase().includes(q));
  }, [query, teams]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-5 py-4 sm:px-8">
          <div className="mx-auto w-full max-w-5xl animate-fade-in-up">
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
                  <Swords className="h-6 w-6" />
                  Partido Privado
                </h1>
                <p className="text-xs text-white/50 sm:text-sm">
                  Selecciona al equipo que quieres invitar a jugar
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 backdrop-blur-sm">
              <Search className="h-4 w-4 text-white/40" />
              <input
                type="text"
                placeholder="Buscar equipo..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-[#ff5900]" />
              </div>
            )}

            {/* Team Grid */}
            {!loading && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
                {filteredTeams.map((team, index) => (
                  <TeamInviteCard key={team.id} team={team} index={index} />
                ))}
                {filteredTeams.length === 0 && (
                  <div className="col-span-full flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-black/30 py-12 text-center">
                    <Users className="h-12 w-12 text-white/15" />
                    <p className="text-sm text-white/40">
                      No hay equipos disponibles
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/amistoso/crear"
                className="rounded-full border border-[#9dff00]/50 px-6 py-2.5 text-sm font-semibold text-[#9dff00] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
              >
                ANTERIOR
              </Link>
              <Link
                href="/menu"
                className="rounded-full border border-[#9dff00]/50 px-6 py-2.5 text-sm font-semibold text-[#9dff00] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
              >
                MENÚ
              </Link>
            </div>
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
