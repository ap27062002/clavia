import { Play } from 'lucide-react'
import { Component, type ReactNode, useMemo, useState } from 'react'

import './review.css'

import { useDocumentHost } from '@/documentHost/context'

import { withAppliedPositions } from './logic/appliedPositions'
import { inHost } from './logic/hostWords'
import { filterClauses } from './logic/filterClauses'
import { getPositionCounts } from './logic/positionCounts'
import { countFinished } from './logic/runProgress'
import ClauseDetail from './parts/ClauseDetail'
import ClauseList from './parts/ClauseList'
import LibraryList from './parts/LibraryList'
import LibrarySheet from './parts/LibrarySheet'
import Placeholder from './parts/Placeholder'
import PlaybookClauseSheet from './parts/PlaybookClauseSheet'
import ReviewHead from './parts/ReviewHead'
import RunProgressCard, { runCardLabel } from './parts/RunProgressCard'
import RunStatusBar from './parts/RunStatusBar'
import { ACCEPTED_IN_DOCUMENT, type SuggestionActions, UNDO_CHANGED_SINCE } from './parts/SuggestionCard'
import { useAppliedClauses, useDismissedClauses } from './session/useAppliedAndDismissed'
import { useFinishedProgress } from './session/useFinishedProgress'
import { type ReviewSessionView, useReviewSession } from './session/useReviewSession'
import { useSectionNumbers } from './session/useSectionNumbers'
import type { ClausePosition, ContractReview, ReviewedClause } from './types'

// one pane, one session; the store keeps up to four if more are ever keyed
const SESSION_KEY = 'word-playbook'

/**
 * The Word add-in's Playbook review pane: pick a playbook, run it on the open document, and work
 * through each clause, writing the playbook's wording into Word.
 */
/**
 * `sessionKey` names the review kept while the screen is closed and opened again: the Word pane
 * has one; a request document's side pane has one per document (LB-551). Neither survives a
 * reload (legal-document.run-playbook.r.where-a-run-is-kept).
 */
export default function PlaybookReviewScreen({ sessionKey = SESSION_KEY }: { sessionKey?: string }) {
  return (
    <ScreenErrorBoundary>
      <ReviewScreen sessionKey={sessionKey} />
    </ScreenErrorBoundary>
  )
}

function ReviewScreen({ sessionKey }: { sessionKey: string }) {
  const session = useReviewSession(sessionKey)
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const [sheetClauseId, setSheetClauseId] = useState<string>()
  const { review, playbooks } = session

  const sheetClause = sheetClauseId ? session.getPlaybookClause(sheetClauseId) : undefined

  return (
    <div className="cv-app word-review relative flex h-full min-h-0 flex-col overflow-hidden bg-[var(--cv-bg)] text-[var(--cv-text)]">
      {review ? (
        <ReviewBody
          key={session.reviewKey}
          onOpenLibrary={playbooks.length > 0 ? () => { setIsLibraryOpen(true) } : undefined}
          onViewPlaybookClause={setSheetClauseId}
          review={review}
          session={session}
        />
      ) : (
        <LibraryList
          canRun={Boolean(session.onRunPlaybook) && !session.runGoingWhy}
          cannotRunWhy={session.runGoingWhy ?? session.cannotRunWhy}
          isLoading={session.isLoading}
          loadError={session.loadError}
          onOpen={session.onOpenPlaybook}
          onReload={session.reloadLibrary}
          onRun={session.onRunPlaybook}
          playbooks={playbooks}
        />
      )}

      <LibrarySheet
        currentPlaybookId={review?.playbookId}
        isOpen={isLibraryOpen}
        onClose={() => { setIsLibraryOpen(false) }}
        onOpen={session.onOpenPlaybook}
        onRerun={session.onRerun}
        onRun={session.onRunPlaybook}
        playbooks={playbooks}
        runOffWhy={session.runGoingWhy}
      />
      <PlaybookClauseSheet
        clause={sheetClause}
        onClose={() => { setSheetClauseId(undefined) }}
      />
    </div>
  )
}

