"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";
import { ApiClientError, throwApiError } from "@/lib/client-api";
import { updatePlayerProfile } from "@/lib/player-card";

const AvatarPlaceholder = () => (
  <div className="flex h-36 w-36 items-center justify-center rounded-full bg-black/70 text-5xl text-white/80">
    <span>👤</span>
  </div>
);

const IconButton = ({ label }: { label: string }) => (
  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffe100] text-[#ffe100]">
    {label}
  </div>
);

export default function PlayerCardPhotoPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("playerCardPhoto");
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  
  

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setError(null);
    setErrorCode(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/player-card/remove-bg", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        await throwApiError(response, "No se pudo procesar la imagen");
      }

      const blob = await response.blob();
      const reader = new FileReader();

      reader.onload = async () => {
        const result = typeof reader.result === "string" ? reader.result : null;
        if (result) {
          window.localStorage.setItem("playerCardPhoto", result);
          window.localStorage.removeItem("playerCardOnboardingRequired");
          setPhotoPreview(result);
          await updatePlayerProfile({ avatarUrl: result });
        }
        setIsProcessing(false);
      };

      reader.onerror = () => {
        setIsProcessing(false);
      };

      reader.readAsDataURL(blob);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError(err instanceof Error ? err.message : "No se pudo procesar la imagen");
      }
      setIsProcessing(false);
    }
  };

  return (
    <PlayerCardPanel className="px-6 py-10 sm:px-12">
      <div className="flex flex-col items-center gap-8 text-center">
        <div>
          <h1 className="font-[var(--font-poppins)] text-2xl font-semibold">
            Elige tu foto de tu galería
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Recomendación: 540 x 540
          </p>
        </div>

        <div className="flex w-full max-w-md flex-col items-center gap-5 rounded-3xl bg-[rgba(0,0,0,0.35)] p-8">
          {photoPreview ? (
            <Image
              alt="Foto de jugador"
              className="h-36 w-36 rounded-full object-cover shadow-[0px_0px_18px_rgba(0,0,0,0.35)]"
              src={photoPreview}
              width={144}
              height={144}
              unoptimized
            />
          ) : (
            <AvatarPlaceholder />
          )}
          <span className="rounded-full bg-[linear-gradient(90deg,_rgba(0,0,0,0.4),_rgba(255,225,0,0.7))] px-4 py-1 text-sm font-semibold">
            JuanitoPerez123
          </span>

          <div className="flex items-center gap-4 text-sm text-white/75">
            <button
              type="button"
              className="rounded-full border border-[#ffe100] p-0"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
            >
              <IconButton label="🖼️" />
            </button>
            <IconButton label="➜" />
          </div>
          {isProcessing ? (
            <span className="text-xs text-white/60">Procesando imagen...</span>
          ) : null}
          {error ? (
            <span className="text-xs text-red-400">
              {error}
              {errorCode ? ` (Código: ${errorCode})` : ""}
            </span>
          ) : null}
        </div>

        <input
          ref={fileInputRef}
          accept="image/*"
          className="hidden"
          type="file"
          onChange={handleFileChange}
        />

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/player-card" label="Anterior" variant="ghost" />
          <ActionButton
            href={photoPreview ? "/player-card/skills" : "/player-card/photo"}
            label="Siguiente"
            variant={photoPreview ? "primary" : "ghost"}
          />
        </div>

        {!photoPreview ? (
          <p className="text-xs text-yellow-300/90">
            Debes subir una foto para continuar con la creación de tu tarjeta.
          </p>
        ) : null}
      </div>
    </PlayerCardPanel>
  );
}
