import crypto from "node:crypto";
import { cookies } from "next/headers";
import {
  createSupabaseServerAuthClient,
  isSupabaseAuthConfigured,
} from "./supabase/server";

export const ADMIN_SESSION_COOKIE = "mk_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

export interface AdminSession {
  email: string;
  provider: "supabase" | "local";
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (secret && secret.length >= 16) return secret;
  // Deterministic dev fallback only when ADMIN_SESSION_SECRET is not set
  return `mk-traders-fallback-secret-${process.env.ADMIN_EMAIL || "local"}`;
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSignedAdminToken(email: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;
  const payload = JSON.stringify({ email, exp });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySignedAdminToken(token: string): { email: string } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { email?: string; exp?: number };
    if (!parsed.email || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export function isAllowedAdminEmail(email: string): boolean {
  const allowlist = process.env.ADMIN_ALLOWED_EMAILS;
  if (!allowlist) return true;
  const normalized = email.trim().toLowerCase();
  return allowlist
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(normalized);
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<{ ok: true; session: AdminSession; cookieToken?: string } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (isSupabaseAuthConfigured()) {
    const supabase = await createSupabaseServerAuthClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (error || !data.user) {
        return {
          ok: false,
          error: error?.message || "Invalid Supabase admin credentials.",
        };
      }
      const userEmail = data.user.email || normalizedEmail;
      if (!isAllowedAdminEmail(userEmail)) {
        await supabase.auth.signOut();
        return {
          ok: false,
          error: "This account is not authorized for admin access.",
        };
      }
      return {
        ok: true,
        session: { email: userEmail, provider: "supabase" },
      };
    }
  }

  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (!configuredEmail || !configuredPassword) {
    return {
      ok: false,
      error:
        "Admin credentials are not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD or configure Supabase Auth.",
    };
  }

  const emailMatches = normalizedEmail === configuredEmail;
  const passBuf = Buffer.from(password);
  const expectedBuf = Buffer.from(configuredPassword);
  const passwordMatches =
    passBuf.length === expectedBuf.length &&
    crypto.timingSafeEqual(passBuf, expectedBuf);

  if (!emailMatches || !passwordMatches) {
    return { ok: false, error: "Invalid email or password." };
  }

  return {
    ok: true,
    session: { email: configuredEmail, provider: "local" },
    cookieToken: createSignedAdminToken(configuredEmail),
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (isSupabaseAuthConfigured()) {
    const supabase = await createSupabaseServerAuthClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user?.email && isAllowedAdminEmail(user.email)) {
        return { email: user.email, provider: "supabase" };
      }
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  const verified = verifySignedAdminToken(token);
  if (!verified) return null;

  return { email: verified.email, provider: "local" };
}

export async function clearAdminSession(): Promise<void> {
  if (isSupabaseAuthConfigured()) {
    const supabase = await createSupabaseServerAuthClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
}

export function getAdminCookieOptions(isHttps: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isHttps,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
