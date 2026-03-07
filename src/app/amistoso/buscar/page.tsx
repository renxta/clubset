"use client";

import { useEffect, useState } from "react";
import { MvpButton, MvpField, MvpPanel, MvpShell } from "@/components/mvp/Shell";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type Match = {
  id: string;
  title: string;
  scheduledAt: string;
  location?: string | null;
  commune?: string | null;
};

export default function BuscarPartidoPage() {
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
    <MvpShell
      title="Amistoso / Buscar partido"
      subtitle="Encuentra partidos disponibles en la plataforma."
    >
      <MvpPanel title="Filtros" description="Filtra por comuna si lo necesitas.">
        <div className="grid gap-4 md:grid-cols-2">
          <MvpField
            label="Comuna"
            name="commune"
            placeholder="Ej: Ñuñoa"
            value={commune}
            onChange={setCommune}
          />
          <div className="flex items-end">
            <MvpButton
              label={loading ? "Cargando..." : "Buscar"}
              onClick={() => loadMatches(commune)}
            />
          </div>
        </div>
        {error ? (
          <div className="mt-3 text-sm text-red-400">
            <p>{error}</p>
            {errorCode ? <p className="mt-1 text-xs text-red-300/90">Código: {errorCode}</p> : null}
          </div>
        ) : null}
      </MvpPanel>

      <MvpPanel title="Partidos" description="Listado actualizado según la agenda.">
        {matches.length ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {matches.map((match) => (
              <li
                key={match.id}
                className="rounded-xl border border-white/10 bg-black/30 p-4"
              >
                <p className="text-base font-semibold text-white">{match.title}</p>
                <p className="text-sm text-white/70">
                  {new Date(match.scheduledAt).toLocaleString("es-CL")}
                </p>
                <p className="mt-2 text-sm text-white/70">
                  {match.location || "Ubicación por definir"}
                </p>
                <p className="text-xs text-white/60">
                  {match.commune || "Comuna por definir"}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-white/60">Sin partidos registrados.</p>
        )}
      </MvpPanel>
    </MvpShell>
  );
}
