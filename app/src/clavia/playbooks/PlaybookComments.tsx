// The comments beside a playbook (LB-267), as ChargePoint UAT's artifact comments behave
// (dec.2026-11-02.playbook-comments-follow-chargepoint):
//
//   * anyone who can see the playbook comments; the server refuses everyone else
//   * Open (the default), Resolved and Mine; a resolved thread is not reopened
//   * Edit and Delete on your own words only; Resolve for anyone who may comment
//   * Send to Clavia for the owner only — the one person who may chat on a playbook
//   * every thread shows on the latest, marked "Left on version N" when it was left on another;
//     an older version takes no comments
//   * a thread whose clause is gone, or whose words its clause no longer holds, stays,
//     marked "The spot this was left on has changed"
//   * no mentions and no notifications
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import EmptyState from '@/clavia/shared/EmptyState'
import { Face } from '@/clavia/shared/Face'
import { WaysMenu, useMenuAnchor, type Way } from '@/clavia/shared/Menus'
import { pbWhen } from '@/clavia/data/pbFormat'
import { failureMessage, personName, toIso, usePeople, type People } from '@/data'
import {
  filterThreads,
  spotChanged,
  usePlaybookCommentActions,
  usePlaybookComments,
  type PlaybookComment,
  type PlaybookCommentFilter,
} from '@/data/playbookComments'

/** One clause as the panel needs it: its key on the sheet, its record id, its words now. */
export interface CommentClause {
  key: string
  recordId?: string
  title: string
  text: string
}

const FILTERS: { key: PlaybookCommentFilter; label: string }[] = [
  { key: 'open', label: 'Open' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'mine', label: 'Mine' },
]

const MAX = 10_000

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
)
const SEND_ICON = icon('<path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5l-1.9-5.7L4.5 10.9 10.1 9z"/>')
const RESOLVE_ICON = icon('<circle cx="12" cy="12" r="8"/><path d="m8.5 12.3 2.4 2.4 4.6-4.9"/>')
const EDIT_ICON = icon('<path d="M4.5 19.5h4l10-10a2.1 2.1 0 0 0-3-3l-10 10z"/>')
const TRASH_ICON = icon('<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>')

const when = (at: number | undefined) => (at ? pbWhen(toIso(at)) : '')

const nameOf = (people: People, userId: string | undefined, stored: string | undefined) => {
  const me = people.me.userId
  if (me && userId && String(userId) === String(me)) return 'You'
  return personName(people, userId, stored) ?? 'Someone'
}

/** How many open threads a playbook has, for the header's Comments button. */
export function useOpenCommentCount(playbookId: string | undefined) {
  const { threads, available } = usePlaybookComments(playbookId)
  return available ? threads.filter((t) => t.status !== 'resolved').length : 0
}

/** The one place words are typed: a new thread, a reply, or an edit. */
function Composer({
  placeholder,
  send,
  autoFocus,
  initial = '',
  onCancel,
  onSend,
}: {
  placeholder: string
  send: string
  autoFocus?: boolean
  initial?: string
  onCancel?: () => void
  /** resolves true once saved; the words are kept when it did not save */
  onSend: (text: string) => Promise<boolean>
}) {
  const [text, setText] = useState(initial)
  const [sending, setSending] = useState(false)
  const words = text.trim()
  const over = words.length > MAX
  return (
    <form
      className="pbc-box"
      onSubmit={(e) => {
        e.preventDefault()
        if (!words || over || sending) return
        setSending(true)
        void onSend(words)
          .then((ok) => {
            if (ok) setText('')
          })
          .finally(() => setSending(false))
      }}
    >
      <textarea
        className="pbc-input"
        value={text}
        placeholder={placeholder}
        aria-label={placeholder}
        rows={2}
        autoFocus={autoFocus}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit()
          if (e.key === 'Escape' && onCancel) onCancel()
        }}
      />
      {over && <span className="pbc-warn">A comment can be at most 10,000 characters.</span>}
      <div className="pbc-box-a">
        {onCancel && (
          <button className="pb-btn" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="pb-btn pb-btn--primary" type="submit" disabled={!words || over || sending}>
          {sending ? 'Sending…' : send}
        </button>
      </div>
    </form>
  )
}