/** The review screen for one run. Keyed on the run, so a new run starts with fresh pane state. */
function ReviewBody({
  review,
  session,
  onOpenLibrary,
  onViewPlaybookClause,
}: {
  review: ContractReview
  session: ReviewSessionView
  onOpenLibrary?: () => void
  onViewPlaybookClause: (clauseId: string) => void
}) {
  const { word, isRunning, canWrite } = session
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState<ClausePosition | undefined>()
  const [openClauseId, setOpenClauseId] = useState<string>()
  const [isScrolled, setIsScrolled] = useState(false)
  const { appliedClauseIds, pendingClauseIds, write } = useAppliedClauses(session.appliedClauseIds)
  const { dismissedClauseIds, setDismissed } = useDismissedClauses(
    session.dismissedClauseIds,
    session.onDismissedChange,
  )

  // each clause with the section number the document shows for it, before its title (LB-644)
  const host = useDocumentHost()
  const hostKind = host.kind
  const numbered = useSectionNumbers(host, review.clauses, isRunning, word.addedTexts)
  const clauses = useMemo(
    () => withAppliedPositions(numbered, appliedClauseIds),
    [numbered, appliedClauseIds],
  )
  const counts = useMemo(() => getPositionCounts(clauses), [clauses])
  const others = useMemo(
    () => ({
      missing: clauses.filter((clause) => clause.position === 'missing').length,
      none: clauses.filter((clause) => clause.position === 'none').length,
      unscored: clauses.filter((clause) => clause.position === 'unscored').length,
    }),
    [clauses],
  )
  const visible = useMemo(() => filterClauses(clauses, query, position), [clauses, query, position])
  // "N of M" on the right of the Gathering edits pill (LB-258): N is the clauses whose run has
  // finished, the rows that hold a verdict as each batch lands (LB-842, not a clock estimate); M is
  // the playbook's clauses, which is every row of the list while a run is going
  const finishedCount = useFinishedProgress(session.runStartedAt, countFinished(clauses), clauses.length)
  // the playbook was opened to read, not run: nothing is scored and nothing is running
  const isNotRunYet = !isRunning && clauses.length > 0 && others.unscored === clauses.length

  const hasPlaybookClause = (clauseId: string) => Boolean(session.getPlaybookClause(clauseId))

  const openClause = (clauseId: string) => {
    const isOpening = openClauseId !== clauseId
    setOpenClauseId(isOpening ? clauseId : undefined)
    // opening a clause also moves Word to it
    const clause = clauses.find((candidate) => candidate.id === clauseId)
    if (isOpening && canWrite && clause) void session.goToClause(clause.id, clause.clauseText ?? clause.quotes?.[0] ?? clause.title)
  }

  const actionsFor = (clause: ReviewedClause): SuggestionActions => {
    const { id } = clause
    // a missing clause is added only where the document can find its place (Word, LB-632)
    const canApply = canWrite && Boolean(clause.detail?.suggestion) && (!clause.detail?.suggestion?.addLabel || session.canAdd)
    return {
      onChangePosition: (optionId) => { session.onChangePosition(id, optionId) },
      onApply: canApply ? (mode) => { write(id, true, word.applySuggestion(id, mode)) } : undefined,
      onApplyWithComment: canApply
        ? (text) => {
            const outcome = word.commentSuggestion(id, text, false)
            write(id, true, outcome)
            return outcome.then((ok) => ok !== false)
          }
        : undefined,
      onComment: canApply
        ? (text) => word.commentSuggestion(id, text, true).then((ok) => ok !== false)
        : undefined,
      onUndo: canWrite && word.canUndo(id) ? () => { write(id, false, word.undoSuggestion(id)) } : undefined,
      onDismiss: () => { setDismissed(id, true) },
      onRestore: () => { setDismissed(id, false) },
      onEditWithAi: (instruction) => session.onEditWithAi(id, instruction),
      onViewPlaybookClause: hasPlaybookClause(id) ? () => { onViewPlaybookClause(id) } : undefined,
      cannotApplyWhy: canWrite ? undefined : session.cannotWriteWhy,
      onRerun: session.onRerun,
      undoRefusedWhy: word.undoRefusedIds.has(id) ? UNDO_CHANGED_SINCE : undefined,
      acceptedWhy: word.acceptedInDocument(id) ? ACCEPTED_IN_DOCUMENT : undefined,
    }
  }

  const renderDetail = (clause: ReviewedClause) =>
    clause.detail ? (
      <ClauseDetail
        acceptState={canWrite ? word.getAcceptState(clause.id) : undefined}
        actions={actionsFor(clause)}
        detail={clause.detail}
        isApplied={appliedClauseIds.has(clause.id)}
        isDismissed={dismissedClauseIds.has(clause.id)}
        isPending={pendingClauseIds.has(clause.id)}
        onAccept={canWrite ? () => word.acceptOrUndo(clause.id) : undefined}
        unappliedCode={session.unappliedCodes.get(clause.id)}
      />
    ) : null

  const layoutKey = openClauseId
    ? [
        appliedClauseIds.has(openClauseId),
        pendingClauseIds.has(openClauseId),
        dismissedClauseIds.has(openClauseId),
        session.unappliedCodes.get(openClauseId) ?? '',
      ].join(':')
    : ''

  // the prototype's loading card while a run has judged nothing yet (LB-571, 2026-11-17): it takes
  // the whole pane, as the prototype's does, and gives way to the list once the first verdict lands
  if (isRunning && finishedCount === 0) {
    return <RunProgressCard label={runCardLabel(host.source().title, review.playbookName)} />
  }

  return (
    <>
      <ReviewHead
        counts={counts}
        isRunning={isRunning}
        isScrolled={isScrolled}
        onPositionChange={setPosition}
        onQueryChange={setQuery}
        onRerun={session.onRerun}
        onSwitchPlaybook={onOpenLibrary}
        runOffWhy={session.runGoingWhy}
        others={others}
        position={position}
        query={query}
        title={review.playbookName}
      />

      {isNotRunYet && !session.runFailure ? (
        // no www counterpart: a note in the pane's own tertiary fill, with the outlined Run button
        // the playbook rows use
        <div className="word-rv-note" style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 0 }}>
          <p style={{ flex: 1, minWidth: 0, margin: 0 }}>
            {session.onRerun
              ? 'These are the playbook’s clauses. Run it to check your document against them.'
              : inHost('These are the playbook’s clauses. Open this pane in Word to check a document against them.', hostKind)}
          </p>
          {session.onRerun ? (
            <button
              className="word-rv-pb-action"
              data-kind="run"
              disabled={Boolean(session.runGoingWhy)}
              onClick={session.onRerun}
              title={session.runGoingWhy}
              type="button"
            >
              <Play aria-hidden />
              Run
            </button>
          ) : null}
        </div>
      ) : null}

      {session.runFailure ? (
        <Placeholder
          // off while another playbook's run goes in the pane (B4.1)
          action={session.onRerun && !session.runGoingWhy ? { label: 'Re-run playbook', press: session.onRerun } : undefined}
          description={session.runFailure}
          link={onOpenLibrary ? { label: 'Run another playbook', press: onOpenLibrary } : undefined}
          title="Couldn't run the playbook"
          tone="error"
        />
      ) : (
        <ClauseList
          clauses={visible}
          isFiltered={Boolean(query.trim()) || Boolean(position)}
          isSearching={Boolean(query.trim())}
          isRunning={isRunning}
          layoutKey={layoutKey}
          onOpen={openClause}
          onScrolledChange={setIsScrolled}
          onShowAll={() => {
            setPosition(undefined)
            setQuery('')
          }}
          openClauseId={openClauseId}
          renderDetail={renderDetail}
          runLabel={runCardLabel(host.source().title, review.playbookName)}
          scrollKey={session.reviewKey}
          viewPlaybookClause={(clauseId) =>
            hasPlaybookClause(clauseId) ? () => { onViewPlaybookClause(clauseId) } : undefined
          }
        />
      )}

      {isRunning ? <RunStatusBar done={finishedCount} total={clauses.length} /> : null}
    </>
  )
}

/** Keeps a fault in one part from blanking the whole pane. */
class ScreenErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="cv-app word-review flex h-full min-h-0 flex-col bg-[var(--cv-bg)]">
        <Placeholder
          action={{ label: 'Reload the pane', press: () => { this.setState({ failed: false }) } }}
          description="Something went wrong in the Playbook pane. Your document was not changed by this."
          title="The pane stopped working"
          tone="error"
        />
      </div>
    )
  }
}
