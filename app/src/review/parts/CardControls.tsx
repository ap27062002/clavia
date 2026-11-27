import { Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { ADD_MODE_LABEL, APPLY_MODE_LABEL, APPLY_MODE_NOTE, APPLY_MODES, DEFAULT_APPLY_MODE, POSITION_FIELD_LABEL, POSITION_INSERT_LABEL } from '../labels'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useHostKind } from '@/documentHost/context'
import { inHost } from '../logic/hostWords'
import { isInsertionOnly, redlineForDisplay } from '../logic/buildRedline'
import type { ApplyMode, ClauseSuggestion, RedlineSpan } from '../types'
import ClauseMark from './ClauseMark'

// The suggestion card's controls, as www's ContractReview draws them (SuggestionTitle,
// PositionChip, ApplyControl, the redline). Styles in review.css, `.word-rv-*`, and the menus
// in word.css, `.word-cp-menu*`.

/** The card's title: the playbook field the wording comes from, text-sm semi-bold. */
export function SuggestionTitle({ suggestion }: { suggestion: ClauseSuggestion }) {
  return <p className="word-rv-title">{POSITION_FIELD_LABEL[suggestion.position]}</p>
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
  const [isOpen, setIsOpen] = useState(false)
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
      <ClauseMark bare position={suggestion.position} size="xs" />
      <span className="word-rv-chip-label">{label}</span>
      {canPick ? <ChevronDown aria-hidden /> : null}
    </>
  )

  if (!canPick) return <span className="word-rv-chip">{body}</span>

  return (
    <DropdownMenu onOpenChange={setIsOpen} open={isOpen}>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button aria-label={`Wording: ${label}. Pick another`} className="word-rv-chip" type="button">
          {body}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="word-cp-menu word-review-portal" sideOffset={6}>
        {options.map((option) => {
          const isSelected = option.id === selectedId
          return (
            <DropdownMenuItem
              className="word-cp-menu-row"
              data-active={isSelected}
              key={option.id}
              onSelect={() => {
                onChange?.(option.id)
              }}
            >
              <span className="word-cp-menu-label" data-gap="md">
                <span className="word-rv-menu-icon">
                  <ClauseMark position={option.position} size="sm" />
                </span>
                <span className="word-cp-menu-text">{option.label ?? POSITION_FIELD_LABEL[option.position]}</span>
              </span>
              {isSelected ? <Check aria-hidden className="word-cp-menu-check" /> : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * One choice of an Apply menu, with what it does to the document beside it on hover or focus
 * (LB-636): whether it can be undone. Shared by the review card's menu and the chat card's.
 */
export function ApplyModeItem({ mode, onSelect, verb = 'Apply' }: { mode: ApplyMode; onSelect: () => void; verb?: 'Apply' | 'Add' }) {
  // Google Docs calls a tracked change a suggestion (LB-1077): "Apply as suggestion" there, Word unchanged
  const kind = useHostKind()
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <DropdownMenuItem className="word-cp-menu-row" onSelect={onSelect}>
          <span className="word-cp-menu-label">
            <span className="word-cp-menu-text">{inHost((verb === 'Add' ? ADD_MODE_LABEL : APPLY_MODE_LABEL)[mode], kind)}</span>
          </span>
        </DropdownMenuItem>
      </TooltipTrigger>
      <TooltipContent align="start" className="word-cp-apply-note" collisionPadding={8} side="left" sideOffset={10}>
        {inHost(APPLY_MODE_NOTE[mode], kind)}
      </TooltipContent>
    </Tooltip>
  )
}

/** Apply, with a menu for how: tracked, without tracking, or with a comment. Add on a missing clause (LB-632). */
export function ApplyMenu({
  modes,
  onApply,
  disabled,
  verb = 'Apply',
}: {
  modes: ApplyMode[]
  onApply: (mode: ApplyMode) => void
  disabled?: boolean
  verb?: 'Apply' | 'Add'
}) {
  const offered = APPLY_MODES.filter((mode) => modes.includes(mode))
  if (offered.length < 2) {
    return (
      <button
        className="word-rv-apply"
        disabled={disabled}
        onClick={() => { onApply(offered[0] ?? DEFAULT_APPLY_MODE) }}
        type="button"
      >
        {verb}
      </button>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild disabled={disabled}>
        <button className="word-rv-apply" type="button">
          {verb}
          <ChevronDown aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="word-cp-menu word-cp-apply-menu" sideOffset={6}>
        {offered.map((mode) => (
          <ApplyModeItem key={mode} mode={mode} onSelect={() => { onApply(mode) }} verb={verb} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function RedlineText({ span }: { span: RedlineSpan }) {
  if (span.change === 'deleted') return <span className="word-rv-del">{span.text}</span>
  if (span.change === 'inserted') return <span className="word-rv-ins">{span.text}</span>
  return <span>{span.text}</span>
}

/** The proposed wording, with removed text struck through and added text underlined. */
export function Redline({ suggestion }: { suggestion: ClauseSuggestion }) {
  return <RedlineSpans spans={redlineForDisplay(suggestion.redline, suggestion.redlineJoin)} />
}

/** The same drawing for spans from anywhere else. Sits inside a `.word-rv-redline` box. */
export function RedlineSpans({ spans }: { spans: RedlineSpan[] }) {
  return (
    <p>
      {spans.map((span, index) => (
        <RedlineText key={`${String(index)}-${span.text}`} span={span} />
      ))}
    </p>
  )
}
