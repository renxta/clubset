"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, ChevronRight, ArrowLeft } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

/* ------------------------------------------------------------------ */
/*  Santiago Comunas (from Figma design)                               */
/* ------------------------------------------------------------------ */

const COMUNAS_SANTIAGO = [
  "Santiago",
  "Cerro Navia",
  "Conchalí",
  "El Bosque",
  "Estación Central",
  "Huechuraba",
  "Independencia",
  "La Cisterna",
  "La Florida",
  "La Granja",
  "La Pintana",
  "La Reina",
  "Las Condes",
  "Lo Barnechea",
  "Lo Espejo",
  "Lo Prado",
  "Macul",
  "Maipú",
  "Ñuñoa",
  "Padre Hurtado",
  "Pedro Aguirre Cerda",
  "Pirque",
  "Providencia",
  "Pudahuel",
  "Puente Alto",
  "Quilicura",
  "Quinta Normal",
  "Recoleta",
  "Renca",
  "San Bernardo",
  "San Joaquín",
  "San José de Maipo",
  "San Miguel",
  "San Ramón",
] as const;

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type MatchmakingResponse = {
  profiles: Array<{
    id: string;
    displayName?: string | null;
    commune?: string | null;
    level?: number | null;
    age?: number | null;
  }>;
  teams: Array<{
    id: string;
    name: string;
    commune?: string | null;
    members?: Array<{ id: string }>;
  }>;
};

/* ------------------------------------------------------------------ */
/*  Comuna Item (SRP)                                                  */
/* ------------------------------------------------------------------ */

function ComunaItem({
  name,
  selected,
  onClick,
}: {
  name: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition sm:text-base ${selected
          ? "border border-[#9dff00]/50 bg-[#9dff00]/10 text-[#9dff00]"
          : "border border-transparent bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
        }`}
    >
      <div className="flex items-center gap-3">
        <MapPin className={`h-4 w-4 shrink-0 ${selected ? "text-[#9dff00]" : "text-white/40"}`} />
        <span>{name}</span>
      </div>
      {selected && <ChevronRight className="h-4 w-4 text-[#9dff00]" />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Result Card (SRP)                                                  */
/* ------------------------------------------------------------------ */

function ResultCard({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 sm:px-5 sm:py-4">
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="mt-0.5 text-xs text-white/50">{subtitle}</p>
      </div>
      {badge && (
        <span className="rounded-full bg-[#9dff00]/15 px-3 py-1 text-xs font-semibold text-[#9dff00]">
          {badge}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Buscador Page                                                      */
/* ------------------------------------------------------------------ */

export default function BuscadorPage() {
  const [selectedComuna, setSelectedComuna] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<MatchmakingResponse | null>(null);

  const filteredComunas = useMemo(() => {
    if (!searchQuery.trim()) return COMUNAS_SANTIAGO;
    const query = searchQuery.toLowerCase();
    return COMUNAS_SANTIAGO.filter((c) => c.toLowerCase().includes(query));
  }, [searchQuery]);

  const handleSearch = async (comuna: string) => {
    setSelectedComuna(comuna);
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({ commune: comuna });
      const response = await fetch(`/api/matchmaking?${params.toString()}`);
      if (!response.ok) {
        await throwApiError(response, "No se pudo buscar.");
      }
      const payload = (await response.json()) as MatchmakingResponse;
      setData(payload);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError("Error al buscar. Intenta de nuevo.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col px-5 py-4 sm:px-8">
          <div className="mx-auto w-full max-w-4xl">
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
                  Buscador Personalizado
                </h1>
                <p className="text-xs text-white/50 sm:text-sm">
                  Busca tu tipo de partido por comuna
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              {/* Left: Comuna List */}
              <section className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5">
                  <Search className="h-4 w-4 text-white/40" />
                  <input
                    type="text"
                    placeholder="Buscar comuna..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  />
                </div>

                <div className="flex max-h-[50vh] flex-col gap-1.5 overflow-y-auto pr-1 sm:max-h-[60vh]">
                  {filteredComunas.map((comuna) => (
                    <ComunaItem
                      key={comuna}
                      name={comuna}
                      selected={selectedComuna === comuna}
                      onClick={() => handleSearch(comuna)}
                    />
                  ))}
                  {filteredComunas.length === 0 && (
                    <p className="py-6 text-center text-sm text-white/40">
                      No se encontraron comunas
                    </p>
                  )}
                </div>
              </section>

              {/* Right: Results */}
              <section className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
                <h2 className="mb-4 font-[var(--font-koho)] text-lg font-semibold text-white">
                  {selectedComuna
                    ? `Resultados en ${selectedComuna}`
                    : "Selecciona una comuna"}
                </h2>

                {loading && (
                  <div className="flex items-center justify-center py-12">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#9dff00]/30 border-t-[#9dff00]" />
                  </div>
                )}

                {error && (
                  <div className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {!loading && !error && data && (
                  <div className="flex flex-col gap-4">
                    {/* Players */}
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-[#ffe100]">
                        Jugadores ({data.profiles.length})
                      </h3>
                      {data.profiles.length > 0 ? (
                        <div className="flex flex-col gap-2">
                          {data.profiles.map((p) => (
                            <ResultCard
                              key={p.id}
                              title={p.displayName || "Jugador"}
                              subtitle={`Nivel ${p.level ?? "—"} · Edad ${p.age ?? "—"}`}
                              badge={p.commune || undefined}
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-white/40">Sin jugadores</p>
                      )}
                    </div>

                    {/* Teams */}
                    <div>
                      <h3 className="mb-2 text-sm font-semibold text-[#9dff00]">
                        Equipos ({data.teams.length})
                      </h3>
                      {data.teams.length > 0 ? (
                        <div className="flex flex-col gap-2">
                          {data.teams.map((t) => (
                            <ResultCard
                              key={t.id}
                              title={t.name}
                              subtitle={`${t.members?.length ?? 0} miembros`}
                              badge={t.commune || undefined}
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-white/40">Sin equipos</p>
                      )}
                    </div>
                  </div>
                )}

                {!loading && !error && !data && (
                  <div className="flex flex-col items-center gap-3 py-12 text-center">
                    <MapPin className="h-12 w-12 text-white/15" />
                    <p className="text-sm text-white/40">
                      Selecciona una comuna para ver jugadores y equipos disponibles
                    </p>
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
