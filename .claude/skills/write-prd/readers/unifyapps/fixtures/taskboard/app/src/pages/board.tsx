import { DoneButton } from '@/components/DoneButton'
import { TaskCard } from '@/components/TaskCard'
import { useArchiveTask, useMoveTask } from '@/data/taskActions'
import { useTasks } from '@/data/tasks'

export default function BoardPage() {
  const { data } = useTasks()
  const { archive } = useArchiveTask()
  const { move } = useMoveTask()
  return (
    <main>
      {(data ?? []).map((t) => (
        <div key={t.id}>
          <TaskCard task={t} onRemove={archive} />
          <DoneButton onDone={() => move(t.id, 'done')} />
        </div>
      ))}
    </main>
  )
}
