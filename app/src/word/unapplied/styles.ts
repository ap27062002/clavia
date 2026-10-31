// Class strings for the card an apply that did not land leaves behind. Written out in full, so
// Tailwind can find them.

/** The same card shell the suggestion is drawn in, so it reads as that card changing. */
export const CARD_CLASS =
  'flex w-full flex-col gap-3 overflow-hidden rounded-xl border border-[var(--cv-line)] bg-[var(--cv-surface)] px-3.5 pt-3.5 pb-3 animate-in fade-in-0 duration-200'

/** The message box, one tint per state. */
export const ERROR_MESSAGE_CLASS = 'w-full rounded-lg bg-destructive/10 px-3 py-2.5'
export const NEUTRAL_MESSAGE_CLASS = 'w-full rounded-lg bg-[var(--cv-bg-sunk)] px-3 py-2.5'
export const CAUTION_MESSAGE_CLASS = 'w-full rounded-lg bg-warning-subtle px-3 py-2.5'

/** The status on one side and the controls on the other. */
export const FOOT_CLASS = 'flex w-full flex-wrap items-center justify-between gap-2'

export const STATUS_CLASS = 'flex shrink-0 items-center gap-1.5'

export const ACTIONS_CLASS = 'flex shrink-0 items-center gap-1'
