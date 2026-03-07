"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";
import { updatePlayerProfile } from "@/lib/player-card";

const imgRectangle155 = "/assets/mvp/menu-bg.png";
const imgRectangle488 = "/assets/mvp/login/login-bg-3.png";
const imgFrame29072 = "/assets/mvp/partido-privado/button-texture.png";
const imgImagen1 = "/assets/mvp/player-card.png";

const POSITIONS = [
  "ARQ",
  "LD",
  "DFC",
  "LI",
  "MC",
  "MCD",
  "MCO",
  "ED",
  "EI",
  "DC",
];

type Spot = {
  id: string;
  label: string;
  x: number;
  y: number;
};

const SPOTS: Spot[] = [
  { id: "ARQ", label: "ARQ", x: 50, y: 88 },
  { id: "DFC1", label: "DFC", x: 35, y: 72 },
  { id: "DFC2", label: "DFC", x: 65, y: 72 },
  { id: "LD", label: "LD", x: 85, y: 68 },
  { id: "LI", label: "LI", x: 15, y: 68 },
  { id: "MC", label: "MC", x: 50, y: 54 },
  { id: "MCD", label: "MCD", x: 50, y: 62 },
  { id: "MCO", label: "MCO", x: 50, y: 46 },
  { id: "ED", label: "ED", x: 75, y: 38 },
  { id: "EI", label: "EI", x: 25, y: 38 },
  { id: "DC", label: "DC", x: 50, y: 28 },
];

