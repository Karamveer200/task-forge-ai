'use client'

import { useCallback, useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import type { Profile, SyncProfileInput } from '@taskforge/shared'
import { useAuthFetch } from '@/hooks/use-auth-fetch'
import { useProfileStore } from '@/stores/profile-store'

export const useSyncProfile = () => {
  const { authenticated, ready } = usePrivy()
  const authFetch = useAuthFetch()
  const setProfile = useProfileStore((state) => state.setProfile)
  const setRole = useProfileStore((state) => state.setRole)
  const clearProfile = useProfileStore((state) => state.clearProfile)

  const syncProfile = useCallback(
    async (input?: SyncProfileInput) => {
      const response = await authFetch('/api/auth/sync-profile', {
        method: 'POST',
        body: JSON.stringify(input ?? {}),
      })

      if (!response.ok) {
        throw new Error('Failed to sync profile')
      }

      const json = (await response.json()) as { profile: Profile }
      setProfile(json.profile)
      if (input?.role) setRole(input.role)
      return json.profile
    },
    [authFetch, setProfile, setRole]
  )

  useEffect(() => {
    if (!ready) return

    if (!authenticated) {
      clearProfile()
      return
    }

    void syncProfile().catch(() => {
      // Profile sync is retried on next auth state change
    })
  }, [ready, authenticated, clearProfile, syncProfile])

  return { syncProfile }
}

export const ProfileSync = () => {
  useSyncProfile()
  return null
}
