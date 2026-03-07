"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";

/* ------------------------------------------------------------------ */
/*  Assets                                                             */
/* ------------------------------------------------------------------ */

const imgBgTexture = "/assets/mvp/menu-bg.png";
const imgCardBg = "/assets/mvp/login/login-bg-3.png";
const imgButtonTexture = "/assets/mvp/partido-privado/button-texture.png";
const imgPlayerCard = "/assets/mvp/player-card.png";

/* ------------------------------------------------------------------ */
/*  Category Tab (SRP — one visual tab component)                      */
/* ------------------------------------------------------------------ */

type CategoryTabProps = {
  label: string;
  bgColor: string;
  glowColor?: string;
};

function CategoryTab({ label, bgColor, glowColor }: CategoryTabProps) {
  return (
    <div
      className="relative flex h-[clamp(38px,8vw,60px)] w-[clamp(92px,28vw,160px)] items-center justify-center rounded-[20px]"
      style={{
        boxShadow: glowColor
          ? `0px 0px 22px ${glowColor}`
          : undefined,
      }}
    >
      <span className="absolute inset-0 overflow-hidden rounded-[20px]">
        <Image
          alt=""
          className="h-full w-full object-cover"
          src={imgButtonTexture}
          fill
          sizes="168px"
        />
        <span
          className="absolute inset-0 rounded-[20px]"
          style={{ backgroundColor: bgColor }}
        />
      </span>
      <span className="relative font-[var(--font-koho)] text-[clamp(10px,2.2vw,18px)] font-semibold text-black">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stat Box (SRP — one stat number with glow)                         */
/* ------------------------------------------------------------------ */

type StatBoxProps = {
  value: string;
  glowColor: string;
  textColor: string;
};

function StatBox({ value, glowColor, textColor }: StatBoxProps) {
  return (
    <div
      className="flex h-[clamp(54px,10vw,80px)] w-[clamp(54px,10vw,80px)] items-center justify-center rounded-lg bg-black"
      style={{ boxShadow: `0px 0px 26px ${glowColor}` }}
    >
      <span
        className="font-[var(--font-koho)] text-[clamp(24px,5vw,40px)] font-semibold"
        style={{ color: textColor }}
      >
        {value}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stats Page                                                         */
/* ------------------------------------------------------------------ */

export default function PlayerCardStatsPage() {
  const [nickname] = useState(
    () =>
      typeof window !== "undefined"
        ? window.localStorage.getItem("playerCardNickname") || "JuanitoPerez123"
        : "JuanitoPerez123"
  );
  const [photo] = useState<string | null>(
    () =>
      typeof window !== "undefined"
        ? window.localStorage.getItem("playerCardPhoto")
        : null
  );

  return (
    <PlayerCardPanel className="px-4 py-8 sm:px-12 sm:py-10">
      <div className="flex flex-col items-center gap-5 text-center sm:gap-6">
        {/* Title */}
        <h1 className="font-[var(--font-koho)] text-[clamp(20px,4vw,30px)] font-semibold tracking-[0.3px] text-white">
          Rellena la información
        </h1>

        {/* Player Card */}
        <div className="relative w-full max-w-[min(92vw,615px)]">
          <div className="relative aspect-[615/665] w-full overflow-hidden rounded-[20px] shadow-[10px_10px_13.5px_rgba(0,0,0,0.25)]">
            {/* Background Layers */}
            <div aria-hidden="true" className="absolute inset-0 rounded-[20px]">
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-b from-[#8b034d] to-[#250114]" />
              <Image
                alt=""
                className="absolute inset-0 h-full w-full rounded-[20px] object-cover opacity-20"
                src={imgBgTexture}
                fill
                sizes="(max-width: 768px) 92vw, 615px"
              />
              <Image
                alt=""
                className="absolute inset-0 h-full w-full rounded-[20px] object-cover opacity-20"
                src={imgCardBg}
                fill
                sizes="(max-width: 768px) 92vw, 615px"
              />
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-b from-transparent to-black/70" />
            </div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 z-[1] rounded-[20px] bg-black/70" />

            {/* Player Photo */}
            <div className="absolute right-[5%] top-[2.5%] z-[2] flex w-[36%] items-start justify-center p-[2%] shadow-[0px_0px_27px_rgba(255,225,0,0.4)]">
              <div className="relative aspect-[1/1.2] w-full overflow-hidden">
                <Image
                  alt="Jugador"
                  className="absolute inset-0 h-full w-full object-cover"
                  src={photo || imgPlayerCard}
                  fill
                  sizes="220px"
                  unoptimized={Boolean(photo)}
                />
              </div>
            </div>

            {/* Score Badge */}
            <div className="absolute left-[8%] top-[15%] z-[2] flex items-center justify-center">
              <div
                className="flex h-[clamp(52px,10vw,80px)] w-[clamp(52px,10vw,80px)] items-center justify-center rounded-lg bg-black"
                style={{
                  boxShadow: "0px 0px 26px rgba(255,255,255,0.8)",
                }}
              >
                <span className="font-[var(--font-koho)] text-[clamp(24px,5vw,40px)] font-semibold text-white">
                  65
                </span>
              </div>
            </div>

            {/* Username Pill */}
            <div className="absolute left-1/2 top-[38%] z-[2] flex w-[48%] -translate-x-1/2 items-center justify-center rounded-[20px] px-4 py-2">
              <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                <Image
                  alt=""
                  className="h-full w-full object-cover"
                  src={imgButtonTexture}
                  fill
                  sizes="190px"
                />
                <span className="absolute inset-0 rounded-[20px] bg-[linear-gradient(90deg,_rgba(255,225,0,0)_1%,_rgba(255,225,0,0.8)_100%)]" />
              </span>
              <span className="relative font-[var(--font-koho)] text-[clamp(12px,2.2vw,18px)] font-semibold text-white drop-shadow-[0px_2px_0.6px_rgba(0,0,0,0.28)]">
                {nickname}
              </span>
            </div>

            {/* Category Tabs */}
            <div className="absolute left-1/2 top-[48%] z-[2] flex w-[94%] -translate-x-1/2 items-center justify-center gap-[clamp(4px,1.5vw,12px)]">
              <CategoryTab
                label="GENERAL"
                bgColor="rgba(255,225,0,0.56)"
                glowColor="rgba(255,225,0,0.5)"
              />
              <CategoryTab
                label="HABILIDAD:"
                bgColor="rgba(157,255,0,0.46)"
                glowColor="rgba(157,255,0,0.4)"
              />
              <CategoryTab
                label="POSICIÓN:"
                bgColor="rgba(0,170,255,0.36)"
              />
            </div>

            {/* Explanatory Text */}
            <div className="absolute bottom-[22%] left-1/2 z-[2] w-[85%] -translate-x-1/2 text-center">
              <p className="font-[var(--font-koho)] text-[clamp(11px,2vw,16px)] font-semibold leading-relaxed text-white/90 drop-shadow-[0px_0px_3px_rgba(0,0,0,0.8)]">
                Este número es tu estadística inicial como jugador, crecerá
                mediante más data de partidos puedas registrar en tus partidos
                Clubest y se alineará a tu equipo, mostrando tu progreso y
                transparencia en tus habilidades a lo largo de temporadas.
              </p>
            </div>

            {/* Stat Boxes Row */}
            <div className="absolute bottom-[8%] left-1/2 z-[2] flex -translate-x-1/2 items-center gap-[clamp(8px,2vw,16px)]">
              <StatBox
                value="65"
                glowColor="rgba(255,255,255,0.8)"
                textColor="#ffffff"
              />
              <ArrowRight className="h-5 w-5 text-white/70" />
              <StatBox
                value="65"
                glowColor="rgba(255,255,255,0.8)"
                textColor="#ffffff"
              />
              <ArrowRight className="h-5 w-5 text-white/70" />
              <StatBox
                value="70"
                glowColor="rgba(255,225,0,0.8)"
                textColor="#ffe100"
              />
              <ArrowRight className="h-5 w-5 text-white/70" />
              <StatBox
                value="80"
                glowColor="rgba(157,255,0,0.8)"
                textColor="#9dff00"
              />
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionButton
            href="/player-card/general"
            label="Anterior"
            variant="ghost"
          />
          <ActionButton href="/menu" label="Menú" />
        </div>
      </div>
    </PlayerCardPanel>
  );
}
