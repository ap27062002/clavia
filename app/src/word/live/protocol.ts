// What `Legal Document | Word Add-in` answers, read defensively (LB-535, LB-433).
//
// The automation's answer lists are `additionalProperties: true` objects, so nothing about their
// shape is promised by the contract. Each reader here keeps only entries it can act on and drops
// the rest, so a malformed entry is skipped rather than written into somebody's document. The
// shapes come from the automation's own code (6af2f21a5fccb60184f194bb v4):
//
//   changes → edits: [{ kind, blocks, wordBlocks, wordWas, after, before, markdown, paragraphs, ooxml }]
//             after / before: { blockId, text, key } or null (null: the start / the end of the document)
//             paragraphs: [{ style, align?, runs: [{ t, b?, i?, u?, mark?: 'ins' | 'del', by?, at? }] }]
//   comments → ops: [{ op: 'resolve' | 'reopen' | 'delete', id } | { op: 'reply', id, text }
//                   | { op: 'add', quote, search, occurrence, text, resolved, replies: [text] }]
//
// `skipped`, `ooxml` and `waits` are not read: the add-in writes `paragraphs` (Office.js, in
// milliseconds) rather than Word XML, which Word for the web takes 7-16 s per call behind a
// blocking dialog; a skipped edit or a waiting thread comes back on a later poll by itself.

export interface AddinRun {
  t: string
  b?: boolean
  i?: boolean
  u?: boolean
  /** the page has these words as a tracked insertion or deletion */
  mark?: 'ins' | 'del'
  by?: string
  at?: string
}

export interface AddinParagraph {
  /** Word's built-in style name: Normal, Heading1…Heading6, ListBullet, ListNumber */
  style: string
  /** Left | Centered | Right | Justified */
  align?: string
  runs: AddinRun[]
}

export interface EditAnchor {
  text: string
  /** paragraphKey of the neighbour as Word shows it */
  key: string
}

export interface AddinEdit {
  kind: 'replace' | 'insert' | 'delete'
  /** the unchanged paragraph just before the edit; null: the edit starts the document */
  after: EditAnchor | null
  /** the unchanged paragraph just after it; null: the edit ends the document */
  before: EditAnchor | null
  /** Word's words for the blocks being replaced, as Word last sent them */
  wordWas: string[]
  paragraphs: AddinParagraph[]
}

export type CommentOp =
  | { op: 'resolve' | 'reopen' | 'delete'; id: string }
  | { op: 'reply'; id: string; text: string }
  | { op: 'add'; quote: string; search: string; occurrence: number | null; text: string; resolved: boolean; replies: string[] }

const rec = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
const str = (v: unknown): string => (typeof v === 'string' ? v : '')
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])

function readAnchor(v: unknown): EditAnchor | null | undefined {
  if (v === null || v === undefined) return null
  const a = rec(v)
  const key = str(a.key)
  // a neighbour with no key cannot be found in Word: the edit is unusable
  return key ? { text: str(a.text), key } : undefined
}

function readRun(v: unknown): AddinRun | null {
  const r = rec(v)
  if (typeof r.t !== 'string' || !r.t) return null
  const run: AddinRun = { t: r.t }
  if (r.b === true) run.b = true
  if (r.i === true) run.i = true
  if (r.u === true) run.u = true
  if (r.mark === 'ins' || r.mark === 'del') {
    run.mark = r.mark
    if (str(r.by)) run.by = str(r.by)
    if (str(r.at)) run.at = str(r.at)
  }
  return run
}

function readParagraph(v: unknown): AddinParagraph | null {
  const p = rec(v)
  if (!Array.isArray(p.runs)) return null
  const out: AddinParagraph = { style: str(p.style) || 'Normal', runs: p.runs.flatMap((r) => readRun(r) ?? []) }
  if (str(p.align)) out.align = str(p.align)
  return out
}

/** The `changes` answer's edits the add-in can write, in order. */
export function readEdits(raw: unknown): AddinEdit[] {
  return list(raw).flatMap((v) => {
    const e = rec(v)
    const kind = e.kind === 'replace' || e.kind === 'insert' || e.kind === 'delete' ? e.kind : null
    const after = readAnchor(e.after)
    const before = readAnchor(e.before)
    if (!kind || after === undefined || before === undefined || !Array.isArray(e.paragraphs)) return []
    const paragraphs = e.paragraphs.flatMap((p) => readParagraph(p) ?? [])
    // an insert or replace that lost every paragraph to bad entries would turn into a delete
    if (kind !== 'delete' && !paragraphs.length) return []
    return [{ kind, after, before, wordWas: list(e.wordWas).map(str), paragraphs }]
  })
}

/** The `comments` answer's ops, any it cannot make left out. */
export function readCommentOps(raw: unknown): CommentOp[] {
  return list(raw).flatMap((v): CommentOp[] => {
    const o = rec(v)
    const id = str(o.id)
    switch (o.op) {
      case 'resolve':
      case 'reopen':
      case 'delete':
        return id ? [{ op: o.op, id }] : []
      case 'reply':
        return id && str(o.text) ? [{ op: 'reply', id, text: str(o.text) }] : []
      case 'add': {
        const search = str(o.search) || str(o.quote)
        if (!search.trim() || !str(o.text)) return []
        const occurrence = typeof o.occurrence === 'number' && Number.isInteger(o.occurrence) && o.occurrence >= 0 ? o.occurrence : null
        return [
          {
            op: 'add',
            quote: str(o.quote),
            search,
            occurrence,
            text: str(o.text),
            resolved: o.resolved === true,
            replies: list(o.replies).map(str).filter(Boolean),
          },
        ]
      }
      default:
        return []
    }
  })
}
