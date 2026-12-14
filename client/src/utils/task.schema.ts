import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "El titulo debe tener al menos 3 caracteres")
    .max(100, "El titulo no puede superar los 100 caracteres"),

  description: z
    .string()
    .trim()
    .max(500, "La descripcion no puede superar los 500 caracteres")
    .optional(),

  status: z.enum(["pending", "in_progress", "completed"]).default("pending"),

  priority: z.enum(["low", "medium", "high"]).default("medium"),

  dueDate: z.iso.date().optional(),
});

export type CreateTaskFormInput = z.input<typeof createTaskSchema>;
export type CreateTaskFormData = z.output<typeof createTaskSchema>;

export const updateTaskSchema = createTaskSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Debes modificar al menos un campo",
  );

export type UpdateTaskFormInput = z.input<typeof updateTaskSchema>;
export type UpdateTaskFormData = z.output<typeof updateTaskSchema>;
