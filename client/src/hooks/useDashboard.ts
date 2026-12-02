import { useEffect, useState } from "react";
import { getDashboardStats } from "../api/dashboard.api";
import type { DashboardStats } from "../types/dashboard.types";

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch {
        setError("No se pudieron cargar las estadisticas");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return { stats, loading, error };
};
