// Comments on a playbook (LB-267), drawn as a request's comments are (the intake pane,
// `CommentsPane`): the document bar's Comment button with its count, the pane beside the sheet
// with Comments and + Comment at its head, the status tabs, the same cards, only the threads of
// the version on view (LB-602), and the Delete confirm. Select words in a clause and a
// Comment button appears beside them, as it does on a request's document.
//
// What a thread can DO is ChargePoint UAT's (dec.2026-11-02.playbook-comments-follow-chargepoint),
// so the intake features it has not got are switched off on the shared parts, not added:
//   * no @mentions and no Assign to (`mentions={false}`)
//   * Resolve and Reopen for anyone who may comment (Reopen: LB-498, Apoorva on the ticket)
//   * Open and Resolved only (a reply moves nothing), and Mine in the assignee filter's place
//   * Edit and Delete on your own words only; Send to Clavia on the ⋯ for the owner alone
//   * a thread whose clause or words are gone stays, "The spot this was left on has changed"
import { useCallback, useEffect, useMemo, useState, type RefObject } from 'react'
import { toast } from 'sonner'

import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { Face } from '@/clavia/shared/Face'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import { CommentCard, Composer, SelectionButton, StatusFilter, type Selected } from '@/clavia/intake/CommentsPane'
import { commentCounts, failureMessage, personName, usePeople } from '@/data'
import { commentsReadReason, spotChanged, usePlaybookCommentActions, type PlaybookComment, type PlaybookCommentsRead } from '@/data/playbookComments'
import { RingNote } from '@/clavia/shared/Ring'

/** One clause as comments need it: its key on the sheet, its record id, its words now. */
export interface CommentClause {
  key: string
  recordId?: string
  title: string
  text: string
}

/** A comment being written: on the playbook as a whole, or on words in one clause. */
export interface PlaybookCommentDraft {
  clauseKey: string | null
  quote: string | null
}

const MAX = 10_000
/** the automation keeps at most this much of a quote */
const QUOTE_MAX = 400

const CMT_D =
  '<path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M8.5 9h7M8.5 12.3h4.5"/>'

/** The document bar's Comment button, with the threads not yet resolved on its badge. */
export function PlaybookCommentButton({ open, count, onToggle }: { open: boolean; count: number; onToggle: () => void }) {
  return (
    <button
      className="rqp-tool rqp-tool--icon rqp-cmt-btn"
      type="button"
      title="Comment"
      aria-label={open ? 'Hide the comments' : 'Show the comments'}
      aria-pressed={open}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CMT_D }} />
      <span className="rqp-cmt-n" hidden={!count}>
        {count || ''}
      </span>
    </button>
  )
}

/** Words selected in one clause, and where to float the Comment button. */
export interface ClauseSelection extends Selected {
  clauseKey: string
}

/**
 * Select words in a clause and offer to comment on them, as a request's document does. A clause
 * the owner can edit is made of text boxes, whose selection is not a page range, so both are
 * read: the page's selection, and the selected part of a focused box.
 */
