import type { AdminUser } from "../types/user.types";
import api from "./axios";

export const getUsers = async (): Promise<AdminUser[]> => {
  const response = await api.get("/users");
  return response.data.data.users;
};

export const getUserById = async (userId: string): Promise<AdminUser> => {
  const response = await api.get(`/users/${userId}`);
  return response.data.data.user;
};

export const updateUserRole = async (
  userId: string,
  role: "user" | "admin",
): Promise<AdminUser> => {
  const response = await api.patch(`/users/${userId}/role`, { role });
  return response.data.data.user;
};

export const deleteUser = async (
  userId: string,
): Promise<{ message: string }> => {
  const response = await api.delete(`/users/${userId}`);
  return response.data.data;
};
