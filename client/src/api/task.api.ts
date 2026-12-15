import type { CreateTaskData, Task, UpdateTaskData } from "../types/task.types";
import api from "./axios";

export const getProjectTasks = async (projectId: string): Promise<Task[]> => {
  const response = await api.get(`/tasks/project/${projectId}`);

  return response.data.data.tasks;
};

export const createTask = async (
  projectId: string,
  data: CreateTaskData,
): Promise<Task> => {
  const response = await api.post(`/tasks/project/${projectId}`, data);

  return response.data.data.task;
};

export const updateTask = async (
  taskId: string,
  data: UpdateTaskData,
): Promise<Task> => {
  const response = await api.patch(`/tasks/${taskId}`, data);

  return response.data.data.task;
};

export const deleteTask = async (
  taskId: string,
): Promise<{ message: string }> => {
  const response = await api.delete(`/tasks/${taskId}`);
  return response.data.data;
};
