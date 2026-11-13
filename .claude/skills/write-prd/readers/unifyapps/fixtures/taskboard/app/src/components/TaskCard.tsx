// One card for a task. The screen that shows it hands in what Archive does.
import type { Task } from '@/data/tasks'

export function TaskCard({ task, onRemove }: { task: Task; onRemove: (id: string) => void }) {
  return (
    <div>
      <span>{task.title}</span>
      <button onClick={() => onRemove(task.id)}>Archive</button>
    </div>
  )
}