export function useClauseSelection(sheet: RefObject<HTMLElement | null>, armed: boolean) {
  const [selected, setSelected] = useState<ClauseSelection | null>(null)

  useEffect(() => {
    if (!armed) {
      setSelected(null)
      return
    }
    const page = sheet.current
    if (!page) return
    const place = (e: MouseEvent | KeyboardEvent) => {
      const field = document.activeElement
      if ((field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) && page.contains(field)) {
        const clause = field.closest<HTMLElement>('.pbv-cl')
        const quote = field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0).trim().slice(0, QUOTE_MAX).trim()
        if (!clause?.dataset.id || !quote) return setSelected(null)
        const box = field.getBoundingClientRect()
        const at = e instanceof MouseEvent ? { top: e.clientY - 4, left: e.clientX } : { top: box.top, left: box.left + box.width / 2 }
        return setSelected({ quote, clauseKey: clause.dataset.id, ...at })
      }
      const selection = getSelection()
      if (!selection?.rangeCount || selection.isCollapsed || !page.contains(selection.anchorNode)) return setSelected(null)
      const range = selection.getRangeAt(0)
      const clause = (range.commonAncestorContainer instanceof Element ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement)?.closest<HTMLElement>('.pbv-cl')
      const quote = range.toString().trim().slice(0, QUOTE_MAX).trim()
      if (!clause?.dataset.id || !quote) return setSelected(null)
      const box = range.getBoundingClientRect()
      setSelected({ quote, clauseKey: clause.dataset.id, top: box.top, left: box.left + box.width / 2 })
    }
    const onUp = (e: MouseEvent) => setTimeout(() => place(e), 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey) place(e)
    }
    const onChange = () => {
      const field = document.activeElement
      if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) return
      if (getSelection()?.isCollapsed) setSelected(null)
    }
    const onScroll = () => setSelected(null)
    page.addEventListener('mouseup', onUp)
    page.addEventListener('keyup', onKey)
    document.addEventListener('selectionchange', onChange)
    page.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => {
      page.removeEventListener('mouseup', onUp)
      page.removeEventListener('keyup', onKey)
      document.removeEventListener('selectionchange', onChange)
      page.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [sheet, armed])

  return { selected, clear: useCallback(() => setSelected(null), []) }
}

export { SelectionButton }

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

/**
 * The pane: Comments and + Comment, the status tabs with Mine, the threads of the version on view
 * (LB-602), and the box a new comment is written in.
 */
