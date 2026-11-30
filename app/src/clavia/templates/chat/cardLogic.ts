// Area F — what the question card does with a pick, a key or words typed in the chat box, kept apart from the
// drawing so it can be tested (part-1 chat-turn.r.question-card-*, the template flows' card).
import type { QuestionsCard } from '@/clavia/templates/api/chat'

/** One answer: an option's index, typed words, or neither (skipped). */
export type Pick = { option: number | null; typed: string }

/** The recommended option starts selected; a question with none starts with none (chat-turn.r.question-card-option-rows). */
export const firstPicks = (card: QuestionsCard): Pick[] =>
  card.questions.map((q) => {
    const i = q.options.findIndex((o) => o.recommended)
    return { option: i >= 0 ? i : null, typed: '' }
  })

export const isAnswered = (p: Pick) => p.option != null || !!p.typed.trim()

/** The card's answers by question id: typed words win, then the option's label, else null (skipped). */
export const answersOf = (card: QuestionsCard, picks: Pick[]): Record<string, string | null> =>
  Object.fromEntries(card.questions.map((q, i) => [q.id, picks[i]!.typed.trim() ? picks[i]!.typed.trim() : picks[i]!.option == null ? null : q.options[picks[i]!.option!]!.label]))

/** The template flows' skip words (chat-turn.r.question-card-typed-skip-skips-only-skippable). */
export const SKIP_WORDS = /^(skip|draft it|just draft it|go ahead|build it)[.!]?$/i

/** What words typed in the chat box do to the card on show. */
export type Typed =
  /** the last question is passed: post every answer */
  | { kind: 'submit'; picks: Pick[] }
  /** on to another question */
  | { kind: 'move'; picks: Pick[]; at: number }
  /** Clavia says this, and the card stays on `at` */
  | { kind: 'say'; text: string; picks: Pick[]; at: number }

/**
 * Words typed while the card is up (chat-turn.r.question-card-typing-answers-the-current-question): skip words skip
 * every remaining question that may be skipped and stop on a needed one; on a fixed choice they pick the option
 * they name, or nothing ("Pick one of the options above."); otherwise they are the Something else answer, kept as
 * typed, and the card moves on as its main button would.
 */
export function typedOnCard(card: QuestionsCard, at: number, picks: Pick[], words: string): Typed {
  const said = words.trim()
  const last = card.questions.length - 1
  if (SKIP_WORDS.test(said)) {
    const next = picks.map((p, i) => (i >= at && !card.questions[i]!.needed ? { option: null, typed: '' } : p))
    const needed = card.questions.findIndex((q, i) => i >= at && q.needed)
    if (needed >= 0) return { kind: 'say', text: `I need this one before I can ${/build/i.test(card.lastWord) ? 'build' : 'draft'} it.`, picks: next, at: needed }
    return { kind: 'submit', picks: next }
  }
  const q = card.questions[at]!
  let pick: Pick
  if (q.fixed) {
    const i = q.options.findIndex((o) => o.label.trim().toLowerCase() === said.toLowerCase())
    if (i < 0) return { kind: 'say', text: 'Pick one of the options above.', picks, at }
    pick = { option: i, typed: '' }
  } else pick = { option: null, typed: said }
  const next = picks.map((p, i) => (i === at ? pick : p))
  return at >= last ? { kind: 'submit', picks: next } : { kind: 'move', picks: next, at: at + 1 }
}
