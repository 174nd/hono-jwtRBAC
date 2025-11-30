import { Hono } from "hono";
import { jwtAuth } from "./middlewares/auth";
import loginHandler from "./auth/login";
import refreshHandler from "./auth/refresh";
import logoutHandler from "./auth/logout";
import rbacRoute from "./auth/rbac";

const app = new Hono();
app.post("/login", loginHandler);
app.post("/refresh", refreshHandler);
app.post("/logout", logoutHandler);
app.get("/profile", jwtAuth, (c) => {
  const user = c.get("jwtPayload");
  return c.json({ message: "Protected data", user });
});

app.route("/rbac", rbacRoute);

export default app;
