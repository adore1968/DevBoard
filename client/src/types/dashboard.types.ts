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
}
