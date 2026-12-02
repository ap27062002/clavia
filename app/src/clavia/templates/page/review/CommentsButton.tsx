// Area D — Comments in the page header, with the number of open threads; opens and closes the Comments pane
// (feat.template-page.scope.header, feat.template-review.scope.comments,
// legal-template-comment.r.threads-open-first-then-in-wording-order). Someone who sees only the published
// version sees no count (legal-template-comment.r.who-sees-the-threads-on-the-draft). A server template's count is its
// Legal Template | Comments list (LB-1548).
import { useMemo } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { mayReadThreads } from '@/clavia/templates/api/review'
import { usePage } from '@/clavia/templates/page/context'
import { useCommentsToggle } from '@/clavia/templates/page/review/reviewUi'
import { useServerThreads } from '@/clavia/templates/page/review/threadSource'
import '@/clavia/templates/page/review/review.css'

export const COMMENT_IC = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
    <path d="M8.5 9h7M8.5 12.3h4.5" />
  </svg>
)

/** The button: the server's open threads for a template it read (LB-1548), else the store's. */
export default function CommentsButton() {
  const { serverRead } = usePage()
  return serverRead ? <ServerCommentsButton /> : <StoreCommentsButton />
}
function ServerCommentsButton() {
  const { threads } = useServerThreads()
  return <Button open={threads.filter((c) => c.status === 'open').length} />
}
function StoreCommentsButton() {
  const { t, viewer } = usePage()
  const comments = useTemplateStore((s) => s.comments)
  const reads = mayReadThreads(t, viewer)
  const open = useMemo(() => (reads ? comments.filter((c) => c.templateId === t.id && c.status === 'open').length : 0), [comments, t.id, reads])
  return <Button open={open} />
}

function Button({ open }: { open: number }) {
  const { commentsOpen } = usePage()
  const toggle = useCommentsToggle()
  return (
    <button
      className={`btn tpl-cmt-btn${commentsOpen ? ' is-on' : ''}`}
      type="button"
      aria-pressed={commentsOpen}
      aria-label={open ? `Comments, ${open} open` : 'Comments'}
      title="Comments"
      onClick={() => toggle(!commentsOpen)}
    >
      <span className="tpl-cmt-ic">{COMMENT_IC}</span>
      {open ? <span className="tpl-cmt-n">{open}</span> : null}
    </button>
  )
}
