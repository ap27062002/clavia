// The live doc as a page you type into (LB-76): each Doc API block's markdown drawn as rich
// text, and the page read back into markdown, block by block, to work out what to save.
//
// The service keeps one markdown string per block (`GET /api/doc/<id>` → `doc.tabs[].blocks[]
// .content`). The page draws every block as the element it is — a heading, a paragraph, a list
// — carrying `data-id`, so the bold, italics, sizes and links stay on the page and anything typed
// next to them takes them on, as in a word processor (the reference's renderDoc keeps markup for
// the same reason). Images are not edited here: the reader asked for text only (2026-11-03).
//
// SAFETY. The markdown is tenant data. `mdToHtml` escapes every character it does not turn into
// one of the few tags below, and a link keeps only an http(s) or mailto address, so nothing in a
// document can put script or markup of its own on the page.

// ── markdown → page ───────────────────────────────────────────────────────

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Only a font size, a weight and a slant are kept from a style; anything else is dropped. */
export function cleanStyle(css: string): string {
  return css
    .split(';')
    .map((d) => d.split(':').map((x) => x.trim().toLowerCase()))
    .flatMap(([k, v]) => {
      if (!v) return []
      if (k === 'font-size' && /^\d+(\.\d+)?pt$/.test(v)) return [`font-size:${v}`]
      if (k === 'font-size' && /^\d+(\.\d+)?px$/.test(v)) return [`font-size:${Math.round(parseFloat(v) * 0.75 * 2) / 2}pt`]
      if (k === 'font-weight' && /^(bold|[5-9]00)$/.test(v)) return ['font-weight:700']
      if (k === 'font-style' && v === 'italic') return ['font-style:italic']
      return []
    })
    .join(';')
}

const safeHref = (url: string) => (/^(https?:|mailto:)/i.test(url.trim()) ? url.trim() : '')

/** One line of inline markdown as escaped HTML: bold, italic, strike, code, links, line breaks. */
export function inlineToHtml(md: string): string {
  // pull links and code out first, so their text is not read as bold or italic markers
  const held: string[] = []
  const hold = (html: string) => `\u0000${held.push(html) - 1}\u0000`
  // an escaped character is a character: held first, before any mark or tag is read
  let s = md
    .replace(/\\([\\`*_{}[\]()#+\-.!~<>|])/g, (_, c: string) => hold(esc(c)))
    .replace(/`([^`]+)`/g, (_, c: string) => hold(`<code>${esc(c)}</code>`))
    // the link's words stay in the line, so bold or code inside them is read with the rest
    .replace(/\[([^\]]*)\]\(([^)\s]*)\)/g, (_, t: string, u: string) => {
      const href = safeHref(u)
      return href ? `${hold(`<a href="${esc(href)}">`)}${t}${hold('</a>')}` : t
    })
    .replace(/<br\s*\/?>/gi, () => hold('<br>'))
    // the run styles this editor writes itself (`styleOf`): a size, bold, italic; nothing else
    .replace(/<span\s+style="([^"]*)">/gi, (_, css: string) => {
      const style = cleanStyle(css)
      return hold(style ? `<span style="${esc(style)}">` : '<span>')
    })
    .replace(/<\/span>/gi, () => hold('</span>'))
    .replace(/<(\/?)u>/gi, (_, close: string) => hold(`<${close}u>`))
  s = esc(s)
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a?: string, b?: string) => `<strong>${a ?? b}</strong>`)
    .replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)|(^|[^_\w])_(?!\s)(.+?)_(?!\w)/g, (_, p1?: string, a?: string, p2?: string, b?: string) =>
      `${p1 ?? p2 ?? ''}<em>${a ?? b}</em>`,
    )
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
  return s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => held[Number(i)])
}

const LIST_LINE = /^\s*([-*+]|\d+[.)])\s+/

/** Markdown's line break inside a block (a `\` or two spaces at a line's end) as a real one. */
const lineBreaks = (s: string) => s.replace(/(\\|  )(?=<br>|$)/g, '').replace(/(\\|  )\n\s*/g, '<br>')

