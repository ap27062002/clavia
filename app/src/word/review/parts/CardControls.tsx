import { Check, ChevronDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

import { APPLY_MODE_LABEL, APPLY_MODES, DEFAULT_APPLY_MODE, POSITION_FIELD_LABEL, POSITION_INSERT_LABEL } from '../labels'
import { isInsertionOnly, redlineForDisplay } from '../logic/buildRedline'
import type { ApplyMode, ClauseSuggestion, RedlineSpan } from '../types'
import ClauseMark from './ClauseMark'

/** The card's title: the playbook field the wording comes from. */
export function SuggestionTitle({ suggestion }: { suggestion: ClauseSuggestion }) {
  return <p className="text-sm font-semibold text-[var(--cv-text)]">{POSITION_FIELD_LABEL[suggestion.position]}</p>
}

/**
 * Which wording the card shows. With more than one on offer it opens a menu to pick another;
 * otherwise it is a plain label.
 */
export function PositionChip({
  suggestion,
  onChange,
  disabled,
}: {
  suggestion: ClauseSuggestion
  onChange?: (optionId: string) => void
  disabled?: boolean
}) {
  const options = suggestion.positions ?? []
  const canPick = Boolean(onChange) && options.length > 1
  const selectedId = suggestion.optionId ?? suggestion.position
  const selectedLabel = options.find((option) => option.id === selectedId)?.label
  const label =
    selectedLabel ??
    (isInsertionOnly(suggestion.redline)
      ? POSITION_INSERT_LABEL[suggestion.position]
      : POSITION_FIELD_LABEL[suggestion.position])
  const body = (
    <>
      <ClauseMark hideRing position={suggestion.position} size="sm" />
      <span className="min-w-0 truncate">{label}</span>
      {canPick ? <ChevronDown className="size-3 shrink-0 text-[var(--cv-text-faint)]" /> : null}
    </>
  )
  const chipClass =
    'flex h-6 min-w-0 items-center gap-1 rounded-md px-1.5 text-xs font-medium text-[var(--cv-text-soft)]'

  if (!canPick) return <span className={chipClass}>{body}</span>

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button
          aria-label={`Wording: ${label}. Pick another`}
          className={cn(chipClass, 'transition-colors hover:bg-[var(--cv-bg-sunk)] aria-expanded:bg-[var(--cv-bg-sunk)]')}
          type="button"
        >
          {body}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto min-w-48">
        {options.map((option) => {
          const isSelected = option.id === selectedId
          return (
            <DropdownMenuItem
              className="gap-2 text-[13px]"
              key={option.id}
              onSelect={() => {
                onChange?.(option.id)
              }}
            >
              <ClauseMark position={option.position} size="sm" />
              <span className={cn('flex-1', isSelected && 'font-medium')}>
                {option.label ?? POSITION_FIELD_LABEL[option.position]}
              </span>
              {isSelected ? <Check className="size-3 text-[var(--cv-text-soft)]" /> : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Apply as the reference add-in draws it (LB-251): a black, fully rounded pill, white text
const APPLY_PILL_CLASS =
  'h-7 rounded-full bg-[#111111] px-3.5 text-xs font-medium text-white hover:bg-[#2a2a2a] aria-expanded:bg-[#2a2a2a] dark:bg-white dark:text-[#111111] dark:hover:bg-white/85'

/** Apply, with a menu for how: tracked, without tracking, or with a comment. */
export function ApplyMenu({
  modes,
  onApply,
  disabled,
}: {
  modes: ApplyMode[]
  onApply: (mode: ApplyMode) => void
  disabled?: boolean
}) {
  const offered = APPLY_MODES.filter((mode) => modes.includes(mode))
  if (offered.length < 2) {
    return (
      <Button
        className={APPLY_PILL_CLASS}
        disabled={disabled}
        onClick={() => { onApply(offered[0] ?? DEFAULT_APPLY_MODE) }}
        size="xs"
      >
        Apply
      </Button>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <Button className={cn(APPLY_PILL_CLASS, 'gap-1 pe-2.5')} size="xs">
          Apply
          <ChevronDown className="size-3 opacity-80" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-48">
        {offered.map((mode) => (
          <DropdownMenuItem
            className="text-[13px]"
            key={mode}
            onSelect={() => {
              onApply(mode)
            }}
          >
            {APPLY_MODE_LABEL[mode]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function RedlineText({ span }: { span: RedlineSpan }) {
  if (span.change === 'deleted') return <span className="text-[var(--pos-walkaway,#B4472F)] line-through decoration-1">{span.text}</span>
  if (span.change === 'inserted') {
    return <span className="rounded-[2px] bg-[var(--pos-preferred-bg,#E1EDE4)] text-[var(--pos-preferred,#2F6B45)] underline decoration-1 underline-offset-2">{span.text}</span>
  }
  return <span>{span.text}</span>
}

/** The proposed wording, with removed text struck through and added text underlined. */
export function Redline({ suggestion }: { suggestion: ClauseSuggestion }) {
  return <RedlineSpans spans={redlineForDisplay(suggestion.redline, suggestion.redlineJoin)} />
}

/** The same drawing for spans from anywhere else, e.g. the Ask tab's clause card. */
export function RedlineSpans({ spans }: { spans: RedlineSpan[] }) {
  return (
    <p className="text-[13px] leading-[1.6] break-words text-[var(--cv-text-soft)]">
      {spans.map((span, index) => (
        <RedlineText key={`${String(index)}-${span.text}`} span={span} />
      ))}
    </p>
  )
}
