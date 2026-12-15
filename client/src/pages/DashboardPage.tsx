import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { useDashboard } from "../hooks/useDashboard";
import { useAuth } from "../hooks/useAuth";
import useProjects from "../hooks/useProjects";

function DashboardPage() {
  const { stats, loading, error } = useDashboard();
  const { user } = useAuth();
  const { projects } = useProjects();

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
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-500">Cargando estadísticas...</p>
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
          </div>
        )}
      </div>
    </main>
  );
}

export default DashboardPage;
