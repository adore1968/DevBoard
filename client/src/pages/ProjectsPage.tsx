import CreateProjectForm from "../components/CreateProjectForm";
import Navbar from "../components/Navbar";
import useProjects from "../hooks/useProjects";

function ProjectsPage() {
  const { projects, loading, error } = useProjects();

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

        <CreateProjectForm />

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Tus proyectos</h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              {projects.length} proyectos
            </span>
          </div>

          {loading && (
            <p className="text-sm text-slate-500">Cargando proyectos...</p>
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
