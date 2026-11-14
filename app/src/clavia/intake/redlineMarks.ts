// A saved comparison's paragraphs (LB-194). `Legal Document | Compare` stores each one as
// `{ t, v }`, with `v` holding the struck and new words as `<del>…</del>` and `<ins>…</ins>`.
//
// `v` is tenant content, so it is never put on the page as markup. Only those two marks are
// read; every other tag is dropped and every entity is decoded, and the pane draws the result
// as text inside its own <del> and <ins>.

import { tcAuthor, type TcAuthor } from '@/data/liveDocMd'

export type RedlineSpan = { k: 'eq' | 'del' | 'ins'; s: string }
export type RedlineRow = { t: string; spans: RedlineSpan[] }

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

function asText(html: string): string {
  return decode(html.replace(/<[^>]*>/g, ''))
}

/** Every HTML entity decoded; an unknown one stays as it is. */
function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (all, code: string) => {
      if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? all
      const n = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : all
    })
}

/** One stored paragraph's `v`, as runs of kept, struck and new words. */
export function redlineSpans(v: string): RedlineSpan[] {
  const out: RedlineSpan[] = []
  const push = (k: RedlineSpan['k'], html: string) => {
    const s = asText(html)
    if (!s) return
    const last = out[out.length - 1]
    if (last && last.k === k) last.s += s
    else out.push({ k, s })
  }
  const mark = /<(del|ins)(?:\s[^>]*)?>([\s\S]*?)<\/\1\s*>/gi
  let at = 0
  for (let m = mark.exec(v); m; m = mark.exec(v)) {
    push('eq', v.slice(at, m.index))
    push(m[1]!.toLowerCase() as 'del' | 'ins', m[2]!)
    at = m.index + m[0].length
  }
  push('eq', v.slice(at))
  return out
}

/** A version's stored `redline`, as rows the pane draws. Anything not shaped `{ t, v }` is skipped. */
export function redlineRows(stored: unknown): RedlineRow[] {
  if (!Array.isArray(stored)) return []
  return stored.flatMap((row) => {
    const r = row as { t?: unknown; v?: unknown }
    if (typeof r?.v !== 'string') return []
    const spans = redlineSpans(r.v)
    return spans.length ? [{ t: typeof r.t === 'string' ? r.t : 'p', spans }] : []
  })
}

const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** A saved comparison as a file Word opens (HTML saved as .doc): the struck words red and
 *  struck through, the new ones green and underlined, as the PDF draws them. Every word is
 *  escaped: the redline's text is tenant content. */
export function redlineWordFile(title: string, rows: RedlineRow[]): Blob {
  const line = (r: RedlineRow) => {
    const tag = r.t === 'h1' || r.t === 'h2' || r.t === 'h3' ? r.t : 'p'
    const body = r.spans
      .map((sp) =>
        sp.k === 'del'
          ? `<del style="color:#b3261e;text-decoration:line-through">${escHtml(sp.s)}</del>`
          : sp.k === 'ins'
            ? `<ins style="color:#1e7a4f;text-decoration:underline">${escHtml(sp.s)}</ins>`
            : escHtml(sp.s),
      )
      .join('')
    return `<${tag}>${body}</${tag}>`
  }
  const html =
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escHtml(title)}</title>` +
    '<style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45}</style></head><body>' +
    `<h1>${escHtml(title)}</h1>${rows.map(line).join('')}</body></html>`
  return new Blob([html], { type: 'application/msword' })
}

// ── a version's stored text, with its tracked changes (2026-11-12) ─────────────────────────
// A version's stored text is the live doc's markdown, which keeps each tracked change as
// `<ins|del data-by data-name data-at data-kind>…</ins|del>` (see data/liveDocMd.ts). With no Word
// file to draw, the pane shows that text with the changes always on: "we will be keeping the
// tracking on right now always". Only those two marks and their author attributes are read; every
// other tag stays words, and React escapes it, so nothing stored can put markup on the page.

export type TrackedSpan = { k: 'eq' | 'del' | 'ins'; s: string; who?: TcAuthor }

/** One stored paragraph as runs of kept, deleted and inserted words, each change with its author. */
export function trackedSpans(v: string): TrackedSpan[] {
  const out: TrackedSpan[] = []
  const mark = /<(del|ins)(\s[^>]*)?>([\s\S]*?)<\/\1\s*>/gi
  let at = 0
  for (let m = mark.exec(v); m; m = mark.exec(v)) {
    if (m.index > at) out.push({ k: 'eq', s: v.slice(at, m.index) })
    const attrs = new Map<string, string>()
    for (const a of (m[2] ?? '').matchAll(/([a-z-]+)\s*=\s*"([^"]*)"/gi)) attrs.set(a[1]!.toLowerCase(), decode(a[2]!))
    const who = tcAuthor((n) => attrs.get(n))
    delete who.in
    const span: TrackedSpan = { k: m[1]!.toLowerCase() as 'del' | 'ins', s: m[3]! }
    if (Object.keys(who).length) span.who = who
    if (span.s) out.push(span)
    at = m.index + m[0].length
  }
  if (at < v.length) out.push({ k: 'eq', s: v.slice(at) })
  return out
}

/** The words shown on hover: what the change is, who made it (Clavia as Clavia) and when. */
export function trackedTitle(k: 'del' | 'ins', who: TcAuthor | undefined): string {
  const what = k === 'ins' ? 'Inserted' : 'Deleted'
  const name = who?.kind === 'clavia' ? 'Clavia' : who?.name
  const when = who?.at ? new Date(Number(who.at)) : undefined
  const date =
    when && !Number.isNaN(when.getTime()) && when.getTime() > 0
      ? when.toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
      : ''
  return [name ? `${what} by ${name}` : what, date].filter(Boolean).join(', ')
}
