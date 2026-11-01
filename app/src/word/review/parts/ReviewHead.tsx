import { ChevronDown, RefreshCw } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

import type { ClausePosition, PositionCounts } from '../types'
import PositionFilter, { type OtherCounts } from './PositionFilter'
import RiskBar from './RiskBar'
import SearchBox from './SearchBox'

/**
 * The top of the review: the playbook's name (press it to pick another), run again, the risk bar,
 * the search and the position filter. It stays put while the clauses scroll under it.
 */
export default function ReviewHead({
  title,
  onSwitchPlaybook,
  onRerun,
  isRunning,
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
    // 15px semi-bold with a dotted underline, as the UnifyApps add-in writes the playbook's name (LB-246)
    <span className="min-w-0 truncate text-[15px] leading-5 font-semibold text-[var(--cv-text)] underline decoration-[var(--cv-text-faint)] decoration-dotted underline-offset-4">
      {name}
    </span>
  )

  return (
    <div
      className={cn(
        'flex shrink-0 flex-col gap-2.5 border-b px-4 pt-3 pb-2.5 transition-[border-color,box-shadow] duration-200',
        isScrolled ? 'border-[var(--cv-line)] shadow-[0_1px_4px_rgba(26,26,24,0.04)]' : 'border-transparent',
      )}
    >
      <div className="flex min-h-7 items-center gap-2">
        {onSwitchPlaybook ? (
          <button
            aria-label={`${name}. Pick another playbook`}
            className="group flex min-w-0 flex-1 items-center gap-1 rounded-md py-0.5 text-start"
            onClick={onSwitchPlaybook}
            type="button"
          >
            {nameText}
            <ChevronDown className="size-3 shrink-0 text-[var(--cv-text-soft)] transition-transform group-hover:translate-y-px" />
          </button>
        ) : (
          <div className="flex min-w-0 flex-1">{nameText}</div>
        )}
        {onRerun ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button aria-label="Run the review again" disabled={isRunning} onClick={onRerun} size="icon-sm" variant="ghost">
                <RefreshCw className={cn('size-3.5', isRunning && 'animate-spin')} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Run again</TooltipContent>
          </Tooltip>
        ) : null}
      </div>

      <RiskBar activePosition={position} counts={counts} isRunning={isRunning} onSelect={onPositionChange} />

      <div className="flex items-center gap-2">
        <SearchBox className="flex-1" label="Search clauses" onChange={onQueryChange} placeholder="Search" value={query} />
        <PositionFilter counts={counts} onChange={onPositionChange} others={others} value={position} />
      </div>
    </div>
  )
}
