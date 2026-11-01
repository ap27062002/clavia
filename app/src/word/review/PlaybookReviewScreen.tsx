import { Play } from 'lucide-react'
import { Component, type ReactNode, useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'

import './review.css'

import { withAppliedPositions } from './logic/appliedPositions'
import { filterClauses } from './logic/filterClauses'
import { getPositionCounts } from './logic/positionCounts'
import ClauseDetail from './parts/ClauseDetail'
import ClauseList from './parts/ClauseList'
import LibraryList from './parts/LibraryList'
import LibrarySheet from './parts/LibrarySheet'
import Placeholder from './parts/Placeholder'
import PlaybookClauseSheet from './parts/PlaybookClauseSheet'
import ReviewHead from './parts/ReviewHead'
import RunStatusBar from './parts/RunStatusBar'
import type { SuggestionActions } from './parts/SuggestionCard'
import { useAppliedClauses, useDismissedClauses } from './session/useAppliedAndDismissed'
import { useEstimatedProgress } from './session/useEstimatedProgress'
import { type ReviewSessionView, useReviewSession } from './session/useReviewSession'
import type { ClausePosition, ContractReview, ReviewedClause } from './types'

// one pane, one session; the store keeps up to four if more are ever keyed
const SESSION_KEY = 'word-playbook'

/**
 * The Word add-in's Playbook review pane: pick a playbook, run it on the open document, and work
 * through each clause, writing the playbook's wording into Word.
 */
export default function PlaybookReviewScreen() {
  return (
    <ScreenErrorBoundary>
      <ReviewScreen />
    </ScreenErrorBoundary>
  )
}

function ReviewScreen() {
  const session = useReviewSession(SESSION_KEY)
  const [isLibraryOpen, setIsLibraryOpen] = useState(false)
  const [sheetClauseId, setSheetClauseId] = useState<string>()
  const { review, playbooks } = session

  const sheetClause = sheetClauseId ? session.getPlaybookClause(sheetClauseId) : undefined
  const sheetClauseText = review?.clauses.find((clause) => clause.id === sheetClauseId)?.clauseText

  return (
    <div className="cv-app word-review flex h-full min-h-0 flex-col overflow-hidden bg-[var(--cv-bg)] text-[var(--cv-text)]">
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
          canRun={Boolean(session.onRunPlaybook)}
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
      />
      <PlaybookClauseSheet
        clause={sheetClause}
        onClose={() => { setSheetClauseId(undefined) }}
        onPutOnSelection={
          session.canWrite ? (text) => session.word.putWordingOnSelection(text, sheetClauseText) : undefined
        }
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

  const clauses = useMemo(
    () => withAppliedPositions(review.clauses, appliedClauseIds),
    [review.clauses, appliedClauseIds],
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
  // the analysis sends nothing until it is done, so the count is an estimate from the clock; the
  // total is the playbook's clauses, which is every row of the list while a run is going
  const estimatedDone = useEstimatedProgress(session.runStartedAt, clauses.length)
  // the playbook was opened to read, not run: nothing is scored and nothing is running
  const isNotRunYet = !isRunning && clauses.length > 0 && others.unscored === clauses.length

  const hasPlaybookClause = (clauseId: string) => Boolean(session.getPlaybookClause(clauseId))

  const openClause = (clauseId: string) => {
    const isOpening = openClauseId !== clauseId
    setOpenClauseId(isOpening ? clauseId : undefined)
    // opening a clause also moves Word to it
    const clause = clauses.find((candidate) => candidate.id === clauseId)
    if (isOpening && canWrite && clause) void session.goToClause(clause.clauseText ?? clause.title)
  }

  const actionsFor = (clause: ReviewedClause): SuggestionActions => {
    const { id } = clause
    const canApply = canWrite && Boolean(clause.detail?.suggestion)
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
      onUndo: canWrite ? () => { write(id, false, word.undoSuggestion(id)) } : undefined,
      onDismiss: () => { setDismissed(id, true) },
      onRestore: () => { setDismissed(id, false) },
      onEditWithAi: (instruction) => session.onEditWithAi(id, instruction),
      onViewPlaybookClause: hasPlaybookClause(id) ? () => { onViewPlaybookClause(id) } : undefined,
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
        others={others}
        position={position}
        query={query}
        title={review.playbookName}
      />

      {isNotRunYet && !session.runFailure ? (
        <div className="mx-4 mt-3 flex shrink-0 items-center gap-3 rounded-xl bg-[var(--cv-bg-sunk)] px-3 py-2.5 animate-in fade-in-0 duration-200">
          <p className="min-w-0 flex-1 text-xs leading-[1.5] text-[var(--cv-text-soft)]">
            {session.onRerun
              ? 'These are the playbook’s clauses. Run it to check your document against them.'
              : 'These are the playbook’s clauses. Open this pane in Word to check a document against them.'}
          </p>
          {session.onRerun ? (
            <Button className="shrink-0" onClick={session.onRerun} size="sm">
              <Play className="size-3" />
              Run
            </Button>
          ) : null}
        </div>
      ) : null}

      {session.runFailure ? (
        <Placeholder
          action={session.onRerun ? { label: 'Re-run', press: session.onRerun } : undefined}
          description={session.runFailure}
          link={onOpenLibrary ? { label: 'Run another playbook', press: onOpenLibrary } : undefined}
          title="The review did not finish"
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
          scrollKey={session.reviewKey}
          viewPlaybookClause={(clauseId) =>
            hasPlaybookClause(clauseId) ? () => { onViewPlaybookClause(clauseId) } : undefined
          }
        />
      )}

      {isRunning ? <RunStatusBar done={estimatedDone} total={clauses.length} /> : null}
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
