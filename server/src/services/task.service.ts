import { z } from "zod";
import Task from "../models/Task.js";
import Project from "../models/Project.js";
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema.js";
import AppError from "../utils/AppError.js";

type CreateTaskType = z.infer<typeof createTaskSchema>;
type UpdateTaskType = z.infer<typeof updateTaskSchema>;

export const createTask = async (
  projectId: string,
  userId: string,
  data: CreateTaskType,
) => {
  const project = await Project.findOne({ _id: projectId, owner: userId });

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  const task = await Task.create({
    title: data.title,
    description: data.description ?? "",
    status: data.status ?? "pending",
    priority: data.priority ?? "medium",
    project: projectId,
    ...(data.dueDate ? { dueDate: new Date(data.dueDate) } : {}),
  });

  return {
    id: task._id.toString(),
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    project: task.project.toString(),
    dueDate: task.dueDate,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
};

export const getProjectTasks = async (projectId: string, userId: string) => {
  const project = await Project.findOne({ _id: projectId, owner: userId });

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  const tasks = await Task.find({ project: projectId }).sort({ createdAt: -1 });

  return tasks.map((task) => ({
    id: task._id.toString(),
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    project: task.project.toString(),
    dueDate: task.dueDate,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  }));
};

export const getTaskById = async (taskId: string, userId: string) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  const project = await Project.findOne({ _id: task.project, owner: userId });

  if (!project) {
    throw new AppError("Task not found", 404);
  }

  return {
    id: task._id.toString(),
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    project: task.project.toString(),
    dueDate: task.dueDate,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
};

export const updateTask = async (
  taskId: string,
  userId: string,
  data: UpdateTaskType,
) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  const project = await Project.findOne({ _id: task.project, owner: userId });

  if (!project) {
    throw new AppError("Task not found", 404);
  }

  if (data.title !== undefined) task.title = data.title;
  if (data.description !== undefined) task.description = data.description;
  if (data.status !== undefined) task.status = data.status;
  if (data.priority !== undefined) task.priority = data.priority;

  if (data.dueDate !== undefined) {
    task.dueDate = new Date(data.dueDate);
  }

  await task.save();

  return {
    id: task._id.toString(),
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    project: task.project.toString(),
    dueDate: task.dueDate,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
};

export const deleteTask = async (taskId: string, userId: string) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  const project = await Project.findOne({ _id: task.project, owner: userId });

  if (!project) {
    throw new AppError("Task not found", 404);
  }

  await task.deleteOne();

  return { message: "Task deleted successfully" };
};
