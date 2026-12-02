// Review (LB-40): one contract read against its playbook. The clauses are the contract's
// OBJ_lb_contract_review_clause rows by n; the text is its newest counterparty version.
// Every change goes through an automation — review.start makes the clauses,
// review.decide_clause applies or grades them, review.complete writes the first pass —
// and the reads are refreshed after each, because the wrappers refresh nothing.
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  CLAUSE_STATUS_LABEL,
  ENTITY,
  clauseComment,
  failureMessage,
  followerId,
  isLegalUser,
  playbookOf,
  useCompleteReview,
  useContract,
  useContractReviewClauses,
  useContractText,
  useDecideClause,
  usePlaybook,
  useRefresh,
  useSignedInUser,
  useStartReview,
  type ClauseStatus,
  type ContractRow,
  type ReviewClauseRow,
  type ReviewCounts,
} from '@/data'
import ContractPane, { type NoteBoard } from '@/clavia/review/ContractPane'
import {
  AUDIENCE_LABEL,
  addNote,
  editNote,
  removeNote,
  restoreNote,
  type ClauseNotes,
  type NoteAudience,
} from '@/clavia/review/noteAudience'
import PlaybookReadingPane, { type ApplyMode } from '@/clavia/review/PlaybookReadingPane'
import AskTab from '@/clavia/review/AskTab'
import { Button } from '@/components/ui/button'
import { RingWords } from '@/clavia/shared/Ring'

const COUNT_ORDER: (keyof ReviewCounts)[] = ['walkaway', 'fallback', 'preferred', 'missing', 'not_in_playbook']

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center p-10 text-center">
      <p className="text-sm text-[var(--cv-text-soft)]">{children}</p>
    </div>
  )
}

/** A wait in the room a Note would fill: the ring with its words beside it (LB-571). */
function Wait({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-10">
      <RingWords size="md" label={label} />
    </div>
  )
}

export default function ReviewScreen() {
  const [params] = useSearchParams()
  const contractKey = params.get('contract') ?? undefined
  const { contract, loading, error } = useContract(contractKey)

  if (!contractKey) {
    return <Note>No contract is open for review. Open “Review with Clavia” from a contract.</Note>
  }
  if (error) return <Note>This contract could not be loaded. Check your connection and try again.</Note>
  if (loading && !contract) return <Wait label="Loading the review…" />
  if (!contract) {
    return (
      <Note>
        There is no contract {contractKey}.{' '}
        <Link to="/requests" className="text-[var(--cv-accent)] underline">
          Back to Contracts
        </Link>
      </Note>
    )
  }
  return <Review contract={contract} />
}

