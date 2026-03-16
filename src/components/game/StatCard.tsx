import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  maxValue?: number;
  color?: string;
}

export function StatCard({ label, value, maxValue = 100 }: StatCardProps) {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted-foreground uppercase tracking-wider w-20">{label}</span>
      <div className="flex-1 h-1.5 bg-secondary overflow-hidden">
        <motion.div
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          style={{ boxShadow: '0 0 8px hsl(var(--primary) / 0.4)' }}
        />
      </div>
      <span className="stat-value text-xs text-foreground w-8 text-right">{value}</span>
    </div>
  );
}
