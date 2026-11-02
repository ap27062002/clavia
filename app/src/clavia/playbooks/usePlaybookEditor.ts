// The playbook editor's data layer: one live playbook, its clauses and its
// history, with every edit written back to OBJ_lb_playbook_clause.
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
//     against it, so only the clauses that actually changed are written.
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
  toPayload,
  useCreateClause,
  useDeleteClause,
  useUserNames,
  usePlaybook,
  usePlaybookClauses,
  usePlaybookVersions,
  useRefresh,
  useUpdateClause,
  useUpdatePlaybook,
  type PlaybookClauseRow,
  type PlaybookRow,
  type PlaybookVersionRow,
} from '@/data'
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { registerPlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import { blankClause, desiredClauseRows, editedSince, toPlaybook } from '@/clavia/playbooks/playbookModel'

/** How long after the last keystroke the records are brought level. */
const SAVE_AFTER_MS = 700

type ClausePayload = ReturnType<typeof desiredClauseRows>[number]

/** Did anything a clause write carries actually change? */
function clauseChanged(row: PlaybookClauseRow, next: ClausePayload): boolean {
  const keys = Object.keys(next) as Array<keyof ClausePayload>
  return keys.some((k) => {
    const a = row[k as keyof PlaybookClauseRow]
    const b = next[k]
    if (typeof b === 'number') return a !== b
    return (typeof a === 'string' ? a : '') !== (typeof b === 'string' ? b : '')
  })
}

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
  const { names, loading: loadingNames } = useUserNames([
    row?.ownerUserId,
    row?.lastModifiedBy,
    ...versionRows.map((v) => v.ownerUserId),
  ])

  const updatePlaybook = useUpdatePlaybook()
  const createClause = useCreateClause()
  const updateClause = useUpdateClause()
  const removeClause = useDeleteClause()
  const refresh = useRefresh()

  const userName = useCallback((id: string | undefined) => (id ? names.get(id) : undefined), [names])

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
        ? toPlaybook(row, clauseRows, versionRows, userName)
        : undefined,
    [row, clauseRows, versionRows, userName, loadingClauses, loadingVersions],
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

  const noteSaveError = useCallback((message: string | null) => {
    saveErrorRef.current = message
    setSaveError(message)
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

  /** One pass: write whatever the draft has that the records do not. */
  const persistOnce = useCallback(async () => {
    const next = draftRef.current
    const base = savedRef.current
    const current = rowRef.current
    const key = playbookKey
    if (!next || !base || !current || !key) return

    // The clauses first, so the playbook's own `updated_at` is stamped last and
    // reflects the whole edit.
    let touched = next.name !== base.name || next.description !== base.description

    // Only what was edited HERE since the last save is written, field by field, on top of
    // the stored row. The rows can move under the draft while it is dirty (Clavia's agent
    // writes the same clauses from the chat), and writing the whole draft back would put
    // the older text over what the agent wrote.
    const desired = desiredClauseRows(key, next.clauses)
    const before = new Map(desiredClauseRows(key, base.clauses).map((r) => [r.clause_key, r]))
    for (const want of desired) {
      const have = rowsRef.current.get(want.clause_key)
      if (!have) {
        const created = await createClause(want)
        if (created?.id) rowsRef.current.set(want.clause_key, created)
        touched = true
        continue
      }
      const was = before.get(want.clause_key)
      const edited = editedSince(want, was)
      if (!Object.keys(edited).length) continue
      const row = { ...toPayload(have), ...edited } as typeof want
      if (clauseChanged(have, row)) {
        const saved = await updateClause(have.id, row)
        rowsRef.current.set(want.clause_key, saved ?? { ...have, ...row })
        touched = true
      }
    }

    // Clauses the draft no longer has.
    const kept = new Set(desired.map((d) => d.clause_key))
    for (const was of base.clauses) {
      if (kept.has(was.id)) continue
      const have = rowsRef.current.get(was.id)
      if (!have) continue
      await removeClause(have.id)
      rowsRef.current.delete(was.id)
      touched = true
    }

    // The name and the description live on the playbook row, and so does
    // `updated_at` — which the list SORTS by and shows as Last updated, so a
    // clause-only edit has to stamp it too or the list keeps the old date.
    //
    // An update REPLACES the properties map, so the whole row rides along:
    // `playbook_key`, `status` and `version` are required, and a payload short
    // of one of them is refused outright.
    if (touched) {
      await updatePlaybook(current.id, {
        ...toPayload(current),
        // the stored name unless it was edited here, so a rename by the agent stands
        name: next.name !== base.name ? next.name : current.name,
        description: next.description !== base.description ? next.description : current.description,
        updated_at: Date.now(),
      })
    }

    savedRef.current = structuredClone(next)
  }, [playbookKey, updatePlaybook, createClause, updateClause, removeClause])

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
        // the draft stays dirty, so the next edit tries again
        dirtyRef.current = true
        noteSaveError(failureMessage(failure, 'This change could not be saved.'))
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
