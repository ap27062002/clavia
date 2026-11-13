import { useState } from 'react'
import { CommentBox } from '@/components/CommentBox'
import { DoneButton } from '@/components/DoneButton'
import { StatusMenu } from '@/components/StatusMenu'
import { ENTITY } from '@/data/bindings'
import { useMoveTask } from '@/data/taskActions'
import { type Task, useAddComment, useDeleteComment, useRenameTask } from '@/data/tasks'
import { useCreateRecord } from '@/lib/data'

export default function TaskPage({ task }: { task: Task }) {
  const [title, setTitle] = useState(task.title)
  const [body, setBody] = useState('')
  const mover = useMoveTask()
  const rename = useRenameTask()
  const addComment = useAddComment()
  const deleteComment = useDeleteComment()
  const note = useCreateRecord(ENTITY.comment)
  return (
    <article>
      <button onClick={() => mover.move(task.id, 'doing')}>Start</button>
      <DoneButton onDone={() => mover.move(task.id, 'done')} />
      <StatusMenu onMove={(status) => mover.move(task.id, status)} />
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => rename(task, title)}>Rename</button>
      <textarea value={body} onChange={(e) => setBody(e.target.value)} />
      <button onClick={() => addComment({ body, task_id: task.id })}>Add comment</button>
      <button onClick={() => deleteComment(task.id)}>Delete comment</button>
      <button onClick={() => note({ body: 'Seen', task_id: task.id })}>Mark seen</button>
      <CommentBox taskId={task.id} />
    </article>
  )
}
