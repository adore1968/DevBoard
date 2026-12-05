import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Project } from "../types/project.types";
import { getProjectById } from "../api/project.api";
import Navbar from "../components/Navbar";

function ProjectDetailsPage() {
  const { projectId } = useParams();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProject = async () => {
      if (!projectId) return;

      try {
        const data = await getProjectById(projectId);
        setProject(data);
      } catch {
        setError("No se pudo cargar el proyecto");
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [projectId]);

  if (loading) {
    return <p>Cargando proyecto...</p>;
  }

  if (error || !project) {
    return <p>{error || "Proyecto no encontrado"}</p>;
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="mx-auto max-w-7xl p-6 md:p-8">
        <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>

        <p className="mt-3 text-slate-600">
          {project.description || "Sin descripcion"}
        </p>
      </div>
    </main>
  );
}

export default ProjectDetailsPage;
