'use client';

import { useStore } from '@/lib/store';
import { Card } from '@/components/ui/Card';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function DashboardPage() {
  const { tasks } = useStore();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Done').length;
  const overdueTasks = tasks.filter((t) => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'Done').length;

  const statusData = [
    { name: 'To Do', value: tasks.filter((t) => t.status === 'To Do').length, color: '#e5e7eb' },
    { name: 'In Progress', value: tasks.filter((t) => t.status === 'In Progress').length, color: '#3b82f6' },
    { name: 'Done', value: tasks.filter((t) => t.status === 'Done').length, color: '#22c55e' },
  ];

  const priorityData = [
    { name: 'Low', tasks: tasks.filter((t) => t.priority === 'Low').length },
    { name: 'Medium', tasks: tasks.filter((t) => t.priority === 'Medium').length },
    { name: 'High', tasks: tasks.filter((t) => t.priority === 'High').length },
    { name: 'Urgent', tasks: tasks.filter((t) => t.priority === 'Urgent').length },
  ];

  const layouts = {
    lg: [
      { i: 'stats', x: 0, y: 0, w: 12, h: 2 },
      { i: 'status-chart', x: 0, y: 2, w: 4, h: 6 },
      { i: 'priority-chart', x: 4, y: 2, w: 4, h: 6 },
      { i: 'recent-tasks', x: 8, y: 2, w: 4, h: 6 },
    ],
  };

  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

          <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={60}
            draggableHandle=".drag-handle"
          >
            <div key="stats" className="grid grid-cols-3 gap-4">
               <Card className="flex items-center gap-4 p-4">
                 <div className="rounded-full bg-blue-100 p-3 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                   <Clock className="h-6 w-6" />
                 </div>
                 <div>
                   <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
                   <p className="text-2xl font-bold">{totalTasks}</p>
                 </div>
               </Card>
               <Card className="flex items-center gap-4 p-4">
                 <div className="rounded-full bg-green-100 p-3 text-green-600 dark:bg-green-900 dark:text-green-300">
                   <CheckCircle2 className="h-6 w-6" />
                 </div>
                 <div>
                   <p className="text-sm font-medium text-muted-foreground">Completed</p>
                   <p className="text-2xl font-bold">{completedTasks}</p>
                 </div>
               </Card>
               <Card className="flex items-center gap-4 p-4">
                 <div className="rounded-full bg-red-100 p-3 text-red-600 dark:bg-red-900 dark:text-red-300">
                   <AlertCircle className="h-6 w-6" />
                 </div>
                 <div>
                   <p className="text-sm font-medium text-muted-foreground">Overdue</p>
                   <p className="text-2xl font-bold">{overdueTasks}</p>
                 </div>
               </Card>
            </div>

            <div key="status-chart" className="h-full">
              <Card className="h-full flex flex-col">
                <div className="drag-handle cursor-move border-b p-3 font-semibold">
                  Task Status
                </div>
                <div className="flex-1 p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            <div key="priority-chart" className="h-full">
              <Card className="h-full flex flex-col">
                <div className="drag-handle cursor-move border-b p-3 font-semibold">
                  Task Priority
                </div>
                <div className="flex-1 p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={priorityData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="tasks" fill="#8884d8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            <div key="recent-tasks" className="h-full">
              <Card className="h-full flex flex-col overflow-hidden">
                <div className="drag-handle cursor-move border-b p-3 font-semibold">
                  Recent Tasks
                </div>
                <div className="flex-1 overflow-auto p-0">
                  {tasks.slice(0, 5).map((task) => (
                    <div key={task.id} className="border-b p-3 last:border-0 hover:bg-muted/50">
                      <div className="flex items-center justify-between">
                        <span className="font-medium truncate">{task.title}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          task.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                          task.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Due: {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

          </ResponsiveGridLayout>
        </main>
      </div>
    </div>
  );
}
