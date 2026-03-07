"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import PrivateMatchShell from "@/components/mvp/PrivateMatchShell";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type Team = {
  id: string;
  name: string;
};

type Invite = {
  id: string;
  invitedTeamId: string;
  status: "PENDING" | "CONFIRMED" | "REJECTED";
  expiresAt: string;
};

function InvitarEquipoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const teamId = searchParams.get("teamId");
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  useEffect(() => {
    const loadTeam = async () => {
      if (!teamId) {
        setError("Debes seleccionar un equipo.");
        setLoading(false);
        return;
      }
      try {
        setErrorCode(null);
        const response = await fetch(`/api/teams/${teamId}`);
        if (!response.ok) {
          await throwApiError(response, "No se pudo cargar el equipo.");
        }
        const data = (await response.json()) as Team;
        setTeam(data);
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

    loadTeam();
  }, [teamId]);

  const handleInvite = async () => {
    if (!teamId) return;
    setSending(true);
    setError(null);
    setErrorCode(null);
    try {
      const response = await fetch("/api/private-matches/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitedTeamId: teamId }),
      });

      if (!response.ok) {
        await throwApiError(response, "No se pudo enviar la invitación.");
      }

      const invite = (await response.json()) as Invite;
      router.push(`/partido-privado/esperando?inviteId=${invite.id}`);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError(err instanceof Error ? err.message : "Error inesperado");
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <PrivateMatchShell
      heading="¡Invita al equipo con el que quieres enfrentarte!"
      footer={
        <>
          <Link
            href="/partido-privado"
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            ANTERIOR
          </Link>
          <Link
            href="/menu"
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            MENÚ
          </Link>
        </>
      }
    >
      <div className="grid gap-6">
        <div className="rounded-[24px] border border-black/70 bg-black/40 p-4">
          <div className="grid gap-4 md:grid-cols-[minmax(120px,180px)_1fr] md:items-center">
            <div className="flex flex-col items-center gap-3 text-center">
              <Image
                src="/assets/mvp/partido-privado/team-logo.png"
                alt={team?.name || "Equipo"}
                width={140}
                height={140}
                className="h-[clamp(108px,20vw,140px)] w-auto object-contain"
              />
              <span className="text-2xl font-semibold text-[#9dff00]">
                87
              </span>
              <span className="text-xs text-white/70">
                {team?.name || "Equipo"}
              </span>
            </div>
            <div className="overflow-hidden rounded-[18px] border border-black/60">
              <Image
                src="/assets/mvp/partido-privado/field-lineup.png"
                alt="Alineación"
                width={960}
                height={540}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-black/70 bg-black/40 p-6 text-center">
          <button
            type="button"
            onClick={handleInvite}
            disabled={sending || loading || !teamId}
            className="relative mx-auto flex w-full max-w-xs items-center justify-center rounded-full px-6 py-4 text-lg font-bold text-white shadow-[0px_4px_12px_rgba(0,0,0,0.35)] disabled:opacity-60"
          >
            <span className="absolute inset-0 overflow-hidden rounded-full">
              <Image
                src="/assets/mvp/partido-privado/button-texture.png"
                alt=""
                fill
                sizes="320px"
                className="h-full w-full object-cover opacity-80"
              />
            </span>
            <span className="relative">
              {sending ? "ENVIANDO..." : "INVITAR EQUIPO"}
            </span>
          </button>
          <p className="mt-4 text-sm text-white/80">
            Cuando este equipo acepte tu invitación, podrás elegir el horario y las
            canchas disponibles.
          </p>
          {error ? (
            <div className="mt-3 text-sm text-red-400">
              <p>{error}</p>
              {errorCode ? <p className="mt-1 text-xs text-red-300/90">Código: {errorCode}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </PrivateMatchShell>
  );
}

export default function InvitarEquipoPage() {
  return (
    <Suspense fallback={null}>
      <InvitarEquipoContent />
    </Suspense>
  );
}
