"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";
import { updatePlayerProfile } from "@/lib/player-card";

const Field = ({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <label className="flex flex-col gap-2 text-sm text-white/85">
    <span>{label}</span>
    <input
      className="rounded-md bg-white/90 px-3 py-2 text-sm text-black outline-none"
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);

export default function PlayerCardGeneralPage() {
  const router = useRouter();
  const [age, setAge] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardAge") || "" : "")
  );
  const [weight, setWeight] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardWeight") || "" : "")
  );
  const [height, setHeight] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardHeight") || "" : "")
  );
  const [foot, setFoot] = useState(
    () => (typeof window !== "undefined" ? window.localStorage.getItem("playerCardFoot") || "" : "")
  );

  const handleFinalize = async () => {
    const ageValue = age ? Number(age) : null;
    const weightValue = weight ? Number(weight) : null;
    const heightValue = height ? Number(height) : null;

    await updatePlayerProfile({
      age: Number.isFinite(ageValue) ? ageValue : null,
      weightKg: Number.isFinite(weightValue) ? weightValue : null,
      heightCm: Number.isFinite(heightValue) ? heightValue : null,
      preferredFoot: foot || null,
    });

    router.push("/player-card/final");
  };

  return (
    <PlayerCardPanel className="px-6 py-10 sm:px-12">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-[var(--font-poppins)] text-2xl font-semibold">
            Rellena la información
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="rounded-full bg-[#ffe100] px-4 py-2 text-xs font-semibold uppercase text-black">
              General
            </span>
            <span className="rounded-lg bg-black/70 px-3 py-2 text-lg font-semibold">
              65
            </span>
            <div className="flex items-center gap-3">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black/70 text-3xl">
                👤
              </div>
              <span className="rounded-full bg-[linear-gradient(90deg,_rgba(0,0,0,0.4),_rgba(255,225,0,0.7))] px-4 py-1 text-sm font-semibold">
                JuanitoPerez123
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#9dff00]/40 bg-[rgba(10,40,10,0.6)] p-6 shadow-[0px_0px_22px_rgba(157,255,0,0.35)]">
          <div className="grid gap-4">
            <Field
              label="Edad"
              placeholder="Ej: 21"
              value={age}
              onChange={(value) => {
                setAge(value);
                window.localStorage.setItem("playerCardAge", value);
              }}
            />
            <Field
              label="Peso (kg)"
              placeholder="Ej: 72"
              value={weight}
              onChange={(value) => {
                setWeight(value);
                window.localStorage.setItem("playerCardWeight", value);
              }}
            />
            <Field
              label="Altura (cm)"
              placeholder="Ej: 175"
              value={height}
              onChange={(value) => {
                setHeight(value);
                window.localStorage.setItem("playerCardHeight", value);
              }}
            />
            <Field
              label="Pie Bueno"
              placeholder="Ej: Derecho"
              value={foot}
              onChange={(value) => {
                setFoot(value);
                window.localStorage.setItem("playerCardFoot", value);
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/player-card/skills" label="Anterior" variant="ghost" />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(90deg,_rgba(157,255,0,0.25),_rgba(255,225,0,0.75))] px-6 py-2 text-sm font-semibold tracking-[0.6px] text-white shadow-[0px_0px_18px_rgba(255,225,0,0.6)]"
            onClick={handleFinalize}
          >
            Siguiente
          </button>
          <ActionButton href="/menu" label="Menú" variant="ghost" />
        </div>
      </div>
    </PlayerCardPanel>
  );
}
