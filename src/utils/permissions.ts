export type Role = "superadmin" | "admin" | "user";

export const PERMISSIONS = {
  management: {
    view: ["superadmin", "admin"],
    create: ["superadmin", "admin"],
    update: ["superadmin"],
    delete: ["superadmin"],
  },
  profile: {
    view: ["superadmin", "admin", "user"],
    update: ["superadmin", "admin", "user"],
  },
} as const;
