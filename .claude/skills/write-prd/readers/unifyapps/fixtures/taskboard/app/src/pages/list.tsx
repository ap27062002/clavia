import { ENTITY } from '@/data/bindings'
import type { Task } from '@/data/tasks'
import { useRecords } from '@/lib/data'

// Reads tasks and refreshes them. It never calls create, so it writes nothing.
export default function ListPage() {
  const tasks = useRecords<Task>(ENTITY.task)
  return (
    <main>
      <button onClick={() => tasks.refetch()}>Refresh</button>
      {tasks.rows.map((t) => (
        <p key={t.id}>{t.title}</p>
      ))}
    </main>
  )
}
