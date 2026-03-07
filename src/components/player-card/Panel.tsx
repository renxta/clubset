import type { ReactNode } from "react";

const baseStyles =
  "relative w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/10 bg-[rgba(15,7,18,0.82)] p-6 text-white shadow-[0px_12px_40px_rgba(0,0,0,0.55)] sm:p-8";

const glowLayer =
  "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,225,0,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(157,255,0,0.16),_transparent_60%)]";

const textureLayer =
  "pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,_rgba(139,3,77,0.45),_rgba(37,1,20,0.75))] opacity-90";

type PlayerCardPanelProps = {
  children: ReactNode;
  className?: string;
};

export default function PlayerCardPanel({
  children,
  className,
}: PlayerCardPanelProps) {
  return (
    <div className={`${baseStyles} ${className ?? ""}`}>
      <div aria-hidden="true" className={textureLayer} />
      <div aria-hidden="true" className={glowLayer} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
