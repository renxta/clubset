"use client";

import Link from "next/link";
import { PageHeader, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  Sport Button (SRP)                                                 */
/* ------------------------------------------------------------------ */

const SportButton = ({ label, href }: { label: string; href: string }) => (
  <Link
    href={href}
    className="flex w-full items-center justify-center rounded-full border border-[#00e7ff]/40 bg-white/5 px-6 py-4 text-center text-lg font-semibold backdrop-blur-sm transition hover:scale-[1.02] hover:bg-white/10 sm:text-2xl"
  >
    <span className="bg-gradient-to-r from-[#00fee9] to-[#001d5b] bg-clip-text text-transparent">
      {label}
    </span>
  </Link>
);

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function RegisterSportPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content */}
        <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-2xl animate-fade-in-up">
            <header className="mb-8 text-center">
              <h1 className="bg-gradient-to-r from-white to-[#ffe100] bg-clip-text text-[clamp(28px,6vw,42px)] font-semibold text-transparent">
                Elige tu deporte!
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/80 drop-shadow-[0px_0px_6px_rgba(255,225,0,0.3)] sm:text-base">
                Selecciona tu deporte principal en el cual te gustaría buscar o
                crear encuentros amistosos o ingresar en alguna liga de tu
                preferencia.
              </p>
            </header>

            <div className="flex flex-col items-center gap-4">
              <SportButton label="FUTBOL" href="/register" />
            </div>

            <div className="mt-10 flex items-center justify-center">
              <Link
                href="/menu"
                className="rounded-full border border-[#9dff00]/50 px-8 py-2.5 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11.2px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10 sm:text-base"
              >
                MENÚ
              </Link>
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
