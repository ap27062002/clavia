// Area F — the question card (kinds-template-card.md, screen.question-card): one question at a time in the
// composer's place, its options with the recommended one marked, "Something else" unless the choice is fixed,
// Skip only on a question that may be skipped, and the last button's word ("Draft It" in Describe, "Next" in
// Upload and Extract: conv.template-drafting.r.the-last-button-says-draft-it-or-next). Keys 1–4 pick, up and down
// move the mark, Enter is the main button, none of them while the person types (chat-turn.r.question-card-keys);
// words typed in the chat box answer the question on show (`handle`).
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { Markdown } from '@/clavia/chat/Markdown'
import type { QuestionsCard } from '@/clavia/templates/api/chat'
import { answersOf, firstPicks, isAnswered, typedOnCard, type Pick } from '@/clavia/templates/chat/cardLogic'
import { questionCardKey } from '@/clavia/templates/chat/chatKeys'

const RADIO = (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <circle className="tq-radio-dot" cx="8" cy="8" r="3.4" fill="currentColor" />
  </svg>
)
const BACK = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 6-6 6 6 6" />
  </svg>
)

/** What the chat box hands the card: words typed while it is up. Returns what Clavia says back, if anything. */
export interface CardHandle {
  typed: (words: string) => string | undefined
}

export default function QuestionCard({ card, onSubmit, busy, handle }: { card: QuestionsCard; onSubmit: (answers: Record<string, string | null>) => void; busy?: boolean; handle?: Ref<CardHandle> }) {
  const [at, setAt] = useState(0)
  // the recommended option starts selected; a question with none starts with none (chat-turn.r.question-card-option-rows)
  const [picks, setPicks] = useState<Pick[]>(() => firstPicks(card))
  const box = useRef<HTMLDivElement>(null)
  const q = card.questions[at]!
  const p = picks[at]!
  const last = at === card.questions.length - 1
  const answered = isAnswered(p)

  const set = (next: Pick) => setPicks((all) => all.map((x, i) => (i === at ? next : x)))
  const next = (all = picks) => {
    if (busy) return
    if (last) onSubmit(answersOf(card, all))
    else setAt(at + 1)
  }

  // words typed in the chat box answer the question on show (chat-turn.r.question-card-typing-answers-the-current-question)
  useImperativeHandle(handle, () => ({
    typed: (words) => {
      const r = typedOnCard(card, at, picks, words)
      setPicks(r.picks)
      if (r.kind === 'submit') onSubmit(answersOf(card, r.picks))
      else setAt(r.at)
      return r.kind === 'say' ? r.text : undefined
    },
  }))

  // the card takes the focus on each question, so its keys work at once and never reach the page beside the chat
  useEffect(() => box.current?.focus(), [at])

  const skip = () => {
    const all = picks.map((x, i) => (i === at ? { option: null, typed: '' } : x))
    setPicks(all)
    next(all)
  }

  // the main button's own state: off while a turn runs, and on a question that must be answered until it is
  const mainOn = !busy && !(q.needed && !answered)

  const onKey = (e: React.KeyboardEvent) => {
    const el = e.target as HTMLElement
    const typing = !!el.closest('input, textarea, [contenteditable="true"]')
    const onButton = !!el.closest('button') && !el.closest('[role="radio"]')
    const k = questionCardKey({ key: e.key, typing, onButton }, { options: q.options.length, marked: p.typed.trim() ? null : p.option, mayMoveOn: mainOn })
    if (!k) return
    e.preventDefault()
    if ('next' in k) return next()
    set({ option: k.pick, typed: '' })
    // the mark and the focus move together, as in a radio group
    if (e.key.startsWith('Arrow')) box.current?.querySelectorAll<HTMLElement>('[role="radio"]')[k.pick]?.focus()
  }

  return (
    <div className="tq" ref={box} tabIndex={-1} role="group" aria-label={q.question} onKeyDown={onKey}>
      <div className="tq-top">
        {at > 0 && (
          <button className="tq-back" type="button" aria-label="Previous question" title="Back" onClick={() => setAt(at - 1)}>
            {BACK}
          </button>
        )}
        <div className="tq-q">
          <Markdown text={q.question} />
        </div>
        {card.questions.length > 1 && (
          <span className="tq-steps" aria-label={`${at + 1} of ${card.questions.length}`}>
            {card.questions.map((_, i) => (
              <i key={i} className={i === at ? 'is-on' : i < at ? 'is-done' : ''} />
            ))}
          </span>
        )}
      </div>
      <div role="radiogroup" aria-label={q.question}>
        {q.options.map((o, i) => {
          const on = p.option === i && !p.typed.trim()
          return (
            <button key={o.label} className={`tq-opt${on ? ' is-on' : ''}`} type="button" role="radio" aria-checked={on} onClick={() => set({ option: i, typed: '' })}>
              <span className="tq-radio">{RADIO}</span>
              <span className="tq-opt-l">
                {o.label}
                {o.recommended && <span className="tq-rec">Recommended</span>}
              </span>
              <span className="tq-opt-n">{i + 1}</span>
            </button>
          )
        })}
        {!q.fixed && (
          <label className={`tq-opt tq-opt-other${p.typed.trim() ? ' is-on' : ''}`}>
            <span className="tq-radio">{RADIO}</span>
            <input
              className="tq-in"
              placeholder="Something else"
              aria-label="Something else"
              value={p.typed}
              onChange={(e) => set({ option: e.target.value.trim() ? null : p.option, typed: e.target.value })}
            />
          </label>
        )}
      </div>
      <div className="tq-foot">
        {!q.needed && (
          <button className="btn btn--ghost" type="button" disabled={busy} onClick={skip}>
            Skip
          </button>
        )}
        <button className="btn btn--primary" type="button" disabled={!mainOn} onClick={() => next()}>
          {last ? card.lastWord : 'Next'}
        </button>
      </div>
    </div>
  )
}

/** A question's short name, from its id: "governing-law" reads "Governing law", "kind" reads "Kind". */
export const shortOf = (q: { id: string }) => {
  const w = q.id.replace(/[-_]+/g, ' ').trim()
  return w.charAt(0).toUpperCase() + w.slice(1)
}

/** The answers as the person's message: one line each, "<Short>: <answer>", Skipped where none was given. */
export function answerLines(card: QuestionsCard, answers: Record<string, string | null>) {
  return card.questions.map((q) => `${shortOf(q)}: ${answers[q.id] ?? 'Skipped'}`).join('\n')
}
