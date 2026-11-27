// The open Google Doc as a document host (src/documentHost/types.ts), for the Clavia sidebar in
// Google Docs (LB-1077, feat.contract-review-in-editor). The same host the Word pane has, over a
// DocsTransport instead of Office.js: reads and moves through the bridge, every write through the
// Google engine. Its outcomes answer the Word host's codes, so PlaybookReviewScreen runs unchanged.

import type { ClauseArgs, DocumentHost, DocumentSource, UndoOutcome } from '@/documentHost/types'
import { addPointFor, type NumberedParagraph, sectionNumbersFor } from '@/review/logic/sectionNumbers'
import { hasUndoableAccept } from '@/word/engine/accept/acceptChanges'
import type { ClauseRecords } from '@/word/engine/types'

import { googleDocsBridge } from './bridge/googleDocsBridge'
import type { DocsTransport } from './bridge/transport'
import { applyClause } from './engine/apply'
import { type SettleCopy, settleTheirs, undoSettle } from './engine/settle'
import { type GdocsUndoOutcome, undoApply } from './engine/undo'
import type { GdocsUndoCode } from './engine/types'
import type { UndoCode } from '@/word/engine/undo/messages'

export interface GoogleDocsHostOptions {
  /** How often the selection is asked for while the page is shown: Google sends no event. */
  selectionEveryMs?: number
}

const SELECTION_EVERY_MS = 1000

/**
 * The Google engine's undo codes as the Word host's. Three are Google's own:
 * - 'accepted' (someone accepted this pane's suggestion): the PM's answer is to hide Undo then
 *   (q.google-docs-add-on-undo-suggestion-after-an-accept). It answers Word's 'untracked', and the
 *   record gets `acceptedInDocument: true`, the one signal that hides Undo on a card
 *   (review/logic/wordRecords.ts acceptedInDocument). `tracked` is left as the apply wrote it: the
 *   apply was a suggestion, and nothing reads an accepted one as applied without tracking.
 * - 'read-only' (Google refused the edit) answers 'error': the row stays applied.
 * - 'edited-meanwhile' (the document moved between the read and the write twice; nothing deleted)
 *   answers 'error' too: the row stays applied and Undo stays, to be pressed again.
 */
export function asWordUndo(outcome: GdocsUndoOutcome, clauseId: string): UndoOutcome {
  const map: Partial<Record<GdocsUndoCode, UndoCode>> = { accepted: 'untracked', 'read-only': 'error', 'edited-meanwhile': 'error' }
  const code = (map[outcome.code] ?? outcome.code) as UndoCode
  let records: ClauseRecords = outcome.records
  if (outcome.code === 'accepted' && records[clauseId]) {
    records = { ...records, [clauseId]: { ...records[clauseId], acceptedInDocument: true } }
  }
  return { ...outcome, code, records, acceptedGone: 0 }
}

function pollSelection(read: () => Promise<string>, onChange: (text: string) => void, everyMs: number): () => void {
  let last = ''
  let timer: ReturnType<typeof setInterval> | undefined
  let busy = false
  const tick = async () => {
    // one question at a time: a slow answer is not asked over
    if (busy) return
    busy = true
    try {
      const now = (await read()).trim()
      if (now !== last) {
        last = now
        onChange(now)
      }
    } catch {
      // a missed answer is asked again next time
    } finally {
      busy = false
    }
  }
  const shown = () => typeof document === 'undefined' || document.visibilityState !== 'hidden'
  const start = () => {
    if (timer === undefined && shown()) timer = setInterval(() => void tick(), everyMs)
  }
  const stop = () => {
    if (timer !== undefined) clearInterval(timer)
    timer = undefined
  }
  // asked only while the sidebar is on screen: a hidden page has no reader to follow
  const onVisibility = () => (shown() ? start() : stop())
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility)
  start()
  return () => {
    stop()
    if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility)
  }
}

