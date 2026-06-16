import { create } from 'zustand'
import type { Profile, UserRole } from '@taskforge/shared'

interface ProfileState {
  activeProfile: Profile | null
  selectedRole: UserRole | null
  setProfile: (profile: Profile) => void
  setRole: (role: UserRole) => void
  clearProfile: () => void
}

export const useProfileStore = create<ProfileState>((set) => ({
  activeProfile: null,
  selectedRole: null,
  setProfile: (profile) =>
    set({ activeProfile: profile, selectedRole: profile.role }),
  setRole: (role) =>
    set((state) => ({
      selectedRole: role,
      activeProfile: state.activeProfile
        ? { ...state.activeProfile, role }
        : null,
    })),
  clearProfile: () => set({ activeProfile: null, selectedRole: null }),
}))
