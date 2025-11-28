import { create } from 'zustand';
import { Project, Task, User } from '../types';
import { mockProjects, mockTasks, mockUsers } from './mockData';

interface AppState {
  currentUser: User | null;
  users: User[];
  projects: Project[];
  tasks: Task[];
  login: (email: string) => void;
  logout: () => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: Task['status']) => void;
}

export const useStore = create<AppState>((set) => ({
  currentUser: null, // Start logged out
  users: mockUsers,
  projects: mockProjects,
  tasks: mockTasks,
  login: (email) => {
    const user = mockUsers.find((u) => u.email === email) || mockUsers[0];
    set({ currentUser: user });
  },
  logout: () => set({ currentUser: null }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
  moveTask: (taskId, newStatus) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, status: newStatus } : t
      ),
    })),
}));
