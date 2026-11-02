// Class names for the card an apply that did not land leaves behind. The rules are in word.css
// (`.word-cp-unapplied*`), with the values of www's `common/word/unapplied/styles.ts` resolved to
// pixels and colours; the card carries `data-state`, which picks the message tint and the status ink.

/** The same card shell the suggestion is drawn in, so it reads as that card changing. */
export const CARD_CLASS = 'word-cp-unapplied'

/** The message box, tinted by the card's state. */
export const MESSAGE_CLASS = 'word-cp-unapplied-message'

/** The status on one side and the controls on the other. */
export const FOOT_CLASS = 'word-cp-unapplied-foot'

export const STATUS_CLASS = 'word-cp-unapplied-status'

export const ACTIONS_CLASS = 'word-cp-unapplied-actions'
