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

  const addProject = (project: Project) => {
    setProjects((currentProjects) => [project, ...currentProjects]);
  };

  const updateProjectInList = (updatedProject: Project) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === updatedProject.id ? updatedProject : project,
      ),
    );
  };

  const removeProjectFromList = (projectId: string) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    );
  };

  return {
    projects,
    loading,
    error,
    addProject,
    updateProjectInList,
    removeProjectFromList,
  };
}

export default useProjects;
