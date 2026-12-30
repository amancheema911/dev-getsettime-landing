import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  GoogleIdTokenError,
  hashNonce,
  isAllowedOrigin,
  readAllowedOrigins,
  verifyGoogleIdToken,
} from "@/lib/auth/google-id-token";

export const dynamic = "force-dynamic";

const NONCE_COOKIE = "gst_one_tap_nonce";

function landingOrigins(): string[] {
  const base = process.env.NEXT_PUBLIC_BASE_URL?.trim().replace(/\/$/, "");
  return readAllowedOrigins(process.env.ONE_TAP_LANDING_ORIGINS, [
    "http://localhost:3001",
    "https://www.getsettime.com",
    "https://getsettime.com",
    ...(base ? [base] : []),
  ]);
}

function appOrigin(): string {
  const configured = process.env.ONE_TAP_APP_ORIGIN?.trim();
  if (configured) return configured.replace(/\/$/, "");

  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:3002";
  }

  return (process.env.NEXT_PUBLIC_LOGIN_URL?.trim() || "https://app.getsettime.com").replace(/\/$/, "");
}

function clearNonce(response: NextResponse) {
  response.cookies.set(NONCE_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}

function safeNextPath(value: unknown): string {
  if (typeof value !== "string") return "/";
  if (!value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!isAllowedOrigin(origin, landingOrigins())) {
    return NextResponse.json({ error: "origin_mismatch" }, { status: 403 });
  }

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim();
  const handoffSecret = process.env.ONE_TAP_HANDOFF_SECRET?.trim();
  const targetApp = appOrigin();
  if (!clientId || !handoffSecret || !targetApp) {
    console.error("Google One Tap is missing client, handoff, or app origin configuration.");
    return NextResponse.json({ error: "server_config" }, { status: 500 });
  }

  const cookieStore = await cookies();
  const rawNonce = cookieStore.get(NONCE_COOKIE)?.value;
  if (!rawNonce) {
    return NextResponse.json({ error: "nonce_mismatch" }, { status: 401 });
  }

  let body: { credential?: unknown };
  try {
    body = (await request.json()) as { credential?: unknown };
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  if (typeof body.credential !== "string" || body.credential.length < 20) {
    return NextResponse.json({ error: "invalid_token" }, { status: 400 });
  }

  try {
    await verifyGoogleIdToken({
      idToken: body.credential,
      clientId,
      hashedNonce: hashNonce(rawNonce),
    });
  } catch (error) {
    const code = error instanceof GoogleIdTokenError ? error.code : "invalid_token";
    console.error("Google One Tap token verification failed:", code);
    return clearNonce(NextResponse.json({ error: code }, { status: 401 }));
  }

  let appResponse: Response;
  try {
    appResponse = await fetch(`${targetApp}/api/auth/one-tap/prepare`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${handoffSecret}`,
      },
      body: JSON.stringify({
        credential: body.credential,
        nonce: rawNonce,
      }),
      cache: "no-store",
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "network_error";
    console.error(`Google One Tap could not reach ${targetApp}:`, reason);
    return clearNonce(NextResponse.json({ error: "handoff_failed" }, { status: 502 }));
  }

  const payload = (await appResponse.json().catch(() => null)) as
    | { code?: string; nextPath?: string; error?: string }
    | null;

  if (!appResponse.ok || !payload?.code) {
    const code = payload?.error || "handoff_failed";
    console.error("Google One Tap application handoff failed:", code);
    return clearNonce(NextResponse.json({ error: code }, { status: 502 }));
  }

  const response = NextResponse.json({
    completeUrl: `${targetApp}/api/auth/one-tap/complete`,
    code: payload.code,
    nextPath: safeNextPath(payload.nextPath),
  });
  return clearNonce(response);
}
