'use client';

import { useStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { KanbanBoard } from '@/components/project/KanbanBoard';
import { notFound } from 'next/navigation';
import { useState } from 'react';
import { LayoutGrid, List, Calendar as CalendarIcon, BarChart2 } from 'lucide-react';
import { ListView } from '@/components/project/ListView';
import { GanttView } from '@/components/project/GanttView';
import { CalendarView } from '@/components/project/CalendarView';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

type ViewType = 'kanban' | 'list' | 'gantt' | 'calendar';

export default function ProjectPage({ params }: ProjectPageProps) {
  const { projects, tasks } = useStore();
  const [currentView, setCurrentView] = useState<ViewType>('kanban');

  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const projectTasks = tasks.filter((t) => t.project_id === project.id);

  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold">{project.name}</h1>
              <p className="text-muted-foreground">{project.description}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border bg-card p-1">
              <button
                onClick={() => setCurrentView('kanban')}
                className={`flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                  currentView === 'kanban' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                Board
              </button>
              <button
                onClick={() => setCurrentView('list')}
                className={`flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                  currentView === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                }`}
              >
                <List className="h-4 w-4" />
                List
              </button>
              <button
                 onClick={() => setCurrentView('gantt')}
                 className={`flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                   currentView === 'gantt' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                 }`}
              >
                <BarChart2 className="h-4 w-4" />
                Gantt
              </button>
               <button
                 onClick={() => setCurrentView('calendar')}
                 className={`flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                   currentView === 'calendar' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                 }`}
              >
                <CalendarIcon className="h-4 w-4" />
                Calendar
              </button>
            </div>
          </div>

          <div className="h-[calc(100vh-200px)]">
            {currentView === 'kanban' && <KanbanBoard tasks={projectTasks} projectId={project.id} />}
            {currentView === 'list' && <ListView tasks={projectTasks} />}
            {currentView === 'gantt' && <GanttView tasks={projectTasks} />}
            {currentView === 'calendar' && <CalendarView tasks={projectTasks} />}
          </div>
        </main>
      </div>
    </div>
  );
}
