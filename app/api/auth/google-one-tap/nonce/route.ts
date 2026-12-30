import { NextResponse } from "next/server";
import { createRawNonce, hashNonce } from "@/lib/auth/google-id-token";

export const dynamic = "force-dynamic";

const NONCE_COOKIE = "gst_one_tap_nonce";

export async function GET() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim();
  if (!clientId) {
    return NextResponse.json({ error: "invalid_client" }, { status: 500 });
  }

  const rawNonce = createRawNonce();
  const response = NextResponse.json({ hashedNonce: hashNonce(rawNonce) });
  response.cookies.set(NONCE_COOKIE, rawNonce, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 10 * 60,
  });
  return response;
}
