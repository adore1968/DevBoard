import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProjectSchema } from "../utils/project.schema";
import { z } from "zod";
import { useState } from "react";
import { createProject } from "../api/project.api";
import type { Project } from "../types/project.types";

interface CreateProjectFormProps {
  onProjectCreated: (project: Project) => void;
}

function CreateProjectForm({ onProjectCreated }: CreateProjectFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<
    z.input<typeof createProjectSchema>,
    unknown,
    z.output<typeof createProjectSchema>
  >({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      status: "active",
    },
  });

  const [serverError, setServerError] = useState("");

  const onSubmit = async (data: z.output<typeof createProjectSchema>) => {
    setServerError("");

    try {
      const newProject = await createProject(data);
      onProjectCreated(newProject);
      reset();
    } catch {
      setServerError("No se pudo crear el proyecto");
    }
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  const errorClass = "mt-1 text-xs text-red-600";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Crear nuevo proyecto
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Completá los datos para agregar un proyecto.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {serverError && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {serverError}
          </p>
        )}

        <div>
          <label className={labelClass}>Nombre del proyecto</label>
          <input
            type="text"
            placeholder="Ej: Desarrollo de DevBoard"
            className={inputClass}
            {...register("name")}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Descripción</label>
          <textarea
            rows={3}
            placeholder="Describí brevemente el proyecto..."
            className={inputClass}
            {...register("description")}
          />
          {errors.description && (
            <p className={errorClass}>{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Estado</label>
            <select className={inputClass} {...register("status")}>
              <option value="active">Activo</option>
              <option value="completed">Completado</option>
              <option value="archived">Archivado</option>
            </select>
            {errors.status && (
              <p className={errorClass}>{errors.status.message}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Fecha de inicio</label>
            <input
              type="date"
              className={inputClass}
              {...register("startDate", {
                setValueAs: (value) => (value === "" ? undefined : value),
              })}
            />
            {errors.startDate && (
              <p className={errorClass}>{errors.startDate.message}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Fecha límite</label>
            <input
              type="date"
              className={inputClass}
              {...register("dueDate", {
                setValueAs: (value) => (value === "" ? undefined : value),
              })}
            />
            {errors.dueDate && (
              <p className={errorClass}>{errors.dueDate.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Creando...
              </span>
            ) : (
              "Crear proyecto"
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreateProjectForm;
