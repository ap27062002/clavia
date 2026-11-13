// A box that posts a comment itself, with no hook of its own around the write.
import { useState } from 'react'
import { ENTITY } from '@/data/bindings'
import { useCreateRecord } from '@/lib/data'

export function CommentBox({ taskId }: { taskId: string }) {
  const [body, setBody] = useState('')
  const post = useCreateRecord(ENTITY.comment)
  return (
    <div>
      <textarea value={body} onChange={(e) => setBody(e.target.value)} />
      <button onClick={() => post({ body, task_id: taskId })}>Post</button>
    </div>
  )
}
