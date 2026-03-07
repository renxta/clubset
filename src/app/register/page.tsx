"use client";

import Link from "next/link";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { PageHeader, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

/* ------------------------------------------------------------------ */
/*  Form Field (SRP — single purpose input component)                  */
/* ------------------------------------------------------------------ */

type FieldProps = {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
};

function FormField({ label, id, type = "text", value, onChange }: FieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm sm:text-base">
      <span className="text-white/90">{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-lg bg-[#d9d9d9] px-4 text-[#1a1a1a] outline-none transition focus:ring-2 focus:ring-[#9dff00]/50 sm:h-12"
        autoComplete={
          type === "password"
            ? "new-password"
            : type === "email"
              ? "email"
              : "username"
        }
      />
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Register Page                                                      */
/* ------------------------------------------------------------------ */

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setErrorCode(null);

    if (!username || !password || !confirmPassword || !email) {
      setError("Completa todos los campos.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: username,
          email,
          password,
        }),
      });

      if (!response.ok) {
        await throwApiError(response, "No se pudo crear la cuenta.");
      }

      const data = await response.json();
      window.localStorage.setItem("authToken", data.token);
      window.localStorage.setItem("userId", data.user?.id);
      window.localStorage.setItem(
        "playerCardNickname",
        data.user?.profile?.displayName || username
      );
      window.localStorage.setItem("playerCardOnboardingRequired", "1");

      window.location.href = "/register/verify";
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError("No se pudo crear la cuenta.");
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
          <div className="w-full max-w-2xl">
            {/* Title */}
            <header className="mb-6 text-center sm:mb-8">
              <h1 className="bg-gradient-to-r from-white to-[#9dff00] bg-clip-text text-[clamp(24px,5vw,36px)] font-semibold text-transparent">
                Seleccionaste Futbol
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-white/80 drop-shadow-[0px_0px_6px_rgba(255,225,0,0.3)] sm:text-base">
                Rellena la información correspondiente
              </p>
            </header>

            {/* Form Card */}
            <form
              id="register-form"
              onSubmit={handleSubmit}
              className="rounded-[24px] border border-white/10 bg-[rgba(18,18,18,0.55)] px-6 py-8 shadow-[0px_6px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:px-10"
            >
              <div className="flex flex-col gap-5">
                <FormField
                  id="reg-username"
                  label="Usuario"
                  value={username}
                  onChange={setUsername}
                />
                <FormField
                  id="reg-password"
                  label="Contraseña"
                  type="password"
                  value={password}
                  onChange={setPassword}
                />
                <FormField
                  id="reg-confirm"
                  label="Repite Contraseña"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                />
                <FormField
                  id="reg-email"
                  label="Tu email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                />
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
            </form>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link
                href="/register/deporte"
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
                type="submit"
                form="register-form"
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-full border border-[#9dff00]/50 px-7 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[0px_0px_12px_rgba(157,255,0,0.35)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 disabled:opacity-60 sm:text-base"
              >
                <UserPlus className="h-4 w-4" />
                {isSubmitting ? "Enviando..." : "SIGUIENTE"}
              </button>
            </div>

            <p className="mt-4 text-center text-sm text-white/60">
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                className="text-[#9dff00] underline-offset-2 transition hover:underline"
              >
                Inicia sesión
              </Link>
            </p>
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
