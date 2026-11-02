// Compare: a redline between any two versions (the reference's
// intake-compare.js). The two are lined up paragraph by paragraph first (a
// clause that did not change is matched to itself, however far it moved),
// then each changed paragraph is compared word by word, so a changed number
// reads as one changed number and not a rewritten clause.
import type { DocBlock, DocVersion } from '@/clavia/data/intake'

type Op = ['eq' | 'del' | 'ins', string]
export type NumberedOp = ['eq' | 'del' | 'ins', string, number | null]
export interface Row {
  t: 'h1' | 'h2' | 'p'
  ops: NumberedOp[]
  changed?: boolean
}

export interface Comparison {
  from: { v: number; name: string }
  to: { v: number; name: string }
  changes: number
  ins: number
  del: number
  summary: { head: string; c: number; n: number; del: string; ins: string }[]
  asVersion?: boolean
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/* a version, as plain paragraphs: their marks accepted, our highlights dropped. Read as text
   (tags stripped, the few entities a block carries decoded) so it runs with no DOM, in tests too */
/* the named entities a Word paragraph carries; numeric ones are decoded by code point, and an
   unknown name is left as it was written */
const NAMED: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', sect: '\u00a7', para: '\u00b6',
  lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201c', rdquo: '\u201d', copy: '\u00a9', reg: '\u00ae', trade: '\u2122',
}
const decodeEntity = (whole: string, body: string) => {
  if (body[0] !== '#') return NAMED[body.toLowerCase()] ?? whole
  const n = body[1] === 'x' || body[1] === 'X' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10)
  return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : whole
}
const plainText = (html: string) =>
  html
    .replace(/<del\b[\s\S]*?<\/del>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, decodeEntity)
    .replace(/\s+/g, ' ')
    .trim()

function plainBlocks(v: DocVersion) {
  if (!v.blocks?.length) return null
  return v.blocks.map((b) => ({ t: (b.t === 'h1' || b.t === 'h2' ? b.t : 'p') as Row['t'], text: plainText(b.v) })).filter((b) => b.text)
}

/* longest common subsequence over two lists, as pairs of matched indexes */
function lcs<T>(a: T[], b: T[], eq = (x: T, y: T) => x === y) {
  const n = a.length
  const m = b.length
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i]![j] = eq(a[i]!, b[j]!) ? L[i + 1]![j + 1]! + 1 : Math.max(L[i + 1]![j]!, L[i]![j + 1]!)
  const out: [number, number][] = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (eq(a[i]!, b[j]!)) {
      out.push([i, j])
      i++
      j++
    } else if (L[i + 1]![j]! >= L[i]![j + 1]!) i++
    else j++
  }
  return out
}

/* two paragraphs, word by word: runs of same, gone and new */
function wordDiff(x: string, y: string): Op[] {
  const A = x.match(/\s+|[^\s]+/g) ?? []
  const B = y.match(/\s+|[^\s]+/g) ?? []
  if (A.length * B.length > 160000) return [['del', x], ['ins', y]]
  const pairs = lcs(A, B)
  const ops: Op[] = []
  const push = (k: Op[0], s: string) => {
    if (!s) return
    const last = ops[ops.length - 1]
    if (last && last[0] === k) last[1] += s
    else ops.push([k, s])
  }
  let i = 0
  let j = 0
  for (const [pi, pj] of [...pairs, [A.length, B.length] as [number, number]]) {
    push('del', A.slice(i, pi).join(''))
    push('ins', B.slice(j, pj).join(''))
    if (pi < A.length) push('eq', A[pi]!)
    i = pi + 1
    j = pj + 1
  }
  /* a phrase replaced reads as the old phrase struck, then the new one, so
     changes kept apart only by spaces are joined into one */
  type Grp = ['grp', string, string]
  const out: (Op | Grp)[] = []
  for (let n = 0; n < ops.length; n++) {
    const [k, s] = ops[n]!
    const prev = out[out.length - 1]
    const joinable = k === 'eq' && /^\s+$/.test(s) && !!prev && prev[0] !== 'eq' && !!ops[n + 1] && ops[n + 1]![0] !== 'eq'
    if (k !== 'eq' || joinable) {
      let g = prev?.[0] === 'grp' ? (prev as Grp) : null
      if (!g) {
        g = ['grp', '', '']
        out.push(g)
      }
      if (joinable) {
        if (g[1]) g[1] += s
        if (g[2]) g[2] += s
      } else if (k === 'del') g[1] += s
      else g[2] += s
    } else out.push([k, s])
  }
  /* the space after a change belongs to the text that follows it */
  return out.flatMap((o): Op[] => {
    if (o[0] !== 'grp') return [o as Op]
    const tail = ((o[2] || o[1]).match(/\s*$/) ?? [''])[0]
    return [o[1] && (['del', o[1].trimEnd()] as Op), o[1] && o[2] && (['eq', ' '] as Op), o[2] && (['ins', o[2].trimEnd()] as Op), tail && (['eq', tail] as Op)].filter(Boolean) as Op[]
  })
}

