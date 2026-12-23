import api from "./axios";
import type { User } from "../types/auth.types";

interface UpdateProfileData {
  name?: string;
  email?: string;
}

interface UpdatePasswordData {
  currentPassword: string;
  newPassword: string;
}

export const updateProfile = async (data: UpdateProfileData): Promise<User> => {
  const response = await api.patch("/users/me", data);
  return response.data.data.user;
};

export const updatePassword = async (
  data: UpdatePasswordData,
): Promise<{ message: string }> => {
  const response = await api.patch("users/me/password", data);
  return response.data.data;
};
