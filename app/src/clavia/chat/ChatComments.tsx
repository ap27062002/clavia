// A chat's Comments: the header's Comment button and the panel it opens, the enterprise chat's
// `ChatComments` block in Clavia's look. The button is the prototype's comment button
// (proto:src/artifacts.js `xp-comment`, a bubble with a plus). The people the chat is shared with talk about it here
// without writing to the assistant; a Commenter can do only this. Its words are the enterprise
// chat's (`interfaces-matrix:ChatComments`).
import { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { failureMessage } from '@/data'
import { useChatComments, useChatCommentActions } from '@/data/chatComments'
import { peopleGrants, useChatRoleMappings } from '@/data/chatShare'
import { useUserNames } from '@/data/users'
import { useSignedInUser } from '@/data/signedInUser'
import { chatAge } from '@/clavia/history/chatAge'
import { TRASH_ICON } from '@/clavia/intake/CommentsPane'
import { RingNote } from '@/clavia/shared/Ring'

const COMMENT_IC = (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {/* the comment bubble with lines the playbook's and the request's Comment buttons draw; a
        round bubble with a plus inside read as nothing in particular (Slack, 20 Nov) */}
    <path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" />
    <path d="M8.5 9h7M8.5 12.3h4.5" />
  </svg>
)

/** The header's Comment button: opens and closes the panel. */
export function CommentsButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button className="icon-btn icon-btn-canvas xp-comment" type="button" aria-label="Comment" aria-pressed={open} title="Comment" onClick={onToggle}>
      {COMMENT_IC}
    </button>
  )
}

const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/**
 * The panel: who is in the chat, every comment oldest first, and the box to add one. `canComment`
 * off (no COMMENT right) leaves the box shut, as the enterprise chat's is.
 */
export function ChatCommentsPanel({
  caseId,
  ownerId,
  canComment,
  onClose,
}: {
  caseId: string
  ownerId: string | undefined
  canComment: boolean
  onClose: () => void
}) {
  const me = useSignedInUser()
  const selfId = me.userId != null ? String(me.userId) : undefined
  const { comments, loading, error } = useChatComments(caseId, true)
  const actions = useChatCommentActions(caseId)
  // the chat's people: its owner and everyone given a role on it
  const { mappings } = useChatRoleMappings(caseId)
  const members = [...new Set([ownerId, ...peopleGrants(mappings).map((g) => g.principalId)].filter((id): id is string => !!id))]
  const { names, loading: namesLoading } = useUserNames([...members, ...comments.map((c) => c.ownerUserId)])
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)

  const nameOf = (id: string | undefined) => {
    const name = (id && names.get(id)) || 'Unknown user'
    return id && id === selfId ? `${name} (You)` : name
  }

  const send = async () => {
    const content = text.trim()
    if (!content || !selfId || sending) return
    setSending(true)
    try {
      await actions.add(selfId, content)
      setText('')
    } catch (e) {
      toast(failureMessage(e, 'Something went wrong'))
    } finally {
      setSending(false)
    }
  }

  const remove = (id: string) =>
    void actions.remove(id).catch((e) => toast(failureMessage(e, 'Something went wrong')))

  let list
  if (error) list = <p className="cc-state">Something went wrong</p>
  // the comments, then their writers' names: never "Unknown user" for a name still being read (LB-571)
  else if (loading || (namesLoading && comments.length > 0)) list = <RingNote label="Loading the comments…" />
  else if (!comments.length)
    list = (
      <div className="cc-empty">
        <p className="cc-empty-title">No comments yet</p>
        <p className="cc-empty-sub">Yours and other commentators' messages will appear here.</p>
      </div>
    )
  else
    list = (
      <ol className="cc-list">
        {comments.map((c) => {
          const name = (c.ownerUserId && names.get(c.ownerUserId)) || 'Unknown user'
          return (
            <li key={c.id} className="cc-item">
              <span className="peer-av cc-av" aria-hidden="true">
                {initials(name)}
              </span>
              <div className="cc-main">
                <div className="cc-meta">
                  <span className="cc-author">{nameOf(c.ownerUserId)}</span>
                  {c.createdTime ? <span className="cc-time">{chatAge(c.createdTime)}</span> : null}
                  {c.ownerUserId && c.ownerUserId === selfId ? (
                    // the playbook comments' trash can, not the word (LB-589)
                    <button className="cc-del" type="button" aria-label="Delete comment" title="Delete" onClick={() => remove(c.id)}>
                      {TRASH_ICON}
                    </button>
                  ) : null}
                </div>
                <p className="cc-text">{c.content}</p>
              </div>
            </li>
          )
        })}
      </ol>
    )

  // its own pane, the page's third (LB-280): a column of the Shell's own grid, right of the
  // conversation and the docked playbook or request, which shrink to make room, as the enterprise
  // chat's Comments sits. Never inside the chat column, where it opened mid-page (LB-220). A page
  // with no such grid gets it on the right edge, over the page.
  const main = useShellMain()
  return createPortal(
    <aside className="cv-app cc-panel" aria-label="Comments">
      <header className="cc-head">
        <span className="cc-title">Comments</span>
        <span className="cc-dot" aria-hidden="true">
          ·
        </span>
        <span className="cc-members">
          {members.length} {members.length === 1 ? 'Member' : 'Members'}
        </span>
        <button className="icon-btn icon-btn-canvas cc-x" type="button" aria-label="Close" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>
      <div className="cc-body">{list}</div>
      <form
        className="cc-compose"
        onSubmit={(e) => {
          e.preventDefault()
          void send()
        }}
      >
        <textarea
          className="cc-input"
          value={text}
          rows={2}
          placeholder="Add comments"
          aria-label="Add comments"
          disabled={!canComment || sending}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void send()
            }
          }}
        />
        <button className="btn btn--primary cc-send" type="submit" disabled={!canComment || sending || !text.trim()}>
          Comment
        </button>
      </form>
    </aside>,
    main ?? document.body,
  )
}

/** The Shell's `.main` grid, marked as holding the Comments pane while the panel is open. */
function useShellMain(): HTMLElement | null {
  const [main] = useState(() => (typeof document === 'undefined' ? null : document.querySelector<HTMLElement>('.cv-app .main')))
  useLayoutEffect(() => {
    if (!main) return
    main.dataset.comments = 'open'
    return () => {
      delete main.dataset.comments
    }
  }, [main])
  return main
}
