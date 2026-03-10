"use client";

import { getPlayerCardTheme } from "@/lib/player-card-theme";

type PlayerMiniCardProps = {
    name: string;
    position: string;
    rating: number;
    commune: string;
    avatar?: string | null;
    onClick?: () => void;
};

export default function PlayerMiniCard({
    name,
    position,
    rating,
    commune,
    avatar = null,
    onClick,
}: PlayerMiniCardProps) {
    const theme = getPlayerCardTheme(position);
    const initials = name
        .split(" ")
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    const Wrapper = onClick ? "button" : "div";

    return (
        <Wrapper
            onClick={onClick}
            className={[
                "group relative flex w-full items-center gap-3 rounded-lg",
                "bg-black/30 backdrop-blur-sm px-4 py-3",
                "border-l-4 transition-all duration-200 ease-in-out",
                "sm:gap-4 sm:px-5 sm:py-4",
                onClick
                    ? "cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-white/20"
                    : "",
            ].join(" ")}
            style={{
                borderLeftColor: theme.primary,
            }}
            onMouseEnter={
                onClick
                    ? (e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.transform = "scale(1.02)";
                        el.style.borderLeftColor = theme.primary;
                        el.style.boxShadow = `0 0 12px ${theme.glow}`;
                    }
                    : undefined
            }
            onMouseLeave={
                onClick
                    ? (e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.transform = "scale(1)";
                        el.style.boxShadow = "none";
                    }
                    : undefined
            }
        >
            <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white sm:h-12 sm:w-12"
                style={{
                    background: avatar ? undefined : theme.secondary,
                    boxShadow: `0 0 8px ${theme.glow}`,
                }}
            >
                {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={avatar}
                        alt={name}
                        className="h-full w-full rounded-full object-cover"
                    />
                ) : (
                    <span>{initials}</span>
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white sm:text-base">
                        {name}
                    </p>
                    <p className="truncate text-xs text-white/50">{commune}</p>
                </div>

                <span
                    className="mt-1 inline-block w-fit rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white sm:mt-0"
                    style={{ backgroundColor: theme.primary }}
                >
                    {position}
                </span>
            </div>

            <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white sm:h-10 sm:w-10"
                style={{
                    backgroundColor: theme.primary,
                    boxShadow: `0 0 10px ${theme.glow}`,
                }}
            >
                {rating}
            </div>
        </Wrapper>
    );
}