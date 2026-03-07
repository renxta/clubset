"use client";

import { useState } from "react";
import { MvpButton, MvpField, MvpPanel, MvpShell } from "@/components/mvp/Shell";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type CreatedMatch = {
  id: string;
  title: string;
  scheduledAt: string;
  commune?: string | null;
  location?: string | null;
};

export default function CrearClubestPage() {
  const [title, setTitle] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [location, setLocation] = useState("");
  const [commune, setCommune] = useState("");
  const [createdById, setCreatedById] = useState("");
  const [teamIds, setTeamIds] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [result, setResult] = useState<CreatedMatch | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setErrorCode(null);
    setResult(null);

    try {
      const response = await fetch("/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          scheduledAt,
          location: location || null,
          commune: commune || null,
          createdById,
          teamIds: teamIds
            .split(",")
            .map((value) => value.trim())
            .filter(Boolean),
        }),
      });

      if (!response.ok) {
        await throwApiError(response, "No se pudo crear el partido.");
      }

      const created = (await response.json()) as CreatedMatch;
      setResult(created);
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

  return (
    <MvpShell
      title="Partido Clubest"
      subtitle="Registra un partido Clubest y recibe beneficios."
    >
      <MvpPanel
        title="Formulario"
        description="Los campos título, fecha y creador son obligatorios."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <MvpField
            label="Título"
            name="title"
            placeholder="Ej: Clubest sábado"
            value={title}
            onChange={setTitle}
          />
          <MvpField
            label="Fecha y hora"
            name="scheduledAt"
            type="datetime-local"
            value={scheduledAt}
            onChange={setScheduledAt}
          />
          <MvpField
            label="Ubicación"
            name="location"
            placeholder="Ej: Cancha San Miguel"
            value={location}
            onChange={setLocation}
          />
          <MvpField
            label="Comuna"
            name="commune"
            placeholder="Ej: La Florida"
            value={commune}
            onChange={setCommune}
          />
          <MvpField
            label="ID creador"
            name="createdById"
            placeholder="ID del usuario"
            value={createdById}
            onChange={setCreatedById}
          />
          <MvpField
            label="IDs de equipos"
            name="teamIds"
            placeholder="teamId1, teamId2"
            value={teamIds}
            onChange={setTeamIds}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <MvpButton label={loading ? "Creando..." : "Crear partido"} onClick={handleSubmit} />
        </div>
        {error ? (
          <div className="mt-3 text-sm text-red-400">
            <p>{error}</p>
            {errorCode ? <p className="mt-1 text-xs text-red-300/90">Código: {errorCode}</p> : null}
          </div>
        ) : null}
        {result ? (
          <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 text-sm">
            <p className="text-white">Partido creado: {result.title}</p>
            <p className="text-white/70">
              {new Date(result.scheduledAt).toLocaleString("es-CL")}
            </p>
          </div>
        ) : null}
      </MvpPanel>
    </MvpShell>
  );
}
