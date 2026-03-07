"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Plus,
  UserPlus,
  Users,
  Shield,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

/* ------------------------------------------------------------------ */
/*  Types (ISP — only the fields each area needs)                      */
/* ------------------------------------------------------------------ */

type Team = {
  id: string;
  name: string;
  commune?: string | null;
  members?: Array<{ id: string }>;
};

type JoinRequest = {
  id: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  user: {
    id: string;
    email?: string | null;
    phone?: string | null;
    profile?: { displayName?: string | null } | null;
  };
};

/* ------------------------------------------------------------------ */
/*  Status helpers (SRP)                                               */
/* ------------------------------------------------------------------ */

const STATUS_STYLES: Record<JoinRequest["status"], string> = {
  APPROVED: "border-emerald-400/60 text-emerald-300",
  REJECTED: "border-red-400/60 text-red-300",
  PENDING: "border-amber-400/60 text-amber-300",
};

const STATUS_LABELS: Record<JoinRequest["status"], string> = {
  APPROVED: "Aprobada",
  REJECTED: "Rechazada",
  PENDING: "Pendiente",
};

/* ------------------------------------------------------------------ */
/*  Team Card  (SRP)                                                   */
/* ------------------------------------------------------------------ */

function TeamCard({
  team,
  onJoin,
  onViewRequests,
  joinDisabled,
  requestsDisabled,
}: {
  team: Team;
  onJoin: (id: string) => void;
  onViewRequests: (id: string) => void;
  joinDisabled: boolean;
  requestsDisabled: boolean;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-black/30 p-4 transition hover:border-white/20 sm:p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#9dff00]/10 text-[#9dff00]">
          <Users className="h-7 w-7" />
        </div>
        <div className="flex-1">
          <p className="text-base font-semibold text-white">{team.name}</p>
          <p className="mt-0.5 text-sm text-white/50">
            {team.commune || "Comuna por definir"}
          </p>
          <p className="mt-1 text-xs text-white/40">
            {team.members?.length ?? 0} miembros
          </p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onJoin(team.id)}
          disabled={joinDisabled}
          className="flex items-center gap-1.5 rounded-full border border-[#9dff00]/50 px-4 py-1.5 text-xs font-semibold text-[#9dff00] transition hover:bg-[#9dff00]/10 disabled:opacity-50"
        >
          <UserPlus className="h-3.5 w-3.5" />
          Solicitar ingreso
        </button>
        <button
          type="button"
          onClick={() => onViewRequests(team.id)}
          disabled={requestsDisabled}
          className="flex items-center gap-1.5 rounded-full border border-cyan-500/50 px-4 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/10 disabled:opacity-50"
        >
          <Shield className="h-3.5 w-3.5" />
          Ver solicitudes
        </button>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Request Item (SRP)                                                 */
/* ------------------------------------------------------------------ */

function RequestItem({
  request,
  onModerate,
  isLoading,
}: {
  request: JoinRequest;
  onModerate: (id: string, status: "APPROVED" | "REJECTED") => void;
  isLoading: boolean;
}) {
  const userName =
    request.user.profile?.displayName ||
    request.user.email ||
    request.user.phone ||
    request.user.id;

  return (
    <article className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{userName}</p>
          <p className="mt-0.5 text-xs text-white/40">
            {new Date(request.createdAt).toLocaleString("es-CL")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[request.status]}`}
          >
            {STATUS_LABELS[request.status]}
          </span>
          {request.status === "PENDING" && (
            <>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onModerate(request.id, "APPROVED")}
                className="flex items-center gap-1 rounded-full border border-emerald-500/50 px-3 py-1 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/10 disabled:opacity-50"
              >
                <CheckCircle className="h-3.5 w-3.5" />
                Aprobar
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => onModerate(request.id, "REJECTED")}
                className="flex items-center gap-1 rounded-full border border-red-500/50 px-3 py-1 text-xs font-semibold text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
              >
                <XCircle className="h-3.5 w-3.5" />
                Rechazar
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */

export default function RegistroEquipoPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [name, setName] = useState("");
  const [commune, setCommune] = useState("");
  const [manageTeamId, setManageTeamId] = useState("");
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [moderatingRequestId, setModeratingRequestId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  /* -- Data Loading (DIP — abstracts API calls) ---- */

  const loadTeams = async () => {
    try {
      const response = await fetch("/api/teams");
      if (!response.ok) await throwApiError(response, "No se pudieron cargar equipos.");
      setTeams((await response.json()) as Team[]);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Error inesperado");
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  /* -- Create Team ---- */

  const handleCreate = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, commune: commune || null }),
      });
      if (!response.ok) await throwApiError(response, "No se pudo crear el equipo.");
      setName("");
      setCommune("");
      setSuccess("Equipo creado correctamente.");
      await loadTeams();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  /* -- Join Request ---- */

  const handleJoinRequest = async (targetTeamId: string) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await fetch(`/api/teams/${targetTeamId}/requests`, { method: "POST" });
      if (!response.ok) await throwApiError(response, "No se pudo enviar la solicitud.");
      setSuccess("Solicitud enviada correctamente.");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  /* -- Load & Moderate Requests ---- */

  const loadRequests = async (targetTeamId: string) => {
    setLoadingRequests(true);
    setError(null);
    try {
      const response = await fetch(`/api/teams/${targetTeamId}/requests`);
      if (!response.ok) await throwApiError(response, "No se pudieron cargar las solicitudes.");
      setManageTeamId(targetTeamId);
      setRequests((await response.json()) as JoinRequest[]);
    } catch (err) {
      setRequests([]);
      setError(err instanceof ApiClientError ? err.message : "Error inesperado");
    } finally {
      setLoadingRequests(false);
    }
  };

  const moderateRequest = async (requestId: string, status: "APPROVED" | "REJECTED") => {
    if (!manageTeamId) return;
    setModeratingRequestId(requestId);
    setError(null);
    try {
      const response = await fetch(`/api/teams/${manageTeamId}/requests`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, status }),
      });
      if (!response.ok) await throwApiError(response, "No se pudo actualizar la solicitud.");
      setRequests((prev) =>
        prev.map((item) => (item.id === requestId ? { ...item, status } : item))
      );
      setSuccess(status === "APPROVED" ? "Solicitud aprobada." : "Solicitud rechazada.");
      await loadTeams();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Error inesperado");
    } finally {
      setModeratingRequestId(null);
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
          <div className="mx-auto w-full max-w-5xl">
            {/* Title */}
            <div className="mb-6 flex items-center gap-3">
              <Link
                href="/menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#9dff00]/40 hover:text-[#9dff00]"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <h1 className="text-[clamp(22px,4vw,30px)] font-semibold text-[#9dff00] drop-shadow-[0px_0px_10px_rgba(157,255,0,0.3)]">
                ¡Crea o entra a un equipo!
              </h1>
            </div>

            {/* Alerts */}
            {error && (
              <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                {success}
              </div>
            )}

            {/* Create + List grid */}
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              {/* Left: Create Team */}
              <section className="rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#ffe100]">
                  <Plus className="h-5 w-5" />
                  Crear equipo
                </h2>
                <p className="mt-1 text-xs text-white/50">Nombre obligatorio, comuna opcional.</p>

                <div className="mt-4 flex flex-col gap-3">
                  <label htmlFor="team-name" className="flex flex-col gap-1.5 text-sm text-white/80">
                    Nombre
                    <input
                      id="team-name"
                      placeholder="Ej: Clubest FC"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-lg border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#9dff00]/60"
                    />
                  </label>
                  <label htmlFor="team-commune" className="flex flex-col gap-1.5 text-sm text-white/80">
                    Comuna
                    <input
                      id="team-commune"
                      placeholder="Ej: Las Condes"
                      value={commune}
                      onChange={(e) => setCommune(e.target.value)}
                      className="rounded-lg border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#9dff00]/60"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleCreate}
                  disabled={loading || !name.trim()}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#9dff00]/60 bg-[linear-gradient(180deg,_rgba(70,90,0,0.8),_rgba(40,50,0,0.9))] px-6 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[0px_2px_8px_rgba(157,255,0,0.35)] transition hover:scale-[1.02] disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  {loading ? "Creando..." : "Crear equipo"}
                </button>
              </section>

              {/* Right: Team List */}
              <section className="rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#ffe100]">
                  <Users className="h-5 w-5" />
                  Equipos registrados
                </h2>
                <p className="mt-1 text-xs text-white/50">
                  {teams.length} equipos disponibles
                </p>

                {teams.length > 0 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {teams.map((team) => (
                      <TeamCard
                        key={team.id}
                        team={team}
                        onJoin={handleJoinRequest}
                        onViewRequests={loadRequests}
                        joinDisabled={loading}
                        requestsDisabled={loadingRequests}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-8 flex flex-col items-center gap-3 text-center">
                    <Users className="h-12 w-12 text-white/15" />
                    <p className="text-sm text-white/40">
                      No hay equipos registrados aún
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Requests Section */}
            {manageTeamId && (
              <section className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#ffe100]">
                  <Shield className="h-5 w-5" />
                  Solicitudes del equipo
                </h2>
                <div className="mt-4 flex flex-col gap-2">
                  {requests.length > 0 ? (
                    requests.map((request) => (
                      <RequestItem
                        key={request.id}
                        request={request}
                        onModerate={moderateRequest}
                        isLoading={moderatingRequestId === request.id}
                      />
                    ))
                  ) : (
                    <p className="text-sm text-white/40">Sin solicitudes.</p>
                  )}
                </div>
              </section>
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
