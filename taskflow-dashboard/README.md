# TaskFlow Dashboard

A modern, full-stack Task Management web application inspired by ClickUp, Trello, and Notion. Built with Next.js 14, Tailwind CSS, and Recharts.

## Features

- **Authentication**: Login/Register with Email/Google (Mocked for demo).
- **Dashboard**: Customizable widgets (Stats, Charts, Task Lists).
- **Project Views**:
    - **Kanban Board**: Drag and drop tasks.
    - **List View**: Detailed table of tasks.
    - **Gantt Chart**: Timeline view.
    - **Calendar**: Month/Week view.
- **Task Management**: Create, edit, and delete tasks with priorities, due dates, and assignees.
- **Responsive Design**: Mobile-first approach with dark mode support.

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Backend**: Supabase (Client setup included)
- **Charts**: Recharts, React Google Charts
- **Calendar**: FullCalendar
- **Drag & Drop**: react-beautiful-dnd, react-grid-layout

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open the app**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Supabase Setup (Optional)

To enable real backend functionality:

1.  Create a project at [Supabase](https://supabase.com).
2.  Copy your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
3.  Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
    ```
4.  Update `lib/supabase.ts` and `lib/store.ts` to fetch data from Supabase instead of mock data.

## Deployment

The application is ready for deployment on Vercel.

1.  Push code to GitHub.
2.  Import project into Vercel.
3.  Add environment variables.
4.  Deploy!
