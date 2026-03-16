import { useGameStore } from '@/store/gameStore';
import { StatCard } from '@/components/game/StatCard';
import { TaskCard } from '@/components/game/TaskCard';
import { HabitCard } from '@/components/game/HabitCard';
import { motion } from 'framer-motion';
import { Shield, Zap, Gift } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const { playerName, level, currentXP, xpToNext, totalXP, dailyStreak, stats, tasks, habits, rewards, weeklyXP } = useGameStore();
  const todayTasks = tasks.filter(t => t.status !== 'completed' && t.status !== 'failed');

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="heading-display text-2xl mb-1">COMMAND CENTER</h1>
        <p className="text-sm text-muted-foreground">Current operations status</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Character Status - L1 */}
        <motion.div variants={item} className="lg:col-span-4 space-y-6">
          {/* Character Card */}
          <div className="glass-surface p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 bg-primary/20 border border-primary/30 flex items-center justify-center glow-primary">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="heading-display text-lg">{playerName}</p>
                <p className="stat-value text-sm text-primary">LEVEL {level}</p>
                <p className="stat-value text-xs text-muted-foreground">{totalXP.toLocaleString()} TOTAL XP</p>
              </div>
            </div>

            <div className="space-y-3">
              <StatCard label="STR" value={stats.strength} />
              <StatCard label="DISC" value={stats.discipline} />
              <StatCard label="FOCUS" value={stats.focus} />
              <StatCard label="HP" value={stats.health} />
            </div>
          </div>

          {/* Daily Streak */}
          <div className="glass-surface p-6">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Daily Streak</p>
            <div className="flex items-baseline gap-2">
              <span className="stat-value text-4xl text-accent text-glow-gold">{dailyStreak}</span>
              <span className="text-xs text-muted-foreground">DAYS</span>
            </div>
          </div>

          {/* Weekly XP Graph */}
          <div className="glass-surface p-6">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Weekly XP</p>
            <div className="flex items-end gap-1 h-24">
              {weeklyXP.map((xp, i) => {
                const max = Math.max(...weeklyXP);
                const height = (xp / max) * 100;
                return (
                  <motion.div
                    key={i}
                    className="flex-1 bg-primary/60 relative group"
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 100, damping: 15 }}
                    style={{ boxShadow: '0 0 8px hsl(var(--primary) / 0.3)' }}
                  >
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 stat-value text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      {xp}
                    </span>
                  </motion.div>
                );
              })}
            </div>
            <div className="flex justify-between mt-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className="text-[10px] text-muted-foreground flex-1 text-center">{d}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Operations - L2 */}
        <motion.div variants={item} className="lg:col-span-8 space-y-6">
          {/* Today's Tasks */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="heading-display text-sm">ACTIVE MISSIONS</h2>
              <span className="stat-value text-xs text-muted-foreground">{todayTasks.length} PENDING</span>
            </div>
            <div className="space-y-2">
              {todayTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Habits */}
          <div>
            <h2 className="heading-display text-sm mb-3">DAILY PROTOCOLS</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {habits.map(habit => (
                <HabitCard key={habit.id} habit={habit} />
              ))}
            </div>
          </div>

          {/* Reward Progress */}
          <div>
            <h2 className="heading-display text-sm mb-3">REWARD TARGETS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rewards.filter(r => !r.unlocked).slice(0, 4).map(reward => {
                const progress = Math.min(totalXP / reward.xpCost, 1) * 100;
                return (
                  <div key={reward.id} className="glass-surface p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{reward.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{reward.name}</p>
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-accent" />
                          <span className="stat-value text-xs text-accent">{reward.xpCost} XP</span>
                        </div>
                      </div>
                    </div>
                    <div className="h-1 bg-secondary">
                      <div
                        className="h-full bg-accent transition-all"
                        style={{ width: `${progress}%`, boxShadow: '0 0 8px hsl(var(--gold) / 0.4)' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