function Message({
  people,
  userId,
  stored,
  at,
  edited,
  text,
  mine,
  canResolve,
  onEdit,
  onDelete,
  onResolve,
  onSend,
}: {
  people: People
  userId?: string
  stored?: string
  at?: number
  edited?: boolean
  text: string
  mine: boolean
  canResolve?: boolean
  onEdit: (text: string) => Promise<boolean>
  onDelete: () => void
  onResolve?: () => void
  onSend?: () => void
}) {
  const [editing, setEditing] = useState(false)
  const { anchor, toggle, close } = useMenuAnchor()
  const who = nameOf(people, userId, stored)
  const ways: Way[] = [
    ...(onSend ? [{ key: 'send', name: 'Send to Clavia', icon: SEND_ICON }] : []),
    ...(canResolve && onResolve ? [{ key: 'resolve', name: 'Resolve thread', icon: RESOLVE_ICON }] : []),
    ...(mine ? [{ key: 'edit', name: 'Edit', icon: EDIT_ICON }, { key: 'delete', name: 'Delete', icon: TRASH_ICON, danger: true }] : []),
  ]
  return (
    <div className="pbc-msg">
      <div className="pbc-mh">
        <Face name={who === 'You' ? people.me.name || 'You' : who} className="pbc-av" />
        <b className="pbc-who">{who}</b>
        <span className="pbc-when">
          {when(at)}
          {edited ? ' · edited' : ''}
        </span>
        {ways.length > 0 && !editing && (
          <button className="pbc-dots" type="button" aria-label="More actions" aria-haspopup="menu" onClick={toggle}>
            ⋯
          </button>
        )}
      </div>
      {editing ? (
        <Composer
          placeholder="Edit comment"
          send="Save"
          autoFocus
          initial={text}
          onCancel={() => setEditing(false)}
          onSend={async (t) => {
            const ok = await onEdit(t)
            if (ok) setEditing(false)
            return ok
          }}
        />
      ) : (
        <p className="pbc-text">{text}</p>
      )}
      {anchor && (
        <WaysMenu
          anchor={anchor}
          ways={ways}
          small
          onClose={close}
          onPick={(k) => {
            close()
            if (k === 'edit') setEditing(true)
            else if (k === 'delete') onDelete()
            else if (k === 'resolve') onResolve?.()
            else if (k === 'send') onSend?.()
          }}
        />
      )}
    </div>
  )
}

