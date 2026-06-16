'use client'

import { usePrivy } from '@privy-io/react-auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Heading, Text } from 'frosted-ui'
import { AppShell } from '@/components/layout/app-shell'
import { CreateTaskAIForm } from '@/components/tasks/create-task-ai-form'
import { GlassPanel } from '@/components/ui/glass-panel'
import { APP_NAME } from '@/lib/constants'
import { useCreateTask } from '@/hooks/use-tasks'
import type { CreateTaskInput } from '@taskforge/shared'

export default function NewTaskPage() {
  const { authenticated, login } = usePrivy()
  const router = useRouter()
  const createTask = useCreateTask()

  const handleCreate = async (data: CreateTaskInput) => {
    const task = await createTask.mutateAsync(data)
    router.push(`/tasks/${task.id}`)
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Heading size="8" className="gradient-text mb-2">Create Task</Heading>
          <Text size="4" className="text-white/55">
            AI-assisted task builder with acceptance criteria and payout suggestions
          </Text>
        </div>

        {!authenticated ? (
          <GlassPanel className="p-12 text-center">
            <Heading size="5" className="mb-3">Connect to post tasks</Heading>
            <Text size="3" className="mb-6 text-white/50">
              Sign in with your wallet to create and fund tasks on {APP_NAME}.
            </Text>
            <button
              type="button"
              onClick={login}
              className="cursor-pointer rounded-lg bg-[var(--whop-orange)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--whop-orange-hover)]"
            >
              Connect Wallet
            </button>
          </GlassPanel>
        ) : (
          <CreateTaskAIForm onSubmit={handleCreate} />
        )}

        <div className="mt-6 text-center">
          <Link href="/dashboard/business" className="cursor-pointer text-sm text-white/40 hover:text-white/60">
            ← Back to business dashboard
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
