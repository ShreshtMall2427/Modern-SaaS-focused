import { create } from 'zustand'

export interface BusinessStoreState {
  currentBusinessId: string | null
  setCurrentBusinessId: (id: string | null) => void
}

export const useBusinessStore = create<BusinessStoreState>((set) => ({
  currentBusinessId: null,
  setCurrentBusinessId: (id) => set({ currentBusinessId: id }),
}))