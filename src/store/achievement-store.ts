import { Goal } from "@/types/goal";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AchievementStoreState {
  goals: Goal[];
  setGoals: (payload: Goal[]) => void;
  removeGoals: () => void;
}

const initialState = {
  goals: [],
};

const useAchievementStore = create(
  persist<AchievementStoreState>(
    (set) => ({
      ...initialState,
      setGoals: (payload: Goal[]) =>
        set((state) => ({ ...state, goals: payload })),
      removeGoals: () => set({ goals: initialState.goals }),
    }),
    {
      name: "achievements",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAchievementStore;
