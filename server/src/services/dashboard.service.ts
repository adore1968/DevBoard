import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const getDashboardStats = async (userId: string) => {
  const projects = await Project.find({ owner: userId }).select("_id status");

  const projectIds = projects.map((project) => project._id);

  const [taskStats, overdueTasks] = await Promise.all([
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
      dueDate: { $lt: new Date() },
    }),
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
  };
};
