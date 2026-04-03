import { motion } from "framer-motion";
import { Shield } from "lucide-react";

interface RankBadgeProps {
  tier: string;
  xp: number;
  levelNumber: number;
}

const tierConfig: Record<string, { label: string; colorClass: string; nextXp: number }> = {
  bronze: { label: "Bronze", colorClass: "text-gym-bronze", nextXp: 500 },
  silver: { label: "Silver", colorClass: "text-gym-silver", nextXp: 1500 },
  gold: { label: "Gold", colorClass: "text-gym-gold", nextXp: 3000 },
  platinum: { label: "Platinum", colorClass: "text-gym-platinum", nextXp: 5000 },
  diamond: { label: "Diamond", colorClass: "text-gym-diamond", nextXp: 10000 },
};

const RankBadge = ({ tier, xp, levelNumber }: RankBadgeProps) => {
  const config = tierConfig[tier] || tierConfig.bronze;
  const progress = Math.min((xp / config.nextXp) * 100, 100);

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="gym-glass rounded-2xl p-6 gym-card-glow"
    >
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-card border border-border ${config.colorClass}`}>
          <Shield className="w-7 h-7" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className={`font-display text-xl font-bold ${config.colorClass}`}>
              {config.label}
            </span>
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
              Lv. {levelNumber}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
            <span className="text-xs text-muted-foreground font-medium">
              {xp}/{config.nextXp} XP
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RankBadge;
