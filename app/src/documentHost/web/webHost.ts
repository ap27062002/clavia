// The request document as a document host (LB-551): the same `DocumentHost` the Word pane has,
// over the request's live document (`Legal Document | Doc API`), so the shared Playbook screen
// runs in the document's side pane with the Word add-in's states and behaviour
// (legal-document.run-playbook.r.same-as-word).

import { useMemo, useRef } from 'react'

import { useChangeComment, useDocApi } from '@/data'

import type { DocumentHost, HostResult } from '../types'
import { webEngine, type Locked } from './engine'
import { webGoto, type ClauseMarker } from './goto'
import { readWebDoc, readWebText, UNREADABLE, webSource, type CallDoc, type WebDocument } from './read'
import type { AskDocAccess } from './askTools'
import type { ChangeComment } from './undo'
import { webReplace, type Applied, type Writer } from './write'
import { announceWrite } from './written'

export interface WebHostOptions {
  callDoc: CallDoc
  changeComment: ChangeComment
  doc: WebDocument
  me: () => Writer
  /** the page's editor (LiveDocEditor's root), or null while it is not drawn */
  page: () => HTMLElement | null
  /** why the document cannot take an edit (out for signature, signed), or null */
  locked: Locked
  marker: () => ClauseMarker | null
}

/** A request document's tracked changes, as the Word bridge reports Word's: kind, author, date, words. */
export async function readTrackedChanges(callDoc: CallDoc, doc: Pick<WebDocument, 'artifactId'>): Promise<HostResult> {
  if (!doc.artifactId) return { ok: false, error: UNREADABLE, data: null }
  try {
    const read = await readWebDoc(callDoc, doc.artifactId)
    if (!read) return { ok: false, error: UNREADABLE, data: null }
    const changes = read.blocks.flatMap((b) =>
      [...b.md.matchAll(/<(ins|del)\b([^>]*)>([\s\S]*?)<\/\1>/gi)].map((m) => ({
        kind: m[1].toLowerCase() === 'ins' ? 'Added' : 'Deleted',
        author: /data-name="([^"]*)"/.exec(m[2])?.[1] ?? '',
        date: Number(/data-at="(\d+)"/.exec(m[2])?.[1] ?? 0) || null,
        text: m[3].replace(/<[^>]+>/g, ''),
      })),
    )
    return { ok: true, error: null, data: { changes } }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }
  }
}

/** The browser's selection and focus, as `documentSelection` reads them. */
export interface SelectionNow {
  selection: Pick<Selection, 'rangeCount' | 'isCollapsed' | 'getRangeAt' | 'anchorNode'> | null
  active: Element | null
}

const TEXT_FIELD = 'input, textarea, [contenteditable="true"], [contenteditable=""]'

const inTextField = (node: Node | null | undefined): boolean => {
  const element = node && node.nodeType === 1 ? (node as Element) : node?.parentElement
  return Boolean(element?.closest(TEXT_FIELD))
}

/**
 * The words selected inside the page's editor: a string ('' when nothing in the document is
 * selected), or null while the reader types in a text field outside it — the chat's composer —
 * where their selection in the document is kept, as Word keeps its own while they type in the
 * pane (LB-553). Anywhere else outside the document (the page's margin, the pane, nothing
 * selected at all) the selection is gone, and so is the chip (LB-541: it stayed after a deselect).
 */
export function documentSelection(page: Node | null, now: SelectionNow): string | null {
  const { selection, active } = now
  const range = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null
  if (page && range && page.contains(range.commonAncestorContainer)) {
    return selection!.isCollapsed ? '' : range.toString().trim()
  }
  return inTextField(active) || inTextField(selection?.anchorNode) ? null : ''
}

function selectionIn(page: HTMLElement | null): string | null {
  if (typeof window === 'undefined') return null
  return documentSelection(page, { selection: window.getSelection(), active: document.activeElement })
}

/** The last selection made in the document: kept while the reader types in the chat. */
function lastSelectionIn(page: () => HTMLElement | null) {
  let last = ''
  const update = () => {
    const now = selectionIn(page())
    if (now !== null) last = now
  }
  if (typeof document !== 'undefined') document.addEventListener('selectionchange', update)
  return {
    read: () => {
      update()
      return last
    },
    stop: () => {
      if (typeof document !== 'undefined') document.removeEventListener('selectionchange', update)
    },
  }
}

