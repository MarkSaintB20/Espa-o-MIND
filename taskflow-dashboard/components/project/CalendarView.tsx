'use client';

import { Task } from '@/types';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

interface CalendarViewProps {
  tasks: Task[];
}

export function CalendarView({ tasks }: CalendarViewProps) {
  const events = tasks.map((task) => ({
    id: task.id,
    title: task.title,
    start: task.due_date || task.created_at, // Fallback to created_at if no due date
    backgroundColor:
      task.priority === 'Urgent' ? '#ef4444' :
      task.priority === 'High' ? '#f97316' :
      task.priority === 'Medium' ? '#eab308' :
      '#3b82f6',
    borderColor: 'transparent',
  }));

  return (
    <div className="h-full rounded-lg bg-card p-4">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        events={events}
        height="100%"
      />
    </div>
  );
}
