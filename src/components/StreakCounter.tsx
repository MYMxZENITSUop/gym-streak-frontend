import { motion } from "framer-motion";
import { Flame, Trophy } from "lucide-react";

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
}

const StreakCounter = ({ currentStreak, longestStreak }: StreakCounterProps) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="gym-glass rounded-2xl p-5 gym-card-glow text-center"
      >
        <Flame className="w-8 h-8 text-primary mx-auto mb-2" />
        <p className="font-display text-3xl font-bold gym-gradient-text">{currentStreak}</p>
        <p className="text-xs text-muted-foreground mt-1">Day Streak</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="gym-glass rounded-2xl p-5 gym-card-glow text-center"
      >
        <Trophy className="w-8 h-8 text-gym-gold mx-auto mb-2" />
        <p className="font-display text-3xl font-bold">{longestStreak}</p>
        <p className="text-xs text-muted-foreground mt-1">Best Streak</p>
      </motion.div>
    </div>
  );
};

export default StreakCounter;
