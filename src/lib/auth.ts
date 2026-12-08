export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  isemailVerified: boolean;
  Status: "PANDING" | "APROVED" | "REJECTED" | "ACTIVE" | "BLOCKED" | "DELETED";
}

export const ADMIN_ROLES = ["SUPER_ADMIN", "CITY_ADMIN"];

export function isAdmin(user: AuthUser | null | undefined) {
  if (!user) {
    return false;
  }

  if (!user.isActive) {
    return false;
  }

  if (user.Status !== "ACTIVE") {
    return false;
  }

  return ADMIN_ROLES.includes(user.role);
}
