import { createHash, createPublicKey, verify } from "node:crypto";

const GOOGLE_CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const GOOGLE_ISSUERS = new Set(["https://accounts.google.com", "accounts.google.com"]);

type GoogleJwk = {
  kid?: string;
  kty?: string;
  n?: string;
  e?: string;
  alg?: string;
};

type GoogleCertCache = {
  expiresAt: number;
  keys: GoogleJwk[];
};

let certCache: GoogleCertCache | null = null;

export type VerifiedGoogleIdentity = {
  email: string;
  name: string;
  picture?: string;
  googleId: string;
};

export class GoogleIdTokenError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

export function hashNonce(rawNonce: string): string {
  return createHash("sha256").update(rawNonce).digest("hex");
}

export function createRawNonce(): string {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url");
}

function decodePart(part: string): Record<string, unknown> {
  return JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;
}

async function loadGoogleKeys(): Promise<GoogleJwk[]> {
  if (certCache && certCache.expiresAt > Date.now()) return certCache.keys;

  const response = await fetch(GOOGLE_CERTS_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new GoogleIdTokenError("network_error", "Unable to load Google signing keys.");
  }

  const body = (await response.json()) as { keys?: GoogleJwk[] };
  const keys = Array.isArray(body.keys) ? body.keys : [];
  const cacheControl = response.headers.get("cache-control") ?? "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;

  certCache = {
    keys,
    expiresAt: Date.now() + Math.max(60, maxAgeSec) * 1000,
  };
  return keys;
}

function audienceMatches(aud: unknown, clientId: string): boolean {
  if (typeof aud === "string") return aud === clientId;
  if (Array.isArray(aud)) return aud.includes(clientId);
  return false;
}

export async function verifyGoogleIdToken(params: {
  idToken: string;
  clientId: string;
  hashedNonce: string;
}): Promise<VerifiedGoogleIdentity> {
  const parts = params.idToken.split(".");
  if (parts.length !== 3) {
    throw new GoogleIdTokenError("invalid_token", "Google ID token is malformed.");
  }

  const [headerPart, payloadPart, signaturePart] = parts;
  let header: Record<string, unknown>;
  let payload: Record<string, unknown>;
  try {
    header = decodePart(headerPart);
    payload = decodePart(payloadPart);
  } catch {
    throw new GoogleIdTokenError("invalid_token", "Google ID token could not be decoded.");
  }

  if (header.alg !== "RS256" || typeof header.kid !== "string") {
    throw new GoogleIdTokenError("invalid_token", "Google ID token uses an unsupported signature.");
  }

  const keys = await loadGoogleKeys();
  const jwk = keys.find((key) => key.kid === header.kid && key.kty === "RSA" && key.n && key.e);
  if (!jwk) {
    throw new GoogleIdTokenError("invalid_token", "Google ID token signing key was not found.");
  }

  const publicKey = createPublicKey({ key: jwk, format: "jwk" });
  const signatureOk = verify(
    "RSA-SHA256",
    Buffer.from(`${headerPart}.${payloadPart}`),
    publicKey,
    Buffer.from(signaturePart, "base64url")
  );
  if (!signatureOk) {
    throw new GoogleIdTokenError("invalid_token", "Google ID token signature is invalid.");
  }

  const issuer = typeof payload.iss === "string" ? payload.iss : "";
  if (!GOOGLE_ISSUERS.has(issuer)) {
    throw new GoogleIdTokenError("invalid_issuer", "Google ID token issuer is invalid.");
  }

  if (!audienceMatches(payload.aud, params.clientId)) {
    throw new GoogleIdTokenError("invalid_audience", "Google ID token audience does not match this site.");
  }

  const expiresAt = typeof payload.exp === "number" ? payload.exp : 0;
  if (expiresAt * 1000 <= Date.now()) {
    throw new GoogleIdTokenError("expired_token", "Google ID token has expired.");
  }

  if (payload.nonce !== params.hashedNonce) {
    throw new GoogleIdTokenError("nonce_mismatch", "Google ID token nonce does not match.");
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const googleId = typeof payload.sub === "string" ? payload.sub : "";
  const emailVerified = payload.email_verified === true || payload.email_verified === "true";
  if (!email || !googleId || !emailVerified) {
    throw new GoogleIdTokenError("invalid_token", "Google account email is missing or unverified.");
  }

  const name =
    (typeof payload.name === "string" && payload.name.trim()) ||
    email.split("@")[0] ||
    "Google user";
  const picture = typeof payload.picture === "string" ? payload.picture : undefined;

  return { email, name, picture, googleId };
}

export function isAllowedOrigin(origin: string | null, allowed: string[]): boolean {
  if (!origin) return false;
  return allowed.includes(origin);
}

export function readAllowedOrigins(value: string | undefined, fallback: string[]): string[] {
  const parsed = (value ?? "")
    .split(",")
    .map((item) => item.trim().replace(/\/$/, ""))
    .filter(Boolean);
  return parsed.length > 0 ? parsed : fallback;
}
