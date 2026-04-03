import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Zap, Crown, Calendar, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import API from "@/lib/api";

const levels = [
  {
    id: "beginner",
    title: "Beginner",
    desc: "New to the gym or getting back into it",
    icon: Dumbbell,
    rank: "Bronze",
    color: "gym-bronze",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    desc: "Consistent gym-goer, ready to level up",
    icon: Zap,
    rank: "Silver",
    color: "gym-silver",
  },
  {
    id: "advanced",
    title: "Advanced",
    desc: "Experienced lifter pushing boundaries",
    icon: Crown,
    rank: "Gold",
    color: "gym-gold",
  },
];

const dayOptions = [2, 3, 4, 5, 6];

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedDays, setSelectedDays] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleComplete = async () => {
  setLoading(true);

  try {
    await API.post("/users/onboarding", {
      level: selectedLevel,
      workoutDaysPerWeek: selectedDays,
    });

    // After onboarding, generate first plan automatically
    await API.post("/workout/generate", {
      level: selectedLevel,
      daysPerWeek: selectedDays,
    });

    navigate("/dashboard");

  } catch (error: any) {
    toast({
      title: "Error",
      description: error.response?.data?.message || error.message,
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        {/* Progress */}
        <div className="flex gap-2 mb-8 justify-center">
          {[0, 1].map((s) => (
            <div
              key={s}
              className={`h-1.5 w-16 rounded-full transition-all ${
                s <= step ? "bg-primary" : "bg-secondary"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="level"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-3xl font-display font-bold text-center mb-2 gym-gradient-text">
                Choose Your Level
              </h2>
              <p className="text-muted-foreground text-center mb-8 text-sm">
                This determines your starting rank and workout intensity
              </p>

              <div className="space-y-3">
                {levels.map((level) => (
                  <motion.button
                    key={level.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`w-full p-5 rounded-xl border transition-all text-left flex items-center gap-4 ${
                      selectedLevel === level.id
                        ? "border-primary bg-primary/10 gym-glow"
                        : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${level.color}/20`}>
                      <level.icon className={`w-6 h-6 text-${level.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-lg font-semibold">{level.title}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full bg-${level.color}/20 text-${level.color}`}>
                          {level.rank}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{level.desc}</p>
                    </div>
                  </motion.button>
                ))}
              </div>

              <Button
                onClick={() => setStep(1)}
                disabled={!selectedLevel}
                className="w-full mt-6 h-12 font-display text-lg tracking-wider"
              >
                Continue <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="days"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-3xl font-display font-bold text-center mb-2 gym-gradient-text">
                Workout Schedule
              </h2>
              <p className="text-muted-foreground text-center mb-8 text-sm">
                How many days a week do you want to train?
              </p>

              <div className="grid grid-cols-5 gap-3 mb-8">
                {dayOptions.map((d) => (
                  <motion.button
                    key={d}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDays(d)}
                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center transition-all ${
                      selectedDays === d
                        ? "border-primary bg-primary/10 gym-glow"
                        : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <span className="font-display text-2xl font-bold">{d}</span>
                    <span className="text-xs text-muted-foreground">days</span>
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(0)}
                  className="flex-1 h-12 font-display"
                >
                  Back
                </Button>
                <Button
                  onClick={handleComplete}
                  disabled={!selectedDays || loading}
                  className="flex-1 h-12 font-display text-lg tracking-wider"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>Generate Plan <Zap className="ml-2 w-5 h-5" /></>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;
