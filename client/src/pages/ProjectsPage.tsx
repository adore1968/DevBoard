import { useState } from "react";
import CreateProjectForm from "../components/CreateProjectForm";
import EditProjectForm from "../components/EditProjectForm";
import Navbar from "../components/Navbar";
import useProjects from "../hooks/useProjects";
import type { Project } from "../types/project.types";
import { deleteProject } from "../api/project.api";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

function ProjectsPage() {
  const {
    projects,
    loading,
    error,
    addProject,
    updateProjectInList,
    removeProjectFromList,
  } = useProjects();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const navigate = useNavigate();

  const handleDeleteProject = async (projectId: string) => {
    const confirmed = window.confirm(
      "¿Estás seguro de que querés eliminar este proyecto? También se eliminarán sus tareas.",
    );

    if (!confirmed) return;

    try {
      await deleteProject(projectId);
      removeProjectFromList(projectId);
    } catch {
      alert("No se pudo eliminar el proyecto");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="mx-auto max-w-7xl space-y-8 p-6 md:p-8">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">Mis proyectos</h1>
          <p className="mt-2 text-sm text-slate-500">
            Organizá y administrá todos tus proyectos.
          </p>
        </header>

        <CreateProjectForm onProjectCreated={addProject} />

        {selectedProject && (
          <EditProjectForm
            project={selectedProject}
            onProjectUpdated={(updatedProject) => {
              updateProjectInList(updatedProject);
              setSelectedProject(null);
            }}
          />
        )}

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Tus proyectos</h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {projects.length} proyectos
            </span>
          </div>

          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white">
              <Loader message="Cargando tus proyectos..." />
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {error}
            </p>
          )}

          {!loading && !error && projects.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="font-semibold text-slate-800">
                Todavía no tenés proyectos
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Creá tu primer proyecto utilizando el formulario.
              </p>
            </div>
          )}

          {!loading && !error && projects.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {project.name}
                    </h3>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        project.status === "active"
                          ? "bg-green-100 text-green-700"
                          : project.status === "completed"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {project.status === "active"
                        ? "Activo"
                        : project.status === "completed"
                          ? "Completado"
                          : "Archivado"}
                    </span>
                  </div>

                  <p className="mt-3 min-h-10 text-sm leading-6 text-slate-500">
                    {project.description || "Sin descripción"}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <p>
                      Inicio:{" "}
                      {project.startDate
                        ? new Date(project.startDate).toLocaleDateString(
                            "es-AR",
                          )
                        : "Sin definir"}
                    </p>

                    <p>
                      Fecha límite:{" "}
                      {project.dueDate
                        ? new Date(project.dueDate).toLocaleDateString("es-AR")
                        : "Sin definir"}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end gap-3 border-t border-slate-100 pt-4">
                    <button
                      onClick={() => navigate(`/projects/${project.id}`)}
                      className="cursor-pointer rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                    >
                      Ver proyecto
                    </button>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProjectsPage;
