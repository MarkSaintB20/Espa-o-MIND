'use client';

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Task, Status } from '@/types';
import { Card } from '@/components/ui/Card';
import { useStore } from '@/lib/store';
import { MoreHorizontal, Plus } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  projectId: string;
}

const columns: { id: Status; title: string }[] = [
  { id: 'To Do', title: 'To Do' },
  { id: 'In Progress', title: 'In Progress' },
  { id: 'Done', title: 'Done' },
];

export function KanbanBoard({ tasks, projectId }: KanbanBoardProps) {
  const { moveTask } = useStore();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true));
    return () => {
       cancelAnimationFrame(animation);
       setEnabled(false);
    };
  }, []);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const newStatus = destination.droppableId as Status;

    moveTask(draggableId, newStatus);
  };

  if (!enabled) {
      return (
        <div className="flex h-full gap-6 overflow-x-auto pb-4">
             {columns.map((col) => (
                <div key={col.id} className="w-80 flex-shrink-0 flex flex-col">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-700 dark:text-gray-200">
                          {col.title}
                          <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                            {tasks.filter((t) => t.status === col.id).length}
                          </span>
                        </h3>
                        <div className="flex gap-1">
                            <button className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <Plus className="h-4 w-4" />
                            </button>
                            <button className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-700">
                                <MoreHorizontal className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                     <div className="flex-1 rounded-lg bg-gray-50 p-2 dark:bg-gray-900/50">
                        {tasks
                          .filter((task) => task.status === col.id)
                          .map((task) => (
                            <Card key={task.id} className="mb-3 cursor-grab p-3 shadow-sm hover:shadow-md">
                                <div className="mb-2 flex items-start justify-between">
                                <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                    task.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                                    task.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                                    task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-blue-100 text-blue-700'
                                }`}>
                                    {task.priority}
                                </span>
                                </div>
                                <h4 className="mb-1 text-sm font-medium">{task.title}</h4>
                                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{task.due_date ? new Date(task.due_date).toLocaleDateString() : ''}</span>
                                    {task.assignee_id && (
                                        <div className="h-6 w-6 rounded-full bg-gray-300" />
                                    )}
                                </div>
                            </Card>
                          ))}
                     </div>
                </div>
             ))}
        </div>
      );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-full gap-6 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.id} className="w-80 flex-shrink-0 flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">
                {col.title}
                <span className="ml-2 rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                  {tasks.filter((t) => t.status === col.id).length}
                </span>
              </h3>
               <div className="flex gap-1">
                    <button className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <Plus className="h-4 w-4" />
                    </button>
                    <button className="rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-700">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>
            </div>
            <Droppable droppableId={col.id}>
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="flex-1 rounded-lg bg-gray-50 p-2 dark:bg-gray-900/50 min-h-[150px]"
                >
                  {tasks
                    .filter((task) => task.status === col.id)
                    .map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided) => (
                          <Card
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="mb-3 cursor-grab p-3 shadow-sm hover:shadow-md"
                            style={provided.draggableProps.style}
                          >
                            <div className="mb-2 flex items-start justify-between">
                              <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                task.priority === 'Urgent' ? 'bg-red-100 text-red-700' :
                                task.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                                task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-blue-100 text-blue-700'
                              }`}>
                                {task.priority}
                              </span>
                            </div>
                            <h4 className="mb-1 text-sm font-medium">{task.title}</h4>
                            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                              <span>{task.due_date ? new Date(task.due_date).toLocaleDateString() : ''}</span>
                               {task.assignee_id && (
                                    <div className="h-6 w-6 rounded-full bg-gray-300" title={`Assignee: ${task.assignee_id}`} />
                                )}
                            </div>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}
