import { XPBar } from './XPBar';
import { useGameStore } from '@/store/gameStore';
import { Flame, Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface AppHeaderProps {
  onMobileMenuToggle?: () => void;
}

export function AppHeader({ onMobileMenuToggle }: AppHeaderProps) {
  const { dailyStreak } = useGameStore();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-border glass-surface flex items-center px-4 gap-4">
      <button onClick={onMobileMenuToggle} className="lg:hidden text-muted-foreground">
        <Menu className="h-5 w-5" />
      </button>
      <div className="flex-1">
        <XPBar />
      </div>
      <button onClick={toggleTheme} className="text-muted-foreground hover:text-foreground transition-colors p-2">
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
      <div className="flex items-center gap-2 text-accent">
        <Flame className="h-4 w-4 animate-streak-flame" />
        <span className="stat-value text-sm">{dailyStreak}</span>
      </div>
    </header>
  );
}
