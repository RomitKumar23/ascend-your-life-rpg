import { XPBar } from './XPBar';
import { useGameStore } from '@/store/gameStore';
import { Flame, Menu } from 'lucide-react';

interface AppHeaderProps {
  onMobileMenuToggle?: () => void;
}

export function AppHeader({ onMobileMenuToggle }: AppHeaderProps) {
  const { dailyStreak } = useGameStore();

  return (
    <header className="h-16 border-b border-border glass-surface flex items-center px-4 gap-4">
      <button onClick={onMobileMenuToggle} className="lg:hidden text-muted-foreground">
        <Menu className="h-5 w-5" />
      </button>
      <div className="flex-1">
        <XPBar />
      </div>
      <div className="flex items-center gap-2 text-accent">
        <Flame className="h-4 w-4 animate-streak-flame" />
        <span className="stat-value text-sm">{dailyStreak}</span>
      </div>
    </header>
  );
}
