// One wrapper per object: reads and record writes.
import { ENTITY } from './bindings'
import { useCreateRecord, useData, useDeleteRecord, useUpdateRecord } from '@/lib/data'

export type Task = { id: string; title: string; status: string }

export const useTasks = () => useData<Task[]>('tasks', 'storage', { object: ENTITY.task })

export function useRenameTask() {
  const update = useUpdateRecord<Task>(ENTITY.task)
  return (task: Task, title: string) => update(task.id, { title, status: task.status })
}

export const useAddComment = () => useCreateRecord(ENTITY.comment)

export const useDeleteComment = () => useDeleteRecord(ENTITY.comment)
