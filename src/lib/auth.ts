import { Status } from './../../../assignment_6/prisma/schema/generated/prisma/enums';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  isemailVerified: boolean;
  Status:Status
}

export const ADMIN_ROLES = [
  "SUPER_ADMIN",
  "CITY_ADMIN",
];

export function isAdmin(user: AuthUser | null | undefined) {
  if(!user){
    return false
  }

  if(!user.isActive){
    return false
  }

  if(user.Status !== "ACTIVE"){
    return false
  }

  return ADMIN_ROLES.includes(user.role);
}
