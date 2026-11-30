// The playbook editor's data layer: one live playbook, its clauses and its
// history, with every edit written back through `LB | playbook.edit`, the
// automation that refuses anyone but the owner and an archived playbook
// (obj-lb-playbook.r.every-write-checks-the-editor). The browser writes no
// playbook or clause row itself.
//
// WHY A DRAFT AND NOT A WRITE PER KEYSTROKE.
// The editor types into the text it reads, so a clause's starting position is an
// ordinary textarea. Writing on each keystroke would be one record update per
// character; reading the saved value back into the textarea would fight the
// cursor. So the draft below is the editor's state, and the records are brought
// level with it shortly after typing stops.
//
// WHAT KEEPS THE TWO HONEST.
//   * `change` is the only way in, and it both updates the draft and schedules
//     the save, so no edit can be left only on screen.
//   * `savedRef` is what we know the records hold. Every save diffs the draft
//     against it (./playbookEdits), so only what actually changed is sent, and
//     each op that lands is laid on it at once: a refusal half way leaves it
//     saying exactly what was written, and the draft keeps what was typed.
//   * A refetch must never clobber what someone is typing. The draft is re-seeded
//     from the records only while nothing is dirty and no write is in flight —
//     which is also what makes a publish or a restore appear without a reload.
//   * The debounce window is real time, so leaving the page inside it would drop
//     the last keystrokes. The unmount effect flushes.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  ENTITY,
  failureMessage,
  newClauseKey,
  personLabel,
  usePlaybookEdit,
  useUserNames,
  usePlaybook,
  usePlaybookClauses,
  usePlaybookVersions,
  useRefresh,
  type PlaybookClauseRow,
  type PlaybookRow,
  type PlaybookVersionRow,
} from '@/data'
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { registerPlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import { registerUnsavedWork } from '@/clavia/unsavedWork'
import { applyEditOp, editOpInput, nextEditOp } from '@/clavia/playbooks/playbookEdits'
import { blankClause, desiredClauseRows, toPlaybook, type PersonWords } from '@/clavia/playbooks/playbookModel'
import { saveFailureWords } from '@/clavia/playbooks/saveFailureWords'

/** How long after the last keystroke the records are brought level. */
const SAVE_AFTER_MS = 700

export interface PlaybookEditor {
  /** The playbook as the screens read it, or undefined while loading / not found. */
  playbook: Playbook | undefined
  /** The stored row — its record id is what a playbook write addresses. */
  row: PlaybookRow | undefined
  versionRows: PlaybookVersionRow[]
  loading: boolean
  /** A failed READ. The screens show their error state for this. */
  error: unknown
  /** True while a save is in flight. */
  saving: boolean
  /** A failed WRITE, already in a person's words. */
  saveError: string | null
  clearSaveError: () => void
  /** The one way to change the playbook. Mutate the draft it hands you. */
  change: (fn: (p: Playbook) => void) => void
  /** An empty clause, keyed for this playbook. */
  newClause: (section: string) => Clause
  /** Write anything outstanding now. */
  flush: () => Promise<void>
  /** Write anything outstanding now, and say what went wrong: null when it saved. */
  saveNow: () => Promise<string | null>
  /** Re-read everything — after an automation has changed the records. */
  reload: () => void
  /** A clause's stored record id, from its key; undefined until it has been saved once. */
  clauseRecordId: (clauseKey: string) => string | undefined
}

export function usePlaybookEditor(playbookKey: string | undefined): PlaybookEditor {
  const { playbook: row, loading: loadingRow, error: errorRow } = usePlaybook(playbookKey)
  const { clauses: clauseRows, loading: loadingClauses, error: errorClauses } =
    usePlaybookClauses(playbookKey)
  const { versions: versionRows, loading: loadingVersions, error: errorVersions } =
    usePlaybookVersions(playbookKey)
  const { lookup, loading: loadingNames } = useUserNames([
    row?.ownerUserId,
    row?.lastModifiedBy,
    ...versionRows.map((v) => v.ownerUserId),
  ])

  const { edit } = usePlaybookEdit()
  const refresh = useRefresh()

  const person = useCallback<PersonWords>((id, stored) => personLabel(lookup, id, stored), [lookup])

  /**
   * The records' own view of the playbook.
   *
   * Held back until the clauses and the history have arrived too. Seeding the
   * draft from a row whose clauses are still in flight would show an empty
   * playbook for a moment, and — worse — an edit made in that moment would diff
   * against "no clauses". `loading` is first-load only, so a later refetch keeps
   * the draft on screen rather than blanking it.
   */
  const server = useMemo(
    () =>
      row && !loadingClauses && !loadingVersions
        ? toPlaybook(row, clauseRows, versionRows, person)
        : undefined,
    [row, clauseRows, versionRows, person, loadingClauses, loadingVersions],
  )

  const [draft, setDraft] = useState<Playbook | undefined>(undefined)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  // Refs, because a save reads the latest values from outside React's render.
  const draftRef = useRef<Playbook | undefined>(undefined)
  const savedRef = useRef<Playbook | undefined>(undefined)
  const rowRef = useRef<PlaybookRow | undefined>(undefined)
  const rowsRef = useRef(new Map<string, PlaybookClauseRow>())
  const dirtyRef = useRef(false)
  const inflightRef = useRef(0)
  const runningRef = useRef(false)
  const againRef = useRef(false)
  // the save that is running, for a flush that arrives during it to wait on
  const runRef = useRef<Promise<void> | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const keyRef = useRef<string | undefined>(undefined)
  const seededRef = useRef('')
  const movedRef = useRef(false)
  // the same sentence as `saveError`, readable the instant `flush` resolves: a
  // caller that awaits a save (the chat turn) has to know whether to claim it
  const saveErrorRef = useRef<string | null>(null)

  rowRef.current = row
  // the clause rows as last read, for the clauses another tab wrote that the draft never had
  const readRowsRef = useRef<PlaybookClauseRow[]>([])
  readRowsRef.current = clauseRows
  // clauses this tab deleted: a read from before the delete can still list them
  const deletedRef = useRef(new Set<string>())
  // clauses this tab added, which a read from before the add does not list yet
  const createdRef = useRef(new Set<string>())

  // a refusal the book words itself (a deleted playbook, a clause deleted elsewhere) is said in
  // those words, never with the automation's inside keys (./saveFailureWords)
  const noteSaveError = useCallback((message: string | null) => {
    const words = message == null ? null : saveFailureWords(message)
    saveErrorRef.current = words
    setSaveError(words)
  }, [])

  // clause_key to its record id. Rebuilt from each read, keeping the rows we
  // created ourselves that the read has not caught up with yet.
  useEffect(() => {
    const map = rowsRef.current
    for (const clause of clauseRows) map.set(clause.clause_key, clause)
  }, [clauseRows])

  const stamp = useMemo(() => (server ? JSON.stringify(server) : ''), [server])

  // Seed the draft, and re-seed it when the records move under us — but only
  // while there is nothing unsaved, so a refetch cannot eat what is being typed.
  useEffect(() => {
    if (!server) return
    const switched = keyRef.current !== playbookKey
    if (switched) {
      keyRef.current = playbookKey
      dirtyRef.current = false
      rowsRef.current = new Map(clauseRows.map((c) => [c.clause_key, c]))
      deletedRef.current = new Set()
      createdRef.current = new Set()
    } else if (stamp === seededRef.current) {
      return
    } else if (dirtyRef.current || inflightRef.current > 0) {
      // the records moved while something here is unsaved: re-read once it is written
      movedRef.current = true
      return
    }
    seededRef.current = stamp
    draftRef.current = server
    savedRef.current = structuredClone(server)
    setDraft(server)
    // clauseRows is read only on a switch; `stamp` already covers its content
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [server, stamp, playbookKey])

  /**
   * One pass: send whatever the draft has that the records do not, one op of
   * `LB | playbook.edit` at a time (./playbookEdits). A refusal is thrown with the
   * automation's own sentence and stops the pass; what landed before it is already
   * on `savedRef`, and the draft keeps every keystroke for the next try.
   *
   * Only what was edited HERE since the last save is sent: the rows can move under the
   * draft while it is dirty (Clavia's agent writes the same clauses from the chat, another
   * tab renames), and sending the whole draft would put the older text over theirs. The
   * automation stamps the playbook's `updated_at` on every op that writes, which the list
   * sorts by and shows as Last updated.
   */
  const persistOnce = useCallback(async () => {
    const next = draftRef.current
    const key = playbookKey
    // no row read yet: nothing of this playbook's is on screen to have been edited
    if (!next || !savedRef.current || !rowRef.current || !key) return

    // more ops than the draft can need means the diff is not settling: stop, never spin
    const most = next.clauses.length * 3 + savedRef.current.clauses.length + 10
    for (let n = 0; ; n++) {
      // a clause deleted here that another editor deleted first, and the last read no longer
      // lists, is already gone: nothing to send for it (the automation would refuse a key it
      // does not hold, and the save would fail for nothing)
      const read = new Set(readRowsRef.current.map((r) => r.clause_key))
      const keep = new Set(next.clauses.map((c) => c.id))
      const gone = savedRef.current.clauses.filter((c) => !keep.has(c.id) && !read.has(c.id) && !createdRef.current.has(c.id))
      if (gone.length) savedRef.current = { ...savedRef.current, clauses: savedRef.current.clauses.filter((c) => !gone.includes(c)) }
      const saved: Playbook = savedRef.current
      const inPlay = new Set([...saved.clauses, ...next.clauses].map((c) => c.id))
      const others = readRowsRef.current
        .filter((r) => !inPlay.has(r.clause_key) && !deletedRef.current.has(r.clause_key))
        .map((r) => ({ key: r.clause_key, section: r.section || 'General' }))
      const stored = new Set([...rowsRef.current.keys()].filter((k) => !deletedRef.current.has(k)))
      const op = nextEditOp(saved, next, stored, others)
      if (!op) break
      if (n >= most) throw new Error('This change could not be saved. Reload the playbook and try again.')
      const result = await edit(editOpInput(key, op))
      // the record ids the automation wrote: a comment on a clause addresses its row
      if (op.op === 'add_clause') {
        deletedRef.current.delete(op.clauseKey)
        createdRef.current.add(op.clauseKey)
      }
      for (const made of result.created ?? []) {
        const clause = next.clauses.find((c) => c.id === made.clause_key)
        const row = clause ? desiredClauseRows(key, [clause])[0] : undefined
        if (row && made.id) rowsRef.current.set(made.clause_key, { ...row, id: made.id } as PlaybookClauseRow)
      }
      if (op.op === 'remove_clauses') {
        for (const gone of op.clauseKeys) {
          rowsRef.current.delete(gone)
          deletedRef.current.add(gone)
          createdRef.current.delete(gone)
        }
      }
      savedRef.current = applyEditOp(saved, op, next)
      // the list's Clauses count and Last updated, and the rows, read again
      void refresh(ENTITY.playbook, ENTITY.playbookClause)
    }

    savedRef.current = structuredClone(next)
  }, [playbookKey, edit, refresh])

  /** Run the saves one after another; a save asked for mid-flight runs after. */
  const flush = useCallback(async () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    // a save already running takes any new change on its next pass (againRef); waiting for that
    // run, not returning at once, is what lets a caller read the outcome (saveNow, the chat turn)
    // — even with nothing new to write, since the running save is not on the records yet
    if (runningRef.current) {
      if (dirtyRef.current) againRef.current = true
      return runRef.current ?? undefined
    }
    if (!dirtyRef.current) return
    runningRef.current = true
    inflightRef.current += 1
    setSaving(true)
    const run = (async () => {
      try {
        do {
          againRef.current = false
          dirtyRef.current = false
          await persistOnce()
        } while (againRef.current)
        noteSaveError(null)
        // what moved under the draft while it was dirty now shows, merged with what was saved
        if (movedRef.current && !dirtyRef.current) {
          movedRef.current = false
          seededRef.current = ''
          refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
        }
      } catch (failure) {
        // the draft stays dirty, so the next edit tries again; the automation's own words
        // are shown (not the owner, archived, a blank name …) and nothing typed is lost
        dirtyRef.current = true
        noteSaveError(failureMessage(failure, 'This change could not be saved.'))
        // the records may have moved (a clause another editor removed): read them again, so
        // the next try works from them; the draft is not re-seeded while it is dirty
        void refresh(ENTITY.playbook, ENTITY.playbookClause)
      } finally {
        runningRef.current = false
        runRef.current = null
        inflightRef.current -= 1
        setSaving(false)
      }
    })()
    runRef.current = run
    return run
  }, [persistOnce, noteSaveError, refresh])

  const flushRef = useRef(flush)
  flushRef.current = flush

  const change = useCallback((fn: (p: Playbook) => void) => {
    const current = draftRef.current
    if (!current) return
    const next = structuredClone(current)
    fn(next)
    // both forms of the same instant, so the chrome's "has unpublished changes"
    // test reads true from the keystroke rather than from the save that follows
    // — `persistOnce` writes this same `updated_at` to the row a moment later
    const now = Date.now()
    next.updated = new Date(now).toISOString()
    next.updatedAt = now
    // set the ref first, so two edits in one tick compose instead of racing
    draftRef.current = next
    dirtyRef.current = true
    setDraft(next)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => void flushRef.current(), SAVE_AFTER_MS)
  }, [])

  const newClause = useCallback(
    (section: string) => blankClause(newClauseKey(playbookKey ?? 'playbook'), section),
    [playbookKey],
  )

  /**
   * Re-read everything, after an automation has rewritten the records.
   *
   * It deliberately does NOT clear the dirty flag. Clearing it would let the
   * re-seed overwrite edits that have not been saved yet, which is the one thing
   * the draft exists to prevent — so a caller that wants the records to win
   * (publish, restore) calls `flush` FIRST and leaves the draft clean. That
   * ordering matters anyway: the automations work on the stored rows, so
   * anything still only in the draft would not be in the snapshot.
   */
  const reload = useCallback(() => {
    seededRef.current = ''
    refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
  }, [refresh])

  // Leaving inside the debounce window must not drop the last keystrokes.
  useEffect(
    () => () => {
      if (dirtyRef.current) void flushRef.current()
    },
    [],
  )

  // sign out saves what is typed here before the session ends (LB-573)
  useEffect(
    () =>
      registerUnsavedWork(async () => {
        await flushRef.current()
        return !saveErrorRef.current
      }),
    [],
  )

  // Lend this save path to the playbook's conversation, whose turn runs outside
  // React and must not grow a writer of its own (see ./livePlaybookEditor).
  useEffect(() => {
    if (!playbookKey) return
    return registerPlaybookEditor(playbookKey, {
      get: () => (draftRef.current?.id === playbookKey ? draftRef.current : undefined),
      change,
      flush: async () => {
        await flushRef.current()
        return saveErrorRef.current
      },
      newClause,
    })
  }, [playbookKey, change, newClause])

  const clearSaveError = useCallback(() => noteSaveError(null), [noteSaveError])
  const saveNow = useCallback(async () => {
    await flushRef.current()
    return saveErrorRef.current
  }, [])

  // read through the ref, so a clause created this session is found before the read catches up
  const clauseRecordId = useCallback((clauseKey: string) => rowsRef.current.get(clauseKey)?.id, [])

  return {
    // never hand back a draft of a DIFFERENT playbook: between switching keys
    // and the new records arriving, the old draft is still in state
    playbook: draft && draft.id === playbookKey ? draft : undefined,
    row,
    versionRows,
    loading: loadingRow || loadingClauses || loadingVersions || loadingNames,
    error: errorRow ?? errorClauses ?? errorVersions,
    saving,
    saveError,
    clearSaveError,
    change,
    newClause,
    flush,
    saveNow,
    reload,
    clauseRecordId,
  }
}
