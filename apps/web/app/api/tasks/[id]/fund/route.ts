import { NextResponse } from 'next/server'
import { fundTaskSchema } from '@taskforge/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireBusinessProfile } from '@/server/auth'
import { createTaskEvent, getTaskById, updateTaskStatus } from '@/server/tasks'
import { createServerClient } from '@/lib/supabase/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export const POST = async (request: Request, context: RouteContext) => {
  try {
    const profile = await requireBusinessProfile(request)
    const { id: taskId } = await context.params
    const body = await parseJsonBody<unknown>(request)
    const input = fundTaskSchema.parse(body)

    const task = await getTaskById(taskId)
    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }

    if (task.business_id !== profile.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (!['draft', 'open'].includes(task.status)) {
      return NextResponse.json(
        { error: `Task cannot be funded from status "${task.status}"` },
        { status: 400 }
      )
    }

    const supabase = createServerClient()

    await updateTaskStatus(taskId, 'funded', {
      escrow_tx_hash: input.escrow_tx_hash,
    })

    const { data: payment, error: paymentError } = await supabase
      .from('payments')
      .insert({
        task_id: taskId,
        business_id: profile.id,
        amount: task.payout_amount,
        token_symbol: task.token_symbol,
        chain: task.chain,
        escrow_tx_hash: input.escrow_tx_hash,
        status: 'escrowed',
      })
      .select('*')
      .single()

    if (paymentError) {
      return NextResponse.json({ error: paymentError.message }, { status: 500 })
    }

    await createTaskEvent({
      taskId,
      actorId: profile.id,
      eventType: 'task_funded',
      metadata: {
        escrow_tx_hash: input.escrow_tx_hash,
        amount: task.payout_amount,
      },
    })

    const { data: updatedTask } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single()

    return NextResponse.json({ task: updatedTask, payment })
  } catch (error) {
    return handleApiError(error)
  }
}
