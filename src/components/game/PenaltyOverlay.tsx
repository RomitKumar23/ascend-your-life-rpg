import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

export function PenaltyOverlay() {
  const { penalty, dismissPenalty } = useGameStore();
  const [holdProgress, setHoldProgress] = useState(0);
  const holdRef = useRef<NodeJS.Timeout | null>(null);
  const startRef = useRef<number>(0);

  const startHold = () => {
    startRef.current = Date.now();
    holdRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const progress = Math.min(elapsed / 5000, 1);
      setHoldProgress(progress);
      if (progress >= 1) {
        clearInterval(holdRef.current!);
        dismissPenalty();
        setHoldProgress(0);
      }
    }, 50);
  };

  const endHold = () => {
    if (holdRef.current) clearInterval(holdRef.current);
    setHoldProgress(0);
  };

  useEffect(() => {
    return () => { if (holdRef.current) clearInterval(holdRef.current); };
  }, []);

  return (
    <AnimatePresence>
      {penalty.active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ backdropFilter: 'blur(20px) saturate(0)' }}
        >
          <div className="absolute inset-0 bg-background/90" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative z-10 max-w-md w-full mx-4"
          >
            <div className="glass-surface glow-danger p-8 text-center border-destructive/30">
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4 animate-pulse" />

              <h1 className="heading-display text-3xl text-destructive mb-2">
                SYSTEM FAILURE
              </h1>

              <p className="text-sm text-muted-foreground mb-6">
                Mission "{penalty.failedTask}" has been marked as failed.
              </p>

              <div className="glass-surface p-6 mb-6 border-destructive/20">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  Penalty Challenge
                </p>
                <p className="heading-display text-xl text-foreground">
                  {penalty.challenge}
                </p>
              </div>

              <p className="text-sm text-muted-foreground italic mb-8">
                "{penalty.quote}"
              </p>

              <div className="relative">
                <button
                  onMouseDown={startHold}
                  onMouseUp={endHold}
                  onMouseLeave={endHold}
                  onTouchStart={startHold}
                  onTouchEnd={endHold}
                  className="w-full py-4 border border-destructive/50 text-destructive heading-display text-sm tracking-wider hover:bg-destructive/10 transition-colors relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-destructive/20 origin-left transition-none"
                    style={{ transform: `scaleX(${holdProgress})` }}
                  />
                  <span className="relative z-10">
                    {holdProgress > 0 ? 'HOLD...' : 'I HAVE COMPLIED'}
                  </span>
                </button>
                <p className="text-xs text-muted-foreground mt-2">Hold for 5 seconds</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
