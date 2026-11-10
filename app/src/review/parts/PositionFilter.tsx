import { Check, ChevronDown, List } from 'lucide-react'
import type { ReactNode } from 'react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { COUNTED_POSITIONS, POSITION_LABEL } from '../labels'
import type { ClausePosition, PositionCounts } from '../types'
import ClauseMark from './ClauseMark'

export interface OtherCounts {
  missing: number
  none: number
  unscored: number
}

/**
 * The menu that shows one position at a time, with how many clauses sit at each, as www's
 * PositionFilter draws it: a 34px outline button with the picked status's mark (the list glyph
 * for "All clauses"), its name and a chevron; a 232px menu of "All clauses" and each position, its mark, its count and a check.
 * Styles in review.css, `.word-rv-filter*`.
 */
export default function PositionFilter({
  counts,
  others,
  value,
  onChange,
}: {
  counts: PositionCounts
  others: OtherCounts
  value: ClausePosition | undefined
  onChange: (position: ClausePosition | undefined) => void
}) {
  const scored = COUNTED_POSITIONS.reduce((sum, position) => sum + counts[position], 0)
  const total = scored + others.missing + others.none + others.unscored
  const countFor = (position: ClausePosition) =>
    position === 'missing' || position === 'none' || position === 'unscored' ? others[position] : counts[position]
  const positions: ClausePosition[] = [
    ...COUNTED_POSITIONS,
    'missing',
    'none',
    ...(others.unscored > 0 ? (['unscored'] as const) : []),
  ]

  const row = (key: string, label: string, count: number, isActive: boolean, lead: ReactNode, pick: () => void) => (
    <DropdownMenuItem className="word-cp-menu-row" data-active={isActive} key={key} onSelect={pick}>
      <span className="word-cp-menu-label">
        <span className="word-rv-filter-icon">{lead}</span>
        <span className="word-cp-menu-text">{label}</span>
      </span>
      <span className="word-rv-filter-end">
        <span className="word-rv-filter-count">{count}</span>
        <span className="word-rv-filter-check">{isActive ? <Check aria-hidden /> : null}</span>
      </span>
    </DropdownMenuItem>
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="word-rv-filter" type="button">
          {/* the button wears the picked status's mark, as its menu row does (LB-264); the list
              glyph only for "All clauses" */}
          {value ? (
            <span className="word-rv-filter-icon" data-part="lead">
              <ClauseMark position={value} />
            </span>
          ) : (
            <List aria-hidden data-part="lead" />
          )}
          <span className="word-rv-filter-label">{value ? POSITION_LABEL[value] : 'All clauses'}</span>
          <ChevronDown aria-hidden data-part="chevron" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="word-cp-menu word-rv-filter-menu" sideOffset={6}>
        {row('all', 'All clauses', total, value === undefined, <List aria-hidden />, () => {
          onChange(undefined)
        })}
        {positions.map((position) =>
          row(position, POSITION_LABEL[position], countFor(position), value === position, <ClauseMark position={position} />, () => {
            onChange(position)
          }),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
