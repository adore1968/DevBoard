import type { User } from "./auth.types";

export interface AdminUser extends User {
  createdAt: string;
  updatedAt: string;
}
