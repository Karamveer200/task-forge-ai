import { NextResponse } from 'next/server'
import { taskBuilderRequestSchema, type AITaskBuilderResponse } from '@taskforge/shared'
import { handleApiError, parseJsonBody } from '@/server/api-utils'
import { requireBusinessProfile } from '@/server/auth'
import { callAIService } from '@/lib/ai-client'

export const POST = async (request: Request) => {
  try {
    await requireBusinessProfile(request)
    const body = await parseJsonBody<unknown>(request)
    const input = taskBuilderRequestSchema.parse(body)

    const result = await callAIService<AITaskBuilderResponse>('/generate-task', {
      rough_idea: input.rough_idea,
      category_hint: input.category_hint,
      budget_hint: input.budget_hint,
    })

    return NextResponse.json(result)
  } catch (error) {
    return handleApiError(error)
  }
}
