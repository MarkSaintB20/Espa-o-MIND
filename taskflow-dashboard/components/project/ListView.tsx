'use client';

import { Task } from '@/types';
import { Card } from '@/components/ui/Card';

interface ListViewProps {
  tasks: Task[];
}

export function ListView({ tasks }: ListViewProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-12 gap-4 rounded-lg bg-muted p-3 text-sm font-medium text-muted-foreground">
        <div className="col-span-5">Title</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-2">Priority</div>
        <div className="col-span-2">Due Date</div>
        <div className="col-span-1">Assignee</div>
      </div>
      {tasks.map((task) => (
        <Card key={task.id} className="grid grid-cols-12 items-center gap-4 p-3 hover:bg-accent/50">
          <div className="col-span-5 font-medium">{task.title}</div>
          <div className="col-span-2">
            <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
               task.status === 'Done' ? 'bg-green-100 text-green-700' :
               task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
               'bg-gray-100 text-gray-700'
            }`}>
              {task.status}
            </span>
          </div>
          <div className="col-span-2">
             <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                 task.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                 task.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                 task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                 'bg-blue-100 text-blue-700'
             }`}>
               {task.priority}
             </span>
          </div>
          <div className="col-span-2 text-sm text-muted-foreground">
            {task.due_date ? new Date(task.due_date).toLocaleDateString() : '-'}
          </div>
          <div className="col-span-1">
             {task.assignee_id && <div className="h-6 w-6 rounded-full bg-gray-300" />}
          </div>
        </Card>
      ))}
    </div>
  );
}
