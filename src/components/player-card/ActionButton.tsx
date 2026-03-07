import Image from "next/image";
import Link from "next/link";

const imgRectangle156 = "/assets/mvp/partido-privado/button-texture.png";

type ActionButtonProps = {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
};

const base =
  "relative inline-flex h-[clamp(40px,6vw,43px)] min-w-[clamp(140px,24vw,200px)] items-center justify-center rounded-[30px] px-[clamp(18px,4vw,32px)] text-[clamp(12px,2.6vw,15px)] font-semibold uppercase tracking-[0.8px] transition";

const styles = {
  primary:
    "text-white shadow-[0px_4px_0px_1px_#9dff00]",
  ghost:
    "text-white shadow-[0px_4px_0px_1px_#9dff00]",
};

export default function ActionButton({
  href,
  label,
  variant = "primary",
}: ActionButtonProps) {
  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      <span className="absolute inset-0 overflow-hidden rounded-[30px] opacity-85">
        <Image alt="" className="h-full w-full object-cover" src={imgRectangle156} fill sizes="220px" />
      </span>
      <span
        className={`absolute inset-0 rounded-[30px] ${
          variant === "ghost"
            ? "bg-gradient-to-r from-[rgba(255,225,0,0.38)] to-[rgba(255,225,0,0)]"
            : "bg-transparent"
        }`}
      />
      <span className="relative bg-gradient-to-r from-[#9dff00] to-white bg-clip-text text-transparent drop-shadow-[0px_0px_12.7px_#161616]">
        {label}
      </span>
      <span className="absolute inset-0 rounded-[30px] shadow-[inset_0px_0px_11.2px_0px_#ffe100]" />
    </Link>
  );
}
