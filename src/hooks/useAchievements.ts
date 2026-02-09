import { clientApi } from "@/lib/axios/client";
import { useAchievementStore } from "@/store";
import { useState } from "react";

export default function useAchievements() {
  const { goals, setGoals } = useAchievementStore();
  const [loading, setLoading] = useState(false);

  const getGoals = async () => {
    setLoading(true);
    try {
      const response = await clientApi.get("/api/goals");
      const { goals } = response.data.data;
      setGoals(goals);
    } catch {
      setGoals([]);
    } finally {
      setLoading(false);
    }
  };

  return {
    goals,
    loading,
    getGoals,
  };
}
