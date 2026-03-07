"use client";

import Link from "next/link";
import { useState } from "react";
import { LogIn } from "lucide-react";
import { PageHeader, GradientText, SponsorBar } from "@/components/ui";
import { ApiClientError, throwApiError } from "@/lib/client-api";

/* ------------------------------------------------------------------ */
/*  Reusable Input (OCP — open for extension via props)                */
/* ------------------------------------------------------------------ */

type GlowInputProps = {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  id: string;
};

function GlowInput({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  id,
}: GlowInputProps) {
  return (
    <label htmlFor={id} className="flex w-full flex-col gap-2.5 text-center">
      <span className="bg-gradient-to-r from-[#ffe100] to-white bg-clip-text font-[var(--font-koho)] text-lg font-medium text-transparent sm:text-xl">
        {label}
      </span>
      <div className="rounded-lg bg-[#d9d9d9] px-4 py-3 transition focus-within:ring-2 focus-within:ring-[#9dff00]/50">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-center text-[#333] outline-none placeholder:text-[#888]"
          autoComplete={type === "password" ? "current-password" : "username"}
        />
      </div>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Login Page                                                         */
/* ------------------------------------------------------------------ */

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setErrorCode(null);

    const payload = identifier.includes("@")
      ? { email: identifier, password }
      : { phone: identifier, password };

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        await throwApiError(response, "Credenciales inválidas.");
      }

      const data = await response.json();
      window.localStorage.setItem("authToken", data.token);
      window.localStorage.setItem("userId", data.user?.id);
      window.localStorage.setItem(
        "playerCardNickname",
        data.user?.profile?.displayName || ""
      );

      window.location.href = "/menu";
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setErrorCode(err.code);
      } else {
        setError("No se pudo iniciar sesión.");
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

        {/* Form */}
        <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-lg">
            <div className="flex flex-col items-center gap-6 text-center">
              <h1 className="font-[var(--font-k2d)] text-[clamp(22px,5vw,30px)] font-semibold text-white drop-shadow-[0px_0px_6px_rgba(255,225,0,0.3)]">
                Bienvenido de vuelta!
              </h1>

              <div className="w-full rounded-[24px] border border-[#ffe100]/40 bg-[#1c0a25]/90 px-6 py-8 shadow-[0px_-1px_13.5px_0px_rgba(255,225,0,0.5)] backdrop-blur-sm sm:px-10">
                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                  <GlowInput
                    id="login-user"
                    label="USUARIO"
                    placeholder="Email o teléfono"
                    value={identifier}
                    onChange={setIdentifier}
                  />
                  <GlowInput
                    id="login-password"
                    label="CONTRASEÑA"
                    placeholder="Tu contraseña"
                    type="password"
                    value={password}
                    onChange={setPassword}
                  />

                  {error && (
                    <div className="rounded-lg bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                      <p>{error}</p>
                      {errorCode && (
                        <p className="mt-1 text-xs text-red-300/80">
                          Código: {errorCode}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                    <Link
                      href="/"
                      className="rounded-full border border-[#9dff00]/50 px-6 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11.2px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
                    >
                      ANTERIOR
                    </Link>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 rounded-full border border-[#ffe100]/50 bg-[linear-gradient(180deg,_rgba(70,90,0,0.85),_rgba(40,50,0,0.9))] px-8 py-2.5 text-sm font-semibold text-[#ffe100] shadow-[0px_2px_8.2px_rgba(157,255,0,0.47)] transition hover:scale-[1.02] hover:brightness-110 disabled:opacity-60"
                    >
                      <LogIn className="h-4 w-4" />
                      {isSubmitting ? "Ingresando..." : "INGRESAR"}
                    </button>
                  </div>
                </form>
              </div>

              <p className="text-sm text-white/60">
                ¿No tienes cuenta?{" "}
                <Link
                  href="/register"
                  className="text-[#9dff00] underline-offset-2 transition hover:underline"
                >
                  Regístrate aquí
                </Link>
              </p>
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
