import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { createTaskSchema, updateTaskSchema } from "../schemas/task.schema.js";
import {
  createTaskController,
  getProjectTasksController,
  getTaskByIdController,
  updateTaskController,
} from "../controllers/task.controller.js";

const router = Router();

router.post(
  "/project/:projectId",
  authMiddleware,
  validate(createTaskSchema),
  createTaskController,
);

router.get("/project/:projectId", authMiddleware, getProjectTasksController);

router.get("/:taskId", authMiddleware, getTaskByIdController);

router.patch(
  "/:taskId",
  authMiddleware,
  validate(updateTaskSchema),
  updateTaskController,
);

export default router;
