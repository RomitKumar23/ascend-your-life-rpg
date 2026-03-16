import { motion } from 'framer-motion';
import { Star, Users, Clock } from 'lucide-react';

const routines = [
  { id: '1', title: '30 Day Fitness Plan', author: 'IRON_FIST', rating: 4.8, users: 1240, category: 'Fitness' },
  { id: '2', title: 'Ultimate Study Routine', author: 'STEEL_MIND', rating: 4.6, users: 890, category: 'Study' },
  { id: '3', title: 'Developer Morning Protocol', author: 'VOID_WALKER', rating: 4.9, users: 2100, category: 'Productivity' },
  { id: '4', title: '90 Day Transformation', author: 'SHADOW_MONARCH', rating: 4.7, users: 560, category: 'Fitness' },
  { id: '5', title: 'Mindfulness Mastery', author: 'NOVA_BLADE', rating: 4.5, users: 430, category: 'Mental' },
  { id: '6', title: 'Coding Bootcamp Prep', author: 'GRIND_LORD', rating: 4.4, users: 780, category: 'Study' },
];

export default function Community() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl">ROUTINE MARKETPLACE</h1>
        <p className="text-sm text-muted-foreground">Browse community-shared protocols</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {routines.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-surface-hover p-6"
          >
            <span className="text-[10px] uppercase tracking-wider text-primary border border-primary/30 px-1.5 py-0.5 mb-3 inline-block">
              {r.category}
            </span>
            <h3 className="font-medium mb-3">{r.title}</h3>
            <p className="text-xs text-muted-foreground mb-4">by {r.author}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="h-3 w-3 text-accent" />{r.rating}</span>
              <span className="flex items-center gap-1"><Users className="h-3 w-3" />{r.users}</span>
            </div>
            <button className="w-full mt-4 py-2 border border-border text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors">
              ADOPT ROUTINE
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
