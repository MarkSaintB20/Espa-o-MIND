'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Layout, List, Calendar, Settings, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/lib/store';

export function Sidebar() {
  const pathname = usePathname();
  const { projects } = useStore();

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    // { href: '/tasks', label: 'My Tasks', icon: List },
    // { href: '/calendar', label: 'Calendar', icon: Calendar },
  ];

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card text-card-foreground hidden md:flex">
      <div className="flex h-14 items-center border-b px-4 font-bold text-xl">
        TaskFlow
      </div>
      <div className="flex-1 overflow-auto py-4">
        <nav className="space-y-1 px-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                pathname === link.href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 px-4 text-xs font-semibold uppercase text-muted-foreground">
          Projects
        </div>
        <nav className="mt-2 space-y-1 px-2">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
                pathname === `/projects/${project.id}` ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
              )}
            >
              <Folder className="h-4 w-4" />
              {project.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </div>
    </div>
  );
}
