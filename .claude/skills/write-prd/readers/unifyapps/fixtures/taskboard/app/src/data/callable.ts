// The one place an automation is called from. Every wrapper in taskActions.ts goes through it.
import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'

export type CallableBinding = {
  readonly id: string
  readonly context: Record<string, unknown>
  readonly automationId: string
  readonly storedInputs: object
}

export function useCallable<TInput extends object>(binding: CallableBinding) {
  const mutation = useExecuteWorkflowNodeMutation()
  const call = useCallback(
    async (parameters: TInput) => {
      const envelope = await mutation.mutateAsync({
        data: { id: binding.id, context: binding.context, inputs: { ...binding.storedInputs, parameters } },
      })
      return envelope
    },
    [mutation, binding],
  )
  return { call, isPending: mutation.isPending }
}
