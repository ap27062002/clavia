// The working card's words and states (LB-559, LB-520): one card for every wait, as the
// prototype's working-card.js draws it. A step is pending, then active, then done with its
// result after a middle dot; a failed step turns red. The card is WorkingCard.tsx.

export interface WorkStep {
  label: string
  /** the step's result, shown after a middle dot once it is done */
  meta?: string
}

export type StepState = 'pending' | 'active' | 'done' | 'failed'

/** Every step's state while step `at` runs: those before it done, those after it pending.
 *  A failure turns the running step red and leaves the rest as they were. */
export function stepStates(count: number, at: number, failed = false): StepState[] {
  return Array.from({ length: count }, (_, i) => (i < at ? 'done' : i > at ? 'pending' : failed ? 'failed' : 'active'))
}

/** A step's result, shown after its label with a middle dot: only once the step is done. */
export const stepMeta = (s: WorkStep, state: StepState) => (state === 'done' && s.meta ? s.meta : null)

/** The step running after `elapsedMs`, for work that answers once with no word on how far it
 *  got: one step every `beatMs`, then the last stays running until the answer comes, so no
 *  tick says a step is done that may not be. */
export const pacedStep = (elapsedMs: number, count: number, beatMs: number) =>
  Math.max(0, Math.min(Math.floor(elapsedMs / beatMs), count - 1))
