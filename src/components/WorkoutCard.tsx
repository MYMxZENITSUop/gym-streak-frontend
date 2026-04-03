import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Dumbbell } from "lucide-react";
import ExerciseModel from "./ExerciseModel";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

interface WorkoutCardProps {
  dayName: string;
  muscleGroup: string;
  exercises: Exercise[];
  completed: boolean;
  onComplete: () => void;
}

const WorkoutCard = ({ dayName, muscleGroup, exercises, completed, onComplete }: WorkoutCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`gym-glass rounded-2xl overflow-hidden transition-all ${
        completed ? "border-primary/30 bg-primary/5" : ""
      }`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 flex items-center gap-4 text-left"
      >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          completed ? "bg-primary text-primary-foreground" : "bg-secondary"
        }`}>
          {completed ? <Check className="w-5 h-5" /> : <Dumbbell className="w-5 h-5 text-muted-foreground" />}
        </div>
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">{dayName}</p>
          <p className="text-sm text-muted-foreground">{muscleGroup} • {exercises.length} exercises</p>
        </div>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-3">
              {selectedExercise && (
                <ExerciseModel exercise={selectedExercise} />
              )}

              {exercises.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedExercise(selectedExercise === ex.name ? null : ex.name)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedExercise === ex.name
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary/50 hover:border-primary/30"
                  }`}
                >
                  <p className="font-medium text-sm">{ex.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {ex.sets} sets × {ex.reps} reps • {ex.rest} rest
                  </p>
                </button>
              ))}

              {!completed && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onComplete}
                  className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-display text-sm tracking-wider hover:bg-primary/90 transition-colors"
                >
                  Complete Workout ✓
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default WorkoutCard;
