import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { isSupabaseConfigured, verifySupabaseCredentials } from "@/lib/supabase";

export const SESSION_COOKIE = "rkyioms_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

function authSecret() {
  return (
    process.env.AUTH_SECRET ||
    "rkyioms-development-secret-change-me-in-production-4f9c2a"
  );
}

function sign(payload: string) {
  return createHmac("sha256", authSecret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function createSessionToken(subject: string) {
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ sub: subject, exp: expires })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): { sub: string } | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  if (!safeEqual(signature, sign(payload))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      sub?: string;
      exp?: number;
    };
    if (!parsed.sub || !parsed.exp) return null;
    if (parsed.exp * 1000 < Date.now()) return null;
    return { sub: parsed.sub };
  } catch {
    return null;
  }
}

/** Reads the admin session from cookies (server components and route handlers). */
export async function getAdminSession() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

function allowlistedAdmins() {
  return (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || "admin@rkyioms.in")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Verifies admin credentials.
 * - With Supabase configured, the password is verified by Supabase Auth.
 * - Otherwise a single institute admin credential from the environment is used.
 */
export async function verifyAdminCredentials(email: string, password: string) {
  const normalisedEmail = email.trim().toLowerCase();
  if (!normalisedEmail || !password) return null;

  if (isSupabaseConfigured()) {
    const user = await verifySupabaseCredentials(normalisedEmail, password);
    if (!user) return null;
    if (!allowlistedAdmins().includes((user.email || "").toLowerCase())) return null;
    return { sub: user.email || normalisedEmail };
  }

  const expectedEmail = (process.env.ADMIN_EMAIL || "admin@rkyioms.in").toLowerCase();
  const expectedPassword =
    process.env.ADMIN_PASSWORD || "RKY-Admin@2026";
  if (normalisedEmail !== expectedEmail) return null;
  if (!safeEqual(password, expectedPassword)) return null;
  return { sub: expectedEmail };
}
