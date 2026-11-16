import { ChevronDown, RefreshCw } from 'lucide-react'

import type { ClausePosition, PositionCounts } from '../types'
import PositionFilter, { type OtherCounts } from './PositionFilter'
import RiskBar from './RiskBar'
import SearchBox from './SearchBox'

/**
 * The top of the review, as www draws it in two parts: the AnalysisHeader (the playbook's name with
 * its dotted rule and chevron, press it to pick another; Re-run on the right), then the
 * ReviewPanelHead (the risk bar, the search and the position filter), which gains a shadow once
 * the clauses scroll under it. Styles in review.css, `.word-rv-analysis-head` and
 * `.word-rv-panel-head`.
 */
export default function ReviewHead({
  title,
  onSwitchPlaybook,
  onRerun,
  isRunning,
  runOffWhy,
  isScrolled,
  counts,
  others,
  query,
  onQueryChange,
  position,
  onPositionChange,
}: {
  title: string
  onSwitchPlaybook?: () => void
  onRerun?: () => void
  isRunning: boolean
  /** Why Re-run is off: another playbook's run is going in this pane (B4.1). */
  runOffWhy?: string
  isScrolled: boolean
  counts: PositionCounts
  others: OtherCounts
  query: string
  onQueryChange: (query: string) => void
  position: ClausePosition | undefined
  onPositionChange: (position: ClausePosition | undefined) => void
}) {
  const name = title.trim() || 'Untitled playbook'
  const nameText = (
    <span className="word-rv-name" title={name}>
      {name}
    </span>
  )

  return (
    <>
      <div className="word-rv-analysis-head">
        {onSwitchPlaybook ? (
          <button aria-label={`${name}. Pick another playbook`} className="word-rv-switch" onClick={onSwitchPlaybook} type="button">
            {nameText}
            <span className="word-rv-switch-chevron">
              <ChevronDown aria-hidden />
            </span>
          </button>
        ) : (
          nameText
        )}
        {onRerun ? (
          <button
            aria-label="Re-run playbook"
            className="word-rv-icon-button"
            data-role="rerun"
            disabled={isRunning || Boolean(runOffWhy)}
            onClick={onRerun}
            title={runOffWhy ?? 'Re-run playbook'}
            type="button"
          >
            <RefreshCw aria-hidden />
          </button>
        ) : null}
      </div>

      <div className="word-rv-panel-head" data-scrolled={isScrolled}>
        <RiskBar activePosition={position} counts={counts} isRunning={isRunning} onSelect={onPositionChange} />
        <div className="word-rv-tools">
          <SearchBox grow label="Search clause" onChange={onQueryChange} placeholder="Search" value={query} />
          <PositionFilter counts={counts} onChange={onPositionChange} others={others} value={position} />
        </div>
      </div>
    </>
  )
}
