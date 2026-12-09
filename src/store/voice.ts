import { create } from 'zustand'

export interface VoiceStoreState {
  isActive: boolean
  isMuted: boolean
  setActive: (active: boolean) => void
  setMuted: (muted: boolean) => void
}

export const useVoiceStore = create<VoiceStoreState>((set) => ({
  isActive: false,
  isMuted: false,
  setActive: (isActive) => set({ isActive }),
  setMuted: (isMuted) => set({ isMuted }),
}))