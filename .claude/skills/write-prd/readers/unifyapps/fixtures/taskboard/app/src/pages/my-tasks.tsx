import { TaskCard } from '@/components/TaskCard'
import { useArchiveTask } from '@/data/taskActions'
import { useTasks } from '@/data/tasks'

export default function MyTasksPage() {
  const { data } = useTasks()
  const tasks = useArchiveTask()
  return (
    <ul>
      {(data ?? []).map((t) => (
        <li key={t.id}>
          <TaskCard task={t} onRemove={(id) => tasks.archive(id)} />
        </li>
      ))}
    </ul>
  )
}
