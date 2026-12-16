import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Project } from "../types/project.types";
import { getProjectById } from "../api/project.api";
import Navbar from "../components/Navbar";
import useTasks from "../hooks/useTasks";
import CreateTaskForm from "../components/CreateTaskForm";
import EditTaskForm from "../components/EditTaskForm";
import type { Task } from "../types/task.types";
import Loader from "../components/Loader";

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

const isTaskOverdue = (task: Task) => {
  if (!task.dueDate || task.status === "completed") {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(task.dueDate);
  dueDate.setHours(0, 0, 0, 0);

  return dueDate < today;
};

function ProjectDetailsPage() {
  const { projectId, taskId } = useParams();

  const {
    tasks,
    loading: tasksLoading,
    error: tasksError,
    addTask,
    removeTaskFromList,
    updateTaskInList,
  } = useTasks({ projectId: projectId ?? "" });

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [statusFilter, setStatusFilter] = useState<Task["status"] | "all">(
    "all",
  );

  const [priorityFilter, setPriorityFilter] = useState<
    Task["priority"] | "all"
  >("all");

  const [dateOrder, setDateOrder] = useState<"asc" | "desc">("asc");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    const normalizedSearch = searchTerm.toLowerCase().trim();

    const matchesSearch =
      task.title.toLowerCase().includes(normalizedSearch) ||
      task.description.toLowerCase().includes(normalizedSearch);

    return (
      task.id === taskId || (matchesStatus && matchesPriority && matchesSearch)
    );
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;

    return dateOrder === "asc"
      ? a.dueDate.localeCompare(b.dueDate)
      : b.dueDate.localeCompare(a.dueDate);
  });

  const handleDeleteTask = async (taskId: string) => {
    const confirmed = window.confirm(
      "¿Estás seguro de que querés eliminar esta tarea?",
    );

    if (!confirmed) return;

    try {
      await removeTaskFromList(taskId);

      if (selectedTask?.id === taskId) {
        setSelectedTask(null);
      }
    } catch {
      alert("No se pudo eliminar esta tarea");
    }
  };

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

  useEffect(() => {
    if (tasksLoading || !taskId) return;

    document
      .getElementById(`task-${taskId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [taskId, tasksLoading, tasks]);
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100">
        <Navbar />
        <div className="mx-auto max-w-7xl p-6 md:p-8">
          <div className="rounded-xl border border-slate-200 bg-white">
            <Loader message="Cargando proyecto..." />
          </div>
        </div>
      </main>
    );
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
          {project.description || "Sin descripción"}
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

          <div className="mb-6">
            <input
              type="text"
              placeholder="Buscar tareas por título o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setStatusFilter("all")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              Todas
            </button>

            <button
              onClick={() => setStatusFilter("pending")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === "pending"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              Pendientes
            </button>

            <button
              onClick={() => setStatusFilter("in_progress")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === "in_progress"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              En progreso
            </button>

            <button
              onClick={() => setStatusFilter("completed")}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === "completed"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              Completadas
            </button>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <label
                htmlFor="priority-filter"
                className="text-sm font-medium text-slate-700"
              >
                Prioridad:
              </label>

              <select
                id="priority-filter"
                value={priorityFilter}
                onChange={(e) =>
                  setPriorityFilter(e.target.value as Task["priority"] | "all")
                }
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option value="all">Todas</option>
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="date-order"
                className="text-sm font-medium text-slate-700"
              >
                Ordenar por vencimiento:
              </label>

              <select
                id="date-order"
                value={dateOrder}
                onChange={(e) => setDateOrder(e.target.value as "asc" | "desc")}
                className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option value="asc">Fecha más próxima</option>
                <option value="desc">Fecha más lejana</option>
              </select>
            </div>
          </div>

          {tasksLoading && (
            <div className="rounded-xl border border-slate-200 bg-white">
              <Loader message="Cargando tareas..." />
            </div>
          )}
          {tasksError && <p className="text-red-500">{tasksError}</p>}

          {!tasksLoading && !tasksError && tasks.length === 0 && (
            <p className="text-slate-500">
              Todavía no hay tareas en este proyecto.
            </p>
          )}

          {!tasksLoading &&
            !tasksError &&
            tasks.length > 0 &&
            filteredTasks.length === 0 && (
              <p className="text-slate-500">
                No se encontraron tareas que coincidan con tu búsqueda o
                filtros.
              </p>
            )}

          {!tasksLoading && !tasksError && sortedTasks.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {sortedTasks.map((task) =>
                selectedTask?.id === task.id ? (
                  <article
                    key={task.id}
                    id={`task-${task.id}`}
                    className={`rounded-xl border p-5 shadow-sm transition ${
                      task.id === taskId
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <h3 className="mb-4 text-lg font-semibold text-slate-900">
                      Editar tarea
                    </h3>

                    <EditTaskForm
                      task={task}
                      onTaskUpdated={updateTaskInList}
                      onCancel={() => setSelectedTask(null)}
                    />
                  </article>
                ) : (
                  <article
                    key={task.id}
                    id={`task-${task.id}`}
                    className={`rounded-xl border p-5 shadow-sm transition ${
                      task.id === taskId
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <h3 className="text-lg font-semibold text-slate-900">
                      {task.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">
                      {task.description || "Sin descripción"}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        {getTaskStatusLabel(task.status)}
                      </span>

                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        Prioridad: {getTaskPriorityLabel(task.priority)}
                      </span>
                    </div>

                    {task.dueDate && (
                      <p className="mt-3 text-sm text-slate-500">
                        Vence:{" "}
                        {new Date(task.dueDate).toLocaleDateString("es-AR")}
                      </p>
                    )}

                    {isTaskOverdue(task) && (
                      <p className="mt-2 text-sm font-semibold text-red-600">
                        Vencida
                      </p>
                    )}

                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => setSelectedTask(task)}
                        className="cursor-pointer rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="cursor-pointer rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                ),
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProjectDetailsPage;