/** One block's markdown as one page element, `data-id` on it. A table is shown, not edited. */
export function blockToHtml(id: string, md: string): string {
  const attr = `data-id="${esc(id)}"`
  // a trailing `\` is markdown's line break at the end of a block: nothing to draw
  const text = md.replace(/\r\n/g, '\n').trim().replace(/\\+$/, '').trimEnd()
  // what the page cannot hold without changing it — an image, a list inside a list — is shown,
  // not edited, so opening and typing elsewhere never rewrites it
  if (/!\[[^\]]*\]\(/.test(text) || text.split('\n').some((l) => /^\s{2,}([-*+]|\d+[.)])\s/.test(l))) {
    return `<div ${attr} contenteditable="false" class="rqp-live-fixed" title="Shown as it is; open it in Word to change it.">${esc(text)}</div>`
  }
  const h = /^(#{1,6})\s+([\s\S]*)$/.exec(text)
  if (h) {
    const level = Math.min(h[1].length + 1, 6) // the page's own title is the h1
    return `<h${level} ${attr}>${inlineToHtml(h[2].replace(/\n/g, ' '))}</h${level}>`
  }
  const lines = text.split('\n')
  // a list whose item runs on to a further line (a line break inside a Word list item) is still a list
  if (lines.length && LIST_LINE.test(lines[0]) && lines.every((l) => LIST_LINE.test(l) || /^\s+\S/.test(l))) {
    const items: string[] = []
    for (const l of lines) {
      if (LIST_LINE.test(l)) items.push(l.replace(LIST_LINE, ''))
      else items[items.length - 1] += `<br>${l.trim()}`
    }
    const tag = /^\s*\d/.test(lines[0]) ? 'ol' : 'ul'
    return `<${tag} ${attr}>${items.map((i) => `<li>${inlineToHtml(lineBreaks(i))}</li>`).join('')}</${tag}>`
  }
  if (lines.length > 1 && lines.every((l) => l.trim().startsWith('|'))) {
    return `<div ${attr} contenteditable="false" class="rqp-live-fixed" title="Tables are not edited here yet.">${esc(text)}</div>`
  }
  if (lines.every((l) => l.startsWith('>'))) {
    return `<blockquote ${attr}>${inlineToHtml(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</blockquote>`
  }
  return `<p ${attr}>${inlineToHtml(lineBreaks(lines.join('\n')).replace(/\n/g, ' ')) || '<br>'}</p>`
}

// ── page → markdown ───────────────────────────────────────────────────────

/** The few things this reads off a DOM node, so the conversion can be tested without a browser. */
export interface MiniNode {
  nodeType: number
  nodeName: string
  textContent: string | null
  childNodes: ArrayLike<MiniNode>
  getAttribute?: (name: string) => string | null
}

const TEXT = 3
const ELEMENT = 1

