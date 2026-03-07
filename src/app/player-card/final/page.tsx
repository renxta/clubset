"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import ActionButton from "@/components/player-card/ActionButton";
import { getStoredUserId } from "@/lib/player-card";
import { getPlayerCardTheme, getSkillColor } from "@/lib/player-card-theme";

const imgCartaEjemplo1 = "/assets/mvp/menu-bg.png";
const imgFrame29070 = "/assets/mvp/partido-privado/button-texture.png";
const imgFrame29092 = "/assets/mvp/partido-privado/button-texture.png";
const imgImagen1 = "/assets/mvp/player-card.png";

const StatPill = ({ label, tone }: { label: string; tone: string }) => (
  <div className="relative flex h-7 items-center justify-center rounded-full px-5 sm:h-8 sm:px-6">
    <Image alt="" className="absolute inset-0 h-full w-full rounded-full" src={imgFrame29092} fill sizes="220px" />
    <span className="relative text-[11px] font-semibold text-white sm:text-[13px]" style={{ color: tone }}>
      {label}
    </span>
  </div>
);

export default function PlayerCardFinalPage() {
  const [nickname, setNickname] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardNickname") || "" : "")
  );
  const [photo, setPhoto] = useState<string | null>(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardPhoto") : null)
  );
  const [position, setPosition] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardPosition") || "MC" : "MC")
  );
  const [skills, setSkills] = useState<string[]>(() => {
    if (typeof window === "undefined") return ["SALTO", "CENTROS", "CONTROL"];
    const savedSkills = window.localStorage.getItem("playerCardSkills");
    if (!savedSkills) return ["SALTO", "CENTROS", "CONTROL"];
    try {
      const parsed = JSON.parse(savedSkills) as string[];
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed.slice(0, 3)
        : ["SALTO", "CENTROS", "CONTROL"];
    } catch {
      return ["SALTO", "CENTROS", "CONTROL"];
    }
  });

  useEffect(() => {
    const userId = getStoredUserId();
    if (userId) {
      fetch(`/api/profile/${userId}`)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) => {
          if (!data) return;
          if (data.displayName) setNickname(data.displayName);
          if (data.avatarUrl) setPhoto(data.avatarUrl);
          if (data.position) setPosition(data.position);
          if (Array.isArray(data.skills) && data.skills.length > 0) {
            setSkills(data.skills.slice(0, 3));
          }
        })
        .catch(() => null);
    }
  }, []);

  const theme = getPlayerCardTheme(position);
  const dynamicCardStyle = {
    background: `linear-gradient(180deg, ${theme.primary} 0%, ${theme.secondary} 68%, #0b0b0b 100%)`,
    boxShadow: `0px 0px 30px ${theme.glow}, 10px 10px 13.5px rgba(0,0,0,0.25)`,
    ["--card-glow-color" as string]: theme.glow,
  } as CSSProperties;

  return (
    <div className="flex flex-col items-center gap-8 text-center sm:gap-10">
      <h1 className="font-[var(--font-koho)] text-[clamp(20px,4vw,30px)] font-semibold tracking-[0.3px] text-white drop-shadow-[0px_0px_8px_rgba(255,225,0,0.25)]">
        ¡Tu tarjeta de jugador está lista!
      </h1>

      <div className="relative w-full max-w-[min(92vw,476px)]">
        <div className="relative aspect-[476/648] w-full overflow-hidden rounded-[30px] shadow-[10px_10px_13.5px_rgba(0,0,0,0.25)]">
          <div className="player-card-glow absolute inset-0 rounded-[30px]" style={dynamicCardStyle} />
          <div className="absolute inset-0 rounded-[30px] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_55%)]" />
          <Image
            alt=""
            className="absolute inset-0 h-full w-full rounded-[30px] object-cover opacity-15"
            src={imgCartaEjemplo1}
            fill
            sizes="(max-width: 768px) 88vw, 476px"
          />
          <div className="absolute inset-0 rounded-[30px] bg-gradient-to-b from-transparent to-black/70" />

          <span className="absolute right-[5%] top-[3%] text-[clamp(10px,2vw,12px)] text-white/70">
            Clubest Player Card #143543
          </span>
          <span className="absolute left-[5%] top-[3%] font-[var(--font-koho)] text-[clamp(56px,12vw,96px)] text-black/80">
            {position || "MC"}
          </span>

          <div className="absolute left-1/2 top-[17%] flex h-[46%] w-[68%] -translate-x-1/2 items-center justify-center">
            <Image
              alt="Jugador"
              className="h-full w-full object-contain drop-shadow-[0px_0px_24px_rgba(0,0,0,0.55)]"
              src={photo || imgImagen1}
              width={324}
              height={298}
              unoptimized={Boolean(photo)}
            />
          </div>

          <div className="absolute left-1/2 top-[59%] flex w-[52%] -translate-x-1/2 items-center justify-center rounded-full px-4 py-2">
            <Image
              alt=""
              className="absolute inset-0 h-full w-full rounded-full"
              src={imgFrame29070}
              fill
              sizes="240px"
            />
            <span className="relative w-full text-center text-[clamp(11px,2.2vw,13px)] font-semibold uppercase tracking-[1px] text-white">
              {nickname || "APODO"}
            </span>
          </div>

          <div className="absolute left-1/2 top-[69%] flex -translate-x-1/2 flex-col items-center gap-2 sm:top-[69.5%]">
            {skills.map((skill) => (
              <StatPill
                key={skill}
                label={skill}
                tone={getSkillColor(skill)}
              />
            ))}
          </div>

          <span className="absolute bottom-[4%] right-[5%] font-[var(--font-koho)] text-[clamp(36px,8vw,60px)] text-white">
            #65
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <ActionButton href="/player-card/general" label="Anterior" variant="ghost" />
        <ActionButton href="/menu" label="Menú" variant="ghost" />
      </div>
    </div>
  );
}
