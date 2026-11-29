// Area D — Comments in the page header, with the number of open threads; opens and closes the Comments pane
// (feat.template-page.scope.header, feat.template-review.scope.comments,
// legal-template-comment.r.threads-open-first-then-in-wording-order). Someone who sees only the published
// version sees no count (legal-template-comment.r.who-sees-the-threads-on-the-draft).
import { useMemo } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { mayReadThreads } from '@/clavia/templates/api/review'
import { usePage } from '@/clavia/templates/page/context'
import { useCommentsToggle } from '@/clavia/templates/page/review/reviewUi'
import '@/clavia/templates/page/review/review.css'

export const COMMENT_IC = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
    <path d="M8.5 9h7M8.5 12.3h4.5" />
  </svg>
)

export default function CommentsButton() {
  const { t, viewer, commentsOpen } = usePage()
  const toggle = useCommentsToggle()
  const comments = useTemplateStore((s) => s.comments)
  const reads = mayReadThreads(t, viewer)
  const open = useMemo(() => (reads ? comments.filter((c) => c.templateId === t.id && c.status === 'open').length : 0), [comments, t.id, reads])
  return (
    <button
      className={`btn tpl-cmt-btn${commentsOpen ? ' is-on' : ''}`}
      type="button"
      aria-pressed={commentsOpen}
      aria-label={open ? `Comments, ${open} open` : 'Comments'}
      title="Comments"
      onClick={() => toggle(!commentsOpen)}
    >
      {COMMENT_IC}
      {open ? <span className="tpl-cmt-n">{open}</span> : null}
    </button>
  )
}