/** Characters that would read as markdown in typed words are escaped, so words stay words. */
const escMd = (s: string) => s.replace(/ /g, ' ').replace(/([\\`*_[\]~<])/g, '\\$1')

const kids = (n: MiniNode) => Array.from(n.childNodes)

/** Markers hug the words: spaces go outside them. */
function wrapKeep(inner: string, m: string): string {
  const core = inner.trim()
  if (!core) return inner
  return `${/^\s*/.exec(inner)?.[0] ?? ''}${m}${core}${m}${/\s*$/.exec(inner)?.[0] ?? ''}`
}

/** The inline content of one element as markdown. */
export function inlineToMd(n: MiniNode): string {
  return kids(n)
    .map((c) => {
      if (c.nodeType === TEXT) return escMd(c.textContent ?? '')
      if (c.nodeType !== ELEMENT) return ''
      const inner = inlineToMd(c)
      // markers hug the words: `* italic*` is not italic in markdown, so spaces go outside them
      const wrap = (m: string) => {
        const core = inner.trim()
        if (!core) return inner
        const lead = /^\s*/.exec(inner)?.[0] ?? ''
        const trail = /\s*$/.exec(inner)?.[0] ?? ''
        return `${lead}${m}${core}${m}${trail}`
      }
      switch (c.nodeName) {
        case 'B':
        case 'STRONG':
          return wrap('**')
        case 'I':
        case 'EM':
          // `_` for italic: `*a***b**` (italic then bold) cannot be read back, `_a_**b**` can
          return wrap('_')
        case 'S':
        case 'STRIKE':
        case 'DEL':
          return wrap('~~')
        case 'CODE':
          return (c.textContent ?? '') ? `\`${c.textContent}\`` : ''
        case 'A': {
          const href = safeHref(c.getAttribute?.('href') ?? '')
          return href ? `[${inner}](${href})` : inner
        }
        case 'U':
          return inner.trim() ? `<u>${inner}</u>` : inner
        case 'SPAN':
        case 'FONT': {
          // a run's own size (from the Word file, or kept from an earlier save) goes back as a span;
          // the browser's bold or italic spans become markdown
          const css = (c.getAttribute?.('style') ?? '').toLowerCase()
          // the browser writes a size in px (select all, then type): kept as pt, as Word has it
          const pt = /font-size:\s*(\d+(?:\.\d+)?)pt/.exec(css)?.[1]
          const px = /font-size:\s*(\d+(?:\.\d+)?)px/.exec(css)?.[1]
          const size = pt ?? (px ? String(Math.round(Number(px) * 0.75 * 2) / 2) : undefined)
          let out = inner
          if (/font-weight:\s*(bold|[6-9]00)/.test(css) && out.trim()) out = wrapKeep(out, '**')
          if (/font-style:\s*italic/.test(css) && out.trim()) out = wrapKeep(out, '_')
          return size && out.trim() ? `<span style="font-size:${size}pt">${out}</span>` : out
        }
        case 'BR':
          return '<br>'
        default:
          // a span the browser added, an underline the toolbar does not offer: keep the words
          return inner
      }
    })
    .join('')
    .replace(/(<br>)+$/, '')
}

const BLOCK = /^(P|DIV|UL|OL|H[1-6]|BLOCKQUOTE)$/

