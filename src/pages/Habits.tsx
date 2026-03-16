import { useGameStore } from '@/store/gameStore';
import { HabitHeatmap } from '@/components/game/HabitCard';
import { motion } from 'framer-motion';

export default function Habits() {
  const { habits } = useGameStore();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">PROTOCOL TRACKER</h1>
        <p className="text-sm text-muted-foreground">Daily habit monitoring system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {habits.map(habit => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <HabitHeatmap habit={habit} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
