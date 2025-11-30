import type { Context, Next } from "hono";
import { verify } from "hono/jwt";
import { isTokenBlacklisted } from "../utils/tokenBlacklist";
import { JwtPayload } from "../types";

export async function jwtAuth(c: Context, next: Next) {
  const auth = c.req.header("Authorization");
  if (!auth?.startsWith("Bearer ")) return c.json({ error: "Unauthorized" }, 401);
  const token = auth.split(" ")[1];

  try {
    const payload = (await verify(token, Bun.env.JWT_SECRET!)) as JwtPayload;

    // Cek apakah jti token sudah di-blacklist
    if (await isTokenBlacklisted(payload.jti)) {
      return c.json({ error: "Token telah diblacklist (logout)" }, 401);
    }

    c.set("jwtPayload", payload);
    await next();
  } catch {
    return c.json({ error: "Invalid or expired token" }, 401);
  }
}