export function PlaybookCommentsPane({
  playbookId,
  comments,
  clauses,
  canComment,
  version,
  newest = true,
  isOwner,
  editing = false,
  draft,
  onDraft,
  onJump,
  onSendToClavia,
}: {
  /** the OBJ_lb_playbook record id */
  playbookId: string
  /** the threads, read ONCE by the canvas and handed down (a second read here froze the page) */
  comments: PlaybookCommentsRead
  clauses: CommentClause[]
  /** false on an older version: threads read, nothing is written */
  canComment: boolean
  /** the version on view: only its threads show (LB-602); unknown shows every thread */
  version?: number
  /** the version on view is the newest, which also holds the threads that name no version */
  newest?: boolean
  isOwner: boolean
  /** the sheet is the owner's text boxes, where selecting words offers no Comment (PB-13): the
   *  empty state names the way that works there */
  editing?: boolean
  draft: PlaybookCommentDraft | null
  onDraft: (draft: PlaybookCommentDraft | null) => void
  onJump: (clauseKey: string) => void
  onSendToClavia: (brief: string) => void
}) {
  const people = usePeople()
  const me = people.me.userId != null ? String(people.me.userId) : undefined
  const { loading, error, available } = comments
  // LB-602 (Apoorva Ankit, A on the ticket): the version on view's threads only, no other version shown
  const threads = comments.threads.filter((t) => onVersion(t, version, newest))
  const act = usePlaybookCommentActions(playbookId)
  const postGate = useOneAtATime()
  const replyGate = useOneAtATime()
  const statusGate = useOneAtATime()
  const editGate = useOneAtATime()
  const [focusId, setFocusId] = useState<string | null>(null)
  const [only, setOnly] = useState<'open' | 'resolved' | null>('open')
  const [mineOnly, setMineOnly] = useState(false)
  const [deleting, setDeleting] = useState<PlaybookComment | null>(null)

  const byKey = useMemo(() => new Map(clauses.map((c) => [c.key, c])), [clauses])
  const byRecord = useMemo(() => new Map(clauses.filter((c) => c.recordId).map((c) => [c.recordId!, c])), [clauses])
  const clauseText = useMemo(() => new Map([...byRecord].map(([id, c]) => [id, `${c.title}\n${c.text}`])), [byRecord])

  const attempt = async (gate: ReturnType<typeof useOneAtATime>, run: () => Promise<void>, fallback: string) =>
    (await gate.run(async () => {
      try {
        await run()
        return true
      } catch (e) {
        toast.error(failureMessage(e, fallback))
        return false
      }
    })) ?? false

  const minePass = (t: PlaybookComment) => !mineOnly || (!!me && t.who_user_id === me)
  const counts = commentCounts(threads.filter(minePass))
  const shown = threads.filter((t) => (!only || t.status === only) && minePass(t))
  const here = shown

  const brief = (t: PlaybookComment) => {
    const name = (id?: string, stored?: string) => personName(people, id, stored) ?? 'Someone'
    const on = t.clause ? `On the clause "${t.clause}"` : 'On this playbook'
    const said = [`${name(t.who_user_id, t.who_label)}: ${t.text}`, ...t.replies.map((r) => `${name(r.who_user_id, r.who_label)}: ${r.text}`)].join('\n')
    return `${on}${t.quote ? `, about "${t.quote}"` : ''}, this comment was left:\n\n${said}\n\nPlease update the playbook to address it.`
  }

  const card = (t: PlaybookComment, isElsewhere: boolean) => {
    const clause = t.clause_id ? byRecord.get(t.clause_id) : undefined
    const moved = spotChanged(t, clauseText)
    return (
      <div key={t.id} className="pbc-item">
        {(t.clause || moved) && (
          <div className="pbc-on">
            {/* which clause the thread is on, as a label for the card under it — lined up with the
                card's own content and marked as a clause, not loose grey words at the edge (Slack, 20 Nov) */}
            {t.clause && (
              <svg className="pbc-on-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M3 4.5h10M3 8h10M3 11.5h6" />
              </svg>
            )}
            {t.clause &&
              (clause && !moved ? (
                <button className="pbc-on-cl" type="button" onClick={() => onJump(clause.key)}>
                  {clause.title || t.clause}
                </button>
              ) : (
                <span className="pbc-on-cl is-off">{t.clause}</span>
              ))}
            {moved && <span>The spot this was left on has changed</span>}
          </div>
        )}
        <CommentCard
          comment={t}
          people={people}
          open={focusId === t.id}
          elsewhere={isElsewhere}
          replying={replyGate.busy}
          changingStatus={statusGate.busy}
          onOpen={() => setFocusId(t.id)}
          onReply={(text) => void attempt(replyGate, () => act.reply(t.id, text), 'The reply was not saved.')}
          onResolve={() => void attempt(statusGate, () => act.resolve(t.id), 'The thread was not resolved.')}
          onReopen={() => void attempt(statusGate, () => act.reopen(t.id), 'The thread was not reopened.')}
          editing={editGate.busy}
          onEdit={(text) => attempt(editGate, () => act.edit(t.id, text), 'The comment was not changed.')}
          onEditReply={(replyId, text) => attempt(editGate, () => act.editReply(t.id, replyId, text), 'The reply was not changed.')}
          onDelete={() => setDeleting(t)}
          canReply={canComment}
          canChangeStatus={canComment}
          canReopen={canComment}
          mentions={false}
          onSend={canComment && isOwner ? () => onSendToClavia(brief(t)) : undefined}
        />
      </div>
    )
  }

  const onClause = draft?.clauseKey ? byKey.get(draft.clauseKey) : undefined
  const draftCard = canComment && available && draft && (
    <div className="wd-card is-on is-draft">
      <div className="wd-top">
        <Face name={people.me.name?.trim() || 'You'} className="pb-av wd-av" />
        <div className="wd-mh">
          <b>You</b>
        </div>
        <span className="pb-grow" />
        <button className="wd-dots wd-draft-x" type="button" aria-label="Discard this comment" title="Discard" onClick={() => onDraft(null)}>
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      {draft.clauseKey && <div className="wd-ctx pbc-draft-on">On {onClause?.title || 'this clause'}</div>}
      <div className="wd-draft-box">
        <Composer
          placeholder="Comment"
          label="Comment"
          sendLabel="Comment"
          busy={postGate.busy}
          people={people}
          mentions={false}
          autoFocus
          // false keeps the words in the box: a comment that was not saved never just vanishes (PB-23)
          onSend={(text) => {
            if (text.length > MAX) {
              toast.error('A comment can be at most 10,000 characters.')
              return false
            }
            if (draft.clauseKey && !onClause?.recordId) {
              toast.error('This clause is not saved yet. Try again in a moment.')
              return false
            }
            return attempt(postGate, () => act.add(text, onClause?.recordId ? { id: onClause.recordId, quote: draft.quote ?? undefined } : undefined), 'The comment was not saved.').then((ok) => {
              if (ok) {
                onDraft(null)
                setOnly('open')
              }
              return ok
            })
          }}
        />
      </div>
    </div>
  )

  const total = threads.length
  const noMatch = mineOnly ? 'No threads of yours here.' : only === 'resolved' ? 'No resolved threads.' : 'No open threads.'

  return (
    <aside className="rqp-cpanel pbv-cpanel" aria-label="Comments">
      <div className="rqp-cp-head">
        <b>Comments</b>
        <span className="pb-grow" />
        {canComment && available && (
          <button
            className="rqp-cp-add"
            type="button"
            onClick={() => {
              setFocusId(null)
              onDraft({ clauseKey: null, quote: null })
            }}
          >
            <span>
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 6v12M6 12h12" />
              </svg>
            </span>
            Comment
          </button>
        )}
      </div>

      {total > 0 && (
        <StatusFilter counts={counts} only={only} onOnly={(st) => setOnly(st === 'replied' ? 'open' : st)} statuses={['open', 'resolved']}>
          <button className={`pb-tab pbc-mine${mineOnly ? ' is-on' : ''}`} type="button" aria-pressed={mineOnly} onClick={() => setMineOnly((v) => !v)}>
            Mine
          </button>
        </StatusFilter>
      )}

      <div className="rqp-cp-list">
        {draft?.clauseKey ? draftCard : null}
        {here.map((t) => card(t, false))}
        {draft && !draft.clauseKey ? draftCard : null}

        {!available && <p className="rqp-cp-none">Comments are not available yet.</p>}
        {available && loading && total === 0 && <RingNote label="Loading the comments…" />}
        {available && !!error && total === 0 && <p className="rqp-cp-none">The comments could not be loaded: {commentsReadReason(error)}</p>}
        {available && !loading && !error && total === 0 && !draftCard && (
          <div className="rqp-cp-empty">
            <span className="rqp-cp-empty-ic">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: CMT_D }} />
            </span>
            <b>No comments yet</b>
            <p>{!canComment ? 'Comments are on the latest version.' : editing ? 'Choose Comment above to comment on this playbook.' : 'Select any words in a clause and choose Comment, or choose Comment above.'}</p>
          </div>
        )}
        {total > 0 && here.length === 0 && <p className="rqp-cp-none">{noMatch}</p>}
      </div>

      {deleting && (
        <ClaviaConfirm
          title="Delete Thread"
          lead={
            deleting.replies.length
              ? `This comment and its ${plural(deleting.replies.length, 'reply', 'replies')} stop showing for everyone who can see this playbook. It cannot be brought back.`
              : 'This comment stops showing for everyone who can see this playbook. It cannot be brought back.'
          }
          action="Delete"
          disabled={editGate.busy}
          onConfirm={() =>
            void attempt(editGate, () => act.remove(deleting.id), 'This thread could not be deleted.').then((ok) => {
              if (ok) {
                setDeleting(null)
                toast.success('Thread deleted.')
              }
            })
          }
          onClose={() => setDeleting(null)}
        />
      )}
    </aside>
  )
}

/** The Comment button's badge: the threads not yet resolved. */
export const openCount = (threads: PlaybookComment[]) => threads.filter((t) => t.status !== 'resolved').length

/**
 * Whether a thread shows on the version on view (LB-602, Apoorva Ankit: A): only that version's.
 * A thread that names no version belongs to the newest; with the version on view unknown, every
 * thread shows.
 */
export const onVersion = (t: PlaybookComment, version: number | undefined, newest: boolean) =>
  version == null ? true : t.version == null ? newest : t.version === version
