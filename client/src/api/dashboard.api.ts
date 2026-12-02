import type { DashboardStats } from "../types/dashboard.types";
import api from "./axios";

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get("/dashboard");

  return response.data.data;
};