export default function PlaybookComments({
  playbookId,
  clauses,
  canComment,
  isOwner,
  target,
  onTargetDone,
  onJump,
  onSendToClavia,
  onClose,
}: {
  /** the OBJ_lb_playbook record id */
  playbookId: string
  /** the clauses as they read now, for the pin and for "the spot has changed" */
  clauses: CommentClause[]
  /** false on an older version: threads read, nothing is written */
  canComment: boolean
  isOwner: boolean
  /** a clause the reader asked to comment on, from the sheet */
  target: CommentClause | null
  onTargetDone: () => void
  onJump: (clauseKey: string) => void
  onSendToClavia: (brief: string) => void
  onClose: () => void
}) {
  const people = usePeople()
  const me = people.me.userId
  const { threads, currentVersion, loading, error, available } = usePlaybookComments(playbookId)
  const act = usePlaybookCommentActions(playbookId)
  const [filter, setFilter] = useState<PlaybookCommentFilter>('open')
  const [replyTo, setReplyTo] = useState<string | null>(null)

  const byRecord = useMemo(() => new Map(clauses.filter((c) => c.recordId).map((c) => [c.recordId!, c])), [clauses])
  const clauseText = useMemo(() => new Map([...byRecord].map(([id, c]) => [id, `${c.title}\n${c.text}`])), [byRecord])
  const shown = useMemo(() => filterThreads(threads, filter, me ? String(me) : undefined), [threads, filter, me])
  const counts = useMemo(
    () => ({ open: filterThreads(threads, 'open', me).length, resolved: filterThreads(threads, 'resolved', me).length, mine: filterThreads(threads, 'mine', me ? String(me) : undefined).length }),
    [threads, me],
  )

  const attempt = async (run: () => Promise<void>, fallback: string) => {
    try {
      await run()
      return true
    } catch (e) {
      toast(failureMessage(e, fallback))
      return false
    }
  }

  const isMine = (userId: string | undefined) => !!me && !!userId && String(userId) === String(me)

  const brief = (t: PlaybookComment) => {
    const on = t.clause ? `On the clause "${t.clause}"` : 'On this playbook'
    const said = [`${nameOf(people, t.who_user_id, t.who_label)}: ${t.text}`, ...t.replies.map((r) => `${nameOf(people, r.who_user_id, r.who_label)}: ${r.text}`)].join('\n')
    return `${on}${t.quote ? `, about "${t.quote}"` : ''}, this comment was left:\n\n${said}\n\nPlease update the playbook to address it.`
  }

  return (
    <aside className="pbc" aria-label="Comments">
      <header className="pbc-head">
        <b className="pbc-title">Comments</b>
        <div className="pbc-filters" role="tablist">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} className={`pbc-filter${filter === f.key ? ' is-on' : ''}`} onClick={() => setFilter(f.key)}>
              {f.label}
              <span className="pbc-n">{counts[f.key]}</span>
            </button>
          ))}
        </div>
        <button className="icon-btn" type="button" aria-label="Close comments" title="Close" onClick={onClose}>
          ✕
        </button>
      </header>

      {!canComment && <p className="pbc-note">Comments are on the latest version.</p>}

      {canComment && available && (
        <div className="pbc-new">
          {target && (
            <div className="pbc-on">
              On <b>{target.title || 'Untitled clause'}</b>
              <button className="pbc-x" type="button" aria-label="Comment on the whole playbook instead" onClick={onTargetDone}>
                ✕
              </button>
            </div>
          )}
          <Composer
            key={target?.key ?? 'playbook'}
            placeholder={target ? 'Comment on this clause' : 'Comment on this playbook'}
            send="Comment"
            autoFocus={!!target}
            onSend={(t) =>
              attempt(async () => {
                if (target && !target.recordId) throw new Error('This clause is not saved yet. Try again in a moment.')
                await act.add(t, target?.recordId ? { id: target.recordId } : undefined)
                onTargetDone()
                setFilter('open')
              }, 'The comment was not saved.')
            }
          />
        </div>
      )}

      <div className="pbc-list">
        {!available ? (
          <EmptyState size="box" icon="chat" title="Comments are not available yet" line="They will appear here once comments are switched on for playbooks." />
        ) : error ? (
          <EmptyState size="box" tone="error" title="Comments could not be read" line={failureMessage(error, 'Check your connection and try again.')} />
        ) : loading ? (
          <p className="pbc-note">Reading comments…</p>
        ) : shown.length === 0 ? (
          <EmptyState
            size="box"
            icon="chat"
            title={filter === 'resolved' ? 'No resolved threads' : filter === 'mine' ? 'Nothing of yours yet' : 'No open comments'}
            line={canComment && filter === 'open' ? 'Leave one on the playbook, or on a clause with its comment button.' : undefined}
          />
        ) : (
          shown.map((t) => {
            const clause = t.clause_id ? byRecord.get(t.clause_id) : undefined
            const moved = spotChanged(t, clauseText)
            const resolved = t.status === 'resolved'
            return (
              <article key={t.id} className={`pbc-thread${resolved ? ' is-resolved' : ''}`}>
                {(t.clause || moved || (t.version != null && currentVersion != null && t.version !== currentVersion) || resolved) && (
                  <div className="pbc-ctx">
                    {t.clause &&
                      (clause && !moved ? (
                        <button className="pbc-pin" type="button" onClick={() => onJump(clause.key)}>
                          {clause.title || t.clause}
                        </button>
                      ) : (
                        <span className="pbc-pin is-off">{t.clause}</span>
                      ))}
                    {moved && <span className="pbc-tag">The spot this was left on has changed</span>}
                    {t.version != null && currentVersion != null && t.version !== currentVersion && <span className="pbc-tag">Left on version {t.version}</span>}
                    {resolved && <span className="pbc-tag is-done">Resolved</span>}
                  </div>
                )}
                {t.quote && <blockquote className="pbc-quote">{t.quote}</blockquote>}
                <Message
                  people={people}
                  userId={t.who_user_id}
                  stored={t.who_label}
                  at={t.at}
                  edited={!!t.edited_at}
                  text={t.text}
                  mine={canComment && isMine(t.who_user_id)}
                  canResolve={canComment && !resolved}
                  onResolve={() => void attempt(() => act.resolve(t.id), 'The thread was not resolved.')}
                  onSend={canComment && isOwner && !resolved ? () => onSendToClavia(brief(t)) : undefined}
                  onEdit={(text) => attempt(() => act.edit(t.id, text), 'The comment was not changed.')}
                  onDelete={() => void attempt(() => act.remove(t.id), 'The comment was not deleted.')}
                />
                {t.replies.map((r) => (
                  <div key={r.id} className="pbc-reply">
                    <Message
                      people={people}
                      userId={r.who_user_id}
                      stored={r.who_label}
                      at={r.at}
                      edited={r.edited}
                      text={r.text}
                      mine={canComment && isMine(r.who_user_id)}
                      onEdit={(text) => attempt(() => act.editReply(t.id, r.id, text), 'The reply was not changed.')}
                      onDelete={() => void attempt(() => act.removeReply(t.id, r.id), 'The reply was not deleted.')}
                    />
                  </div>
                ))}
                {canComment &&
                  (replyTo === t.id ? (
                    <div className="pbc-reply">
                      <Composer
                        placeholder="Reply"
                        send="Reply"
                        autoFocus
                        onCancel={() => setReplyTo(null)}
                        onSend={(text) =>
                          attempt(async () => {
                            await act.reply(t.id, text)
                            setReplyTo(null)
                          }, 'The reply was not saved.')
                        }
                      />
                    </div>
                  ) : (
                    <button className="pbc-reply-btn" type="button" onClick={() => setReplyTo(t.id)}>
                      Reply
                    </button>
                  ))}
              </article>
            )
          })
        )}
      </div>
    </aside>
  )
}