export function webHostFrom(o: WebHostOptions): DocumentHost {
  const engine = webEngine({ callDoc: o.callDoc, changeComment: o.changeComment, doc: o.doc, me: o.me, locked: o.locked })
  const replace = webReplace(o.callDoc, o.doc, o.me)
  let lastSelection = ''
  const announced = <T,>(outcome: T): T => {
    announceWrite(o.doc.artifactId, o.doc.id)
    return outcome
  }
  return {
    kind: 'web',
    available: Boolean(o.doc.artifactId),
    // the page's own reason the version on show cannot take an edit (out for signature or signed,
    // not yet given its own doc): Apply, Undo and Accept are not drawn, as the page cannot be typed
    // into either. Every version takes an apply, older ones too (PM ruling 2 of 2026-11-09)
    writeBlocked: o.locked,
    source: () => webSource(o.doc),
    readText: () => readWebText(o.callDoc, o.doc),
    trackedChanges: () => readTrackedChanges(o.callDoc, o.doc),
    goto: webGoto(o.callDoc, o.doc, o.marker),
    onSelection: (onChange) => {
      const tell = () => {
        const words = selectionIn(o.page())
        // outside the document (the chat's composer): the reader's selection there stands
        if (words === null || words === lastSelection) return
        lastSelection = words
        onChange(words)
      }
      document.addEventListener('selectionchange', tell)
      return () => document.removeEventListener('selectionchange', tell)
    },
    // each write is told to the page, so the document's own editor shows it at once (LB-556)
    apply: async (args) => announced(await engine.apply(args)),
    // an undo is told for the doc the apply went into, which may be another version's (LB-561)
    undo: async (args) => {
      const outcome = await engine.undo(args)
      announceWrite((args.records[args.clause.id]?.web as Applied | undefined)?.artifactId || o.doc.artifactId, o.doc.id)
      return outcome
    },
    accept: async (args) => announced(await engine.accept(args)),
    undoAccept: async (args) => announced(await engine.undoAccept(args)),
    hasUndoableAccept: engine.hasUndoableAccept,
    // a wording put over the words selected on the page, as a tracked change named for the reader
    applyToSelection: async (wording: string) => {
      if (o.locked()) return false
      const selected = selectionIn(o.page()) || lastSelection
      if (!selected || !wording.trim()) return false
      const done = (await replace(selected, wording, { tracked: true })).ok
      if (done) announceWrite(o.doc.artifactId, o.doc.id)
      return done
    },
  }
}

/**
 * The request document on show as a document host. `page` is the editor's root element (the
 * page ref the request page already keeps), so `goto` marks clauses on it and the selection is
 * read from it.
 */
export function useWebHost(doc: WebDocument, options: { me: Writer; page: () => HTMLElement | null; locked: string | null; marker: () => ClauseMarker | null }): DocumentHost {
  const { callDoc } = useDocApi()
  const { changeComment } = useChangeComment()
  // read through refs, so the host stays the same object while the reader and the lock settle
  const latest = useRef(options)
  latest.current = options
  const { id, title, requestId, requestRowId, version, artifactId } = doc
  return useMemo(
    () =>
      webHostFrom({
        callDoc,
        changeComment: changeComment as ChangeComment,
        doc: { id, title, requestId, requestRowId, version, artifactId },
        me: () => latest.current.me,
        page: () => latest.current.page(),
        locked: () => latest.current.locked,
        marker: () => latest.current.marker(),
      }),
    // the lock is read through `latest` on every call (writeBlocked), so it needs no new host
    [callDoc, changeComment, id, title, requestId, requestRowId, version, artifactId],
  )
}

/** What Ask Clavia's document tools read (LB-554): the document now, and the page's selection. */
export function askDocAccess(callDoc: CallDoc, doc: WebDocument, page: () => HTMLElement | null): AskDocAccess & { stop: () => void } {
  const selection = lastSelectionIn(page)
  return {
    title: () => doc.title,
    read: async () => (doc.artifactId ? readWebDoc(callDoc, doc.artifactId) : null),
    selection: selection.read,
    stop: selection.stop,
  }
}
