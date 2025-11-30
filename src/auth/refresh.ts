import type { Context } from "hono";
import { verify, sign } from "hono/jwt";
import type { JwtPayload } from "../types";

export default async function refreshHandler(c: Context) {
  const { refreshToken } = await c.req.json();
  try {
    const decoded = (await verify(refreshToken, Bun.env.REFRESH_SECRET!)) as JwtPayload;
    if (decoded.type !== "refresh") {
      return c.json({ error: "Invalid refresh token" }, 400);
    }
    const newAccessToken = await sign(
      {
        sub: decoded.sub,
        role: decoded.role,
        exp: Math.floor(Date.now() / 1000) + Number(Bun.env.ACCESS_TOKEN_EXPIRE_MS) / 1000,
      },
      Bun.env.JWT_SECRET!
    );
    return c.json({ accessToken: newAccessToken });
  } catch {
    return c.json({ error: "Expired or invalid refresh token" }, 401);
  }
}
