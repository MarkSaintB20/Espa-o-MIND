'use client';

import { useStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { notFound, useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Calendar, Flag, Tag, CheckSquare, Paperclip, Send } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Status, Priority } from '@/types';

interface TaskPageProps {
  params: {
    id: string;
  };
}

export default function TaskPage({ params }: TaskPageProps) {
  const { tasks, updateTask } = useStore();
  const router = useRouter();
  const task = tasks.find((t) => t.id === params.id);
  const [comment, setComment] = useState('');

  if (!task) {
    notFound();
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateTask({ ...task, status: e.target.value as Status });
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateTask({ ...task, priority: e.target.value as Priority });
  };

  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <button
            onClick={() => router.back()}
            className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <div className="mb-4 flex items-center gap-4">
                  <select
                    value={task.status}
                    onChange={handleStatusChange}
                    className="rounded-md border bg-background px-3 py-1 text-sm font-medium"
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                  <select
                    value={task.priority}
                    onChange={handlePriorityChange}
                    className="rounded-md border bg-background px-3 py-1 text-sm font-medium"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <h1 className="mb-4 text-3xl font-bold">{task.title}</h1>

                <div className="prose dark:prose-invert max-w-none">
                   <h3 className="text-sm font-semibold text-muted-foreground uppercase">Description</h3>
                   <p className="mt-2 text-base leading-relaxed">{task.description || 'No description provided.'}</p>
                </div>

                <div className="mt-8">
                   <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase flex items-center gap-2">
                     <CheckSquare className="h-4 w-4" /> Subtasks
                   </h3>
                   <div className="space-y-2">
                     {task.subtasks.length > 0 ? (
                       task.subtasks.map(st => (
                         <div key={st.id} className="flex items-center gap-2">
                           <input type="checkbox" checked={st.completed} readOnly className="h-4 w-4 rounded border-gray-300" />
                           <span className={st.completed ? 'line-through text-muted-foreground' : ''}>{st.title}</span>
                         </div>
                       ))
                     ) : (
                       <p className="text-sm text-muted-foreground italic">No subtasks</p>
                     )}
                     <button className="text-sm text-primary hover:underline">+ Add subtask</button>
                   </div>
                </div>

                <div className="mt-8">
                   <h3 className="mb-3 text-sm font-semibold text-muted-foreground uppercase flex items-center gap-2">
                     <Paperclip className="h-4 w-4" /> Attachments
                   </h3>
                    {task.attachments.length > 0 ? (
                       <div className="grid grid-cols-2 gap-4">
                         {task.attachments.map((url, i) => (
                           <div key={i} className="aspect-video bg-muted rounded flex items-center justify-center">
                             Attachment {i + 1}
                           </div>
                         ))}
                       </div>
                     ) : (
                       <p className="text-sm text-muted-foreground italic">No attachments</p>
                     )}
                     <button className="mt-2 text-sm text-primary hover:underline">+ Upload file</button>
                </div>

              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Comments</h3>
                <div className="space-y-4">
                  {/* Mock comments */}
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-gray-300 flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">Alice Johnson</span>
                        <span className="text-xs text-muted-foreground">2 hours ago</span>
                      </div>
                      <p className="text-sm mt-1">Can you update the status on this?</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-300 flex-shrink-0" />
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm pr-10"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <button className="absolute right-2 top-2 text-primary">
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
               <Card className="p-4 space-y-4">
                 <div className="space-y-1">
                   <span className="text-xs font-medium text-muted-foreground uppercase">Created By</span>
                   <div className="flex items-center gap-2">
                     <div className="h-6 w-6 rounded-full bg-gray-300" />
                     <span className="text-sm">Owner Name</span>
                   </div>
                 </div>

                 <div className="space-y-1">
                   <span className="text-xs font-medium text-muted-foreground uppercase">Assignee</span>
                   <div className="flex items-center gap-2">
                     {task.assignee_id ? (
                        <>
                           <div className="h-6 w-6 rounded-full bg-gray-300" />
                           <span className="text-sm">Assignee Name</span>
                        </>
                     ) : (
                        <span className="text-sm text-muted-foreground">Unassigned</span>
                     )}
                   </div>
                 </div>

                 <div className="space-y-1">
                   <span className="text-xs font-medium text-muted-foreground uppercase">Due Date</span>
                   <div className="flex items-center gap-2">
                     <Calendar className="h-4 w-4 text-muted-foreground" />
                     <span className="text-sm">{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No date'}</span>
                   </div>
                 </div>

                 <div className="space-y-1">
                   <span className="text-xs font-medium text-muted-foreground uppercase">Tags</span>
                   <div className="flex flex-wrap gap-2">
                     {task.tags.map(tag => (
                       <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs">
                         <Tag className="h-3 w-3" />
                         {tag}
                       </span>
                     ))}
                     <button className="text-xs text-muted-foreground hover:text-foreground">+ Add tag</button>
                   </div>
                 </div>
               </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
