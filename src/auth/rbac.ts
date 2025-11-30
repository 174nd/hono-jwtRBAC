import { Hono } from "hono";
import { jwtAuth } from "../middlewares/auth";
import { authorize } from "../middlewares/rbac";

const rbacRoute = new Hono();

// Proteksi semua route dengan JWT
rbacRoute.use("*", jwtAuth);

// Contoh endpoint management
rbacRoute.get("/management", authorize("management", "view"), (c) => c.json({ message: "Melihat data manajemen" }));

rbacRoute.post("/management", authorize("management", "create"), (c) => c.json({ message: "Membuat data manajemen baru" }));

rbacRoute.put("/management", authorize("management", "update"), (c) => c.json({ message: "Mengupdate data manajemen" }));

rbacRoute.delete("/management", authorize("management", "delete"), (c) => c.json({ message: "Menghapus data manajemen" }));

// Endpoint profile (akses semua role)
rbacRoute.get("/profile", authorize("profile", "view"), (c) => c.json({ message: "Melihat profil user" }));

export default rbacRoute;
