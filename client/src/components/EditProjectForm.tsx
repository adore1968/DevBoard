import { useForm } from "react-hook-form";
import type { Project } from "../types/project.types";
import { z } from "zod";
import { createProjectSchema } from "../utils/project.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { updateProject } from "../api/project.api";

interface EditProjectFormProps {
  project: Project;
  onProjectUpdated: (project: Project) => void;
}

function EditProjectForm({ project, onProjectUpdated }: EditProjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<
    z.input<typeof createProjectSchema>,
    unknown,
    z.output<typeof createProjectSchema>
  >({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: project.name,
      description: project.description,
      status: project.status,
      startDate: project.startDate?.slice(0, 10),
      dueDate: project.dueDate?.slice(0, 10),
    },
  });
  const [serverError, setServerError] = useState("");

  const onSubmit = async (data: z.output<typeof createProjectSchema>) => {
    setServerError("");

    try {
      const updatedProject = await updateProject(project.id, data);

      onProjectUpdated(updatedProject);
    } catch {
      setServerError("No se pudo actualizar el proyecto");
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-bold text-slate-900">Editar proyecto</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {serverError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {serverError}
          </p>
        )}

        <div>
          <label>Nombre del proyecto</label>
          <input
            type="text"
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label>Descripción</label>
          <textarea
            rows={3}
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-600">
              {errors.description.message}
            </p>
          )}
        </div>

        <div>
          <label>Estado</label>
          <select
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            {...register("status")}
          >
            <option value="active">Activo</option>
            <option value="completed">Completado</option>
            <option value="archived">Archivado</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label>Fecha de inicio</label>
            <input
              type="date"
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              {...register("startDate", {
                setValueAs: (value) => (value === "" ? undefined : value),
              })}
            />
          </div>

          <div>
            <label>Fecha límite</label>
            <input
              type="date"
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              {...register("dueDate", {
                setValueAs: (value) => (value === "" ? undefined : value),
              })}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Guardando...
            </span>
          ) : (
            "Guardar cambios"
          )}
        </button>
      </form>
    </section>
  );
}

export default EditProjectForm;
