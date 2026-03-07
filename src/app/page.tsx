import Link from "next/link";
import Image from "next/image";
import { PageHeader, GlowButton, GradientText, SponsorBar } from "@/components/ui";

/* ------------------------------------------------------------------ */
/*  OAuth Error Messages                                               */
/* ------------------------------------------------------------------ */

const oauthErrorMessage = (code?: string) => {
  switch (code) {
    case "AUTH_OAUTH_CANCELLED":
    case "cancelled":
      return "Cancelaste el acceso con Google. Puedes intentarlo otra vez.";
    case "AUTH_OAUTH_CONFIG_MISSING":
    case "config":
      return "Google OAuth no está configurado aún en este entorno. Configura GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en el archivo .env";
    case "AUTH_OAUTH_STATE_INVALID":
    case "state":
      return "No pudimos validar la sesión de Google. Intenta nuevamente.";
    case "AUTH_OAUTH_TOKEN_INVALID":
    case "token":
      return "No pudimos validar tu token de Google. Intenta nuevamente.";
    case "AUTH_OAUTH_PROFILE_INVALID":
    case "profile":
    case "email":
      return "Tu cuenta de Google no entregó un email válido.";
    case "provider":
      return "Google devolvió un error al iniciar sesión.";
    default:
      return null;
  }
};

/* ------------------------------------------------------------------ */
/*  Landing Page (server component — handles searchParams)             */
/* ------------------------------------------------------------------ */

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ oauthError?: string }>;
}) {
  const params = await searchParams;
  const googleError = oauthErrorMessage(params.oauthError);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Hero */}
        <section className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="flex w-full max-w-md flex-col items-center gap-8 text-center sm:gap-10 animate-fade-in-up">
            {/* Brand Title */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative h-20 w-64 sm:h-24 sm:w-80">
                <Image
                  src="/assets/logo/logo-clubest.png"
                  alt="CLUBEST"
                  fill
                  className="object-contain drop-shadow-[0px_0px_30px_rgba(157,255,0,0.3)]"
                  priority
                />
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-white/70 sm:max-w-sm sm:text-base">
                Conecta con jugadores, crea tu equipo y encuentra partidos cerca de ti.
              </p>
            </div>

            {/* OAuth Error */}
            {googleError && (
              <div className="w-full rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-center text-sm text-red-200">
                {googleError}
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex w-full flex-col gap-4">
              <GlowButton href="/login">
                <GradientText className="text-base font-semibold sm:text-lg">
                  Iniciar sesión
                </GradientText>
              </GlowButton>

              <GlowButton href="/register">
                <GradientText className="text-base font-semibold sm:text-lg">
                  Crea tu cuenta
                </GradientText>
              </GlowButton>
            </div>

            {/* Google Login */}
            <Link
              href="/api/auth/google"
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#9dff00]/30 bg-white/5 px-4 py-3 text-sm text-white/90 backdrop-blur-sm transition hover:border-[#9dff00]/60 hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Ingresa con Google
            </Link>
          </div>
        </section>

        {/* Sponsors Footer */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </main>
  );
}
