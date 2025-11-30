import { blacklistToken } from "../utils/tokenBlacklist";
import type { Context } from "hono";

export default async function logoutHandler(c: Context) {
  const payload = c.get("jwtPayload");
  if (!payload?.jti) return c.json({ error: "Invalid token" }, 400);

  // TTL menyesuaikan refresh token expiry
  const refreshExp = Math.floor(Date.now() / 1000) + Number(Bun.env.REFRESH_TOKEN_EXPIRE_MS) / 1000;
  await blacklistToken(payload.jti, refreshExp);

  return c.json({ message: "Logged out. Token blacklisted." });
}
