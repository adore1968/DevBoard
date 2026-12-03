export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "archived";
  owner: string;
  startDate?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectData {
  name: string;
  description?: string;
  status?: "active" | "completed" | "archived";
  startDate?: string;
  dueDate?: string;
}

export type UpdateProjectData = Partial<CreateProjectData>;
