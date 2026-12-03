import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProjectSchema } from "../utils/project.schema";
import { z } from "zod";

function CreateProjectForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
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

  const onSubmit = (data: z.output<typeof createProjectSchema>) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Nombre del proyecto</label>
        <input type="text" {...register("name")} />
        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label>Descripcion</label>
        <textarea {...register("description")}></textarea>
        {errors.description && <p>{errors.description.message}</p>}
      </div>

      <div>
        <label>Estado</label>
        <select {...register("status")}>
          <option value="active">Activo</option>
          <option value="completed">Completado</option>
          <option value="archived">Archivado</option>
        </select>
        {errors.status && <p>{errors.status.message}</p>}
      </div>

      <div>
        <label>Fecha de inicio</label>
        <input type="date" {...register("startDate")} />
        {errors.startDate && <p>{errors.startDate.message}</p>}
      </div>

      <div>
        <label>Fecha limite</label>
        <input type="date" {...register("dueDate")} />
        {errors.dueDate && <p>{errors.dueDate.message}</p>}
      </div>

      <button type="submit">Crear proyecto</button>
    </form>
  );
}

export default CreateProjectForm;