/**
 * One poll for every listener: the Ask tab's reference chip and its document tools both follow
 * the selection, and each ask is an Apps Script call. A listener that joins late is told the
 * selection already seen; the poll stops when the last one leaves.
 */
function sharedSelection(read: () => Promise<string>, everyMs: number) {
  const listeners = new Set<(text: string) => void>()
  let last = ''
  let stopPoll: (() => void) | undefined
  return (onChange: (text: string) => void) => {
    listeners.add(onChange)
    if (last) onChange(last)
    stopPoll ??= pollSelection(read, (text) => {
      last = text
      for (const listener of [...listeners]) listener(text)
    }, everyMs)
    return () => {
      listeners.delete(onChange)
      if (listeners.size) return
      stopPoll?.()
      stopPoll = undefined
      last = ''
    }
  }
}

/** The Google Docs host over a transport; unavailable without one. */
export function googleDocsHostFrom(docs: DocsTransport | undefined, options: GoogleDocsHostOptions = {}): DocumentHost {
  // the file's name and address, from the last read that gave them
  let source: DocumentSource = { title: 'Google Doc' }
  const watched: DocsTransport | undefined = docs && {
    ...docs,
    get: async (getOptions) => {
      const document = await docs.get(getOptions)
      if (document.documentId) {
        source = { title: document.title || source.title, url: `https://docs.google.com/document/d/${document.documentId}/edit` }
      }
      return document
    },
  }
  const bridge = googleDocsBridge(watched)
  // Undo after Accept changes reads this copy; kept in memory only, so it goes when the sidebar
  // closes (q.google-docs-add-on-settle-their-suggestion-undo-copy)
  const copies = new Map<string, SettleCopy>()
  const unavailable = { code: 'error', level: 'error' as const }

  async function readParagraphs(): Promise<NumberedParagraph[]> {
    const answer = bridge.available && bridge.paragraphs ? await bridge.paragraphs() : undefined
    return (answer?.ok ? (answer.data as { paragraphs?: NumberedParagraph[] } | null)?.paragraphs : undefined) ?? []
  }

  return {
    kind: 'google',
    available: bridge.available,
    source: () => source,
    readText: bridge.documentText,
    trackedChanges: bridge.trackedChanges,
    goto: bridge.goto,
    onSelection: sharedSelection(bridge.selectionText, options.selectionEveryMs ?? SELECTION_EVERY_MS),
    apply: async (args) => (watched ? applyClause({ ...args, docs: watched }) : { ...unavailable, records: args.records }),
    undo: async ({ clause, records }: ClauseArgs) => {
      if (!watched) return { ...unavailable, code: 'error', records, rejected: 0, removed: 0, acceptedGone: 0, reason: '', diag: '' }
      return asWordUndo(await undoApply({ clause, records, docs: watched }), clause.id)
    },
    accept: async ({ clause, records, mode }) => {
      if (!watched) return { ...unavailable, records }
      const outcome = await settleTheirs({ clause, records, mode, docs: watched })
      if (outcome.copy) copies.set(clause.id, outcome.copy)
      const { copy: _copy, ...rest } = outcome
      return rest
    },
    undoAccept: async ({ clause, records }) => {
      if (!watched) return { ...unavailable, records }
      const outcome = await undoSettle({ clause, records, docs: watched, copy: copies.get(clause.id) })
      if (outcome.code === 'restored' || outcome.code === 'restored-warn' || outcome.code === 'no-record') copies.delete(clause.id)
      return outcome
    },
    hasUndoableAccept,
    sectionNumbers: async (clauseTexts) => sectionNumbersFor(await readParagraphs(), clauseTexts),
    addPoint: async (place) => addPointFor(await readParagraphs(), place),
    // a missing clause has no words in the document: Go to marks the paragraph it would follow (LB-895)
    gotoAddPoint: async (place) => {
      const point = addPointFor(await readParagraphs(), place)
      if (!point || !bridge.selectParagraph) return { ok: false, error: 'nowhere in the document to go to', data: null }
      return bridge.selectParagraph(point.index)
    },
  }
}
