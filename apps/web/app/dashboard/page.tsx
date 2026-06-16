'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useProfileStore } from '@/stores/profile-store'

export default function DashboardRedirectPage() {
  const router = useRouter()
  const { activeProfile, selectedRole } = useProfileStore()

  useEffect(() => {
    const role = activeProfile?.role ?? selectedRole
    if (role === 'business') {
      router.replace('/dashboard/business')
    } else if (role === 'worker') {
      router.replace('/dashboard/worker')
    } else {
      router.replace('/marketplace')
    }
  }, [activeProfile, selectedRole, router])

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="size-8 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
    </div>
  )
}
