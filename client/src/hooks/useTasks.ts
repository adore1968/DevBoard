import { useEffect, useState } from "react";
import type { CreateTaskData, Task, UpdateTaskData } from "../types/task.types";
import {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
} from "../api/task.api";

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
        if (!projectId) return;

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

  const updateTaskInList = async (taskId: string, data: UpdateTaskData) => {
    const updatedTask = await updateTask(taskId, data);

    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? updatedTask : task)),
    );

    return updatedTask;
  };

  const removeTaskFromList = async (taskId: string) => {
    await deleteTask(taskId);

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTaskInList,
    removeTaskFromList,
  };
}

export default useTasks;
