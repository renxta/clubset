"use client";

import Image from "next/image";
import Link from "next/link";

type MatchCardProps = {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  accent: "lime" | "gold" | "pink";
  align?: "left" | "right";
};

const accentStyles = {
  lime: "from-[#9dff00] to-white",
  gold: "from-white to-[#ffe100]",
  pink: "from-white to-[#ff75c3]",
};

const MatchCard = ({
  title,
  subtitle,
  href,
  image,
  accent,
  align = "left",
}: MatchCardProps) => (
  <Link
    href={href}
    className="group relative flex w-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-black/60"
  >
    <div className="relative h-[clamp(120px,24vw,150px)] w-full overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-transparent" />
    </div>
    <div className="flex flex-1 flex-col justify-between gap-2 px-5 py-4">
      <div
        className={`inline-flex rounded-full bg-black/70 px-4 py-1 text-sm font-semibold text-white ${
          align === "right" ? "self-end" : "self-start"
        }`}
      >
        {title}
      </div>
      <span
        className={`text-xs font-semibold uppercase tracking-[0.5px] text-transparent bg-clip-text bg-gradient-to-r ${
          accentStyles[accent]
        } ${align === "right" ? "self-end" : "self-start"}`}
      >
        {subtitle}
      </span>
    </div>
  </Link>
);

export default function CrearPartidoPage() {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <section className="flex min-h-screen items-center justify-center px-6 py-10">
        <div className="w-full max-w-5xl">
          <div className="rounded-[32px] bg-[linear-gradient(180deg,_rgba(31,0,45,0.7),_rgba(0,0,0,0.85)),url('/assets/mvp/menu-bg.png')] bg-cover bg-center px-6 py-10 sm:px-12">
            <header className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Image
                    src="/assets/mvp/instagram.png"
                    alt="Instagram"
                    width={28}
                    height={28}
                    className="h-7 w-7"
                  />
                  <Image
                    src="/assets/mvp/youtube.png"
                    alt="YouTube"
                    width={28}
                    height={28}
                    className="h-7 w-7"
                  />
                  <Image
                    src="/assets/mvp/facebook.png"
                    alt="Facebook"
                    width={28}
                    height={28}
                    className="h-7 w-7"
                  />
                </div>
                <span className="text-sm text-white/90">Síguenos!</span>
              </div>
              <p className="text-sm font-semibold text-white/90">
                ¡Elige tu tipo de partido!
              </p>
            </header>

            <div className="mt-4 flex items-center gap-3">
              <Image
                src="/assets/settings.svg"
                alt="Settings"
                width={40}
                height={40}
                className="h-10 w-10"
              />
            </div>

            <section className="mt-6 rounded-[26px] bg-black/60 px-5 py-6 sm:px-8">
              <h2 className="text-center text-[clamp(18px,3vw,26px)] font-semibold text-white">
                ¿Qué tipo de partido te gustaría crear?
              </h2>

              <div className="mt-6 grid gap-5">
                <MatchCard
                  title="PARTIDO CLUBEST"
                  subtitle="Registro + Data + Descuentos"
                  href="/amistoso/crear/clubest"
                  image="/assets/mvp/login/login-bg-1.png"
                  accent="gold"
                />
                <MatchCard
                  title="AMISTOSO"
                  subtitle="Sin Beneficios"
                  href="/amistoso/crear/amistoso"
                  image="/assets/mvp/login/login-bg-2.png"
                  accent="gold"
                  align="right"
                />
                <MatchCard
                  title="PARTIDO PRIVADO"
                  subtitle="Invita a un equipo especifico"
                  href="/partido-privado"
                  image="/assets/mvp/login/login-bg-3.png"
                  accent="pink"
                />
              </div>
            </section>

            <div className="mt-8 flex flex-col items-center gap-6">
              <Link
                href="/menu"
                className="rounded-full border border-[#9dff00] px-10 py-2 text-[clamp(14px,3vw,20px)] font-semibold text-[#9dff00] shadow-[inset_0px_0px_11.2px_rgba(255,225,0,0.55)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
              >
                MENÚ
              </Link>
              <div className="flex items-center justify-center gap-6">
                <Image
                  src="/assets/mvp/fortnite.png"
                  alt="Fortnite"
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
                <Image
                  src="/assets/mvp/adidas.png"
                  alt="Adidas"
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
