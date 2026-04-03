import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { LogOut, Dumbbell, RefreshCw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import RankBadge from "@/components/RankBadge";
import StreakCounter from "@/components/StreakCounter";
import WorkoutCard from "@/components/WorkoutCard";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

interface WorkoutDay {
  dayName: string;
  muscleGroup: string;
  exercises: Exercise[];
}

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [rank, setRank] = useState<any>(null);
  const [streak, setStreak] = useState<any>(null);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutDay[]>([]);
  const [planId, setPlanId] = useState<string | null>(null);
  const [completedDays, setCompletedDays] = useState<Set<string>>(new Set());
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
  if (!user) return;
  setLoading(true);

  try {
    const response = await API.get("/workout/dashboard-data");

    const data = response.data;

    setProfile(data.profile);
    if (!data.profile?.onboardingComplete) {
  navigate("/onboarding");
  return;
}
    setRank(data.rank);
    setStreak(data.streak);

    if (data.latestWorkout) {
      setPlanId(data.latestWorkout.id);

      const planData = data.latestWorkout.data;
      setWorkoutPlan(planData?.days || []);
    }

    const today = new Date().toISOString().split("T")[0];
    const todayCompletions =
      data.completions?.filter((c: any) =>
        c.completedAt?.startsWith(today)
      ) || [];

    setCompletedDays(
      new Set(todayCompletions.map((c: any) => c.dayName))
    );

  } catch (error: any) {
    toast({
      title: "Error loading dashboard",
      description: error.message,
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
}, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const generatePlan = async () => {
  if (!profile) return;
  setGenerating(true);

  try {
    const response = await API.post("/workout/generate", {
      level: profile.level,
      daysPerWeek: profile.workoutDaysPerWeek,
    });

    const savedWorkout = response.data;

    setPlanId(savedWorkout.id);
    setWorkoutPlan(savedWorkout.data?.days || []);
    setCompletedDays(new Set());

    toast({ title: "New plan generated! 🔥" });

  } catch (error: any) {
    toast({
      title: "Error",
      description: error.message,
      variant: "destructive",
    });
  } finally {
    setGenerating(false);
  }
};

const completeWorkout = async (dayName: string) => {
  if (!planId) return;

  try {
    await API.post("/workout/complete", {
      workoutId: planId,
      dayName,
    });

    setCompletedDays((prev) => new Set([...prev, dayName]));

    // Refresh dashboard data after completion
    fetchData();

    toast({ title: "Workout completed! 💪" });

  } catch (error: any) {
    toast({
      title: "Error",
      description: error.message,
      variant: "destructive",
    });
  }
};
if (loading){
  return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 gym-glass border-b border-border/50">
        <div className="container max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-primary" />
            <span className="font-display text-lg font-bold gym-gradient-text">Gym Streak</span>
          </div>
          <Button variant="ghost" size="icon" onClick={signOut} className="text-muted-foreground hover:text-foreground">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <main className="container max-w-lg mx-auto px-4 py-6 space-y-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="text-2xl font-display font-bold">
            {profile?.displayName || user?.email?.split("@")[0] || "Athlete"}
          </h1>
        </motion.div>

        {/* Rank */}
        {rank && (
          <RankBadge tier={rank.tier} xp={rank.xp} levelNumber={rank.level} />
        )}

        {/* Streak */}
        {streak && (
          <StreakCounter currentStreak={streak.currentStreak} longestStreak={streak.longestStreak} />
        )}

        {/* Workout Plan */}
        <div className="flex items-center justify-between mt-6">
          <h2 className="font-display text-xl font-bold">Your Plan</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={generatePlan}
            disabled={generating}
            className="text-xs"
          >
            {generating ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <RefreshCw className="w-3 h-3 mr-1" />}
            {workoutPlan.length ? "Regenerate" : "Generate"}
          </Button>
        </div>

        {workoutPlan.length === 0 && !generating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="gym-glass rounded-2xl p-8 text-center"
          >
            <Dumbbell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">No workout plan yet</p>
            <Button onClick={generatePlan} className="mt-4 font-display">
              Generate AI Plan
            </Button>
          </motion.div>
        )}

        {generating && (
          <div className="gym-glass rounded-2xl p-8 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">AI is crafting your perfect plan...</p>
          </div>
        )}

        <div className="space-y-3 pb-8">
          {workoutPlan.map((day, i) => (
            <WorkoutCard
              key={i}
              dayName={day.dayName}
              muscleGroup={day.muscleGroup}
              exercises={day.exercises}
              completed={completedDays.has(day.dayName)}
              onComplete={() => completeWorkout(day.dayName)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
