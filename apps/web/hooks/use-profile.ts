'use client'

import { useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import type { Profile } from '@taskforge/shared'
import { useAuthFetch } from '@/hooks/use-auth-fetch'
import { useProfileStore } from '@/stores/profile-store'

export const useSyncProfile = () => {
  const { authenticated, ready } = usePrivy()
  const authFetch = useAuthFetch()
  const setProfile = useProfileStore((state) => state.setProfile)
  const clearProfile = useProfileStore((state) => state.clearProfile)

  useEffect(() => {
    if (!ready) return

    if (!authenticated) {
      clearProfile()
      return
    }

    const syncProfile = async () => {
      try {
        const response = await authFetch('/api/auth/sync-profile', {
          method: 'POST',
        })

        if (!response.ok) return

        const profile = (await response.json()) as Profile
        setProfile(profile)
      } catch {
        // Profile sync is retried on next auth state change
      }
    }

    void syncProfile()
  }, [ready, authenticated, authFetch, setProfile, clearProfile])
}

export const ProfileSync = () => {
  useSyncProfile()
  return null
}
