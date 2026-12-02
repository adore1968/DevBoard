import type { RequestHandler } from "express";
import { getDashboardStats } from "../services/dashboard.service.js";

export const getDashboardStatsController: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res
      .status(401)
      .json({ status: "error", message: "Authentication required" });
    return;
  }

  getDashboardStats(req.user.id)
    .then((stats) => {
      res.status(200).json({ status: "success", data: stats });
    })
    .catch(next);
};
