import { useState } from "react";
import {
  updateTaskSchema,
  type UpdateTaskFormInput,
  type UpdateTaskFormData,
} from "../utils/task.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Task, UpdateTaskData } from "../types/task.types";

interface EditTaskFormProps {
  task: Task;
  onTaskUpdated: (taskId: string, data: UpdateTaskData) => Promise<Task>;
  onCancel: () => void;
}

function EditTaskForm({ task, onTaskUpdated, onCancel }: EditTaskFormProps) {
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (data: UpdateTaskFormData) => {
    try {
      setSubmitError("");

      await onTaskUpdated(task.id, data);
      onCancel();
    } catch {
      setSubmitError("No se pudo actualizar la tarea. Intenta nuevamente.");
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateTaskFormInput, unknown, UpdateTaskFormData>({
    resolver: zodResolver(updateTaskSchema),
    defaultValues: {
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="edit-title" className="block text-sm font-medium">
          Título
        </label>
        <input
          id="edit-title"
          type="text"
          {...register("title")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="edit-description" className="block text-sm font-medium">
          Descripción
        </label>
        <textarea
          id="edit-description"
          rows={3}
          {...register("description")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="edit-status" className="block text-sm font-medium">
          Estado
        </label>
        <select
          id="edit-status"
          {...register("status")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option value="pending">Pendiente</option>
          <option value="in_progress">En progreso</option>
          <option value="completed">Completada</option>
        </select>
      </div>

      <div>
        <label htmlFor="edit-priority" className="block text-sm font-medium">
          Prioridad
        </label>
        <select
          id="edit-priority"
          {...register("priority")}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
      </div>

      <div>
        <label htmlFor="edit-dueDate" className="block text-sm font-medium">
          Fecha límite
        </label>
        <input
          id="edit-dueDate"
          type="date"
          {...register("dueDate", {
            setValueAs: (value) => (value === "" ? undefined : value),
          })}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
      </div>

      {submitError && <p className="text-sm text-red-500">{submitError}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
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

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-300"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default EditTaskForm;
