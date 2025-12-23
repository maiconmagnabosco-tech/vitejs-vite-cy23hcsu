export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  projectName: string;
  taskName: string;
  sector: string;
  responsible: string;
  startDate: string; // New field
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

export interface User {
  email: string;
  isLoggedIn: boolean;
}

export interface Stats {
  totalProjects: number;
  completedProjects: number;
  adherencePercentage: number;
}