/** The comparison: one row per paragraph, matched across, with its changes. Null when either
 *  version has no text to read (a version kept only as a file). */
export function compareRows(va: DocVersion, vb: DocVersion) {
  const A = plainBlocks(va)
  const B = plainBlocks(vb)
  if (!A || !B) return null
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
  const pairs = lcs(
    A.map((x) => norm(x.text)),
    B.map((x) => norm(x.text)),
  )
  const rows: { t: Row['t']; ops: Op[] }[] = []
  let i = 0
  let j = 0
  const gap = (i1: number, j1: number) => {
    const as = A.slice(i, i1)
    const bs = B.slice(j, j1)
    const k = Math.min(as.length, bs.length)
    for (let n = 0; n < k; n++) rows.push({ t: bs[n]!.t, ops: wordDiff(as[n]!.text, bs[n]!.text) })
    for (const x of as.slice(k)) rows.push({ t: x.t, ops: [['del', x.text]] })
    for (const y of bs.slice(k)) rows.push({ t: y.t, ops: [['ins', y.text]] })
  }
  for (const [pi, pj] of [...pairs, [A.length, B.length] as [number, number]]) {
    gap(pi, pj)
    if (pi < A.length) rows.push({ t: B[pj]!.t, ops: A[pi]!.text === B[pj]!.text ? [['eq', B[pj]!.text]] : wordDiff(A[pi]!.text, B[pj]!.text) })
    i = pi + 1
    j = pj + 1
  }
  /* a change is one run of struck and new words together, numbered for stepping through */
  let n = 0
  let ins = 0
  let del = 0
  const out: Row[] = rows.map((r) => {
    let open = false
    return {
      t: r.t,
      changed: r.ops.some(([k]) => k !== 'eq'),
      ops: r.ops.map(([k, s]): NumberedOp => {
        if (k === 'eq') {
          if (s.trim()) open = false
          return [k, s, null]
        }
        if (!open) {
          n++
          open = true
        }
        if (k === 'ins') ins++
        else del++
        return [k, s, n]
      }),
    }
  })
  return { rows: out, changes: n, ins, del }
}

/* what changed, clause by clause: how many, and the first of them in a line */
function summarise(rows: Row[]) {
  const out: { head: string; c: number | null; ids: Set<number>; del: string; ins: string }[] = []
  let head: string | null = null
  const clip = (s: string, n = 70) => {
    s = s.replace(/\s+/g, ' ').trim()
    return s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : s
  }
  for (const row of rows) {
    const text = row.ops
      .filter(([k]) => k !== 'del')
      .map(([, x]) => x)
      .join('')
    if (row.t === 'h2' || row.t === 'h1') head = text.trim() || head
    if (!row.changed || row.t === 'h1') continue
    const key = row.t === 'p' ? (head ?? 'Opening') : text.trim()
    let g = out.find((x) => x.head === key)
    if (!g) {
      g = { head: key, c: null, ids: new Set(), del: '', ins: '' }
      out.push(g)
    }
    for (const [k, x, c] of row.ops) {
      if (k === 'eq' || c == null) continue
      g.ids.add(c)
      if (g.c == null) g.c = c
      if (c === g.c) {
        if (k === 'del') g.del += x
        else g.ins += x
      }
    }
  }
  return out.map((g) => ({ head: g.head, c: g.c ?? 0, n: g.ids.size, del: clip(g.del), ins: clip(g.ins) }))
}

/** The redline of `vb` against `va`, as document blocks with <del>/<ins data-c>, and what changed. */
export function compare(va: DocVersion, vaN: number, vb: DocVersion, vbN: number): { blocks: DocBlock[]; cmp: Comparison } | null {
  const res = compareRows(va, vb)
  if (!res) return null
  const html = (row: Row) =>
    row.ops.map(([k, s, c]) => (k === 'eq' ? esc(s) : k === 'del' ? `<del data-c="${c}">${esc(s)}</del>` : `<ins data-c="${c}">${esc(s)}</ins>`)).join('')
  return {
    blocks: res.rows.map((row) => ({ t: row.t, v: html(row) })),
    cmp: { from: { v: vaN, name: va.name }, to: { v: vbN, name: vb.name }, changes: res.changes, ins: res.ins, del: res.del, summary: summarise(res.rows) },
  }
}
