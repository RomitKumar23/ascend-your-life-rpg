import { useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';

const BLOCK_COUNT = 20;

export function XPBar() {
  const { currentXP, xpToNext, level } = useGameStore();
  const progress = currentXP / xpToNext;
  const filledBlocks = Math.floor(progress * BLOCK_COUNT);

  return (
    <div className="flex items-center gap-3 w-full">
      <span className="stat-value text-xs text-muted-foreground whitespace-nowrap">
        LVL {level}
      </span>
      <div className="flex gap-0.5 flex-1">
        {Array.from({ length: BLOCK_COUNT }).map((_, i) => (
          <motion.div
            key={i}
            className={`h-3 flex-1 ${i < filledBlocks ? 'xp-block-filled' : 'xp-block-empty'}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.02, type: 'spring', stiffness: 300, damping: 30 }}
          />
        ))}
      </div>
      <span className="stat-value text-xs text-primary whitespace-nowrap">
        {currentXP}/{xpToNext} XP
      </span>
    </div>
  );
}
