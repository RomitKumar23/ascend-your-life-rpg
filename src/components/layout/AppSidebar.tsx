import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ListTodo, Repeat, Gift, Trophy,
  Bot, Users, User, Settings, Swords, ChevronLeft, ChevronRight, Target
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useGameStore } from '@/store/gameStore';

const navItems = [
  { title: 'Dashboard', path: '/', icon: LayoutDashboard },
  { title: 'Tasks', path: '/tasks', icon: ListTodo },
  { title: 'Habits', path: '/habits', icon: Repeat },
  { title: 'Goals', path: '/goals', icon: Target },
  { title: 'Rewards', path: '/rewards', icon: Gift },
  { title: 'Leaderboard', path: '/leaderboard', icon: Trophy },
  { title: 'AI Coach', path: '/ai-coach', icon: Bot },
  { title: 'Community', path: '/community', icon: Users },
  { title: 'Profile', path: '/profile', icon: User },
  { title: 'Settings', path: '/settings', icon: Settings },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { level, playerName } = useGameStore();
  const location = useLocation();

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen z-40 flex flex-col border-r border-border bg-sidebar transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-border h-16">
        <Swords className="h-6 w-6 text-primary shrink-0" />
        {!collapsed && (
          <span className="heading-display text-lg text-foreground tracking-widest">ASCEND</span>
        )}
      </div>

      {/* Player Badge */}
      {!collapsed && (
        <div className="p-4 border-b border-border">
          <div className="glass-surface p-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Active Hunter</p>
            <p className="heading-display text-sm text-foreground mt-1">{playerName}</p>
            <p className="stat-value text-xs text-primary mt-1">LVL {level}</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-2.5 mx-2 mb-1 text-sm transition-all duration-200 border-l-2",
              isActive
                ? "border-primary bg-primary/10 text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 border-t border-border text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="h-4 w-4 mx-auto" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
    </aside>
  );
}