/** One top-level page element as one block's markdown ('' for an empty one). */
export function elementToMd(n: MiniNode): string {
  if (n.nodeType === TEXT) return escMd(n.textContent ?? '').trim()
  const name = n.nodeName
  // The browser's list and style commands can leave a block inside a paragraph (`<p><ul>…`).
  // Each block inside is read as its own paragraph, and the words between them as another.
  if (name !== 'UL' && name !== 'OL' && kids(n).some((c) => c.nodeType === ELEMENT && BLOCK.test(c.nodeName))) {
    const parts: string[] = []
    let inline: MiniNode[] = []
    const flush = () => {
      if (inline.length) parts.push(elementToMd({ ...n, childNodes: inline }))
      inline = []
    }
    for (const c of kids(n)) {
      if (c.nodeType === ELEMENT && BLOCK.test(c.nodeName)) {
        flush()
        parts.push(elementToMd(c))
      } else inline.push(c)
    }
    flush()
    return parts.filter(Boolean).join('\n\n')
  }
  const h = /^H([1-6])$/.exec(name)
  if (h) {
    const words = inlineToMd(n).trim()
    return words ? `${'#'.repeat(Math.max(Number(h[1]) - 1, 1))} ${words}` : ''
  }
  if (name === 'UL' || name === 'OL') {
    return kids(n)
      .filter((li) => li.nodeName === 'LI')
      .map((li, i) => inlineToMd(li).trim())
      .filter(Boolean)
      .map((w, i) => `${name === 'OL' ? `${i + 1}.` : '-'} ${w}`)
      .join('\n')
  }
  if (name === 'BLOCKQUOTE') {
    const words = inlineToMd(n).trim()
    return words ? `> ${words}` : ''
  }
  const words = inlineToMd(n).trim()
  // a paragraph whose first characters would read as a heading, a list or a quote stays a paragraph
  return words.replace(/^(#{1,6}\s|[-*+]\s|\d+[.)]\s|>)/, '\\$1')
}

// ── what to save ──────────────────────────────────────────────────────────

/** A block as it was read: its id, its guard, and its markdown as the page reads it back. */
export interface BaseBlock {
  id: string
  hash: string
  /** `elementToMd` of the element as first drawn: unchanged blocks then never look changed */
  md: string
}

/** One top-level page element, in page order: the block it came from (if any) and its markdown. */
export interface PageEl {
  id?: string
  md: string
}

/** The run of page elements that now stands where one block stood. */
export interface Run {
  id: string
  /** indexes into the page elements, in order */
  els: number[]
}

/**
 * Groups the page into runs, one per block it came from. Pressing Enter copies the element,
 * `data-id` and all, or makes one with none: either way the new paragraph joins the run of the
 * block it was split from. Elements above the first known block join the first run.
 */
export function runsOf(page: PageEl[], known: Set<string>): Run[] {
  const runs: Run[] = []
  const seen = new Set<string>()
  const before: number[] = []
  page.forEach((el, i) => {
    const id = el.id && known.has(el.id) && !seen.has(el.id) ? el.id : undefined
    if (id) {
      seen.add(id)
      runs.push({ id, els: [i] })
    } else if (runs.length) runs[runs.length - 1].els.push(i)
    else before.push(i)
  })
  if (before.length && runs.length) runs[0].els.unshift(...before)
  return runs
}

export type DocOp =
  | { op: 'replace'; target: { kind: 'blocks'; ids: string[] }; with: { kind: 'markdown'; content: string }; ifRev: number; ifHash: string }
  | { op: 'delete'; target: { kind: 'blocks'; ids: string[] }; ifRev: number; ifHash: string }
  | { op: 'insert'; at: 'end'; with: { kind: 'markdown'; content: string }; ifRev: number }

export interface SavePlan {
  body: { readRevision: number; ops: DocOp[] }
  /** for each op, in order: the block it was for and the page elements whose words it sent */
  sent: { id?: string; els: number[]; mds: string[] }[]
}

/**
 * Every changed block as one guarded op: a block whose run now reads differently is replaced
 * with the run (several paragraphs when Enter split it), a block with nothing left is deleted,
 * and a page that started empty has its words added at the end.
 */
export function planSave(revision: number, base: BaseBlock[], page: PageEl[]): SavePlan {
  const byId = new Map(base.map((b) => [b.id, b]))
  let runs = runsOf(page, new Set(byId.keys()))
  // No element still names a block (all of it selected and typed over, say): the page's words
  // go onto the first block, and the rest are removed — never every block removed with the
  // words typed in their place dropped.
  if (!runs.length && base.length && page.some((p) => p.md.trim())) runs = [{ id: base[0].id, els: page.map((_, i) => i) }]
  const runOf = new Map(runs.map((r) => [r.id, r]))
  const ops: DocOp[] = []
  const sent: SavePlan['sent'] = []
  for (const b of base) {
    const run = runOf.get(b.id)
    const els = (run?.els ?? []).filter((i) => page[i].md.trim())
    const mds = els.map((i) => page[i].md)
    const md = mds.join('\n\n')
    if (!md) {
      // a block that was already empty on the page (a spacer line from Word) is left alone:
      // only a block whose words the reader removed is deleted
      if (!b.md) continue
      ops.push({ op: 'delete', target: { kind: 'blocks', ids: [b.id] }, ifRev: revision, ifHash: b.hash })
      sent.push({ id: b.id, els: [], mds: [] })
    } else if (md !== b.md) {
      ops.push({ op: 'replace', target: { kind: 'blocks', ids: [b.id] }, with: { kind: 'markdown', content: md }, ifRev: revision, ifHash: b.hash })
      sent.push({ id: b.id, els, mds })
    }
  }
  if (!base.length) {
    const els = page.map((_, i) => i).filter((i) => page[i].md.trim())
    if (els.length) {
      const mds = els.map((i) => page[i].md)
      ops.push({ op: 'insert', at: 'end', with: { kind: 'markdown', content: mds.join('\n\n') }, ifRev: revision })
      sent.push({ els, mds })
    }
  }
  return { body: { readRevision: revision, ops }, sent }
}

/** The ids the service gave the blocks one op wrote: `replaced[<old id>]`, else `newIds`. */
export function idsWritten(result: unknown, oldId?: string): string[] {
  const r = (result ?? {}) as { newIds?: unknown; replaced?: Record<string, unknown> }
  const fromReplaced = oldId && r.replaced ? r.replaced[oldId] : undefined
  const ids = Array.isArray(fromReplaced) ? fromReplaced : Array.isArray(r.newIds) ? r.newIds : []
  return ids.filter((x): x is string => typeof x === 'string')
}

/** The full doc's blocks, in order, as `{ id, md }` (`GET /api/doc/<id>`). */
export function readFullDoc(body: unknown): { id: string; md: string }[] | null {
  const doc = (body as { doc?: { tabs?: { blocks?: unknown[] }[] } } | null)?.doc
  if (!doc || !Array.isArray(doc.tabs)) return null
  return doc.tabs.flatMap((t) =>
    (Array.isArray(t.blocks) ? t.blocks : []).flatMap((raw) => {
      const b = (raw ?? {}) as { id?: unknown; content?: unknown }
      return typeof b.id === 'string' ? [{ id: b.id, md: typeof b.content === 'string' ? b.content : '' }] : []
    }),
  )
}

// ── the Word file's own look ──────────────────────────────────────────────

/** One run of a Word paragraph as drawn: its words and how they look. */
export interface DocxRun {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strike?: boolean
  /** points, as the Word file draws the run */
  size?: number
}

/** A Word paragraph's runs as page markup the editor can type into: same words, same look. */
export function runsToHtml(runs: DocxRun[]): string {
  const merged: DocxRun[] = []
  for (const r of runs) {
    const last = merged[merged.length - 1]
    if (last && last.bold === r.bold && last.italic === r.italic && last.underline === r.underline && last.strike === r.strike && last.size === r.size)
      last.text += r.text
    else merged.push({ ...r })
  }
  return merged
    .map((r) => {
      let h = esc(r.text)
      if (r.strike) h = `<s>${h}</s>`
      if (r.underline) h = `<u>${h}</u>`
      if (r.italic) h = `<em>${h}</em>`
      if (r.bold) h = `<strong>${h}</strong>`
      if (r.size) h = `<span style="font-size:${r.size}pt">${h}</span>`
      return h
    })
    .join('')
}

/** Words compared the way two drawings of one paragraph agree: case kept, spaces folded. */
export const sameWords = (a: string, b: string) => a.replace(/\s+/g, ' ').trim() === b.replace(/\s+/g, ' ').trim()

/** How alike two lines of words are, 0 to 1 (letter pairs in common), for a line edited since. */
export function likeness(a: string, b: string): number {
  const pairs = (s: string) => {
    const w = s.replace(/\s+/g, ' ').trim().toLowerCase()
    const out: string[] = []
    for (let i = 0; i < w.length - 1; i++) out.push(w.slice(i, i + 2))
    return out
  }
  const x = pairs(a)
  const y = pairs(b)
  if (!x.length || !y.length) return a.trim() === b.trim() ? 1 : 0
  const left = [...y]
  let hit = 0
  for (const p of x) {
    const i = left.indexOf(p)
    if (i >= 0) {
      hit++
      left.splice(i, 1)
    }
  }
  return (2 * hit) / (x.length + y.length)
}

/** The size most of a line's words are in. */
export function mainSize(runs: DocxRun[]): number | undefined {
  const by = new Map<number, number>()
  for (const r of runs) if (r.size && r.text.trim()) by.set(r.size, (by.get(r.size) ?? 0) + r.text.trim().length)
  return [...by.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
}

/** A block drawn from its markdown, its words set in `size` points (the look of the line it came from). */
export function blockToHtmlSized(id: string, md: string, size?: number): string {
  const html = blockToHtml(id, md)
  if (!size) return html
  const m = /^(<(p|h[1-6]|blockquote) [^>]*>)([\s\S]*)(<\/\2>)$/.exec(html)
  return m ? `${m[1]}<span style="font-size:${size}pt">${m[3]}</span>${m[4]}` : html
}
