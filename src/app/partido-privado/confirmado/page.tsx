"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import PrivateMatchShell from "@/components/mvp/PrivateMatchShell";
import { ApiClientError, throwApiError } from "@/lib/client-api";

type Invite = {
  id: string;
  invitedTeamId: string;
  status: "PENDING" | "CONFIRMED" | "REJECTED";
};

type Team = {
  id: string;
  name: string;
};

function PartidoConfirmadoContent() {
  const searchParams = useSearchParams();
  const inviteId = searchParams.get("inviteId");
  const [invite, setInvite] = useState<Invite | null>(null);
  const [team, setTeam] = useState<Team | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  useEffect(() => {
    const loadInvite = async () => {
      if (!inviteId) return;
      try {
        setErrorCode(null);
        const response = await fetch(`/api/private-matches/invites/${inviteId}`);
        if (!response.ok) {
          await throwApiError(response, "No se pudo cargar la invitación.");
        }
        const data = (await response.json()) as Invite;
        setInvite(data);

        const teamResponse = await fetch(`/api/teams/${data.invitedTeamId}`);
        if (teamResponse.ok) {
          const teamData = (await teamResponse.json()) as Team;
          setTeam(teamData);
        }
      } catch (err) {
        if (err instanceof ApiClientError) {
          setError(err.message);
          setErrorCode(err.code);
        } else {
          setError(err instanceof Error ? err.message : "Error inesperado");
        }
      }
    };

    loadInvite();
  }, [inviteId]);

  return (
    <PrivateMatchShell
      heading="¡Invita al equipo con el que quieres enfrentarte!"
      footer={
        <>
          <Link
            href="/menu"
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            MENÚ
          </Link>
          <Link
            href={
              inviteId
                ? `/partido-privado/pago?inviteId=${inviteId}`
                : "/partido-privado/pago"
            }
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            SIGUIENTE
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
              <span className="text-2xl font-semibold text-[#9dff00]">87</span>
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
          <div className="relative mx-auto flex w-full max-w-xs items-center justify-center rounded-full px-6 py-4 text-lg font-bold text-black shadow-[0px_4px_12px_rgba(0,0,0,0.35)]">
            <span className="absolute inset-0 overflow-hidden rounded-full">
              <Image
                src="/assets/mvp/partido-privado/button-texture.png"
                alt=""
                fill
                sizes="320px"
                className="h-full w-full object-cover opacity-80"
              />
            </span>
            <span className="relative">PARTIDO CONFIRMADO</span>
          </div>
          <p className="mt-4 text-sm text-white/80">
            Ya puedes avanzar para elegir tu horario y canchas disponibles.
          </p>
          {invite?.status && invite.status !== "CONFIRMED" ? (
            <p className="mt-3 text-xs text-white/60">
              Estado actual: {invite.status}
            </p>
          ) : null}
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

export default function PartidoConfirmadoPage() {
  return (
    <Suspense fallback={null}>
      <PartidoConfirmadoContent />
    </Suspense>
  );
}
