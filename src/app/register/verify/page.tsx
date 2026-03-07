"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

export default function RegisterVerifyPage() {
  const [code, setCode] = useState("");
  const [newsletter, setNewsletter] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setErrorCode(null);

    if (!code) {
      setError("Ingresa el código.");
      return;
    }

    if (newsletter === null) {
      setError("Selecciona una opción de newsletter.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, newsletter }),
      });

      if (!response.ok) {
        await throwApiError(response, "No se pudo verificar el código.");
      }

      window.location.href = "/player-card/photo";
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError("No se pudo verificar el código.");
      }
    } finally {
      setIsSubmitting(false);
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
        <section className="flex flex-1 items-center justify-center px-5 py-6 sm:px-8">
          <div className="w-full max-w-2xl animate-fade-in-up">
            <header className="mb-6 text-center sm:mb-8">
              <h1 className="bg-gradient-to-r from-white to-[#9dff00] bg-clip-text text-[clamp(24px,5vw,36px)] font-semibold text-transparent">
                Seleccionaste Futbol
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-white/80 drop-shadow-[0px_0px_6px_rgba(255,225,0,0.3)] sm:text-base">
                Verifica el código enviado a tu bandeja de entrada de tu correo.
              </p>
            </header>

            {/* Verification Card */}
            <div className="rounded-[24px] border border-white/10 bg-[rgba(18,18,18,0.55)] px-6 py-8 shadow-[0px_6px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:px-10">
              <label className="flex flex-col gap-2 text-sm sm:text-base">
                <span className="text-white/90">Codigo</span>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="h-11 rounded-lg bg-[#d9d9d9] px-4 text-[#1a1a1a] outline-none transition focus:ring-2 focus:ring-[#9dff00]/50 sm:h-12"
                />
              </label>

              <div className="mt-6 text-sm text-white/90 sm:text-base">
                Deseas recibir nuestro Newsletter? (próximos eventos, torneos,
                datos de temporada, transferencia)
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <button
                  type="button"
                  onClick={() => setNewsletter(true)}
                  className={`rounded-full border px-8 py-2 text-sm font-semibold transition hover:scale-[1.02] sm:text-base ${newsletter === true
                      ? "border-[#9dff00] text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.5)]"
                      : "border-white/30 text-white/80 hover:border-white/60"
                    }`}
                >
                  Si!
                </button>
                <button
                  type="button"
                  onClick={() => setNewsletter(false)}
                  className={`rounded-full border px-8 py-2 text-sm font-semibold transition hover:scale-[1.02] sm:text-base ${newsletter === false
                      ? "border-[#9dff00] text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.5)]"
                      : "border-white/30 text-white/80 hover:border-white/60"
                    }`}
                >
                  No.
                </button>
              </div>

              {error && (
                <div className="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                  <p>{error}</p>
                  {errorCode && (
                    <p className="mt-1 text-xs text-red-300/80">
                      Código: {errorCode}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link
                href="/register"
                className="rounded-full border border-[#9dff00]/50 px-7 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.35)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 sm:text-base"
              >
                ANTERIOR
              </Link>
              <Link
                href="/menu"
                className="rounded-full border border-[#9dff00]/50 px-7 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11.2px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 sm:text-base"
              >
                MENÚ
              </Link>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="rounded-full border border-[#9dff00]/50 px-7 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.35)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 disabled:opacity-60 sm:text-base"
              >
                {isSubmitting ? "Enviando..." : "SIGUIENTE"}
              </button>
            </div>
          </div>
        </section>

        {/* Sponsors */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
