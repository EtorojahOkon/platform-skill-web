import { User } from "@/types/user";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface VoiceConfig {
  voiceName: string;
  speed: number;
  teachingStyle: string;
}

interface UserStoreState {
  user: User | null;
  pendingEmail: string | null;
  voiceConfig: VoiceConfig;
  setUser: (payload: User) => void;
  setPendingEmail: (email: string | null) => void;
  setVoiceConfig: (config: Partial<VoiceConfig>) => void;
  removeUser: () => void;
}

const initialState = {
  user: null,
};

const useUserStore = create(
  persist<UserStoreState>(
    (set) => ({
      user: initialState.user,
      pendingEmail: null,
      voiceConfig: {
        voiceName: "Puck",
        speed: 1.0,
        teachingStyle: "Supportive",
      },
      setUser: (payload: User) => set((state) => ({ ...state, user: payload })),
      setPendingEmail: (email: string | null) => set((state) => ({ ...state, pendingEmail: email })),
      setVoiceConfig: (config) => set((state) => ({ ...state, voiceConfig: { ...state.voiceConfig, ...config } })),
      removeUser: () => set({ user: initialState.user, pendingEmail: null }),
    }),
    {
      name: "user",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, voiceConfig: state.voiceConfig }) as unknown as UserStoreState,
    }
  )
);

export default useUserStore;
