import { Check, ChevronDown, List } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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

/** The menu that shows one position at a time, with how many clauses sit at each. */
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

  const row = (key: string, label: string, count: number, isActive: boolean, lead: React.ReactNode, pick: () => void) => (
    <DropdownMenuItem
      className="gap-2 py-1.5 text-[13px]"
      key={key}
      onSelect={pick}
    >
      <span className="flex size-[18px] items-center justify-center">{lead}</span>
      <span className={isActive ? 'flex-1 font-medium' : 'flex-1'}>{label}</span>
      <span className="min-w-4 text-end text-xs text-[var(--cv-text-faint)] tabular-nums">{count}</span>
      <span className="flex size-3.5 items-center justify-center">{isActive ? <Check className="size-3.5" /> : null}</span>
    </DropdownMenuItem>
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="max-w-[46%] shrink-0 text-[13px] font-normal" size="sm" variant="outline">
          {/* the button wears the picked status's mark, as its menu row does (LB-264) */}
          {value ? <ClauseMark position={value} size="sm" /> : <List className="size-3.5 text-[var(--cv-text-soft)]" />}
          <span className="min-w-0 truncate">{value ? POSITION_LABEL[value] : 'All clauses'}</span>
          <ChevronDown className="size-3.5 text-[var(--cv-text-faint)]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-52">
        {row('all', 'All clauses', total, value === undefined, <List className="size-3.5 text-[var(--cv-text-soft)]" />, () => {
          onChange(undefined)
        })}
        <DropdownMenuSeparator />
        {positions.map((position) =>
          row(position, POSITION_LABEL[position], countFor(position), value === position, <ClauseMark position={position} />, () => {
            onChange(position)
          }),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
