import type { RequestHandler } from "express";
import {
  createTask,
  deleteTask,
  getProjectTasks,
  getTaskById,
  updateTask,
} from "../services/task.service.js";

export const createTaskController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  const projectId = req.params.projectId;

  if (typeof projectId !== "string") {
    res.status(400).json({ status: "error", message: "Invalid project ID" });
    return;
  }

  createTask(projectId, req.user.id, req.body)
    .then((task) => {
      res.status(201).json({ status: "success", data: { task } });
    })
    .catch(next);
};

export const getProjectTasksController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  const projectId = req.params.projectId;

  if (typeof projectId !== "string") {
    res.status(400).json({ status: "error", message: "Invalid project ID" });
    return;
  }

  getProjectTasks(projectId, req.user.id)
    .then((tasks) => {
      res.status(200).json({ status: "success", data: { tasks } });
    })
    .catch(next);
};

export const getTaskByIdController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  const taskId = req.params.taskId;

  if (typeof taskId !== "string") {
    res.status(400).json({ status: "error", message: "Invalid task ID" });
    return;
  }

  getTaskById(taskId, req.user.id)
    .then((task) => {
      res.status(200).json({ status: "success", data: { task } });
    })
    .catch(next);
};

export const updateTaskController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  const taskId = req.params.taskId;

  if (typeof taskId !== "string") {
    res.status(400).json({ status: "error", message: "Invalid task ID" });
    return;
  }

  updateTask(taskId, req.user.id, req.body)
    .then((task) => {
      res.status(200).json({ status: "success", data: { task } });
    })
    .catch(next);
};

export const deleteTaskController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  const { taskId } = req.params;

  if (typeof taskId !== "string") {
    res.status(400).json({ status: "error", message: "Invalid task ID" });
    return;
  }

  deleteTask(taskId, req.user.id)
    .then((result) => {
      res.status(200).json({ status: "success", data: result });
    })
    .catch(next);
};
