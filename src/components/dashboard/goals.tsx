import { CheckCircle2 } from "lucide-react";
import { useEffect } from "react";
import { useAchievements } from "@/hooks";
import { PageLoader } from "../ui";

export default function Goals() {
  const { goals, loading, getGoals } = useAchievements();

  useEffect(() => {
    getGoals();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
        <h4 className="font-bold text-slate-900 mb-4">Daily Goals</h4>
        <ul className="space-y-4">
          {goals.map((goal) => (
            <li key={goal.id} className="flex items-start gap-3">
              {goal.is_completed ? (
                <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              ) : (
                <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-slate-200"></div>
              )}

              <div>
                {goal.is_completed ? (
                  <p className="text-sm font-medium text-slate-700 line-through decoration-slate-400 text-slate-400">
                    {goal.title}
                  </p>
                ) : (
                  <p className="text-sm font-medium text-slate-700">
                    {goal.title}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
