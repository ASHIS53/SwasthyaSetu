export type UserRole = "PATIENT" | "DOCTOR" | "ADMIN";

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  createdAt?: string;
  updatedAt?: string;
}
