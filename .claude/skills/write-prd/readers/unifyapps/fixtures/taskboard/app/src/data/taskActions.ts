// One wrapper per automation. Screens call these, never the SDK hook.
import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { useCallable } from './callable'
import { ARCHIVE_TASK, MOVE_TASK } from './callables'

// through the one shared helper
export function useArchiveTask() {
  const { call, isPending } = useCallable<{ task_id: string }>(ARCHIVE_TASK)
  return { archive: (taskId: string) => call({ task_id: taskId }), isPending }
}

// straight to the SDK hook, with the binding's parts sent whole
export function useMoveTask() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const move = useCallback(
    async (taskId: string, status: string) => {
      const envelope = await mutateAsync({
        data: {
          context: MOVE_TASK.context,
          id: MOVE_TASK.id,
          inputs: { ...MOVE_TASK.storedInputs, parameters: { task_id: taskId, status } },
        },
      })
      return envelope
    },
    [mutateAsync],
  )
  return { move }
}
