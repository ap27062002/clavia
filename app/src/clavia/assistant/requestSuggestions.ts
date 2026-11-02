// What the Submit with AI chat offers under its latest reply, as the prototype's request chat does
// (proto:src/intake-ai.js, each reply's `m.suggest`): once the request is with legal, the way to
// open it; before that, "Skip" while Clavia is still asking for something, and "Submit the
// request" once the request can go. Read from the draft's own card (`legal_request.view`), so
// the offer and the card's Submit button never disagree.
import type { IntakeCardView } from '@/data'

export const SKIP = 'Skip'
export const SUBMIT = 'Submit the request'

/** One suggestion: the words shown, and what a click does with them. */
export type RequestSuggestion =
  | { kind: 'say'; text: string }
  | { kind: 'open'; text: string; number: string }

export function requestSuggestions(view: IntakeCardView | undefined): RequestSuggestion[] {
  if (!view || view.state === 'empty') return []
  const number = view.submit?.open?.number?.trim()
  if (number) return [{ kind: 'open', text: `Open ${number}`, number }]
  const out: RequestSuggestion[] = []
  if (view.missing?.length) out.push({ kind: 'say', text: SKIP })
  if (view.submit?.enabled) out.push({ kind: 'say', text: SUBMIT })
  return out
}

/** The words a comment sends to the assistant: what was clicked, then what should change. */
export function commentMessage(where: string, text: string): string {
  const place = where.trim()
  return place ? `On the request's "${place}": ${text.trim()}` : text.trim()
}
