import { Habit, useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Flame } from 'lucide-react';

export function HabitCard({ habit }: { habit: Habit }) {
  const { toggleHabit } = useGameStore();

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={() => toggleHabit(habit.id)}
      className={cn(
        "glass-surface-hover p-4 text-left w-full transition-all",
        habit.completedToday && "border-primary/30 glow-primary"
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{habit.icon}</span>
        {habit.completedToday && (
          <div className="h-5 w-5 bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs">✓</span>
          </div>
        )}
      </div>
      <p className="text-sm font-medium mb-1">{habit.name}</p>
      <div className="flex items-center gap-1">
        <Flame className="h-3 w-3 text-accent" />
        <span className="stat-value text-xs text-accent">{habit.streak} days</span>
      </div>
    </motion.button>
  );
}

export function HabitHeatmap({ habit }: { habit: Habit }) {
  return (
    <div className="glass-surface p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{habit.icon}</span>
          <span className="text-sm font-medium">{habit.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <Flame className="h-3 w-3 text-accent" />
          <span className="stat-value text-xs text-accent">{habit.streak} days</span>
        </div>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {habit.history.map((completed, i) => (
          <div
            key={i}
            className={cn(
              "h-3 w-full",
              completed ? "bg-primary/60" : "bg-secondary"
            )}
          />
        ))}
      </div>
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => useGameStore.getState().toggleHabit(habit.id)}
        className={cn(
          "w-full mt-3 py-2 text-xs uppercase tracking-wider font-medium transition-all border",
          habit.completedToday
            ? "border-primary bg-primary/10 text-primary"
            : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
        )}
      >
        {habit.completedToday ? 'COMPLETED' : 'MARK COMPLETE'}
      </motion.button>
    </div>
  );
}
