import Navbar from "../components/Navbar";
import useProjects from "../hooks/useProjects";

function ProjectsPage() {
  const { projects, loading, error } = useProjects();

  if (loading) {
    return <p>Cargando proyectos...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <Navbar />

      <div>
        {projects.map((project) => (
          <div key={project.id}>
            <h4>{project.name}</h4>
            <p>{project.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ProjectsPage;
