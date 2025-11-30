import type { Context } from "hono";
import { sign } from "hono/jwt";
import { JwtPayload } from "../types";
import { randomUUID } from "crypto";

const USERS = {
  superadmin: { username: "root", password: "root123", role: "superadmin" },
  admin: { username: "admin", password: "admin123", role: "admin" },
  user: { username: "user", password: "user123", role: "user" },
};

export default async function loginHandler(c: Context) {
  const { username, password } = await c.req.json();
  const foundUser = Object.values(USERS).find((u) => u.username === username && u.password === password);

  if (!foundUser) return c.json({ error: "Invalid credentials" }, 401);

  const jti = randomUUID(); // ID unik untuk sesi token

  // Access Token
  const accessToken = await sign(
    {
      sub: foundUser.username,
      role: foundUser.role,
      jti,
      exp: Math.floor(Date.now() / 1000) + Number(Bun.env.ACCESS_TOKEN_EXPIRE_MS) / 1000,
    } as JwtPayload,
    Bun.env.JWT_SECRET!
  );

  // Refresh Token
  const refreshToken = await sign(
    {
      sub: foundUser.username,
      role: foundUser.role,
      type: "refresh",
      jti,
      exp: Math.floor(Date.now() / 1000) + Number(Bun.env.REFRESH_TOKEN_EXPIRE_MS) / 1000,
    } as JwtPayload,
    Bun.env.REFRESH_SECRET!
  );
  return c.json({ accessToken, refreshToken });
}
