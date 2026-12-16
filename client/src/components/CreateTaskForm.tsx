import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createTaskSchema,
  type CreateTaskFormInput,
  type CreateTaskFormData,
} from "../utils/task.schema";
import type { CreateTaskData, Task } from "../types/task.types";
import { useState } from "react";

interface CreateTaskFormProps {
  onTaskCreated: (taskData: CreateTaskData) => Promise<Task>;
}

function CreateTaskForm({ onTaskCreated }: CreateTaskFormProps) {
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTaskFormInput, unknown, CreateTaskFormData>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      dueDate: "",
    },
  });

  const onSubmit = async (data: CreateTaskFormData) => {
    try {
      setSubmitError("");
      await onTaskCreated(data);
      reset();
    } catch {
      setSubmitError("No se pudo crear la tarea. Intenta nuevamente.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Título */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium">
          Título
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          placeholder="Ej: Implementar autenticación"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium">
          Descripción
        </label>
        <textarea
          id="description"
          {...register("description")}
          rows={3}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
          placeholder="Descripción de la tarea..."
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="status" className="block text-sm font-medium">
          Estado
        </label>
        <select
          id="status"
          {...register("status")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option value="pending">Pendiente</option>
          <option value="in_progress">En progreso</option>
          <option value="completed">Completada</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority" className="block text-sm font-medium">
          Prioridad
        </label>
        <select
          id="priority"
          {...register("priority")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
      </div>

      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium">
          Fecha límite
        </label>
        <input
          id="dueDate"
          type="date"
          {...register("dueDate", {
            setValueAs: (value) => (value === "" ? undefined : value),
          })}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
        {errors.dueDate && (
          <p className="mt-1 text-sm text-red-500">{errors.dueDate.message}</p>
        )}
      </div>

      {submitError && <p className="text-sm text-red-500">{submitError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Creando...
          </span>
        ) : (
          "Crear tarea"
        )}
      </button>
    </form>
  );
}

export default CreateTaskForm;
