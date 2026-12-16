import Project from "../models/Project.js";
import Task from "../models/Task.js";
import type { IProject } from "../types/project.types.js";

export const getDashboardStats = async (userId: string) => {
  const projects = await Project.find({ owner: userId }).select("_id status");

  const projectIds = projects.map((project) => project._id);

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const [taskStats, overdueTasks, upcomingTasks] = await Promise.all([
    Task.aggregate([
      {
        $match: {
          project: { $in: projectIds },
        },
      },
      {
        $group: {
          _id: "$status",
          total: { $sum: 1 },
        },
      },
    ]),

    Task.countDocuments({
      project: { $in: projectIds },
      status: { $ne: "completed" },
      dueDate: { $lt: today },
    }),

    Task.find({
      project: { $in: projectIds },
      status: { $ne: "completed" },
      dueDate: { $gte: today },
    })
      .sort({ dueDate: 1 })
      .limit(5)
      .populate<{ project: Pick<IProject, "_id" | "name"> }>(
        "project",
        "_id name",
      ),
  ]);

  return {
    projects: {
      total: projects.length,
      active: projects.filter((p) => p.status === "active").length,
      completed: projects.filter((p) => p.status === "completed").length,
      archived: projects.filter((p) => p.status === "archived").length,
    },

    tasks: {
      total: taskStats.reduce((total, stat) => total + stat.total, 0),
      pending: taskStats.find((stat) => stat._id === "pending")?.total ?? 0,
      inProgress:
        taskStats.find((stat) => stat._id === "in_progress")?.total ?? 0,
      completed: taskStats.find((stat) => stat._id === "completed")?.total ?? 0,
      overdue: overdueTasks,
    },

    upcomingTasks: upcomingTasks.map((task) => ({
      id: task._id,
      title: task.title,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
      project: {
        id: task.project._id,
        name: task.project.name,
      },
    })),
  };
};
