'use client';

import { Bell, Search, User } from 'lucide-react';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export function Header() {
  const { currentUser, logout } = useStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-6 lg:h-[60px]">
      <div className="flex flex-1 items-center gap-4">
        <form className="w-full max-w-sm">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search tasks..."
              className="w-full rounded-md border border-input bg-background pl-8 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
        </form>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>
        {currentUser ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{currentUser.name}</span>
            <img
              src={currentUser.avatar_url || 'https://github.com/shadcn.png'}
              alt={currentUser.name}
              className="h-8 w-8 rounded-full cursor-pointer"
              onClick={handleLogout}
              title="Click to logout"
            />
          </div>
        ) : (
          <button onClick={() => router.push('/login')} className="text-sm font-medium hover:underline">
            Login
          </button>
        )}
      </div>
    </header>
  );
}
