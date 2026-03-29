import { useGameStore, Goal, GoalStatus } from '@/store/gameStore';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, X, Target, Calendar, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const statusConfig: Record<GoalStatus, { label: string; className: string }> = {
  pending: { label: 'PENDING', className: 'bg-muted text-muted-foreground border border-border' },
  'in-progress': { label: 'IN PROGRESS', className: 'bg-info/20 text-info border border-info/30' },
  completed: { label: 'COMPLETED', className: 'bg-success/20 text-success border border-success/30' },
  failed: { label: 'FAILED', className: 'bg-destructive/20 text-destructive border border-destructive/30' },
};

export default function Goals() {
  const { goals, addGoal, updateGoalStatus, totalXP } = useGameStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', description: '', targetDate: '', xpReward: 100 });
  const [datePickerDate, setDatePickerDate] = useState<Date | undefined>();

  const handleAdd = () => {
    if (!newGoal.title) return;
    addGoal({ ...newGoal, targetDate: datePickerDate ? format(datePickerDate, 'yyyy-MM-dd') : '' });
    setNewGoal({ title: '', description: '', targetDate: '', xpReward: 100 });
    setDatePickerDate(undefined);
    setShowAdd(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl">OBJECTIVES</h1>
          <p className="text-sm text-muted-foreground">Long-term mission targets</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 px-4 py-2 border border-primary text-primary text-xs uppercase tracking-wider hover:bg-primary/10 transition-colors"
        >
          {showAdd ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          {showAdd ? 'CANCEL' : 'NEW GOAL'}
        </button>
      </div>

      {showAdd && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="glass-surface p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={newGoal.title}
              onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
              placeholder="Goal title..."
              className="bg-secondary border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <input
              value={newGoal.description}
              onChange={e => setNewGoal({ ...newGoal, description: e.target.value })}
              placeholder="Description..."
              className="bg-secondary border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <Popover>
              <PopoverTrigger asChild>
                <button className={cn(
                  "flex items-center gap-2 bg-secondary border border-border px-3 py-2 text-sm text-left",
                  datePickerDate ? "text-foreground" : "text-muted-foreground"
                )}>
                  <Calendar className="h-3 w-3" />
                  {datePickerDate ? format(datePickerDate, 'PPP') : 'Target date...'}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarPicker
                  mode="single"
                  selected={datePickerDate}
                  onSelect={setDatePickerDate}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            <div className="flex gap-3">
              <input
                type="number"
                value={newGoal.xpReward}
                onChange={e => setNewGoal({ ...newGoal, xpReward: Number(e.target.value) })}
                placeholder="XP reward"
                className="flex-1 bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
              />
              <button onClick={handleAdd} className="bg-primary text-primary-foreground px-4 py-2 text-xs uppercase tracking-wider hover:bg-primary/90 transition-colors">
                CREATE
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {goals.map(goal => {
          const progress = goal.status === 'completed' ? 100 : goal.status === 'failed' ? 0 : Math.min((totalXP / goal.xpReward) * 30, 90);
          const config = statusConfig[goal.status];
          return (
            <motion.div key={goal.id} className="glass-surface p-5 space-y-4" whileHover={{ scale: 1.01 }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold">{goal.title}</h3>
                </div>
                <span className={cn("text-[10px] px-2 py-0.5 uppercase tracking-wider", config.className)}>
                  {config.label}
                </span>
              </div>

              {goal.description && (
                <p className="text-xs text-muted-foreground">{goal.description}</p>
              )}

              <div className="h-1.5 bg-secondary">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  style={{ boxShadow: '0 0 8px hsl(var(--primary) / 0.4)' }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                {goal.targetDate && (
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{goal.targetDate}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Zap className="h-3 w-3 text-accent" />
                  <span className="stat-value text-accent">{goal.xpReward} XP</span>
                </div>
              </div>

              <div className="flex gap-1">
                {(['pending', 'in-progress', 'completed', 'failed'] as GoalStatus[]).map(s => (
                  <button
                    key={s}
                    onClick={() => updateGoalStatus(goal.id, s)}
                    className={cn(
                      "flex-1 text-[10px] py-1 uppercase tracking-wider transition-colors border",
                      goal.status === s
                        ? statusConfig[s].className
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {s.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {goals.length === 0 && (
        <div className="glass-surface p-12 text-center">
          <Target className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No objectives set. Create your first goal.</p>
        </div>
      )}
    </motion.div>
  );
}
