import { useEffect, useState } from "react";
import type { CreateTaskData, Task } from "../types/task.types";
import { createTask, getProjectTasks } from "../api/task.api";

interface UseTasksProps {
  projectId: string;
}

function useTasks({ projectId }: UseTasksProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getProjectTasks(projectId);
        setTasks(data);
      } catch {
        setError("No se pudieron cargar las tareas");
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, [projectId]);

  const addTask = async (data: CreateTaskData) => {
    const newTask = await createTask(projectId, data);

    setTasks((currentTasks) => [newTask, ...currentTasks]);

    return newTask;
  };

  return { tasks, loading, error, addTask };
}

export default useTasks;
