// The card's redline, and the clause the Word engine is handed for it.
//
// THE REDLINE IS THE REVIEW'S OWN. The playbook review draws its proposals with `buildRedline`, a
// word-level longest-common-subsequence diff into plain spans, and `Redline` draws the spans as
// React text — struck through, underlined, or plain. The card uses the same function, so a
// suggestion reads the same in both tabs, and no HTML string from the server is ever drawn.

import type { EngineClause } from '@/word/engine/types'
import { buildRedline } from '@/word/review/logic/buildRedline'
import type { RedlineSpan } from '@/word/review/types'

import type { CardOption, ClauseCardModel } from './cardModel'

/** The option's wording against the clause as the document reads it. A deletion strikes it all. */
export function optionRedline(originalText: string, option: CardOption): RedlineSpan[] {
  if (option.isDeletion) return originalText ? [{ text: originalText, change: 'deleted' }] : []
  return buildRedline(originalText, option.wording)
}

/** The engine's records key for one card. One card has one apply at a time, whichever option. */
export const cardClauseId = (messageId: string) => `ask:${messageId}`

/**
 * The card's clause, as the Word engine takes it, for one option.
 *
 * The engine finds the clause by `clauseText` (no `diffHtml` is passed, so it falls back to it)
 * and writes `proposedText`. A deletion goes as `editedText: ''` instead: the engine treats an
 * empty proposal as "no proposal" and refuses it, and only an explicit empty edit deletes. That is
 * also what keeps the bracketed note out of the document — it is never handed over at all.
 *
 * The undo is built from the same clause, so it must be the option that was APPLIED, not the one
 * the switch shows now.
 */
export function engineClauseFor(card: ClauseCardModel, option: CardOption): EngineClause {
  const first = card.findings[0]
  return {
    id: cardClauseId(card.messageId),
    title: card.subject,
    diffHtml: '',
    ...(card.originalText ? { clauseText: card.originalText } : {}),
    ...(option.isDeletion ? { editedText: '' } : { proposedText: option.wording }),
    // the first finding is the default comment of "Apply with comment", as the review's summary is
    ...(first ? { rationale: first } : {}),
  }
}
