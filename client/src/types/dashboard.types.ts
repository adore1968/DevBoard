export interface DashboardStats {
  projects: {
    total: number;
    active: number;
    completed: number;
    archived: number;
  };

  tasks: {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    overdue: number;
  };

  upcomingTasks: {
    id: string;
    title: string;
    status: "pending" | "in_progress" | "completed";
    priority: "low" | "medium" | "high";
    dueDate: string;
    project: {
      id: string;
      name: string;
    };
  }[];
}
