import Link from "next/link";
import type { ReactNode } from "react";

type MvpShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function MvpShell({ title, subtitle, children }: MvpShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/10 bg-black/40">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-brand-lime">CLUBEST</span>
            <span className="text-xs text-white/70">MVP</span>
          </div>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/menu"
              className="rounded-full border border-white/10 px-4 py-2 text-white/80 transition hover:border-brand-lime/60 hover:text-brand-lime"
            >
              Menú
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <section className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-white">{title}</h1>
          {subtitle ? <p className="text-sm text-white/70">{subtitle}</p> : null}
        </section>
        {children}
      </main>
    </div>
  );
}

type MvpPanelProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function MvpPanel({
  title,
  description,
  children,
  className,
}: MvpPanelProps) {
  return (
    <section
      className={`rounded-2xl border border-white/10 bg-black/40 p-6 shadow-lg ${
        className ?? ""
      }`}
    >
      <header className="mb-4 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {description ? (
          <p className="text-sm text-white/70">{description}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

type MvpFieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export function MvpField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
}: MvpFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-white/80">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-white/10 bg-black/50 px-4 py-2 text-sm text-white outline-none focus:border-brand-lime"
      />
    </label>
  );
}

export function MvpButton({
  label,
  type = "button",
  onClick,
  disabled,
}: {
  label: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="rounded-full bg-brand-purple px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-brand-purple/80 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {label}
    </button>
  );
}
