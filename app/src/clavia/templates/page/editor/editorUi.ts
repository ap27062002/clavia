// Area C — what the editor, the Fields tab and Name ▾ → Rename share on the page that is not template data:
// which place of the chosen field is current, whether the header's rename box is open, and the paragraphs'
// waiting saves (so a field change never races a save still waiting to go).
import { create } from 'zustand'

interface EditorUi {
  /** the current place (0-based) of the chosen field (`usePage().lit`) */
  at: number
  setAt: (at: number) => void
  /** Name ▾ → Rename's box in the header */
  renaming: boolean
  setRenaming: (on: boolean) => void
  /**
   * The template whose editor has Track changes on, for the person at this page (legal-template.update.r.tracked-changes-in-the-clavia-editor).
   * PM: the book does not say whether Track changes stays on when the person leaves and comes back, or is
   * shared with others as Word keeps it in the file; here it is the person's own, for this page, off at first.
   */
  tracking: string | null
  setTracking: (templateId: string | null) => void
  /** the field a placeholder was just put in for (typed, picked or pasted): its row in Fields flashes and comes into view */
  flash: { key: string; n: number; at: number } | null
  setFlash: (key: string) => void
}

export const useEditorUi = create<EditorUi>((set) => ({
  at: 0,
  setAt: (at) => set({ at }),
  renaming: false,
  setRenaming: (renaming) => set({ renaming }),
  tracking: null,
  setTracking: (tracking) => set({ tracking }),
  flash: null,
  setFlash: (key) => set((s) => ({ flash: { key, n: (s.flash?.n ?? 0) + 1, at: Date.now() } })),
}))

/** legal-template.update.r.typing-saves-a-moment-after-it-stops: how long "a moment" is. PM: the book gives no number. */
export const SAVE_AFTER_MS = 700
/** "Field deleted", "Placeholder deleted": Undo shows for 10 seconds (legal-template-field.delete.r.placeholders-turn-back-into-words). */
export const UNDO_FOR_MS = 10_000

/** Each paragraph's waiting save, by its React key. */
export const savers = new Map<string, () => Promise<void>>()
/** Sends every waiting save now. */
export const flushAll = () => Promise.all([...savers.values()].map((f) => f())).then(() => undefined)

/** legal-template.r: the hint "can be hidden for good, for that person". PM: kept in this browser for now, not on the person's record. */
const hintKey = (userId: string | undefined) => `clavia.templates.hintOff.${userId ?? 'anon'}`
export function hintHidden(userId: string | undefined): boolean {
  try {
    return localStorage.getItem(hintKey(userId)) === '1'
  } catch {
    return false
  }
}
export function hideHint(userId: string | undefined) {
  try {
    localStorage.setItem(hintKey(userId), '1')
  } catch {
    /* a private window keeps it for this page only */
  }
}
