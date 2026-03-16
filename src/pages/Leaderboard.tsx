import { useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Leaderboard() {
  const { leaderboard, playerName } = useGameStore();
  const sorted = [...leaderboard].sort((a, b) => a.rank - b.rank);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">GLOBAL RANKINGS</h1>
        <p className="text-sm text-muted-foreground">Hunter leaderboard</p>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {sorted.slice(0, 3).map((entry, i) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass-surface p-6 text-center",
              i === 0 && "border-accent/30 glow-gold",
              i === 1 && "border-muted-foreground/30",
              i === 2 && "border-orange-500/30"
            )}
          >
            <div className={cn(
              "h-12 w-12 mx-auto mb-3 flex items-center justify-center text-sm font-bold heading-display",
              i === 0 && "bg-accent/20 text-accent",
              i === 1 && "bg-muted text-muted-foreground",
              i === 2 && "bg-orange-500/20 text-orange-400"
            )}>
              {entry.avatar}
            </div>
            <Trophy className={cn(
              "h-4 w-4 mx-auto mb-2",
              i === 0 && "text-accent",
              i === 1 && "text-muted-foreground",
              i === 2 && "text-orange-400"
            )} />
            <p className="heading-display text-sm">{entry.name}</p>
            <p className="stat-value text-xs text-primary mt-1">LVL {entry.level}</p>
            <p className="stat-value text-xs text-muted-foreground">{entry.xp.toLocaleString()} XP</p>
          </motion.div>
        ))}
      </div>

      {/* Full List */}
      <div className="glass-surface overflow-hidden">
        <div className="grid grid-cols-5 gap-4 p-3 border-b border-border text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>Rank</span><span>Hunter</span><span>Level</span><span>Total XP</span><span>Weekly</span>
        </div>
        {sorted.map(entry => (
          <div
            key={entry.rank}
            className={cn(
              "grid grid-cols-5 gap-4 p-3 border-b border-border/50 text-sm items-center",
              entry.name === playerName && "bg-primary/5 border-l-2 border-l-primary"
            )}
          >
            <span className="stat-value text-muted-foreground">#{entry.rank}</span>
            <span className="font-medium text-xs">{entry.name}</span>
            <span className="stat-value text-primary text-xs">{entry.level}</span>
            <span className="stat-value text-xs">{entry.xp.toLocaleString()}</span>
            <span className="stat-value text-accent text-xs flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />{entry.weeklyScore}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
