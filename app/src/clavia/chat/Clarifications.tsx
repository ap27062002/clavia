// The agent's questions, as the platform's Copilot block asks them (CopilotBlockExport
// `Yr`, `Hr`, `Gr`), drawn in Clavia's own look. The card takes the composer's place until
// it is answered or closed.
//
// What it does, rule for rule:
// - one question at a time, "1 of 3", back and next arrows, and a close X;
// - single choice: picking an option answers it and moves on (or sends, on the last);
// - several choices: options toggle, and the footer counts what is picked;
// - "Write something else" (or "Write answer here" with no options); while it holds text in
//   a single-choice question the options step back;
// - the button reads Skip until something is answered, then Next, or Submit on the last;
//   an unanswered question goes as "[No preference]";
// - back undoes a single-choice pick that had no written answer; next never skips ahead of
//   the last question;
// - ArrowUp / ArrowDown move through the options and the write-in row, wrapping; Enter picks
//   the focused option, and Enter in the write-in goes on.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Markdown } from '@/clavia/chat/Markdown'
import { NO_ANSWER, clarificationText, type Clarification, type ClarificationAnswer } from '@/clavia/chat/agentChat'

const ARROW = (d: string) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

export default function Clarifications({
  questions,
  onSubmit,
  onClose,
}: {
  questions: Clarification[]
  /** the answer message, in the block's "Q: … / A: …" form */
  onSubmit: (text: string) => void
  onClose: () => void
}) {
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<ClarificationAnswer[]>(() => questions.map(() => NO_ANSWER))
  const [focus, setFocus] = useState(0)
  const [writing, setWriting] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)

  const q = questions[at]!
  const a = answers[at] ?? NO_ANSWER
  const options = q.options ?? []
  const last = at === questions.length - 1
  const answered = a.selectedOptions.length > 0 || !!a.customAnswer.trim()
  // the write-in row is the last place focus can go
  const rows = options.length + 1

  useEffect(() => card.current?.focus(), [])
  // a new question starts at its first row
  useEffect(() => {
    setFocus(0)
    setWriting(false)
    // the keys keep working: an arrow that just went disabled would otherwise take focus with it
    card.current?.focus()
  }, [at])
  useLayoutEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-row="${focus}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [focus])

  const set = (next: Partial<ClarificationAnswer>, i = at) =>
    setAnswers((all) => all.map((x, j) => (j === i ? { ...x, ...next } : x)))

  const finish = (all: ClarificationAnswer[]) => onSubmit(clarificationText(questions, all))
  const goOn = (all = answers) => (last ? finish(all) : setAt(at + 1))

  const pick = (opt: string) => {
    if (q.multiple) {
      const on = a.selectedOptions.includes(opt)
      set({ selectedOptions: on ? a.selectedOptions.filter((o) => o !== opt) : [...a.selectedOptions, opt], isSkipped: false })
      return
    }
    const all = answers.map((x, j) => (j === at ? { ...x, selectedOptions: [opt], isSkipped: false } : x))
    setAnswers(all)
    goOn(all)
  }

  const skip = () => {
    const all = answers.map((x, j) => (j === at ? { ...x, isSkipped: true } : x))
    setAnswers(all)
    goOn(all)
  }

  const back = () => {
    if (at === 0) return
    const prev = answers[at - 1]!
    if (!questions[at - 1]!.multiple && prev.selectedOptions.length && !prev.customAnswer.trim()) set({ selectedOptions: [] }, at - 1)
    setAt(at - 1)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (focus + (e.key === 'ArrowDown' ? 1 : -1) + rows) % rows
      setFocus(next)
      if (next === options.length) input.current?.focus()
      else if (writing) {
        input.current?.blur()
        card.current?.focus()
      }
      return
    }
    if (e.key === 'Enter' && !writing && focus < options.length) {
      e.preventDefault()
      pick(options[focus]!)
    }
  }

  const muted = !q.multiple && writing && !!a.customAnswer.trim()

  return (
    <div className="clar" ref={card} tabIndex={-1} role="group" aria-label="Clavia's questions" onKeyDown={onKey}>
      <div className="clar-head">
        <div className="clar-q">
          <Markdown text={q.question} />
        </div>
        {questions.length > 1 && (
          <div className="clar-nav">
            <button className="clar-arr" type="button" aria-label="Previous question" disabled={at === 0} onClick={back}>
              {ARROW('M10 3.5L5.5 8l4.5 4.5')}
            </button>
            <span className="clar-count">
              {at + 1} of {questions.length}
            </span>
            <button className="clar-arr" type="button" aria-label="Next question" disabled={last} onClick={() => setAt(at + 1)}>
              {ARROW('M6 3.5L10.5 8 6 12.5')}
            </button>
          </div>
        )}
        <button className="clar-x" type="button" aria-label="Close questions" onClick={onClose}>
          {ARROW('M4 4l8 8M12 4l-8 8')}
        </button>
      </div>

      <div className="clar-list" ref={list} role={q.multiple ? 'group' : 'listbox'}>
        {options.map((opt, i) => {
          const on = a.selectedOptions.includes(opt)
          return (
            <button
              key={opt}
              type="button"
              data-row={i}
              className="clar-opt"
              data-focus={focus === i || undefined}
              data-on={on || undefined}
              data-muted={muted || undefined}
              disabled={muted}
              role={q.multiple ? 'checkbox' : 'option'}
              aria-checked={q.multiple ? on : undefined}
              aria-selected={q.multiple ? undefined : on}
              onMouseEnter={() => setFocus(i)}
              onClick={() => pick(opt)}
            >
              {q.multiple ? (
                <span className="clar-check" aria-hidden="true">
                  {on && ARROW('M3.5 8.5l3 3 6-7')}
                </span>
              ) : (
                <span className="clar-num">{i + 1}</span>
              )}
              <span className="clar-opt-t">{opt}</span>
            </button>
          )
        })}
      </div>

      <div className="clar-foot" data-row={options.length} data-focus={focus === options.length || undefined}>
        <span className="clar-pen" aria-hidden="true">
          {ARROW('M3 13l1-3.5L11 2.5 13.5 5 6.5 12 3 13z')}
        </span>
        <input
          ref={input}
          className="clar-in"
          value={a.customAnswer}
          placeholder={options.length ? 'Write something else' : 'Write answer here'}
          aria-label={options.length ? 'Write something else' : 'Write answer here'}
          onFocus={() => {
            setWriting(true)
            setFocus(options.length)
          }}
          onBlur={() => setWriting(false)}
          onChange={(e) => set({ customAnswer: e.target.value, isSkipped: false })}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault()
            e.stopPropagation()
            if (answered) goOn()
            else skip()
          }}
        />
        {q.multiple && a.selectedOptions.length > 0 && <span className="clar-sel">{a.selectedOptions.length} Selected</span>}
        {answered ? (
          <button className="clar-go" type="button" aria-label={last ? 'Submit clarifications' : 'Next'} title={last ? 'Submit' : 'Next'} onClick={() => goOn()}>
            {last ? ARROW('M8 13V3.5M3.5 8 8 3.5 12.5 8') : ARROW('M3.5 8h9M8.5 4l4 4-4 4')}
          </button>
        ) : (
          <button className="clar-skip" type="button" onClick={skip}>
            Skip
          </button>
        )}
      </div>
    </div>
  )
}

/** A sent answer, read back: each question above what was said to it. */
export function ClarificationPairs({ pairs }: { pairs: { question: string; answer: string }[] }) {
  return (
    <div className="clar-pairs">
      {pairs.map((p, i) => (
        <div key={i} className="clar-pair">
          <div className="clar-pair-q">{p.question}</div>
          <div className="clar-pair-a">{p.answer}</div>
        </div>
      ))}
    </div>
  )
}
