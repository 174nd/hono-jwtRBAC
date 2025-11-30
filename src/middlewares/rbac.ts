import type { Context, Next } from "hono";
import { PERMISSIONS } from "../utils/permissions";

export function authorize<R extends keyof typeof PERMISSIONS, A extends keyof (typeof PERMISSIONS)[R]>(resource: R, action: A) {
  return async (c: Context, next: Next) => {
    const payload = c.get("jwtPayload");
    const userRole = payload?.role;

    const allowedRoles = PERMISSIONS[resource][action] as readonly string[];
    if (!allowedRoles.includes(userRole)) {
      return c.json({ error: "Forbidden: You do not have permission" }, 403);
    }

    await next();
  };
}
