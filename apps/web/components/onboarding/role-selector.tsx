'use client'

import { useState } from 'react'
import { Dialog, Heading, Text } from 'frosted-ui'
import { Briefcase, Building2 } from 'lucide-react'
import type { UserRole } from '@taskforge/shared'
import { cn } from '@/lib/utils'

type RoleSelectorProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect: (role: UserRole) => Promise<void>
}

const roles: {
  value: UserRole
  label: string
  description: string
  icon: React.ReactNode
  accent: string
}[] = [
  {
    value: 'business',
    label: 'Business',
    description: 'Post tasks, fund escrow, and hire skilled workers',
    icon: <Building2 className="size-6" aria-hidden />,
    accent: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30 hover:border-purple-500/50',
  },
  {
    value: 'worker',
    label: 'Worker',
    description: 'Browse tasks, submit work, and earn on-chain',
    icon: <Briefcase className="size-6" aria-hidden />,
    accent: 'from-cyan-500/20 to-teal-500/10 border-cyan-500/30 hover:border-cyan-500/50',
  },
]

export const RoleSelector = ({ open, onOpenChange, onSelect }: RoleSelectorProps) => {
  const [selected, setSelected] = useState<UserRole | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirm = async () => {
    if (!selected) return
    setIsSubmitting(true)
    try {
      await onSelect(selected)
      onOpenChange(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) onOpenChange(true)
      }}
    >
      <Dialog.Content
        size="3"
        className="max-w-md border border-white/10 bg-[#12121a]"
      >
        <Dialog.Title size="5" className="text-white">
          Choose your role
        </Dialog.Title>
        <Dialog.Description color="gray" className="mt-1">
          Select how you want to use TaskForge AI. You can change this later in settings.
        </Dialog.Description>

        <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-label="Account role">
          {roles.map((role) => {
            const isSelected = selected === role.value
            return (
              <button
                key={role.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelected(role.value)}
                disabled={isSubmitting}
                className={cn(
                  'group relative overflow-hidden rounded-xl border p-4 text-left transition-all',
                  'bg-gradient-to-br',
                  role.accent,
                  isSelected && 'ring-2 ring-white/30',
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      'flex size-12 items-center justify-center rounded-xl bg-white/5 transition-colors',
                      isSelected ? 'text-white' : 'text-white/60 group-hover:text-white',
                    )}
                  >
                    {role.icon}
                  </div>
                  <div>
                    <Heading size="3" className="text-white">
                      {role.label}
                    </Heading>
                    <Text size="2" color="gray" className="mt-1">
                      {role.description}
                    </Text>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selected || isSubmitting}
            className={cn(
              'rounded-lg px-6 py-2.5 text-sm font-medium transition-colors',
              selected
                ? 'bg-indigo-500 text-white hover:bg-indigo-400'
                : 'cursor-not-allowed bg-white/10 text-white/40',
            )}
          >
            {isSubmitting ? 'Saving…' : 'Continue'}
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  )
}
