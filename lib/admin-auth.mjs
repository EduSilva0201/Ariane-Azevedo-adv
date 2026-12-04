
import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import { adminEnabled } from "./site-content.mjs";

export const sessionCookie = "ariane-admin";
const ttl = 8 * 60 * 60;
const attempts = { count: 0, until: 0 };

export function getAdminConfig() {
  const password = process.env.SITE_ADMIN_PASSWORD;
  const secret = process.env.SITE_ADMIN_SECRET;
  if (!adminEnabled || !password || password.length < 16 || !secret || secret.length < 32) return null;
  try {
    const origin = new URL(process.env.SITE_ADMIN_ORIGIN || "http://127.0.0.1:3000");
    const secure = origin.protocol === "https:";
    const local = origin.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname);
    if (origin.username || origin.password || (!secure && !local)) return null;
    return { password, secret, origin: origin.origin, secure };
  } catch {
    return null;
  }
}

function digest(value) {
  return createHash("sha256").update(value).digest();
}

function signature(value, config) {
  return createHmac("sha256", config.secret).update(value).update(digest(config.password)).digest("hex");
}

export function authorized(request, config) {
  const token = request.cookies.get(sessionCookie)?.value;
  if (!token || !/^\d{10,12}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expires, signed] = token.split(".");
  return Number(expires) > Math.floor(Date.now() / 1000) &&
    timingSafeEqual(Buffer.from(signed, "hex"), Buffer.from(signature(expires, config), "hex"));
}

export function checkPassword(input, config) {
  const now = Date.now();
  if (now >= attempts.until) {
    attempts.until = now + 5 * 60 * 1000;
    attempts.count = 0;
  }
  if (attempts.count >= 8) return 429;
  if (typeof input !== "string" || !timingSafeEqual(digest(input), digest(config.password))) {
    attempts.count++;
    return 401;
  }
  attempts.count = 0;
  return 200;
}

export function session(response, config, active) {
  const expires = String(Math.floor(Date.now() / 1000) + ttl);
  response.cookies.set(sessionCookie, active ? expires + "." + signature(expires, config) : "", {
    httpOnly: true, sameSite: "strict", secure: config.secure, path: "/api/admin",
    maxAge: active ? ttl : 0,
  });
  return response;
}
