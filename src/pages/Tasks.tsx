import { useGameStore, TaskStatus, Difficulty, MissionType } from '@/store/gameStore';
import { TaskCard } from '@/components/game/TaskCard';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const columns: { status: TaskStatus; label: string; color: string }[] = [
  { status: 'todo', label: 'TO DO', color: 'border-muted-foreground' },
  { status: 'in-progress', label: 'IN PROGRESS', color: 'border-primary' },
  { status: 'completed', label: 'COMPLETED', color: 'border-success' },
  { status: 'failed', label: 'FAILED', color: 'border-destructive' },
];

const missionTypes: { value: MissionType | 'all'; label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'daily', label: 'DAILY' },
  { value: 'habit', label: 'HABIT' },
  { value: 'goal', label: 'GOAL' },
];

export default function Tasks() {
  const { tasks, addTask, moveTask } = useGameStore();
  const [showAdd, setShowAdd] = useState(false);
  const [missionFilter, setMissionFilter] = useState<MissionType | 'all'>('all');
  const [newTask, setNewTask] = useState({ title: '', difficulty: 'medium' as Difficulty, xpReward: 40, category: 'Work', missionType: 'daily' as MissionType });

  const handleAdd = () => {
    if (!newTask.title) return;
    addTask(newTask);
    setNewTask({ title: '', difficulty: 'medium', xpReward: 40, category: 'Work', missionType: 'daily' });
    setShowAdd(false);
  };

  const filteredTasks = missionFilter === 'all' ? tasks : tasks.filter(t => t.missionType === missionFilter);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl">MISSION LOG</h1>
          <p className="text-sm text-muted-foreground">Task management operations</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 px-4 py-2 border border-primary text-primary text-xs uppercase tracking-wider hover:bg-primary/10 transition-colors"
        >
          {showAdd ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
          {showAdd ? 'CANCEL' : 'NEW MISSION'}
        </button>
      </div>

      {showAdd && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="glass-surface p-4">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <input
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="Mission objective..."
              className="bg-secondary border border-border px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary sm:col-span-2"
            />
            <select
              value={newTask.difficulty}
              onChange={e => setNewTask({ ...newTask, difficulty: e.target.value as Difficulty, xpReward: { easy: 20, medium: 40, hard: 80, boss: 150 }[e.target.value as Difficulty] })}
              className="bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
            >
              <option value="easy">EASY</option>
              <option value="medium">MEDIUM</option>
              <option value="hard">HARD</option>
              <option value="boss">BOSS</option>
            </select>
            <select
              value={newTask.missionType}
              onChange={e => setNewTask({ ...newTask, missionType: e.target.value as MissionType })}
              className="bg-secondary border border-border px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
            >
              <option value="daily">DAILY</option>
              <option value="habit">HABIT</option>
              <option value="goal">GOAL</option>
            </select>
            <button onClick={handleAdd} className="bg-primary text-primary-foreground px-4 py-2 text-xs uppercase tracking-wider hover:bg-primary/90 transition-colors">
              DEPLOY
            </button>
          </div>
        </motion.div>
      )}

      {/* Mission Type Filter */}
      <div className="flex items-center gap-2">
        <Filter className="h-3 w-3 text-muted-foreground" />
        {missionTypes.map(mt => (
          <button
            key={mt.value}
            onClick={() => setMissionFilter(mt.value)}
            className={cn(
              "text-[10px] uppercase tracking-wider px-3 py-1.5 border transition-colors",
              missionFilter === mt.value
                ? "border-primary text-primary bg-primary/10"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {mt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map(col => (
          <div key={col.status}>
            <div className={cn("flex items-center gap-2 mb-3 pb-2 border-b", col.color)}>
              <h2 className="heading-display text-xs">{col.label}</h2>
              <span className="stat-value text-xs text-muted-foreground">
                {filteredTasks.filter(t => t.status === col.status).length}
              </span>
            </div>
            <div className="space-y-2">
              {filteredTasks.filter(t => t.status === col.status).map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
