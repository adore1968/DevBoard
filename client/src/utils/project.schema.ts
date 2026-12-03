import { z } from "zod";

export const createProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no debe superar los 100 caracteres"),
  description: z
    .string()
    .trim()
    .max(500, "La descripcion no puede superar los 500 caracteres")
    .optional(),
  status: z.enum(["active", "completed", "archived"]).default("active"),
  startDate: z.iso.date().optional(),
  dueDate: z.iso.date().optional(),
});

export type CreateProjectFormData = z.infer<typeof createProjectSchema>;