export default function PlayerCardPositionPage() {
  const [position, setPosition] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardPosition") || "MC" : "MC")
  );
  const [nickname] = useState(
    () =>
      (typeof window !== "undefined"
        ? window.localStorage.getItem("playerCardNickname") || "JuanitoPerez123"
        : "JuanitoPerez123")
  );
  const [photo] = useState<string | null>(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardPhoto") : null)
  );
  const selectedText = useMemo(
    () => (POSITIONS.includes(position) ? position : "MC"),
    [position]
  );

  const handlePick = (value: string) => {
    setPosition(value);
    window.localStorage.setItem("playerCardPosition", value);
    updatePlayerProfile({ position: value });
  };

  return (
    <PlayerCardPanel className="px-4 py-8 sm:px-12 sm:py-10">
      <div className="flex flex-col items-center gap-5 text-center sm:gap-6">
        <h1 className="font-[var(--font-koho)] text-[clamp(20px,4vw,28px)] font-semibold tracking-[0.3px] text-white">
          Rellena la información
        </h1>

        <div className="relative w-full max-w-[min(92vw,615px)]">
          <div className="relative aspect-[615/665] w-full overflow-hidden rounded-[20px] shadow-[10px_10px_13.5px_rgba(0,0,0,0.25)]">
            <div aria-hidden="true" className="absolute inset-0 rounded-[20px]">
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-b from-[#8b034d] to-[#250114]" />
              <Image
                alt=""
                className="absolute inset-0 h-full w-full rounded-[20px] object-cover opacity-20"
                src={imgRectangle155}
                fill
                sizes="(max-width: 768px) 92vw, 615px"
              />
              <Image
                alt=""
                className="absolute inset-0 h-full w-full rounded-[20px] object-cover opacity-20"
                src={imgRectangle488}
                fill
                sizes="(max-width: 768px) 92vw, 615px"
              />
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-b from-transparent to-black/60" />
            </div>

            <div className="absolute right-[5%] top-[2.5%] flex w-[38%] items-start justify-center p-[2%] shadow-[0px_0px_27.7px_rgba(255,225,0,0.52)]">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  alt="Jugador"
                  className="absolute inset-0 h-full w-full object-cover mix-blend-hard-light"
                  src={photo || imgImagen1}
                  fill
                  sizes="220px"
                  unoptimized={Boolean(photo)}
                />
              </div>
            </div>

            <div className="absolute left-[46%] top-[28.5%] flex h-[7%] w-[7%] items-center justify-center bg-black text-[clamp(14px,3vw,22px)] font-semibold text-white">
              65
            </div>

            <div className="absolute right-[8%] top-[36%] flex h-[5%] w-[30%] items-center justify-center rounded-[20px] shadow-[0px_0px_15.1px_rgba(255,225,0,0.8)]">
              <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                <Image alt="" className="h-full w-full object-cover" src={imgFrame29072} fill sizes="190px" />
              </span>
              <span className="relative font-[var(--font-koho)] text-[clamp(12px,2.2vw,18px)] text-white drop-shadow-[0px_2px_0.6px_rgba(0,0,0,0.28)]">
                {nickname}
              </span>
            </div>

            <div className="absolute left-1/2 top-[45.5%] flex w-[94%] -translate-x-1/2 items-center justify-center gap-[clamp(6px,1.8vw,16px)]">
              <div className="relative flex h-[clamp(38px,8vw,67px)] w-[clamp(92px,29vw,168px)] items-center justify-center rounded-[20px] shadow-[0px_0px_26.5px_rgba(255,225,0,0.64)]">
                <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                  <Image alt="" className="h-full w-full object-cover" src={imgFrame29072} fill sizes="168px" />
                  <span className="absolute inset-0 rounded-[20px] bg-[rgba(255,225,0,0.56)]" />
                </span>
                <span className="relative font-[var(--font-koho)] text-[clamp(10px,2.4vw,20px)] text-black">
                  GENERAL
                </span>
              </div>
              <div className="relative flex h-[clamp(38px,8vw,67px)] w-[clamp(92px,29vw,168px)] items-center justify-center rounded-[20px] shadow-[0px_0px_26.2px_rgba(157,255,0,0.49)]">
                <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                  <Image alt="" className="h-full w-full object-cover" src={imgFrame29072} fill sizes="168px" />
                  <span className="absolute inset-0 rounded-[20px] bg-[rgba(157,255,0,0.46)]" />
                </span>
                <span className="relative font-[var(--font-koho)] text-[clamp(10px,2.4vw,20px)] text-black">
                  HABILIDAD:
                </span>
              </div>
              <div className="relative flex h-[clamp(38px,8vw,67px)] w-[clamp(92px,29vw,168px)] items-center justify-center rounded-[20px] shadow-[0px_0px_26.2px_rgba(0,170,255,0.45)]">
                <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                  <Image alt="" className="h-full w-full object-cover" src={imgFrame29072} fill sizes="168px" />
                  <span className="absolute inset-0 rounded-[20px] bg-[rgba(0,170,255,0.36)]" />
                </span>
                <span className="relative font-[var(--font-koho)] text-[clamp(10px,2.4vw,20px)] text-black">
                  POSICIÓN:
                </span>
              </div>
            </div>

            <div className="relative z-10 flex h-full flex-col items-center justify-end pb-[10%] pt-[58%]">
              <div className="text-[11px] uppercase tracking-[1px] text-white/70">
                Max 1 posición
              </div>
              <div className="mt-4 flex w-[80%] max-w-[clamp(300px,76vw,420px)] items-center justify-center rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,_rgba(12,40,12,0.95),_rgba(3,18,3,0.95))] p-[6%]">
                <div className="relative aspect-[3/4] w-[45%] min-w-[clamp(96px,24vw,120px)] rounded-[12px] border border-white/20 bg-[linear-gradient(180deg,_rgba(0,0,0,0.2),_rgba(0,0,0,0.5))]">
                  <div className="absolute inset-0">
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/25" />
                    <div className="absolute inset-x-0 top-1/2 h-px bg-white/25" />
                    <div className="absolute left-1/2 top-1/2 h-[clamp(40px,7vw,54px)] w-[clamp(40px,7vw,54px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
                    <div className="absolute left-0 top-[10%] h-[80%] w-[30%] border border-white/20" />
                    <div className="absolute right-0 top-[10%] h-[80%] w-[30%] border border-white/20" />
                    <div className="absolute left-0 top-[36%] h-[28%] w-[16%] border border-white/20" />
                    <div className="absolute right-0 top-[36%] h-[28%] w-[16%] border border-white/20" />
                    <div className="absolute left-1/2 bottom-[6%] h-[22%] w-[36%] -translate-x-1/2 border border-white/20" />
                  </div>

                  {SPOTS.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      className={`absolute flex h-[clamp(18px,3vw,24px)] w-[clamp(18px,3vw,24px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[clamp(8px,1.6vw,9px)] font-semibold shadow-[0px_0px_12px_rgba(0,0,0,0.6)] transition hover:scale-105 ${
                        selectedText === spot.label
                          ? "border-[#ffe100] bg-[#ffe100] text-black"
                          : "border-white/40 bg-black/60 text-white"
                      }`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      onClick={() => handlePick(spot.label)}
                    >
                      {spot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {POSITIONS.map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    className={`rounded-full px-3 py-1 text-[clamp(9px,2vw,11px)] font-semibold uppercase transition hover:scale-[1.03] ${
                      selectedText === pos
                        ? "bg-[#6dd3ff] text-black"
                        : "border border-white/20 text-white/80"
                    }`}
                    onClick={() => handlePick(pos)}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/player-card/skills" label="Anterior" variant="ghost" />
          <ActionButton href="/player-card/general" label="Siguiente" />
          <ActionButton href="/menu" label="Menú" variant="ghost" />
        </div>
      </div>
    </PlayerCardPanel>
  );
}
