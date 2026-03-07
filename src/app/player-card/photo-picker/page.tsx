import ActionButton from "@/components/player-card/ActionButton";
import PlayerCardPanel from "@/components/player-card/Panel";

const AvatarPlaceholder = () => (
  <div className="flex h-36 w-36 items-center justify-center rounded-full bg-black/70 text-5xl text-white/80">
    <span>👤</span>
  </div>
);

const ModalRow = ({ label }: { label: string }) => (
  <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm text-white/80">
    <span>{label}</span>
    <span className="text-xs text-white/40">Carpeta</span>
  </div>
);

export default function PlayerCardPhotoPickerPage() {
  return (
    <div className="relative">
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
            <AvatarPlaceholder />
            <span className="rounded-full bg-[linear-gradient(90deg,_rgba(0,0,0,0.4),_rgba(255,225,0,0.7))] px-4 py-1 text-sm font-semibold">
              JuanitoPerez123
            </span>
            <span className="text-xs text-white/70">
              Selecciona una imagen desde tu dispositivo.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <ActionButton
              href="/player-card/photo"
              label="Anterior"
              variant="ghost"
            />
            <ActionButton href="/menu" label="Menú" />
          </div>
        </div>
      </PlayerCardPanel>

      <div className="absolute inset-0 flex items-center justify-center rounded-[28px] bg-black/70 p-6">
        <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#121212] p-5 shadow-[0px_10px_25px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>Selecciona un archivo</span>
            <span className="text-xs text-white/50">Abrir</span>
          </div>
          <div className="mt-4 grid gap-2">
            <ModalRow label="Carta de Jugador" />
            <ModalRow label="Fondos Menu App" />
            <ModalRow label="Logo" />
            <ModalRow label="Texturas" />
            <ModalRow label="Vectores" />
          </div>
          <div className="mt-4 flex items-center justify-end gap-3">
            <button className="rounded-lg border border-white/20 px-4 py-2 text-xs text-white/70">
              Cancelar
            </button>
            <button className="rounded-lg bg-[#ffe100] px-4 py-2 text-xs font-semibold text-black">
              Abrir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
