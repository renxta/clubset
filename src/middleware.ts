import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/* ------------------------------------------------------------------ */
/*  Rate Limiter (in-memory sliding window)                            */
/* ------------------------------------------------------------------ */

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 60; // max requests per window per IP

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const hits = ipHits.get(ip) ?? [];

    // Keep only hits within the current window
    const recent = hits.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    recent.push(now);
    ipHits.set(ip, recent);

    // Periodic cleanup (every ~100 requests)
    if (ipHits.size > 500) {
        for (const [key, timestamps] of ipHits) {
            const valid = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
            if (valid.length === 0) ipHits.delete(key);
            else ipHits.set(key, valid);
        }
    }

    return recent.length > RATE_LIMIT_MAX;
}

/* ------------------------------------------------------------------ */
/*  CORS                                                               */
/* ------------------------------------------------------------------ */

const ALLOWED_ORIGIN = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

function withCors(response: NextResponse, origin?: string | null): NextResponse {
    const allowed = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
    response.headers.set("Access-Control-Allow-Origin", allowed);
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    response.headers.set("Access-Control-Max-Age", "86400");
    return response;
}

/**
 * Routes that require authentication.
 * Any path starting with these prefixes will redirect to /login if no token is found.
 */
const PROTECTED_PREFIXES = [
    "/menu",
    "/player-card",
    "/dashboard",
    "/buscador",
    "/equipos",
    "/canchas",
    "/temporadas",
    "/partido-privado",
    "/amistoso",
    "/revanchas",
    "/comentarios",
];

/**
 * API routes that require authentication.
 * These will return 401 instead of redirecting.
 */
const PROTECTED_API_PREFIXES = [
    "/api/teams",
    "/api/matches",
    "/api/matchmaking",
    "/api/player-card",
    "/api/private-matches",
    "/api/venues",
    "/api/profile",
    "/api/admin",
    "/api/comments",
    "/api/friendly-matches",
    "/api/rematches",
    "/api/seasons",
];

/**
 * Routes that are always public (no auth required).
 */
const PUBLIC_PATHS = ["/", "/login", "/login-card", "/register"];

function isProtectedPage(pathname: string): boolean {
    return PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function isProtectedApi(pathname: string): boolean {
    return PROTECTED_API_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function isPublicPath(pathname: string): boolean {
    return PUBLIC_PATHS.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`)
    );
}

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const origin = request.headers.get("origin");

    // Handle CORS preflight (OPTIONS)
    if (request.method === "OPTIONS" && pathname.startsWith("/api/")) {
        return withCors(
            new NextResponse(null, { status: 204 }),
            origin
        );
    }

    // Skip static assets, Next.js internals, and public API auth routes
    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/assets") ||
        pathname.startsWith("/api/auth") ||
        pathname.includes(".") // static files (favicon.ico, etc.)
    ) {
        return NextResponse.next();
    }

    // Rate limiting for API routes
    if (pathname.startsWith("/api/")) {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        if (isRateLimited(ip)) {
            return withCors(
                NextResponse.json(
                    {
                        ok: false,
                        error: {
                            code: "RATE_LIMITED",
                            message: "Demasiadas solicitudes. Intenta de nuevo en un momento.",
                        },
                    },
                    { status: 429 }
                ),
                origin
            );
        }
    }

    // Get auth token from cookie or Authorization header
    const cookieToken = request.cookies.get("authToken")?.value;
    const authHeader = request.headers.get("authorization");
    const bearerToken =
        authHeader?.toLowerCase().startsWith("bearer ")
            ? authHeader.slice(7).trim()
            : null;
    const token = cookieToken || bearerToken;

    // Protected page routes → redirect to login
    if (isProtectedPage(pathname) && !token) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Protected API routes → return 401 JSON
    if (isProtectedApi(pathname) && !token) {
        return withCors(
            NextResponse.json(
                {
                    ok: false,
                    error: {
                        code: "AUTH_REQUIRED",
                        message: "Autenticación requerida.",
                    },
                },
                { status: 401 }
            ),
            origin
        );
    }

    // Authenticated users trying to access login/register → redirect to menu
    if (token && isPublicPath(pathname) && pathname !== "/") {
        return NextResponse.redirect(new URL("/menu", request.url));
    }

    // Add security headers + CORS
    const response = NextResponse.next();
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

    // Add CORS headers to API responses
    if (pathname.startsWith("/api/")) {
        withCors(response, origin);
    }

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
