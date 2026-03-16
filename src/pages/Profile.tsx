import { useGameStore } from '@/store/gameStore';
import { StatCard } from '@/components/game/StatCard';
import { motion } from 'framer-motion';
import { Shield, Trophy, Flame, Target } from 'lucide-react';

const achievements = [
  { name: 'First Blood', desc: 'Complete your first task', unlocked: true },
  { name: 'Streak Master', desc: 'Maintain a 7-day streak', unlocked: true },
  { name: 'Iron Will', desc: 'Complete 50 tasks', unlocked: true },
  { name: 'Boss Slayer', desc: 'Complete a boss-level task', unlocked: false },
  { name: 'Century', desc: 'Reach 100 total tasks', unlocked: false },
  { name: 'Shadow Monarch', desc: 'Reach level 50', unlocked: false },
];

export default function Profile() {
  const { playerName, level, totalXP, dailyStreak, stats, habits, tasks } = useGameStore();
  const completedTasks = tasks.filter(t => t.status === 'completed').length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="heading-display text-2xl">HUNTER PROFILE</h1>
        <p className="text-sm text-muted-foreground">Performance analytics</p>
      </div>

      {/* Profile Card */}
      <div className="glass-surface p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="h-20 w-20 bg-primary/20 border border-primary/30 flex items-center justify-center glow-primary">
            <Shield className="h-10 w-10 text-primary" />
          </div>
          <div>
            <h2 className="heading-display text-2xl">{playerName}</h2>
            <p className="stat-value text-primary text-lg">LEVEL {level}</p>
            <p className="stat-value text-xs text-muted-foreground mt-1">{totalXP.toLocaleString()} LIFETIME XP</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="text-center glass-surface p-4">
            <Target className="h-5 w-5 mx-auto mb-2 text-primary" />
            <p className="stat-value text-2xl">{completedTasks}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Missions Done</p>
          </div>
          <div className="text-center glass-surface p-4">
            <Flame className="h-5 w-5 mx-auto mb-2 text-accent" />
            <p className="stat-value text-2xl text-accent">{dailyStreak}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Day Streak</p>
          </div>
          <div className="text-center glass-surface p-4">
            <Trophy className="h-5 w-5 mx-auto mb-2 text-accent" />
            <p className="stat-value text-2xl">{achievements.filter(a => a.unlocked).length}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Achievements</p>
          </div>
        </div>

        <div className="space-y-3">
          <StatCard label="Strength" value={stats.strength} />
          <StatCard label="Discipline" value={stats.discipline} />
          <StatCard label="Focus" value={stats.focus} />
          <StatCard label="Health" value={stats.health} />
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h2 className="heading-display text-sm mb-3">ACHIEVEMENTS</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {achievements.map(a => (
            <div key={a.name} className={`glass-surface p-4 ${!a.unlocked ? 'opacity-40' : ''}`}>
              <div className="flex items-center gap-3">
                <Trophy className={`h-4 w-4 ${a.unlocked ? 'text-accent' : 'text-muted-foreground'}`} />
                <div>
                  <p className="text-sm font-medium">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
