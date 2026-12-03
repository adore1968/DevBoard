import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { useDashboard } from "../hooks/useDashboard";

function DashboardPage() {
  const { stats, loading, error } = useDashboard();

  if (loading) {
    return <p>Cargando dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!stats) {
    return <p>No hay estadisticas disponibles</p>;
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="p-8">
        <h1 className="mb-8 text-3xl font-bold text-slate-900">Dashboard</h1>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Proyectos"
            value={stats.projects.total}
            description="Total de proyectos"
          />

          <StatCard
            title="Tareas"
            value={stats.tasks.total}
            description="Total de tareas"
          />

          <StatCard
            title="En progreso"
            value={stats.tasks.inProgress}
            description="Tareas en curso"
          />

          <StatCard
            title="Vencidas"
            value={stats.tasks.overdue}
            description="Tareas pendientes vencidas"
          />

          <StatCard
            title="Proyectos activos"
            value={stats.projects.active}
            description="Proyectos en curso"
          />

          <StatCard
            title="Proyectos completados"
            value={stats.projects.completed}
            description="Proyectos finalizados"
          />

          <StatCard
            title="Tareas pendientes"
            value={stats.tasks.pending}
            description="Tareas por comenzar"
          />

          <StatCard
            title="Tareas completadas"
            value={stats.tasks.completed}
            description="Tareas finalizadas"
          />
        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
