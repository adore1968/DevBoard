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
    <main>
      <h1>Dashboard</h1>

      <pre>{JSON.stringify(stats, null, 2)}</pre>
    </main>
  );
}

export default DashboardPage;
