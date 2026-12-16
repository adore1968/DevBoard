import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { useDashboard } from "../hooks/useDashboard";
import { useAuth } from "../hooks/useAuth";
import useProjects from "../hooks/useProjects";
import Loader from "../components/Loader";

function DashboardPage() {
  const { stats, loading, error } = useDashboard();
  const { user } = useAuth();
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
  } = useProjects();

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              Panel de gestión
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              ¡Hola, {user?.name || "usuario"}!
            </h1>

            <p className="mt-2 text-slate-500">
              Este es el resumen de tus proyectos y tareas.
            </p>
          </div>

          <Link
            to="/projects"
            className="w-fit rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Ver mis proyectos
          </Link>
        </section>

        {/* Estados de carga y error */}
        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white">
            <Loader message="Cargando estadísticas..." />
          </div>
        )}
        {error && !loading && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5">
            <p className="font-medium text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && !stats && (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-500">No hay estadísticas disponibles.</p>
          </div>
        )}

        {/* Estadísticas */}
        {!loading && !error && stats && (
          <div className="space-y-10">
            {/* Proyectos */}
            <section>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-900">
                  Resumen de proyectos
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Estado general de tus proyectos.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                  title="Total de proyectos"
                  value={stats.projects.total}
                  description="Todos tus proyectos"
                />

                <StatCard
                  title="Activos"
                  value={stats.projects.active}
                  description="Proyectos en curso"
                />

                <StatCard
                  title="Completados"
                  value={stats.projects.completed}
                  description="Proyectos finalizados"
                />

                <StatCard
                  title="Archivados"
                  value={stats.projects.archived}
                  description="Proyectos archivados"
                />
              </div>
            </section>

            {/* Tareas */}
            <section>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-900">
                  Resumen de tareas
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Seguimiento de tus tareas y vencimientos.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                  title="Total de tareas"
                  value={stats.tasks.total}
                  description="Todas tus tareas"
                />

                <StatCard
                  title="Pendientes"
                  value={stats.tasks.pending}
                  description="Tareas por comenzar"
                />

                <StatCard
                  title="En progreso"
                  value={stats.tasks.inProgress}
                  description="Tareas en curso"
                />

                <StatCard
                  title="Completadas"
                  value={stats.tasks.completed}
                  description="Tareas finalizadas"
                />

                <StatCard
                  title="Vencidas"
                  value={stats.tasks.overdue}
                  description="Tareas pendientes vencidas"
                />
              </div>
            </section>

            {/* Próximas tareas */}
            <section>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-slate-900">
                  Próximas tareas
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Las tareas pendientes con vencimiento más cercano.
                </p>
              </div>

              {stats.upcomingTasks.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
                  <p className="text-slate-500">
                    No tenés próximas tareas pendientes.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {stats.upcomingTasks.map((task) => (
                    <article
                      key={task.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                    >
                      <div>
                        <Link
                          to={`/projects/${task.project.id}/tasks/${task.id}`}
                          className="font-semibold text-slate-900 hover:text-blue-600"
                        >
                          {task.title}
                        </Link>

                        <p className="mt-1 text-sm text-slate-500">
                          Proyecto: {task.project.name}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {task.priority === "high"
                            ? "Alta"
                            : task.priority === "medium"
                              ? "Media"
                              : "Baja"}
                        </span>

                        <span className="text-sm text-slate-500">
                          Vence:{" "}
                          {new Date(task.dueDate).toLocaleDateString("es-AR")}
                        </span>

                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                          {task.status === "pending"
                            ? "Pendiente"
                            : "En progreso"}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Proyectos recientes */}
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Proyectos recientes
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Tus últimos proyectos creados.
              </p>
            </div>

            <Link
              to="/projects"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Ver todos
            </Link>
          </div>

          {projectsLoading && (
            <div className="rounded-xl border border-slate-200 bg-white">
              <Loader message="Cargando proyectos..." />
            </div>
          )}

          {projectsError && !projectsLoading && (
            <p className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
              {projectsError}
            </p>
          )}

          {!projectsLoading && !projectsError && projects.length === 0 && (
            <p className="rounded-xl bg-white p-6 text-center text-slate-500">
              Todavía no creaste ningún proyecto.
            </p>
          )}

          {!projectsLoading && !projectsError && recentProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {recentProjects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {project.name}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        project.status === "active"
                          ? "bg-blue-100 text-blue-700"
                          : project.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {project.status === "active"
                        ? "Activo"
                        : project.status === "completed"
                          ? "Completado"
                          : "Archivado"}
                    </span>
                  </div>

                  <p className="mb-5 min-h-10 text-sm text-slate-500">
                    {project.description || "Sin descripción"}
                  </p>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs text-slate-400">
                      Creado:{" "}
                      {new Date(project.createdAt).toLocaleDateString("es-AR")}
                    </span>

                    <Link
                      to={`/projects/${project.id}`}
                      className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Ver proyecto →
                    </Link>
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

export default DashboardPage;
