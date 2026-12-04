import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ApiError } from "./db";

// One admin credential, kept in environment variables (ADMIN_USERNAME / ADMIN_PASSWORD).
// There are no public accounts: visitors can browse and buy as guests only.

const COOKIE = "hb_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new ApiError(503, "AUTH_SECRET is missing or too short (use 32+ random characters).");
  return s;
}

const sign = (p: string) => createHmac("sha256", secret()).update(p).digest("base64url");

function same(a: string, b: string) {
  const ha = createHmac("sha256", "cmp").update(a).digest();
  const hb = createHmac("sha256", "cmp").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function adminConfigured() {
  return !!(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && process.env.AUTH_SECRET);
}

export function checkAdminCredentials(username: string, password: string) {
  const u = process.env.ADMIN_USERNAME, p = process.env.ADMIN_PASSWORD;
  if (!u || !p) throw new ApiError(503, "Admin login is not set up yet. Add ADMIN_USERNAME and ADMIN_PASSWORD to .env.local.");
  // Evaluate both so timing does not reveal which one was wrong.
  const a = same(username, u), b = same(password, p);
  return a && b;
}

export async function startAdminSession() {
  const payload = Buffer.from(JSON.stringify({ a: 1, e: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try {
    const { a, e } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return a === 1 && typeof e === "number" && e > Date.now();
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new ApiError(401, "Admin sign-in required.");
}

// ── Signed, expiring download links (for buyers who pay as guests) ────────────
export function makeLinkToken(data: Record<string, string>, ttlMs = 1000 * 60 * 60 * 24 * 30) {
  const payload = Buffer.from(JSON.stringify({ ...data, e: Date.now() + ttlMs })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readLinkToken(token: string): Record<string, string> | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const d = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof d.e === "number" && d.e > Date.now() ? d : null;
  } catch {
    return null;
  }
}

/** Private page where a buyer sees their order and downloads; the signed token is the key. */
export const orderPath = (ref: string) => `/order/${ref}?t=${makeLinkToken({ o: ref }, 1000 * 60 * 60 * 24 * 90)}`;
