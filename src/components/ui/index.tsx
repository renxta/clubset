/**
 * Shared UI primitives used across the Clubest app.
 *
 * Each component follows the Single Responsibility Principle:
 *  - SocialBar: renders social media icon links
 *  - BrandBadge: renders the "CLUBEST" brand pill
 *  - SponsorBar: renders sponsor/partner logos
 *  - GradientText: renders text with a gradient fill
 *  - GlowButton: renders a CTA button with glow effects
 *
 * These replace the duplicated inline components found across
 * landing, login, register, and player-card pages.
 */

import Link from "next/link";
import type { ReactNode } from "react";
import {
    Instagram,
    Youtube,
    Facebook,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type SocialLink = {
    href: string;
    label: string;
    icon: ReactNode;
};

type GlowButtonProps = {
    href: string;
    children: ReactNode;
    variant?: "primary" | "outline";
    className?: string;
};

/* ------------------------------------------------------------------ */
/*  Social Bar                                                         */
/* ------------------------------------------------------------------ */

const SOCIAL_LINKS: SocialLink[] = [
    {
        href: "https://instagram.com/clubest",
        label: "Instagram",
        icon: <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />,
    },
    {
        href: "https://youtube.com/clubest",
        label: "YouTube",
        icon: <Youtube className="h-5 w-5 sm:h-6 sm:w-6" />,
    },
    {
        href: "https://tiktok.com/@clubest",
        label: "TikTok",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 sm:h-6 sm:w-6"
                aria-hidden="true"
            >
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.19 8.19 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.16z" />
            </svg>
        ),
    },
    {
        href: "https://facebook.com/clubest",
        label: "Facebook",
        icon: <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />,
    },
];

export function SocialBar({ className }: { className?: string }) {
    return (
        <div className={`flex items-center gap-2 sm:gap-3 ${className ?? ""}`}>
            {SOCIAL_LINKS.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="text-white/80 transition hover:text-[#9dff00] hover:scale-110"
                >
                    {link.icon}
                </a>
            ))}
            <span className="ml-1 text-xs font-semibold text-white/80 sm:text-sm">
                Síguenos!
            </span>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Brand Badge                                                        */
/* ------------------------------------------------------------------ */

import Image from "next/image";

export function BrandBadge({ className }: { className?: string }) {
    return (
        <Link
            href="/menu"
            className={`flex items-center justify-center transition hover:scale-105 ${className ?? ""}`}
        >
            <Image
                src="/assets/logo/logo-clubest.png"
                alt="Clubest"
                width={140}
                height={45}
                className="h-8 w-auto sm:h-10 drop-shadow-[0px_0px_10px_rgba(157,255,0,0.2)]"
                priority
            />
        </Link>
    );
}

/* ------------------------------------------------------------------ */
/*  Sponsor Bar                                                        */
/* ------------------------------------------------------------------ */

export function SponsorBar({ className }: { className?: string }) {
    return (
        <div
            className={`flex items-center justify-center gap-4 opacity-60 transition hover:opacity-80 ${className ?? ""}`}
        >
            <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-8 w-8 text-white sm:h-10 sm:w-10"
                aria-label="Sponsor 1"
            >
                <circle cx="12" cy="12" r="10" strokeWidth="1" stroke="currentColor" fill="none" />
                <path d="M12 4v16M4 12h16M6 6l12 12M18 6L6 18" strokeWidth="0.5" stroke="currentColor" />
            </svg>
            <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-8 w-8 text-white sm:h-10 sm:w-10"
                aria-label="Sponsor 2"
            >
                <polygon
                    points="12,2 15,9 22,9 16.5,13.5 18.5,21 12,16 5.5,21 7.5,13.5 2,9 9,9"
                    strokeWidth="1"
                    stroke="currentColor"
                    fill="none"
                />
            </svg>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Gradient Text                                                      */
/* ------------------------------------------------------------------ */

export function GradientText({
    children,
    from = "#ffe100",
    to = "#ffffff",
    className,
}: {
    children: ReactNode;
    from?: string;
    to?: string;
    className?: string;
}) {
    return (
        <span
            className={`bg-clip-text text-transparent ${className ?? ""}`}
            style={{
                backgroundImage: `linear-gradient(to right, ${from}, ${to})`,
            }}
        >
            {children}
        </span>
    );
}

/* ------------------------------------------------------------------ */
/*  Glow Button                                                        */
/* ------------------------------------------------------------------ */

export function GlowButton({
    href,
    children,
    variant = "primary",
    className,
}: GlowButtonProps) {
    const base =
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] sm:px-8 sm:py-3.5 sm:text-base";

    const variants = {
        primary:
            "bg-[#2a083a] text-white shadow-[0px_2px_8.2px_0px_rgba(157,255,0,0.47)] hover:shadow-[0px_2px_14px_0px_rgba(157,255,0,0.6)]",
        outline:
            "border border-[#9dff00]/50 bg-[#333]/80 text-white hover:border-[#9dff00]/80 hover:bg-[#333]",
    };

    return (
        <Link href={href} className={`${base} ${variants[variant]} ${className ?? ""}`}>
            {children}
        </Link>
    );
}

/* ------------------------------------------------------------------ */
/*  Page Header (social + brand on one row)                            */
/* ------------------------------------------------------------------ */

export function PageHeader({ className }: { className?: string }) {
    return (
        <header
            className={`flex flex-wrap items-center justify-between gap-4 ${className ?? ""}`}
        >
            <SocialBar />
            <BrandBadge />
        </header>
    );
}
