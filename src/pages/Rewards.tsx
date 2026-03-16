import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Lock, Unlock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Rewards() {
  const { rewards, totalXP, unlockReward } = useGameStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-display text-2xl">REWARD SHOP</h1>
          <p className="text-sm text-muted-foreground">Spend XP on real-world rewards</p>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-accent" />
          <span className="stat-value text-lg text-accent text-glow-gold">{totalXP.toLocaleString()} XP</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rewards.map(reward => {
          const canAfford = totalXP >= reward.xpCost;
          return (
            <motion.div
              key={reward.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "glass-surface p-6 transition-all",
                reward.unlocked && "border-accent/30 glow-gold",
                !reward.unlocked && canAfford && "border-primary/20"
              )}
            >
              <div className="text-4xl mb-4">{reward.icon}</div>
              <h3 className="text-sm font-medium mb-1">{reward.name}</h3>
              <div className="flex items-center gap-1 mb-4">
                <Zap className="h-3 w-3 text-accent" />
                <span className="stat-value text-xs text-accent">{reward.xpCost} XP</span>
              </div>

              {reward.unlocked ? (
                <div className="flex items-center gap-2 text-accent text-xs uppercase tracking-wider">
                  <Unlock className="h-3 w-3" />
                  UNLOCKED
                </div>
              ) : (
                <button
                  onClick={() => unlockReward(reward.id)}
                  disabled={!canAfford}
                  className={cn(
                    "w-full py-2 text-xs uppercase tracking-wider font-medium transition-all border",
                    canAfford
                      ? "border-primary text-primary hover:bg-primary/10"
                      : "border-border text-muted-foreground cursor-not-allowed"
                  )}
                >
                  {canAfford ? 'UNLOCK' : <span className="flex items-center justify-center gap-1"><Lock className="h-3 w-3" /> LOCKED</span>}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