function Review({ contract }: { contract: ContractRow }) {
  const key = contract.contract_key
  const { clauses, loading: clausesLoading, error: clausesError } = useContractReviewClauses(key)
  const text = useContractText(key)
  const playbookKey = contract.review_playbook_key || playbookOf(contract)
  const { playbook, loading: playbookLoading } = usePlaybook(playbookKey)
  const signedIn = useSignedInUser()
  /** the signed-in person's platform user id — what `decided_by` and `by_member_key` now hold */
  const me = followerId(signedIn)

  /**
   * A clause decision is recorded against the person who made it (`decided_by`, a platform
   * user id since dec 2026-11-02), so it may not run without one. (Start and Complete may —
   * see `start` below.) Absent is real only while the session read is in flight, or for a
   * session that names nobody; either way the click must say why it did nothing.
   */
  const noMember = () =>
    toast(
      signedIn.loading
        ? 'Still working out who you are. Try again in a moment.'
        : 'You are not signed in, so this could not be recorded against you. Sign in and try again.',
    )
  const refresh = useRefresh()

  const { startReview, isPending: starting } = useStartReview()
  const { decideClause, isPending: deciding } = useDecideClause()
  const { completeReview, isPending: completing } = useCompleteReview()

  const [tab, setTab] = useState<'playbook' | 'ask'>('playbook')
  /**
   * The notes in the margin, and who each one is for (LB-163).
   *
   * STILL THIS SCREEN ONLY, and now for a second reason. The WORDS do reach the backend —
   * `decide_clause` appends them to the `legal_activity` row it writes — but that row carries
   * no clause key, so nothing can read a note back onto the clause it was written on. The
   * AUDIENCE reaches nothing at all: `legal_comment`'s sixteen columns have no field of the
   * kind, and its `add` op builds a fixed sixteen-key map, so a caller cannot pass one in
   * either. `legal_activity.internal` is not the same flag — it means the REQUESTER may read
   * the line, which is a different "them" from the counterparty. See
   * legal-comment.conflict.nothing-marks-a-comment-internal and
   * q.legal-comment-what-for-them-does. The composer says so on screen rather than letting a
   * badge imply the choice was kept.
   */
  const [notes, setNotes] = useState<ClauseNotes>({})
  const [composing, setComposing] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  const reread = () => refresh(ENTITY.contract, ENTITY.contractReviewClause, ENTITY.legalActivity)

  const decide = async (
    targets: ReviewClauseRow[],
    change: { decision?: ApplyMode; status?: Exclude<ClauseStatus, 'unscored'>; note?: string },
    done: string,
  ) => {
    if (!me) return noMember()
    try {
      await decideClause({
        clauseKeys: targets.map((c) => c.clause_key),
        byMemberKey: me,
        decision: change.decision,
        status: change.status,
        decisionNote: change.note,
      })
      reread()
      toast(done)
    } catch (failure) {
      toast(failureMessage(failure, 'This decision could not be saved.'))
    }
  }

  /**
   * "With a comment" now OPENS THE COMPOSER instead of saving the playbook's wording
   * straight off.
   *
   * It used to paint `clauseComment(clause)` into the margin and send it in the same click,
   * so the note nobody typed was the only note there could be. The wording is still offered —
   * as a chip in the box, one click away — but what gets saved is what a person chose to say,
   * and they choose who it is for before they say it.
   */
  const applyClause = (clause: ReviewClauseRow, mode: ApplyMode) => {
    const topic = clause.topic || clause.heading
    if (mode === 'comment') {
      setComposing(clause.clause_key)
      setEditingId(null)
      return
    }
    void decide(
      [clause],
      { decision: mode },
      mode === 'tracked' ? `Applied as a tracked change: ${topic}` : `Applied as a clean redraft: ${topic}`,
    )
  }

  /** Save a typed note on a clause, and record the words through `decide_clause`. */
  const saveNote = (clauseKey: string, text: string, audience: NoteAudience) => {
    const clause = clauses.find((c) => c.clause_key === clauseKey)
    setNotes((m) => addNote(m, clauseKey, { text, audience, by: 'You' }))
    setComposing(null)
    // No clause means nothing to decide against, and `decide_clause` refuses an empty list.
    // The note still shows; it just records nothing, which is the honest outcome.
    if (!clause) return
    // The toast says which half landed, the way the share dialog's does
    // (`ShareChat.tsx:395 "Added here. Sharing is not live yet, so nobody was sent anything."`).
    // Naming the audience without saying it was not kept is the same false confirmation the
    // badge on the saved note was making.
    void decide(
      [clause],
      { decision: 'comment', note: text },
      `Note added on ${clause.topic || clause.heading}. “${AUDIENCE_LABEL[audience]}” is not saved yet, so only the words are recorded.`,
    )
  }

  const editNoteOn = (clauseKey: string, id: string, text: string, audience: NoteAudience) => {
    setNotes((m) => editNote(m, clauseKey, id, { text, audience }))
    setEditingId(null)
  }

  /**
   * Delete, with an Undo that puts it back where it was.
   *
   * The removal is worked out HERE and not inside the updater: an updater must be pure, and
   * React calls it twice in development, which would raise two toasts for one delete.
   */
  const deleteNote = (clauseKey: string, id: string) => {
    const { notes: next, undo } = removeNote(notes, clauseKey, id)
    if (!undo) return
    setNotes(next)
    setEditingId(null)
    toast('Note deleted', {
      action: { label: 'Undo', onClick: () => setNotes((back) => restoreNote(back, clauseKey, undo)) },
    })
  }

  const board: NoteBoard = {
    notes,
    composing,
    editingId,
    suggestionFor: clauseComment,
    onCompose: saveNote,
    onComposeCancel: () => setComposing(null),
    onEdit: setEditingId,
    onEditCancel: () => setEditingId(null),
    onEditSave: editNoteOn,
    onDelete: deleteNote,
  }

  const gradeClause = (clause: ReviewClauseRow, status: Exclude<ClauseStatus, 'unscored'>) =>
    void decide([clause], { status }, `${clause.topic || clause.heading}: ${CLAUSE_STATUS_LABEL[status]}`)

  const applyAll = (targets: ReviewClauseRow[]) =>
    void decide(targets, { decision: 'tracked' }, `Applied ${targets.length} clauses as tracked changes`)

  // WHO ACTS IS THE SESSION. Since dec.2026-11-02.no-member-records the review automations take
  // the caller from the signed-in user and refuse anyone without a Legal role; `by_member_key`
  // is still sent (the signed-in user id) but ignored. `decided_by` stores the caller's user id.
  const start = async () => {
    try {
      const result = await startReview({ contractKey: key, byMemberKey: me || undefined })
      reread()
      toast(result.message || `Started the review: ${result.clauses_created ?? 0} clauses to grade.`)
    } catch (failure) {
      toast(failureMessage(failure, 'The review could not be started.'))
    }
  }

  const complete = async () => {
    try {
      const result = await completeReview({ contractKey: key, byMemberKey: me || undefined })
      reread()
      toast(result.first_pass_summary || result.message || 'The review is complete.')
    } catch (failure) {
      toast(failureMessage(failure, 'The review could not be completed.'))
    }
  }

  const title = contract.review_name || contract.title || key
  const counts = contract.review_counts
  const countLine = counts
    ? COUNT_ORDER.filter((k) => (counts[k] ?? 0) > 0)
        .map((k) => `${counts[k]} ${CLAUSE_STATUS_LABEL[k as ClauseStatus].toLowerCase()}`)
        .join(' · ')
    : ''
  const against = [
    // its name, never its raw key while the playbook is still being read (LB-571)
    playbook?.name || (playbookLoading ? null : playbookKey),
    contract.review_playbook_version ? `v${contract.review_playbook_version}` : null,
  ]
    .filter(Boolean)
    .join(' ')
  // THE REVIEW AUTOMATIONS ARE LEGAL ONLY (dec.2026-11-02.no-member-records): LB | review.start,
  // decide_clause and complete refuse anyone without an app Legal role, so the controls are drawn
  // for legal only rather than offering a save the server will refuse
  const legal = isLegalUser(signedIn)
  const canDecide = Boolean(me) && legal
  const busy = deciding || starting || completing

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-[var(--cv-line)] px-6 py-3">
        <div className="min-w-0">
          <h1 className="text-base font-medium text-[var(--cv-text)]">{title}</h1>
          <p className="mt-0.5 text-xs text-[var(--cv-text-soft)]">
            <Link to={`/requests/${key}`} className="font-mono hover:underline">
              {key}
            </Link>
            {against && ` · against ${against}`}
            {countLine && ` · ${countLine}`}
          </p>
        </div>
        {clauses.length > 0 && (
          <Button size="sm" variant="outline" disabled={busy || !legal} title={legal ? undefined : 'Only someone with a Legal role can complete a review'} onClick={() => void complete()}>
            {completing ? 'Completing…' : 'Complete review'}
          </Button>
        )}
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto border-r border-[var(--cv-line)] bg-white">
          {text.loading && !text.version && clausesLoading ? (
            <Wait label="Loading the contract…" />
          ) : (
            <ContractPane title={title} version={text.version} clauses={clauses} board={board} />
          )}
        </div>

        <div className="flex w-[420px] flex-none flex-col bg-[var(--cv-panel)]">
          {(contract.first_pass_summary || !canDecide) && (
            <div className="border-b border-[var(--cv-line)] px-4 py-3">
              {contract.first_pass_summary && (
                <p className="text-xs text-[var(--cv-text-soft)]">{contract.first_pass_summary}</p>
              )}
              {!canDecide && !signedIn.loading && (
                <p className="mt-1 text-xs text-[var(--destructive-subtle-foreground)]">
                  {me ? 'Only someone with a Legal role can start, decide or complete a review.' : 'You are not signed in, so clause decisions can’t be saved.'}
                </p>
              )}
            </div>
          )}

          {clausesError ? (
            <Note>The review clauses could not be loaded. Check your connection and try again.</Note>
          ) : clausesLoading && clauses.length === 0 ? (
            <Wait label="Loading the review…" />
          ) : clauses.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="text-sm text-[var(--cv-text-soft)]">
                {playbookKey
                  ? `This contract has not been reviewed yet. Start the review to read it against ${playbook?.name || playbookKey}.`
                  : 'This contract has no playbook yet. Choose one on the contract page, then start the review.'}
              </p>
              {playbookKey && (
                <Button disabled={busy || !legal} title={legal ? undefined : 'Only someone with a Legal role can start a review'} onClick={() => void start()}>
                  {starting ? 'Starting…' : 'Start review'}
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="flex border-b border-[var(--cv-line)]">
                {(['playbook', 'ask'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTab(k)}
                    className={`flex-1 px-3 py-2 text-sm font-medium ${
                      tab === k ? 'border-b-2 border-[var(--cv-accent)] text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)]'
                    }`}
                  >
                    {k === 'playbook' ? 'Playbook' : 'Ask'}
                  </button>
                ))}
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {tab === 'playbook' ? (
                  <PlaybookReadingPane
                    clauses={clauses}
                    playbookKey={playbookKey}
                    busy={busy}
                    canDecide={canDecide}
                    notes={notes}
                    onApply={applyClause}
                    onGrade={gradeClause}
                  />
                ) : (
                  <AskTab
                    clauses={clauses}
                    busy={busy}
                    canDecide={canDecide}
                    onApply={(c) => applyClause(c, 'tracked')}
                    onApplyAll={applyAll}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
