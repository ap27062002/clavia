// Tag and the @ menu wait while the box is busy (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy):
// while Improve Prompt runs or dictation records, Tag shakes and puts no @, a typed @ opens no menu
// and stays plain text, and nothing is picked. Once the box is free, a new @ or a press of Tag works;
// an @ typed while it was busy stays plain text even after.
import { useCallback, useRef, useState } from 'react'

/**
 * May the @ that starts at `from` open the menu? Not while busy, and never for an @ that was
 * typed while busy: that one is remembered in `dead` and stays plain text.
 */
export function atMayOpen(busy: boolean, from: number, dead: Set<number>): boolean {
  if (busy) {
    dead.add(from)
    return false
  }
  return !dead.has(from)
}

export function useTagWait(busy: boolean) {
  const [shake, setShake] = useState(0)
  const dead = useRef(new Set<number>())
  /** Tag pressed while busy: it shakes, the same signal Improve Prompt gives */
  const refuse = useCallback(() => setShake((n) => n + 1), [])
  const opens = useCallback((from: number) => atMayOpen(busy, from, dead.current), [busy])
  /** the words were replaced wholesale (sent, a prompt used, an Improve rewrite or undo, dictation
   *  cancelled): no @ in them is left to remember */
  const clear = useCallback(() => dead.current.clear(), [])
  return { busy, shake, refuse, opens, clear }
}
