import { Check, Loader2, TextCursorInput } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

import { POSITION_FIELD_LABEL } from '../labels'
import type { ClausePosition, PlaybookClause } from '../types'
import ClauseMark from './ClauseMark'

interface Wording {
  slot: string
  position: ClausePosition
  label: string
  text: string
}

function filled(wordings: (string | undefined)[]): string[] {
  return wordings.filter((wording): wording is string => Boolean(wording?.trim()))
}

/** Every wording the playbook holds for one clause, in the order the playbook gives them. */
export function clauseWordings(clause: PlaybookClause): Wording[] {
  const fallbacks = filled(clause.fallbacks)
  return [
    ...filled([clause.startingPosition]).map((text, index) => ({
      slot: `startingPosition-${String(index)}`,
      position: 'preferred' as const,
      label: POSITION_FIELD_LABEL.preferred,
      text,
    })),
    ...filled(clause.notAcceptable).map((text, index) => ({
      slot: `notAcceptable-${String(index)}`,
      position: 'unacceptable' as const,
      label: POSITION_FIELD_LABEL.unacceptable,
      text,
    })),
    ...fallbacks.map((text, index) => ({
      slot: `fallbacks-${String(index)}`,
      position: 'fallback' as const,
      label: fallbacks.length > 1 ? `Fallback ${String(index + 1)}` : POSITION_FIELD_LABEL.fallback,
      text,
    })),
  ]
}

function WordingCard({
  wording,
  onPutOnSelection,
}: {
  wording: Wording
  onPutOnSelection?: (text: string) => Promise<boolean>
}) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle')
  // what the "not acceptable" wordings say is what to refuse, so they are never written in
  const canPut = onPutOnSelection && wording.position !== 'unacceptable'

  const put = async () => {
    if (!onPutOnSelection) return
    setState('busy')
    const ok = await onPutOnSelection(wording.text).catch(() => false)
    setState(ok ? 'done' : 'failed')
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] p-3">
      <div className="flex items-center gap-2">
        <ClauseMark position={wording.position} size="sm" />
        <span className="flex-1 text-xs font-medium text-[var(--cv-text-soft)]">{wording.label}</span>
        {canPut ? (
          <Button
            aria-label={`Put the ${wording.label.toLowerCase()} wording on your selection in Word`}
            disabled={state === 'busy'}
            onClick={() => void put()}
            size="xs"
            variant="ghost"
          >
            {state === 'busy' ? (
              <Loader2 className="size-3 animate-spin" />
            ) : state === 'done' ? (
              <Check className="size-3 text-success" />
            ) : (
              <TextCursorInput className="size-3" />
            )}
            {state === 'done' ? 'Added' : 'Use at selection'}
          </Button>
        ) : null}
      </div>
      <p className="ps-[22px] text-[13px] leading-[1.6] text-[var(--cv-text)]">{wording.text}</p>
      {state === 'failed' ? (
        <p className="ps-[22px] text-xs text-destructive" role="alert">
          Word did not take the wording. Select the text to replace, or place the cursor, and try again.
        </p>
      ) : null}
    </div>
  )
}

/**
 * The playbook's own clause: its starting position, what it will not accept and its fallbacks.
 * Inside Word, a wording can be put over the reader's selection as a tracked change.
 */
export default function PlaybookClauseSheet({
  clause,
  onClose,
  onPutOnSelection,
}: {
  clause: PlaybookClause | undefined
  onClose: () => void
  onPutOnSelection?: (text: string) => Promise<boolean>
}) {
  const wordings = clause ? clauseWordings(clause) : []

  return (
    <Sheet onOpenChange={(open) => { if (!open) onClose() }} open={Boolean(clause)}>
      <SheetContent className="max-h-[85vh] gap-0 rounded-t-2xl px-0 pt-4 pb-0" side="bottom">
        <SheetHeader className="px-4 pb-3">
          <SheetTitle className="truncate text-[15px]">{clause?.title || 'Playbook clause'}</SheetTitle>
          <SheetDescription className="text-xs">What the playbook says for this clause</SheetDescription>
        </SheetHeader>
        <SheetBody className="gap-2.5 px-4 pb-5">
          {wordings.length === 0 ? (
            <p className="text-[13px] text-[var(--cv-text-soft)]">This playbook clause has no wording written yet.</p>
          ) : (
            wordings.map((wording) => (
              <WordingCard key={`${clause?.id ?? ''}-${wording.slot}`} onPutOnSelection={onPutOnSelection} wording={wording} />
            ))
          )}
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}
