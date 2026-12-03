import { useEffect, useState } from "react";
import type { Project } from "../types/project.types";
import { getProjects } from "../api/project.api";

function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await getProjects();

        setProjects(data);
      } catch {
        setError("No se pudieron cargar los proyectos");
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  return { projects, loading, error };
}

export default useProjects;
