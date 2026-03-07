import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { signToken } from "@/lib/auth";
import { AUTH_ERROR_CODES } from "@/lib/error-codes";

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo";

const getCookieValue = (cookieHeader: string | null, name: string) => {
  if (!cookieHeader) return null;

  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const [key, ...valueParts] = pair.trim().split("=");
    if (key === name) {
      return decodeURIComponent(valueParts.join("="));
    }
  }

  return null;
};

type GoogleUserInfo = {
  email?: string;
  name?: string;
  picture?: string;
};

const authErrorRedirect = (baseUrl: URL, code: string) => {
  const redirectUrl = new URL("/", baseUrl.origin);
  redirectUrl.searchParams.set("oauthError", code);
  return NextResponse.redirect(redirectUrl);
};

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const providerError = url.searchParams.get("error");

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI || `${url.origin}/api/auth/google`;

  if (!clientId || !clientSecret) {
    return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_CONFIG_MISSING);
  }

  if (providerError) {
    return authErrorRedirect(
      url,
      providerError === "access_denied"
        ? AUTH_ERROR_CODES.OAUTH_CANCELLED
        : AUTH_ERROR_CODES.OAUTH_PROFILE_INVALID
    );
  }

  if (!code) {
    const oauthState = crypto.randomUUID();
    const googleUrl = new URL(GOOGLE_AUTH_URL);

    googleUrl.searchParams.set("client_id", clientId);
    googleUrl.searchParams.set("redirect_uri", redirectUri);
    googleUrl.searchParams.set("response_type", "code");
    googleUrl.searchParams.set("scope", "openid email profile");
    googleUrl.searchParams.set("state", oauthState);
    googleUrl.searchParams.set("access_type", "offline");
    googleUrl.searchParams.set("prompt", "select_account");

    const response = NextResponse.redirect(googleUrl);
    response.cookies.set("google_oauth_state", oauthState, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 10,
    });

    return response;
  }

  const stateCookie = getCookieValue(
    request.headers.get("cookie"),
    "google_oauth_state"
  );

  if (!state || !stateCookie || state !== stateCookie) {
    console.error("[Google OAuth] State mismatch:", { state, stateCookie: stateCookie ? "present" : "missing" });
    return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_STATE_INVALID);
  }

  let tokenData: { access_token?: string };

  try {
    const tokenResponse = await fetch(GOOGLE_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      const errorBody = await tokenResponse.text();
      console.error("[Google OAuth] Token exchange failed:", tokenResponse.status, errorBody);
      return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_TOKEN_INVALID);
    }

    tokenData = (await tokenResponse.json()) as { access_token?: string };

    if (!tokenData.access_token) {
      console.error("[Google OAuth] No access_token in response");
      return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_TOKEN_INVALID);
    }
  } catch (err) {
    console.error("[Google OAuth] Token exchange error:", err);
    return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_TOKEN_INVALID);
  }

  const userInfoResponse = await fetch(GOOGLE_USERINFO_URL, {
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
    },
  });

  if (!userInfoResponse.ok) {
    return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_PROFILE_INVALID);
  }

  const userInfo = (await userInfoResponse.json()) as GoogleUserInfo;
  if (!userInfo.email) {
    return authErrorRedirect(url, AUTH_ERROR_CODES.OAUTH_PROFILE_INVALID);
  }

  const displayName =
    userInfo.name?.trim() || userInfo.email.split("@")[0] || "Jugador";

  const user = await prisma.user.upsert({
    where: { email: userInfo.email },
    update: {
      profile: {
        upsert: {
          update: {
            displayName,
            avatarUrl: userInfo.picture || undefined,
          },
          create: {
            displayName,
            avatarUrl: userInfo.picture || undefined,
          },
        },
      },
    },
    create: {
      email: userInfo.email,
      passwordHash: null,
      profile: {
        create: {
          displayName,
          avatarUrl: userInfo.picture || undefined,
        },
      },
    },
    include: { profile: true },
  });

  const token = signToken({ userId: user.id, role: user.role });
  const redirectUrl = new URL("/menu", url.origin);
  redirectUrl.searchParams.set("googleUserId", user.id);
  redirectUrl.searchParams.set(
    "googleDisplayName",
    user.profile?.displayName || displayName
  );

  const response = NextResponse.redirect(redirectUrl);
  response.cookies.set("authToken", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  response.cookies.set("google_oauth_state", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
