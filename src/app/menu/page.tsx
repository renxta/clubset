"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Search,
  Users,
  Swords,
  Trophy,
  Settings,
  MessageSquare,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Menu Card (SRP — single visual card component)                     */
/* ------------------------------------------------------------------ */

type MenuCardProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
  description: string;
  glowColor?: string;
};

function MenuCard({
  href,
  icon,
  label,
  description,
  glowColor = "rgba(255,225,0,0.4)",
}: MenuCardProps) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-sm transition hover:border-[#9dff00]/40 hover:bg-black/40 hover:scale-[1.01] sm:px-6 sm:py-5"
      style={{
        boxShadow: `inset 0 0 0 0 ${glowColor}`,
        transition: "box-shadow 300ms, transform 200ms, border-color 200ms",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `inset 0 0 20px ${glowColor}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `inset 0 0 0 0 ${glowColor}`;
      }}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white/80 group-hover:text-[#9dff00] sm:h-14 sm:w-14">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-white sm:text-base">{label}</p>
        <p className="mt-0.5 text-xs text-white/50 sm:text-sm">{description}</p>
      </div>
      <ChevronRight className="h-5 w-5 text-white/30 transition group-hover:text-[#9dff00] group-hover:translate-x-1" />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  Featured Action Button (SRP — large CTA buttons)                   */
/* ------------------------------------------------------------------ */

function FeaturedAction({
  href,
  label,
  glowColor,
  textColor,
}: {
  href: string;
  label: string;
  glowColor: string;
  textColor: string;
}) {
  return (
    <Link
      href={href}
      className="w-full rounded-full bg-black/50 px-6 py-4 text-center font-[var(--font-koho)] text-[clamp(16px,3vw,24px)] font-semibold transition hover:scale-[1.02] hover:bg-black/60 sm:py-5"
      style={{
        color: textColor,
        boxShadow: `0px 0px 30px ${glowColor}`,
      }}
    >
      {label}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  Menu Page                                                          */
/* ------------------------------------------------------------------ */

export default function MenuPage() {
  const [googleWelcome, setGoogleWelcome] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    const googleDisplayName = params.get("googleDisplayName");
    const googleUserId = params.get("googleUserId");

    if (!googleDisplayName && !googleUserId) return null;

    return googleDisplayName
      ? `¡Bienvenido, ${googleDisplayName}! Sesión iniciada con Google.`
      : "¡Sesión iniciada con Google correctamente!";
  });

  const [hasPlayerCard] = useState(() => {
    if (typeof window === "undefined") return false;
    const savedPhoto = window.localStorage.getItem("playerCardPhoto");
    const savedNickname = window.localStorage.getItem("playerCardNickname");
    const savedPosition = window.localStorage.getItem("playerCardPosition");
    return Boolean(savedPhoto || savedNickname || savedPosition);
  });

  useEffect(() => {
    const onboardingRequired =
      window.localStorage.getItem("playerCardOnboardingRequired") === "1";
    const hasPhoto = Boolean(window.localStorage.getItem("playerCardPhoto"));

    if (onboardingRequired && !hasPhoto) {
      window.location.href = "/player-card/photo";
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const googleUserId = params.get("googleUserId");
    const googleDisplayName = params.get("googleDisplayName");

    if (!googleUserId && !googleDisplayName) return;

    if (googleUserId) {
      window.localStorage.setItem("userId", googleUserId);
    }
    if (googleDisplayName) {
      window.localStorage.setItem("playerCardNickname", googleDisplayName);
    }

    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    window.history.replaceState({}, "", cleanUrl);
  }, []);

  useEffect(() => {
    if (!googleWelcome) return;
    const timeout = window.setTimeout(() => setGoogleWelcome(null), 4500);
    return () => window.clearTimeout(timeout);
  }, [googleWelcome]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
<div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <PageHeader />
            <div className="flex items-center gap-3">
              <Link
                href="/player-card/final"
                className="group flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 transition hover:border-[#9dff00]/40"
              >
                <Image
                  src="/assets/mvp/player-card.png"
                  alt="Player card"
                  width={40}
                  height={52}
                  className="h-13 w-10 rounded-lg object-cover"
                />
                <span className="text-xs font-semibold text-white/70 group-hover:text-[#9dff00]">
                  #65
                </span>
              </Link>
              <Link
                href="/settings"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#9dff00]/40 hover:text-[#9dff00]"
              >
                <Settings className="h-5 w-5" />
              </Link>
            </div>
          </header>
        </div>

        {/* Google Welcome Toast */}
        {googleWelcome && (
          <div className="mx-5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-center text-xs font-medium text-emerald-200 sm:mx-8 sm:text-sm">
            {googleWelcome}
          </div>
        )}

        {/* Main Content */}
        <div className="flex flex-1 flex-col items-center px-5 py-6 sm:px-8 sm:py-8">
          <div className="w-full max-w-4xl">
            {/* Featured Actions */}
            <section className="flex flex-col gap-4 sm:flex-row sm:gap-5">
              <FeaturedAction
                href="/amistoso/buscar"
                label="BUSCAR PARTIDO"
                glowColor="rgba(255,225,0,0.5)"
                textColor="#ffe100"
              />
              <FeaturedAction
                href="/amistoso/crear"
                label="CREAR PARTIDO"
                glowColor="rgba(157,255,0,0.5)"
                textColor="#9dff00"
              />
            </section>

            {/* Menu Grid */}
            <section className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 stagger-children">
              <MenuCard
                href="/canchas"
                icon={<MapPin className="h-6 w-6" />}
                label="Canchas Cercanas"
                description="Encuentra canchas disponibles en tu zona"
                glowColor="rgba(255,225,0,0.3)"
              />
              <MenuCard
                href="/equipos/registro"
                icon={<Users className="h-6 w-6" />}
                label="Equipos"
                description="Crea o únete a un equipo"
                glowColor="rgba(157,255,0,0.3)"
              />
              <MenuCard
                href="/partido-privado"
                icon={<Swords className="h-6 w-6" />}
                label="Partido Privado"
                description="Reta a otro equipo a un partido privado"
                glowColor="rgba(255,89,0,0.3)"
              />
              <MenuCard
                href="/temporadas"
                icon={<Trophy className="h-6 w-6" />}
                label="Temporadas"
                description="Consulta las temporadas y clasificaciones"
                glowColor="rgba(255,89,0,0.3)"
              />
              <MenuCard
                href={hasPlayerCard ? "/player-card/final" : "/player-card"}
                icon={<Search className="h-6 w-6" />}
                label="Player Card"
                description="Crea o edita tu tarjeta de jugador"
                glowColor="rgba(139,3,77,0.3)"
              />
              <MenuCard
                href="/comentarios"
                icon={<MessageSquare className="h-6 w-6" />}
                label="Comentarios"
                description="Noticias y comentarios de la comunidad"
                glowColor="rgba(157,255,0,0.2)"
              />
            </section>

            {/* News Ticker */}
            <Link
              href="/comentarios"
              className="mt-6 flex w-full items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(90deg,_rgba(139,3,77,0.7),_rgba(37,1,20,0.85))] px-6 py-3 text-xs text-white/80 shadow-[0px_1px_12px_rgba(157,255,0,0.25)] transition hover:shadow-[0px_1px_18px_rgba(157,255,0,0.4)] sm:text-sm"
            >
              <span className="truncate">
                📢 AVISO: Bluelock FC toma la delantera en la fase final de grupos
              </span>
            </Link>
          </div>
        </div>

        {/* Sponsors Footer */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
