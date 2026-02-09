import { Course } from "@/types/course";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CourseStoreState {
  courses: Course[];
  setCourses: (payload: Course[]) => void;
  removeCourses: () => void;
}

const initialState = {
  courses: [],
};

const useCourseStore = create(
  persist<CourseStoreState>(
    (set) => ({
      ...initialState,
      setCourses: (payload: Course[]) =>
        set((state) => ({ ...state, courses: payload })),
      removeCourses: () => set({ courses: initialState.courses }),
    }),
    {
      name: "courses",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCourseStore;
