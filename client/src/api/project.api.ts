import type {
  CreateProjectData,
  Project,
  UpdateProjectData,
} from "../types/project.types";
import api from "./axios";

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get("/projects");

  return response.data.data.projects;
};

export const getProjectById = async (projectId: string): Promise<Project> => {
  const response = await api.get(`/projects/${projectId}`);

  return response.data.data.project;
};

export const createProject = async (
  project: CreateProjectData,
): Promise<Project> => {
  const response = await api.post("/projects", project);

  return response.data.data.project;
};

export const updateProject = async (
  projectId: string,
  data: UpdateProjectData,
): Promise<Project> => {
  const response = await api.patch(`/projects/${projectId}`, data);

  return response.data.data.project;
};

export const deleteProject = async (
  projectId: string,
): Promise<{ message: string }> => {
  const response = await api.delete(`/projects/${projectId}`);

  return response.data.data;
};
