import { Task, MissionType, useGameStore } from '@/store/gameStore';
import { Check, X, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const difficultyStyles: Record<string, string> = {
  easy: 'difficulty-easy',
  medium: 'difficulty-medium',
  hard: 'difficulty-hard',
  boss: 'difficulty-boss',
};

const missionTypeStyles: Record<MissionType, { label: string; className: string }> = {
  daily: { label: 'DAILY', className: 'text-primary border-primary/30 bg-primary/10' },
  habit: { label: 'HABIT', className: 'text-accent border-accent/30 bg-accent/10' },
  goal: { label: 'GOAL', className: 'border-info/30 bg-info/10 text-info' },
};

export function TaskCard({ task }: { task: Task }) {
  const { completeTask, failTask } = useGameStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        "glass-surface-hover p-4 border-l-2 transition-all",
        task.status === 'completed' && "opacity-50 border-l-success",
        task.status === 'failed' && "opacity-50 border-l-destructive",
        task.status === 'todo' && "border-l-transparent",
        task.status === 'in-progress' && "border-l-primary",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "text-[10px] uppercase tracking-wider px-1.5 py-0.5 border font-medium",
              difficultyStyles[task.difficulty]
            )}>
              {task.difficulty}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
              {task.category}
            </span>
            {task.missionType && (
              <span className={cn(
                "text-[10px] uppercase tracking-wider px-1.5 py-0.5 border font-medium",
                missionTypeStyles[task.missionType].className
              )}>
                {missionTypeStyles[task.missionType].label}
              </span>
            )}
          </div>
          <p className={cn(
            "text-sm font-medium",
            task.status === 'completed' && "line-through text-muted-foreground"
          )}>
            {task.title}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <Zap className="h-3 w-3 text-accent" />
            <span className="stat-value text-xs text-accent">+{task.xpReward} XP</span>
            {task.deadline && (
              <span className="text-[10px] text-muted-foreground ml-2">{task.deadline}</span>
            )}
          </div>
        </div>

        {task.status !== 'completed' && task.status !== 'failed' && (
          <div className="flex gap-1">
            <button
              onClick={() => completeTask(task.id)}
              className="p-1.5 text-success hover:bg-success/10 transition-colors"
            >
              <Check className="h-4 w-4" />
            </button>
            <button
              onClick={() => failTask(task.id)}
              className="p-1.5 text-destructive hover:bg-destructive/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
