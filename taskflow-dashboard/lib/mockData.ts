import { Project, Task, User } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', avatar_url: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', avatar_url: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', avatar_url: 'https://i.pravatar.cc/150?u=3' },
];

export const mockProjects: Project[] = [
  { id: '1', name: 'Marketing Campaign', owner_id: '1', description: 'Q4 Marketing Strategy' },
  { id: '2', name: 'Product Launch', owner_id: '1', description: 'New App Release' },
  { id: '3', name: 'Website Redesign', owner_id: '2', description: 'Modernize the homepage' },
];

export const mockTasks: Task[] = [
  {
    id: '1',
    project_id: '1',
    title: 'Design Social Media Assets',
    description: 'Create banners for Facebook and Twitter',
    status: 'In Progress',
    priority: 'High',
    due_date: new Date(Date.now() + 86400000 * 2).toISOString(),
    assignee_id: '2',
    tags: ['design', 'social'],
    subtasks: [],
    attachments: [],
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    project_id: '1',
    title: 'Draft Blog Posts',
    status: 'To Do',
    priority: 'Medium',
    due_date: new Date(Date.now() + 86400000 * 5).toISOString(),
    assignee_id: '1',
    tags: ['content'],
    subtasks: [],
    attachments: [],
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    project_id: '2',
    title: 'QA Testing',
    status: 'To Do',
    priority: 'Urgent',
    due_date: new Date(Date.now() + 86400000).toISOString(),
    assignee_id: '3',
    tags: ['qa', 'bugfix'],
    subtasks: [],
    attachments: [],
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    project_id: '2',
    title: 'Finalize Requirements',
    status: 'Done',
    priority: 'High',
    due_date: new Date(Date.now() - 86400000).toISOString(),
    assignee_id: '1',
    tags: ['planning'],
    subtasks: [],
    attachments: [],
    created_at: new Date().toISOString(),
  },
  // Adding more tasks to reach ~20
  ...Array.from({ length: 16 }).map((_, i) => ({
    id: `${i + 5}`,
    project_id: ['1', '2', '3'][i % 3],
    title: `Task ${i + 5}`,
    description: `Description for task ${i + 5}`,
    status: (['To Do', 'In Progress', 'Done'][i % 3]) as any,
    priority: (['Low', 'Medium', 'High', 'Urgent'][i % 4]) as any,
    due_date: new Date(Date.now() + (i - 5) * 86400000).toISOString(),
    assignee_id: ['1', '2', '3'][i % 3],
    tags: ['tag' + i],
    subtasks: [],
    attachments: [],
    created_at: new Date().toISOString(),
  }))
];
