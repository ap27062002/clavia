import { TaskCard } from '@/components/TaskCard'
import { useArchiveTask } from '@/data/taskActions'
import { useTasks } from '@/data/tasks'

export default function SearchPage() {
  const { data } = useTasks()
  const { archive } = useArchiveTask()
  const first = (data ?? [])[0]
  return <section>{first && <TaskCard task={first} onRemove={archive} />}</section>
}
