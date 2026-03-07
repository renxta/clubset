import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type PrivateMatchShellProps = {
  heading: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function PrivateMatchShell({
  heading,
  children,
  footer,
}: PrivateMatchShellProps) {
  return (
    <main className="min-h-screen bg-[#010101] text-white">
      <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 sm:py-10">
        <div className="w-full max-w-6xl">
          <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,_rgba(31,0,45,0.72),_rgba(0,0,0,0.86)),url('/assets/mvp/menu-bg.png')] bg-cover bg-center px-5 py-7 shadow-[0px_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-[2px] sm:px-10 sm:py-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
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
                    src="/assets/mvp/tiktok.png"
                    alt="TikTok"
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
              <div className="flex items-center gap-4">
                <span className="rounded-full bg-black/60 px-6 py-2 text-sm font-semibold text-[#9dff00] shadow-[0px_4px_8px_rgba(0,0,0,0.35)]">
                  CLUBEST
                </span>
              </div>
            </header>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Image
                src="/assets/settings.svg"
                alt="Settings"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <p className="ml-auto max-w-[min(70vw,560px)] text-right text-sm font-semibold tracking-[0.2px] text-transparent bg-clip-text bg-gradient-to-r from-white to-[#ffe100] sm:text-base">
                {heading}
              </p>
            </div>

            <section className="mt-6 rounded-[26px] border border-black/70 bg-black/50 p-4 shadow-[0px_10px_25px_rgba(0,0,0,0.35)] sm:p-6">
              {children}
            </section>

            <div className="mt-8 flex flex-col items-center gap-4">
              <p className="text-center text-[clamp(18px,3vw,32px)] font-semibold tracking-[0.6px] text-transparent bg-clip-text bg-gradient-to-r from-[#ffe100] to-[#998700]">
                EQUIPOS DISPONIBLES
              </p>
              {footer ? (
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  {footer}
                </div>
              ) : null}
              <div className="flex items-center justify-center gap-6">
                <Image src="/assets/mvp/facebook.png" alt="Facebook" width={24} height={24} className="h-6 w-6" />
                <Image src="/assets/mvp/fortnite.png" alt="Fortnite" width={36} height={36} className="h-9 w-9" />
                <Image src="/assets/mvp/adidas.png" alt="Adidas" width={36} height={36} className="h-9 w-9" />
              </div>
              <Link href="/menu" className="sr-only">
                Menú
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
