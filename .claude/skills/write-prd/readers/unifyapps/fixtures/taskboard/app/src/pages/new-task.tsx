import { useState } from 'react'
import { ENTITY } from '@/data/bindings'
import type { Task } from '@/data/tasks'
import { useRecords } from '@/lib/data'

// Adds a task two ways: a member call, and a create taken out of the hook's answer.
export default function NewTaskPage() {
  const [title, setTitle] = useState('')
  const tasks = useRecords<Task>(ENTITY.task)
  const { create } = useRecords<Task>(ENTITY.task)
  return (
    <form>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => tasks.create({ title, status: 'todo' })}>Add task</button>
      <button onClick={() => create({ title, status: 'doing' })}>Add and start</button>
      <button onClick={() => tasks.refetch()}>Reload</button>
    </form>
  )
}
