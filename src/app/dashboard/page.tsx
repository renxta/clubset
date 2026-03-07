"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MvpPanel, MvpShell } from "@/components/mvp/Shell";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type Metrics = {
  users: number;
  teams: number;
  matches: number;
};

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const response = await fetch("/api/admin/metrics");
        if (!response.ok) {
          const fallback =
            response.status === 401
              ? "Debes iniciar sesión para ver métricas."
              : response.status === 403
                ? "Esta sección es solo para administradores."
                : "No se pudieron cargar métricas.";
          await throwApiError(response, fallback);
        }
        const data = (await response.json()) as Metrics;
        setMetrics(data);
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message);
          setErrorCode(err.code);
        } else {
          setError(err instanceof Error ? err.message : "Error inesperado");
        }
      }
    };

    loadMetrics();
  }, []);

  return (
    <MvpShell title="Dashboard" subtitle="Resumen rápido del MVP.">
      <div className="flex justify-end">
        <Link
          href="/dashboard/error-catalog"
          className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 transition hover:border-[#9dff00]/60 hover:text-[#9dff00]"
        >
          Ver catálogo de errores
        </Link>
      </div>

      <MvpPanel
        title="Métricas"
        description="Datos obtenidos desde el backend."
      >
        {error ? (
          <div className="text-sm text-red-400">
            <p>{error}</p>
            {errorCode ? <p className="mt-1 text-xs text-red-300/90">Código: {errorCode}</p> : null}
          </div>
        ) : null}
        {metrics ? (
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm text-white/70">Usuarios</p>
              <p className="text-2xl font-semibold text-white">
                {metrics.users}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm text-white/70">Equipos</p>
              <p className="text-2xl font-semibold text-white">
                {metrics.teams}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm text-white/70">Partidos</p>
              <p className="text-2xl font-semibold text-white">
                {metrics.matches}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-white/60">Cargando métricas...</p>
        )}
      </MvpPanel>
    </MvpShell>
  );
}
