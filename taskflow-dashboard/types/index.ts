export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type Status = 'To Do' | 'In Progress' | 'Done';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
}

export interface Project {
  id: string;
  name: string;
  owner_id: string;
  description?: string;
}

export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  due_date?: string;
  assignee_id?: string;
  tags: string[];
  subtasks: { id: string; title: string; completed: boolean }[];
  attachments: string[]; // urls
  created_at: string;
}
