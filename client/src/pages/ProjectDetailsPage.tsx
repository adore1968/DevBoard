import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Project } from "../types/project.types";
import { getProjectById } from "../api/project.api";
import Navbar from "../components/Navbar";
import useTasks from "../hooks/useTasks";
import CreateTaskForm from "../components/CreateTaskForm";
import type { Task } from "../types/task.types";

const getTaskStatusLabel = (status: Task["status"]) => {
  const labels = {
    pending: "Pendiente",
    in_progress: "En progreso",
    completed: "Completada",
  };

  return labels[status];
};

const getTaskPriorityLabel = (priority: Task["priority"]) => {
  const labels = {
    low: "Baja",
    medium: "Media",
    high: "Alta",
  };

  return labels[priority];
};

function ProjectDetailsPage() {
  const { projectId } = useParams();

  const {
    tasks,
    loading: tasksLoading,
    error: tasksError,
    addTask,
  } = useTasks({ projectId: projectId ?? "" });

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

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-slate-900">
            Crear tarea
          </h2>

          <CreateTaskForm onTaskCreated={addTask} />
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-xl font-semibold text-slate-900">
            Tareas del proyecto
          </h2>

          {tasksLoading && <p>Cargando tareas...</p>}

          {tasksError && <p className="text-red-500">{tasksError}</p>}

          {!tasksLoading && !tasksError && tasks.length === 0 && (
            <p className="text-slate-500">
              Todavía no hay tareas en este proyecto.
            </p>
          )}

          {!tasksLoading && !tasksError && tasks.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {tasks.map((task) => (
                <article
                  key={task.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {task.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {task.description || "Sin descripción"}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      {getTaskStatusLabel(task.status)}{" "}
                    </span>

                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                      Prioridad: {getTaskPriorityLabel(task.priority)}{" "}
                    </span>
                  </div>

                  {task.dueDate && (
                    <p className="mt-3 text-sm text-slate-500">
                      Vence:{" "}
                      {new Date(task.dueDate).toLocaleDateString("es-AR")}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProjectDetailsPage;
