"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Swords, MapPin, Calendar, ArrowLeft, RefreshCw } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type Match = {
  id: string;
  title: string;
  scheduledAt: string;
  commune?: string | null;
  location?: string | null;
};

export default function RevanchasPage() {
  const [commune, setCommune] = useState("");
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const loadMatches = async (filter?: string) => {
    setLoading(true);
    setError(null);
    setErrorCode(null);
    const params = filter ? `?commune=${encodeURIComponent(filter)}` : "";
    try {
      const response = await fetch(`/api/matches${params}`);
      if (!response.ok) {
        await throwApiError(response, "No se pudieron cargar los partidos.");
      }
      const data = (await response.json()) as Match[];
      setMatches(data);
    } catch (err) {
      setMatches([]);
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError(err instanceof Error ? err.message : "Error inesperado");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatches();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content */}
        <section className="flex-1 px-5 py-6 sm:px-8">
          <div className="mx-auto w-full max-w-4xl animate-fade-in-up">
            {/* Title */}
            <header className="mb-6 text-center sm:mb-8">
              <div className="mb-3 flex items-center justify-center gap-2">
                <Swords className="h-7 w-7 text-[#ffe100]" />
                <h1 className="bg-gradient-to-r from-white to-[#ffe100] bg-clip-text text-[clamp(24px,5vw,36px)] font-semibold text-transparent">
                  Revanchas
                </h1>
              </div>
              <p className="text-sm text-white/70 sm:text-base">
                Explora partidos recientes y planifica una revancha.
              </p>
            </header>

            {/* Filter */}
            <div className="mb-6 rounded-[20px] border border-white/10 bg-[rgba(18,18,18,0.55)] p-5 shadow-[0px_6px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-6">
              <h2 className="mb-3 text-sm font-semibold text-white/90">Filtrar por comuna</h2>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  placeholder="Ej: Santiago"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="h-11 flex-1 rounded-lg bg-[#d9d9d9] px-4 text-[#1a1a1a] outline-none transition focus:ring-2 focus:ring-[#9dff00]/50"
                />
                <button
                  type="button"
                  onClick={() => loadMatches(commune)}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#9dff00]/50 px-6 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.35)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                  {loading ? "Cargando..." : "Actualizar"}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 rounded-lg bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                <p>{error}</p>
                {errorCode && (
                  <p className="mt-1 text-xs text-red-300/80">Código: {errorCode}</p>
                )}
              </div>
            )}

            {/* Match List */}
            {matches.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2">
                {matches.map((match) => (
                  <li
                    key={match.id}
                    className="rounded-[16px] border border-white/10 bg-[rgba(18,18,18,0.45)] p-5 backdrop-blur-sm transition hover:border-[#ffe100]/30 hover:shadow-[0px_0px_16px_rgba(255,225,0,0.15)]"
                  >
                    <p className="text-base font-semibold text-white">{match.title}</p>
                    <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{new Date(match.scheduledAt).toLocaleString("es-CL")}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-sm text-white/60">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{match.location || "Ubicación por definir"}</span>
                    </div>
                    <p className="mt-1 text-xs text-white/50">
                      {match.commune || "Comuna por definir"}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              !loading && (
                <div className="rounded-[16px] border border-white/10 bg-[rgba(18,18,18,0.35)] p-8 text-center backdrop-blur-sm">
                  <Swords className="mx-auto mb-3 h-10 w-10 text-white/30" />
                  <p className="text-sm text-white/60">Sin partidos disponibles.</p>
                </div>
              )
            )}

            {/* Back Button */}
            <div className="mt-8 flex items-center justify-center">
              <Link
                href="/menu"
                className="flex items-center gap-2 rounded-full border border-[#9dff00]/50 px-7 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11.2px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 sm:text-base"
              >
                <ArrowLeft className="h-4 w-4" />
                MENÚ
              </Link>
            </div>
          </div>
        </section>

        {/* Sponsors */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
