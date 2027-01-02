import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { pool } from "@/lib/db";

// 400 days in seconds, the longest time browsers keep a cookie
const SESSION_MAX_AGE = 400 * 24 * 60 * 60;

export function createToken() {
  return randomBytes(32).toString("hex");
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(shopId: string, userAgent: string | null) {
  const token = createToken();

  await pool.query(
    `INSERT INTO sessions (shop_id, token_hash, user_agent, expires_at)
     VALUES ($1, $2, $3, now() + interval '400 days')`,
    [shopId, hashToken(token), userAgent],
  );

  return token;
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (token) {
    await pool.query("DELETE FROM sessions WHERE token_hash = $1", [
      hashToken(token),
    ]);
  }

  cookieStore.delete("session");
}
