// The handle a playbook's own conversation writes through.
//
// WHY A REGISTRY AND NOT A SECOND SAVE PATH.
// A turn in a playbook thread runs in `chatStore`, which is a plain store with no
// React around it — so it cannot call a hook. But the only writer that keeps the
// records and the editor's draft honest is `usePlaybookEditor`'s `change`: it
// diffs against what the records hold, writes only the clauses that moved, and
// cannot be undone by the next refetch. Reaching for the record bindings straight
// from the turn would be a second writer for the same rows, and the two would
// disagree the moment someone typed in the panel.
//
// So the mounted editor publishes itself here, and the turn borrows it. The
// consequence to keep in mind: a turn only works while the playbook is open
// beside the conversation. That is why `ThreadScreen` docks it for a `pb-ses-`
// thread, and why `live` answering nothing is a case the turn has to SAY rather
// than swallow — a silent no-op is the bug this file exists to end.

import type { Clause, Playbook } from '@/clavia/data/playbooks'

export interface LivePlaybookEditor {
  /** The playbook as the editor holds it now — its draft, which the records follow. */
  get: () => Playbook | undefined
  /** `usePlaybookEditor`'s `change`: mutate the draft it hands you. */
  change: (fn: (p: Playbook) => void) => void
  /** Write anything outstanding now; resolves with the save's error, or null. */
  flush: () => Promise<string | null>
  /** An empty clause, keyed for THIS playbook — a clause key the automations read. */
  newClause: (section: string) => Clause
}

interface Entry {
  key: string
  editor: LivePlaybookEditor
  /** set when the editor unmounts, for the handles a turn already took */
  retired: boolean
}

let live: Entry | null = null

/**
 * Publish the mounted editor. Returns the undo, for the unmount.
 *
 * THE UNDO RETIRES THE ENTRY, it does not only clear the slot. A turn takes its handle once
 * and then awaits a flush, so the playbook can be closed underneath one that is already
 * running. A handle that kept writing after that would put the change into the draft of an
 * editor nothing is rendering — gone, with the conversation saying it was saved. That is the
 * silent loss this whole file exists to end, so a retired handle refuses out loud instead.
 *
 * The slot is cleared by IDENTITY rather than by key, so a remount that registers before the
 * old one unmounts does not have its registration cleared by the old unmount.
 */
export function registerPlaybookEditor(key: string, editor: LivePlaybookEditor) {
  const entry: Entry = { key, editor, retired: false }
  live = entry
  return () => {
    entry.retired = true
    if (live === entry) live = null
  }
}

const RETIRED = 'The playbook was closed before this change could be saved. Open it and ask again.'

/** The editor for this playbook, or null when it is not open anywhere. */
export function livePlaybookEditor(key: string): LivePlaybookEditor | null {
  const entry = live
  if (!entry || entry.key !== key) return null
  // Bound to the ENTRY, not to the slot: the caller keeps this object across awaits, and it
  // has to go quiet the moment that particular editor goes away — not merely when some other
  // playbook takes the slot.
  return {
    get: () => (entry.retired ? undefined : entry.editor.get()),
    change: (fn) => {
      if (!entry.retired) entry.editor.change(fn)
    },
    flush: async () => (entry.retired ? RETIRED : entry.editor.flush()),
    newClause: (section) => entry.editor.newClause(section),
  }
}
