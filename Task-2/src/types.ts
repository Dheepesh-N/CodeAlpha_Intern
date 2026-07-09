/**
 * Types for the Project Management Tool
 */

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}
