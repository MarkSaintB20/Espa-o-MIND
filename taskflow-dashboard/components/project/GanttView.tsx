'use client';

import { Task } from '@/types';
import { Chart } from 'react-google-charts';

interface GanttViewProps {
  tasks: Task[];
}

export function GanttView({ tasks }: GanttViewProps) {
  // Transform tasks to Google Charts Gantt format
  const columns = [
    { type: 'string', label: 'Task ID' },
    { type: 'string', label: 'Task Name' },
    { type: 'string', label: 'Resource' },
    { type: 'date', label: 'Start Date' },
    { type: 'date', label: 'End Date' },
    { type: 'number', label: 'Duration' },
    { type: 'number', label: 'Percent Complete' },
    { type: 'string', label: 'Dependencies' },
  ];

  const rows = tasks.map((task) => {
    const startDate = new Date(task.created_at); // Simplification: using created_at as start
    let endDate = task.due_date ? new Date(task.due_date) : new Date(startDate.getTime() + 86400000); // Default to 1 day if no due date

    // Ensure end date is after start date
    if (endDate <= startDate) {
        endDate = new Date(startDate.getTime() + 86400000);
    }

    return [
      task.id,
      task.title,
      task.priority,
      startDate,
      endDate,
      null,
      task.status === 'Done' ? 100 : task.status === 'In Progress' ? 50 : 0,
      null,
    ];
  });

  const data = [columns, ...rows];

  const options = {
    height: tasks.length * 40 + 50,
    gantt: {
      trackHeight: 30,
    },
  };

  return (
    <div className="h-full w-full overflow-auto rounded-lg bg-card p-4">
      <Chart
        chartType="Gantt"
        width="100%"
        height="100%"
        data={data}
        options={options}
      />
    </div>
  );
}
