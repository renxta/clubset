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

type SkillTone = "gold" | "lime" | "blue" | "orange" | "purple";

const TONE_COLOR: Record<SkillTone, string> = {
  gold: "#ffe100",
  lime: "#9dff00",
  blue: "#6dd3ff",
  orange: "#ff5900",
  purple: "#6b21a8",
};

const SKILLS: Array<{ label: string; tone: SkillTone }> = [
  { label: "CONTROL", tone: "gold" },
  { label: "REGATE", tone: "lime" },
  { label: "VISION", tone: "blue" },
  { label: "REACCION", tone: "lime" },
  { label: "AGILIDAD", tone: "gold" },
  { label: "VELOCIDAD", tone: "blue" },
  { label: "PASES", tone: "gold" },
  { label: "TIRO", tone: "lime" },
  { label: "CENTROS", tone: "orange" },
  { label: "TACTICA", tone: "gold" },
  { label: "FISICO", tone: "lime" },
  { label: "LIDER", tone: "blue" },
  { label: "CABECEO", tone: "gold" },
  { label: "HINCHADA", tone: "purple" },
  { label: "SOLIDO", tone: "blue" },
];

const StatPill = ({
  label,
  tone,
  active,
  onClick,
}: {
  label: string;
  tone: SkillTone;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    className={`rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.6px] transition sm:px-4 sm:py-2 sm:text-[11px] ${
      active
        ? "scale-[1.02] text-black"
        : "text-black/70 opacity-70 hover:opacity-100"
    }`}
    style={{ backgroundColor: TONE_COLOR[tone] }}
    onClick={onClick}
  >
    {label}
  </button>
);

export default function PlayerCardSkillsPage() {
  const [selected, setSelected] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("playerCardSkills");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [nickname] = useState(
    () =>
      (typeof window !== "undefined"
        ? window.localStorage.getItem("playerCardNickname") || "JuanitoPerez123"
        : "JuanitoPerez123")
  );
  const [photo] = useState<string | null>(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardPhoto") : null)
  );

  const maxReached = selected.length >= 3;

  const handleToggle = (label: string) => {
    setSelected((prev) => {
      const exists = prev.includes(label);
      if (exists) {
        const next = prev.filter((item) => item !== label);
        window.localStorage.setItem("playerCardSkills", JSON.stringify(next));
        updatePlayerProfile({ skills: next });
        return next;
      }
      if (prev.length >= 3) return prev;
      const next = [...prev, label];
      window.localStorage.setItem("playerCardSkills", JSON.stringify(next));
      updatePlayerProfile({ skills: next });
      return next;
    });
  };

  const skillGrid = useMemo(() => SKILLS, []);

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
              <div className="relative flex h-[clamp(38px,8vw,67px)] w-[clamp(92px,29vw,168px)] items-center justify-center rounded-[20px]">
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
                Max 3 habilidades {maxReached ? "(límite alcanzado)" : ""}
              </div>
              <div className="mt-4 grid w-full max-w-[92%] grid-cols-3 gap-2.5 sm:max-w-[90%] sm:grid-cols-5 sm:gap-3">
                {skillGrid.map((skill) => (
                  <StatPill
                    key={skill.label}
                    label={skill.label}
                    tone={skill.tone}
                    active={selected.includes(skill.label)}
                    onClick={() => handleToggle(skill.label)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/player-card/photo" label="Anterior" variant="ghost" />
          <ActionButton href="/player-card/position" label="Siguiente" />
          <ActionButton href="/menu" label="Menú" variant="ghost" />
        </div>
      </div>
    </PlayerCardPanel>
  );
}
