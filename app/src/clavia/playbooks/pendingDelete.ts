// Deletes that wait out their Undo (the prototype's deletePlaybook in
// playbooks.js): the playbook leaves the screen at once, and the delete itself
// is only sent when the window closes with no Undo.
//
// Module-level on purpose. The list row and the playbook page both start a
// delete, and the person may well leave either before six seconds are up — the
// waiting delete must outlive the screen that started it, or a Delete would be
// lost by clicking somewhere else. A page that unloads sends what is waiting,
// best effort, for the same reason.

/** How long Undo is offered, the prototype's pbToast with an action. */
export const UNDO_MS = 6000

interface Waiting {
  timer: ReturnType<typeof setTimeout>
  run: () => void | Promise<void>
}

const waiting = new Map<string, Waiting>()
const hidden = new Set<string>()
const listeners = new Set<() => void>()
// a new Set per change, so a subscriber can tell a change by identity
let snapshot: ReadonlySet<string> = new Set()

function emit() {
  snapshot = new Set(hidden)
  listeners.forEach((l) => l())
}

/** Take a playbook off every list, without deleting anything yet. */
export function hidePlaybook(key: string) {
  if (hidden.has(key)) return
  hidden.add(key)
  emit()
}

/** Put it back where it was: the list's own order places it. */
export function showPlaybook(key: string) {
  if (!hidden.delete(key)) return
  emit()
}

export function hiddenPlaybooks(): ReadonlySet<string> {
  return snapshot
}

export function subscribeHidden(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Wait UNDO_MS, then run the delete — unless `undoDelete` comes first. */
export function scheduleDelete(key: string, run: Waiting['run'], ms = UNDO_MS) {
  const was = waiting.get(key)
  if (was) clearTimeout(was.timer)
  waiting.set(key, { timer: setTimeout(() => fire(key), ms), run })
}

function fire(key: string) {
  const w = waiting.get(key)
  if (!w) return
  waiting.delete(key)
  clearTimeout(w.timer)
  // a run that throws before it returns its promise still settles, so one bad delete cannot
  // stop the others or the sign out waiting on them
  try {
    return Promise.resolve(w.run())
  } catch (error) {
    return Promise.reject(error)
  }
}

/** Cancel a waiting delete. False when there is none — it has already gone out. */
export function undoDelete(key: string) {
  const w = waiting.get(key)
  if (!w) return false
  clearTimeout(w.timer)
  waiting.delete(key)
  return true
}

export function isDeletePending(key: string) {
  return waiting.has(key)
}

/** Send every waiting delete now: the page is going, and the intent must not go with it. Settles when they have all answered. */
export function runPendingDeletes() {
  return Promise.allSettled([...waiting.keys()].map((key) => fire(key)))
}

if (typeof window !== 'undefined') {
  // pagehide only: beforeunload fires before a "Leave site?" prompt the user may cancel,
  // and a delete sent then could no longer be undone on a page that stayed
  window.addEventListener('pagehide', runPendingDeletes)
}
