import Link from "next/link";
import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";

const Ball = () => (
  <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-yellow-300/50 bg-[radial-gradient(circle_at_top,_rgba(255,225,0,0.9),_rgba(0,0,0,0.9))] shadow-[0px_0px_40px_rgba(255,225,0,0.35)]">
    <div className="absolute inset-4 rounded-full border border-black/40" />
    <div className="absolute inset-10 rounded-full border border-black/40" />
    <span className="text-center font-[var(--font-poppins)] text-[26px] font-semibold tracking-[2px] text-[#ffe100]">
      PLAYER
      <br />
      CARD
    </span>
  </div>
);

export default function PlayerCardWelcomePage() {
  return (
    <PlayerCardPanel className="px-6 py-10 sm:px-12">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="space-y-3">
          <h1 className="font-[var(--font-poppins)] text-2xl font-semibold">
            Bienvenido Jugador!
          </h1>
          <p className="text-sm text-white/85">
            Aquí en CLUBEST te damos la bienvenida para que puedas disfrutar de
            tus deportes favoritos creando oportunidades de juego con personas
            como tú.
          </p>
          <p className="text-sm text-white/85">
            Brindamos seguridad, redes y posibilidad de crecimiento para que
            tengas acceso a ligas municipales y profesionales.
          </p>
          <p className="text-sm text-white/85">
            ¿Qué tal si primero creamos tu tarjeta?
          </p>
        </div>

        <Link
          href="/player-card/photo"
          className="group flex flex-col items-center gap-4"
        >
          <Ball />
          <span className="text-xs uppercase tracking-[1.2px] text-white/80">
            Dale click al balón
          </span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/menu" label="Menú" />
        </div>
      </div>
    </PlayerCardPanel>
  );
}
