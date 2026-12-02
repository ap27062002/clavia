import { useEffect, useState } from 'react'

/**
 * The loading card while a playbook is run, as the prototype draws it (prototype/src/review.js
 * "The loading card, while a playbook is run", review.css "Loading card"; LB-571, 2026-11-17): the
 * document's icon, "Reviewing" over "<document> with the <playbook>", a sliding bar, and three
 * steps that turn on one after another every 520 ms. The prototype's card gives way to results
 * when its last step is reached; the app's run takes longer, so the last step stays on until the
 * run's first verdict lands and the screen swaps the card for the list. Styles in review.css,
 * `.word-rv-progress*`.
 */
export const RUN_STEPS = [
  'Reading clauses and tracked changes',
  'Picking the playbook',
  'Checking each clause against the playbook',
] as const

/** How long each step stays on before the next, as the prototype's timer. */
export const RUN_STEP_MS = 520

export type RunStepState = 'done' | 'on' | 'todo'

/** Each step's state when step `k` is the one on: the ones before are done, the ones after to do. */
export function runStepStates(k: number): RunStepState[] {
  return RUN_STEPS.map((_, i) => (i < k ? 'done' : i === k ? 'on' : 'todo'))
}

/** The playbook's name with "Playbook" after it, unless it already ends so (the prototype's withWord). */
export const withPlaybookWord = (name: string) => (/playbook$/i.test(name) ? name : `${name} Playbook`)

/** "<document> with the <playbook> Playbook", the card's bold line. */
export function runCardLabel(documentTitle: string, playbookName: string): string {
  const name = playbookName.trim()
  return name ? `${documentTitle} with the ${withPlaybookWord(name)}` : documentTitle
}

export default function RunProgressCard({ label }: { label: string }) {
  const [k, setK] = useState(0)
  useEffect(() => {
    if (k >= RUN_STEPS.length - 1) return
    const timer = window.setTimeout(() => { setK((step) => step + 1) }, RUN_STEP_MS)
    return () => { window.clearTimeout(timer) }
  }, [k])

  const states = runStepStates(k)
  return (
    <div className="word-rv-progress">
      <div aria-busy="true" aria-live="polite" className="word-rv-progress-card" role="status">
        <div className="word-rv-progress-doc">
          <span className="word-rv-progress-docic">
            <svg aria-hidden fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24" width="18">
              <rect height="17" rx="2" width="13" x="5.5" y="3.5" />
              <path d="M9 8.5h6M9 12h6M9 15.5h3.5" />
            </svg>
          </span>
          <div className="word-rv-progress-t">
            <div className="word-rv-progress-eyebrow">Reviewing</div>
            <b>{label}</b>
          </div>
        </div>
        <div aria-hidden className="word-rv-progress-bar">
          <div className="word-rv-progress-fill" />
        </div>
        <ul className="word-rv-progress-steps">
          {RUN_STEPS.map((step, i) => (
            <li data-state={states[i]} key={step}>
              <span className="word-rv-progress-st">
                {states[i] === 'done' ? (
                  <svg aria-hidden fill="none" height="12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" width="12">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                ) : states[i] === 'on' ? (
                  <span className="word-rv-progress-spin" />
                ) : null}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
