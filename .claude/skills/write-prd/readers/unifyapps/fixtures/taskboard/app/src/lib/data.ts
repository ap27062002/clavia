// The read and write hooks every object wrapper uses. One shape for all objects.
import { useExecuteWorkflowNode, useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { CREATE, DELETE, FETCH, UPDATE } from '@/data/bindings'

export function useData<T>(id: string, kind: 'storage', config: { object: string }) {
  const query = useExecuteWorkflowNode({
    data: { id: FETCH.id, context: FETCH.context, inputs: { ...FETCH.storedInputs, object_type: config.object } },
  })
  return { data: query.data as T | undefined, loading: query.isLoading, refetch: query.refetch }
}

// Reads the rows of one object, and hands back a create for it. Calling this hook writes nothing.
export function useRecords<T>(object: string) {
  const list = useData<T[]>('records', 'storage', { object })
  const create = useCreateRecord<T>(object)
  return { rows: list.data ?? [], refetch: list.refetch, create }
}

export function useCreateRecord<T>(object: string) {
  const mutation = useExecuteWorkflowNodeMutation()
  return async (payload: Record<string, unknown>): Promise<T | undefined> => {
    const envelope = await mutation.mutateAsync({
      data: { id: CREATE.id, context: CREATE.context, inputs: { ...CREATE.storedInputs, object_type: object, rawPayload: payload } },
    })
    return envelope as T
  }
}

export function useUpdateRecord<T>(object: string) {
  const mutation = useExecuteWorkflowNodeMutation()
  return async (recordId: string, payload: Record<string, unknown>): Promise<T | undefined> => {
    const envelope = await mutation.mutateAsync({
      data: { id: UPDATE.id, context: UPDATE.context, inputs: { ...UPDATE.storedInputs, object_type: object, recordId, rawPayload: payload } },
    })
    return envelope as T
  }
}

export function useDeleteRecord(object: string) {
  const mutation = useExecuteWorkflowNodeMutation()
  return async (recordId: string): Promise<void> => {
    await mutation.mutateAsync({
      data: { id: DELETE.id, context: DELETE.context, inputs: { ...DELETE.storedInputs, object_type: object, entityId: recordId } },
    })
  }
}
