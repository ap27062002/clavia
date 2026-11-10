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
//
// TRACKED CHANGES, HIGHLIGHT, ALIGNMENT AND INDENT (LB-76, step 1). These live in the block's
// markdown as a few exact pieces of raw HTML this file writes and reads back, nothing looser:
//   <ins data-by="<digits>" data-name="<escaped>" data-at="<digits>" data-kind="person|clavia">…</ins>
//   <del …the same…>…</del>, <mark>…</mark>,
//   <p style="text-align:center;margin-left:36px;text-indent:-24px">…</p> (paragraphs only: a heading stays
//   `## words`, so the Doc API's outline still reads it as a heading).
// Any other attribute, tag or style value is not one of these, so it is escaped as words.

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

/**
 * A block's own look, from its style: an alignment (centre, right or justified; left is the
 * default and is dropped) and an indent in whole px. Anything else is dropped, so the order and
 * spelling are always the same and an untouched block never reads as changed.
 */
export function blockStyle(css: string): string {
  let align = ''
  let indent = 0
  let first = 0
  for (const d of css.split(';')) {
    const i = d.indexOf(':')
    if (i < 0) continue
    const k = d.slice(0, i).trim().toLowerCase()
    const v = d
      .slice(i + 1)
      .trim()
      .toLowerCase()
    if (k === 'text-align' && /^(center|right|justify)$/.test(v)) align = v
    if (k === 'text-align' && /^(left|start)$/.test(v)) align = ''
    // the browser's indent is a margin; a pasted one can be a padding, or in points
    const px = /^(\d+(?:\.\d+)?)(px|pt)$/.exec(v)
    if ((k === 'margin-left' || k === 'padding-left') && px) indent = Math.min(480, Math.round(parseFloat(px[1]) * (px[2] === 'pt' ? 4 / 3 : 1)))
    // a first line set in (Word's "first line") or out (Word's "hanging"), as the file has it
    const signed = /^(-?)(\d+(?:\.\d+)?)(px|pt)$/.exec(v)
    if (k === 'text-indent' && signed) first = (signed[1] ? -1 : 1) * Math.min(480, Math.round(parseFloat(signed[2]) * (signed[3] === 'pt' ? 4 / 3 : 1)))
  }
  // a first line hung out never starts left of the page's own edge
  first = Math.max(first, -indent)
  return [align && `text-align:${align}`, indent > 0 && `margin-left:${indent}px`, first !== 0 && `text-indent:${first}px`].filter(Boolean).join(';')
}

/** Who made a tracked change and when, as kept on its mark: only these four, each checked. */
export interface TcAuthor {
  /** the platform user id (digits) */
  by?: string
  name?: string
  /** epoch ms */
  at?: string
  /** a person's edit, or Clavia's (the agent) */
  kind?: 'person' | 'clavia'
  /**
   * A person's deletion of words inside one of Clavia's insertions: that insertion's `at`
   * (digits). Rejecting Clavia's change takes these words with it.
   */
  in?: string
}

const unEsc = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#92;/g, '\\')
    .replace(/&#96;/g, '`')
    .replace(/&amp;/g, '&')

/** A change's author as read off its attributes; a value that is not the right shape is dropped. */
export function tcAuthor(get: (name: string) => string | null | undefined): TcAuthor {
  const out: TcAuthor = {}
  const by = (get('data-by') ?? '').trim()
  const at = (get('data-at') ?? '').trim()
  const kind = (get('data-kind') ?? '').trim()
  // no control characters, and a name is a name: kept short
  const name = (get('data-name') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, 120)
  if (/^\d{1,20}$/.test(by)) out.by = by
  if (name) out.name = name
  if (/^\d{1,15}$/.test(at)) out.at = at
  if (kind === 'person' || kind === 'clavia') out.kind = kind
  const inside = (get('data-in') ?? '').trim()
  if (/^\d{1,15}$/.test(inside)) out.in = inside
  return out
}

/**
 * The author as attributes, escaped. In markdown a backslash is written `&#92;` too, so the
 * markdown reader never takes one in a name for an escape.
 */
export function tcAttrs(a: TcAuthor): string {
  // and a backtick as `&#96;`, as code spans are read before marks
  const v = (x: string) => esc(x).replace(/\\/g, '&#92;').replace(/`/g, '&#96;')
  return [
    a.by && ` data-by="${a.by}"`,
    a.name && ` data-name="${v(a.name)}"`,
    a.at && ` data-at="${a.at}"`,
    a.kind && ` data-kind="${a.kind}"`,
    a.in && ` data-in="${a.in}"`,
  ]
    .filter(Boolean)
    .join('')
}

/** The opening tag of a tracked change as markdown writes it (`attrs` as written, still escaped). */
const TC_OPEN = /<(ins|del)((?:\s+data-(?:by|name|at|kind|in)="[^"<>]*")*)\s*>/gi

const tcOpenHtml = (tag: string, attrs: string) => {
  const found = new Map<string, string>()
  for (const m of attrs.matchAll(/data-(by|name|at|kind|in)="([^"]*)"/g)) found.set(`data-${m[1]}`, unEsc(m[2]))
  return `<${tag.toLowerCase()} class="tc"${tcAttrs(tcAuthor((k) => found.get(k)))}>`
}

const safeHref = (url: string) => (/^(https?:|mailto:)/i.test(url.trim()) ? url.trim() : '')

/** One line of inline markdown as escaped HTML: bold, italic, strike, code, links, line breaks. */
export function inlineToHtml(md: string): string {
  // pull links and code out first, so their text is not read as bold or italic markers
  const held: string[] = []
  const hold = (html: string) => `\u0000${held.push(html) - 1}\u0000`
  // an escaped character is a character: held first, before any mark or tag is read.
  // The held markup is marked with NUL, so a NUL in the document itself is dropped first.
  // Code is held next, so nothing inside a code span is read as a mark.
  let s = md
    .replace(/\u0000/g, '')
    .replace(/\\([\\`*_{}[\]()#+\-.!~<>|])/g, (_, c: string) => hold(esc(c)))
    .replace(/`([^`]+)`/g, (_, c: string) => hold(`<code>${esc(c)}</code>`))
    // a tracked change, before anything else reads its attributes as words or marks
    .replace(TC_OPEN, (_, tag: string, attrs: string) => hold(tcOpenHtml(tag, attrs)))
    .replace(/<\/(ins|del)>/gi, (_, tag: string) => hold(`</${tag.toLowerCase()}>`))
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
    .replace(/<(\/?)mark>/gi, (_, close: string) => hold(`<${close}mark>`))
  s = esc(s)
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, (_, a?: string, b?: string) => `<strong>${a ?? b}</strong>`)
    .replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)|(^|[^_\w])_(?!\s)(.+?)_(?!\w)/g, (_, p1?: string, a?: string, p2?: string, b?: string) =>
      `${p1 ?? p2 ?? ''}<em>${a ?? b}</em>`,
    )
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
  return balance(s.replace(/\u0000(\d+)\u0000/g, (_, i: string) => held[Number(i)] ?? ''))
}

/**
 * Every tag opened in a block is closed in it, and a close with no open is dropped. Stored
 * markdown can hold a `<u>` or `<mark>` with no end (typed elsewhere, cut short); drawn as it
 * is, the browser would carry it on into every block after. A close that crosses another
 * (`<u><em></u></em>`) closes the inner one and opens it again after.
 */
export function balance(html: string): string {
  const open: { name: string; tag: string }[] = []
  const out = html.replace(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi, (tag: string, close: string, raw: string) => {
    const name = raw.toLowerCase()
    if (name === 'br') return tag
    if (!close) {
      open.push({ name, tag })
      return tag
    }
    const at = open.map((o) => o.name).lastIndexOf(name)
    if (at < 0) return ''
    const above = open.splice(at).slice(1)
    // the tags opened inside the one closing are opened again after it
    open.push(...above)
    return (
      [...above]
        .reverse()
        .map((o) => `</${o.name}>`)
        .join('') +
      `</${name}>` +
      above.map((o) => o.tag).join('')
    )
  })
  return (
    out +
    [...open]
      .reverse()
      .map((o) => `</${o.name}>`)
      .join('')
  )
}

const LIST_LINE = /^\s*([-*+]|\d+[.)])\s+/

/** Markdown's line break inside a block (a `\` or two spaces at a line's end) as a real one. */
const lineBreaks = (s: string) => s.replace(/(\\|  )(?=<br>|$)/g, '').replace(/(\\|  )\n\s*/g, '<br>')

/**
 * A block shown and not edited keeps its markdown on the page (`data-md`), so reading the page
 * back gives the block exactly as it was stored, whatever it is drawn as.
 */
const fixedAttr = (md: string) => `contenteditable="false" class="rqp-live-fixed" data-md="${esc(md)}"`

/** A cell row of a markdown table, `| a | b |`, as its cells (an escaped `\|` stays in its cell). */
const tableCells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim())

/** A markdown table drawn as a table (LB-506): its header row, then its rows, each cell's words escaped. */
function tableToHtml(lines: string[]): string {
  const rows = lines.map(tableCells)
  // the `| --- | :---: |` line under the header says where the header ends
  const rule = rows.findIndex((r) => r.length > 0 && r.every((c) => /^:?-{1,}:?$/.test(c)))
  const head = rule > 0 ? rows.slice(0, rule) : []
  const body = rule >= 0 ? rows.slice(rule + 1) : rows
  const row = (r: string[], cell: 'th' | 'td') => `<tr>${r.map((c) => `<${cell}>${inlineToHtml(c)}</${cell}>`).join('')}</tr>`
  return `<table>${head.length ? `<thead>${head.map((r) => row(r, 'th')).join('')}</thead>` : ''}<tbody>${body.map((r) => row(r, 'td')).join('')}</tbody></table>`
}

/** One block's markdown as one page element, `data-id` on it. A table is shown, not edited. */
export function blockToHtml(id: string, md: string): string {
  const attr = `data-id="${esc(id)}"`
  // a trailing `\` is markdown's line break at the end of a block: nothing to draw
  const text = md.replace(/\r\n/g, '\n').trim().replace(/\\+$/, '').trimEnd()
  // a blank line saved by this editor (`BLANK_PARAGRAPH`) is an empty paragraph again
  if (text === BLANK_PARAGRAPH) return `<p ${attr}><br></p>`
  // what the page cannot hold without changing it — an image, a list inside a list — is shown,
  // not edited, so opening and typing elsewhere never rewrites it
  if (/!\[[^\]]*\]\(/.test(text) || text.split('\n').some((l) => /^\s{2,}([-*+]|\d+[.)])\s/.test(l))) {
    return `<div ${attr} ${fixedAttr(md)} title="Shown as it is; open it in Word to change it.">${esc(text)}</div>`
  }
  // a paragraph with its own alignment or indent (`elementToMd` writes these)
  const wrapped = /^<p style="([^"<>]*)">([\s\S]*)<\/p>$/i.exec(text)
  if (wrapped) {
    const style = blockStyle(unEsc(wrapped[1]))
    const inner = inlineToHtml(lineBreaks(wrapped[2]).replace(/\n/g, ' '))
    return `<p ${attr}${style ? ` style="${esc(style)}"` : ''}>${inner || '<br>'}</p>`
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
    // a numbered list keeps the number it starts at: clause 3 after a paragraph is not clause 1 (LB-506)
    const first = Number(/^\s*(\d+)/.exec(lines[0])?.[1] ?? 1)
    const start = tag === 'ol' && first !== 1 ? ` start="${first}"` : ''
    return `<${tag} ${attr}${start}>${items.map((i) => `<li>${inlineToHtml(lineBreaks(i))}</li>`).join('')}</${tag}>`
  }
  if (lines.length > 1 && lines.every((l) => l.trim().startsWith('|'))) {
    return `<div ${attr} ${fixedAttr(md)} title="Tables are not edited here yet.">${tableToHtml(lines)}</div>`
  }
  if (lines.every((l) => l.startsWith('>'))) {
    return `<blockquote ${attr}>${inlineToHtml(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</blockquote>`
  }
  // `\1. Term` was how a paragraph starting "1. " used to be written: the backslash is not a word
  const para = lines.join('\n').replace(/^\\(?=\d+[.)]\s)/, '')
  return `<p ${attr}>${inlineToHtml(lineBreaks(para).replace(/\n/g, ' ')) || '<br>'}</p>`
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
      const out = inlineElementToMd(c)
      // a highlight set on bold, italic, underline or strike (not a span: it keeps its own size outside)
      return c.nodeName !== 'SPAN' && c.nodeName !== 'FONT' && c.nodeName !== 'MARK' && hasHighlight(c) && out.trim() ? `<mark>${out}</mark>` : out
    })
    .join('')
    .replace(/(<br>)+$/, '')
}

/** A background colour on an element's own style, other than none or transparent: a highlight. */
function hasHighlight(c: MiniNode): boolean {
  const bg = /background(?:-color)?:\s*([^;]+)/i
    .exec(c.getAttribute?.('style') ?? '')?.[1]
    ?.trim()
    .toLowerCase()
  return !!bg && !/^(transparent|none|initial|inherit|unset|rgba\(\s*0,\s*0,\s*0,\s*0\s*\))$/.test(bg)
}

/** One inline element of a block as markdown. */
function inlineElementToMd(c: MiniNode): string {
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
    case 'INS':
    case 'DEL': {
      // a tracked change keeps its author; an empty one is gone
      const cls = ` ${c.getAttribute?.('class') ?? ''} `
      if (cls.includes(' tc ')) {
        if (!inner) return ''
        const tag = c.nodeName.toLowerCase()
        return `<${tag}${tcAttrs(tcAuthor((k) => c.getAttribute?.(k)))}>${inner}</${tag}>`
      }
      return c.nodeName === 'DEL' ? wrap('~~') : inner
    }
    case 'MARK':
      return inner.trim() ? `<mark>${inner}</mark>` : inner
    case 'S':
    case 'STRIKE':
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
      // a highlight the browser wrote as a background colour; a cleared one is transparent
      if (hasHighlight(c) && out.trim()) out = `<mark>${out}</mark>`
      return size && out.trim() ? `<span style="font-size:${size}pt">${out}</span>` : out
    }
    case 'BR':
      return '<br>'
    default:
      // a span the browser added, an underline the toolbar does not offer: keep the words
      return inner
  }
}

const BLOCK = /^(P|DIV|UL|OL|H[1-6]|BLOCKQUOTE)$/

/** One top-level page element as one block's markdown ('' for an empty one). */
export function elementToMd(n: MiniNode): string {
  if (n.nodeType === TEXT) return escMd(n.textContent ?? '').trim()
  const name = n.nodeName
  // a block shown and not edited (a table, an image) reads back as it was stored
  const kept = n.getAttribute?.('contenteditable') === 'false' ? n.getAttribute?.('data-md') : null
  if (kept != null) return kept.replace(/\r\n/g, '\n').trim()
  // An inline element straight on the page (a mark left between blocks by an edit) is a
  // paragraph holding it, read as words with their marks: never its words with the mark lost,
  // which would turn Clavia's struck words into real ones.
  if (!BLOCK.test(name) && name !== 'LI' && name !== 'TABLE') {
    const words = inlineToMd({ ...n, childNodes: [n] }).trim()
    return words.replace(/^(\d+)([.)]\s)/, '$1\\$2').replace(/^(#{1,6}\s|[-*+]\s|\d+[.)]\s|>)/, '\\$1')
  }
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
  // An alignment or indent set on a paragraph is kept with it. A heading stays `## words` (its
  // alignment is not kept): a heading written as raw HTML may no longer read as a heading in
  // the Doc API's outline, and the page's look is drawn from that outline.
  const look = /^(P|DIV)$/.test(name) ? blockStyle(n.getAttribute?.('style') ?? '') : ''
  const h = /^H([1-6])$/.exec(name)
  if (h) {
    const words = inlineToMd(n).trim()
    return words ? `${'#'.repeat(Math.max(Number(h[1]) - 1, 1))} ${words}` : ''
  }
  if (name === 'UL' || name === 'OL') {
    // a numbered list goes back from the number it starts at, never renumbered from 1
    const start = parseInt(n.getAttribute?.('start') ?? '', 10)
    const from = Number.isFinite(start) ? start : 1
    return kids(n)
      .filter((li) => li.nodeName === 'LI')
      .map((li) => inlineToMd(li).trim())
      .filter(Boolean)
      .map((w, i) => `${name === 'OL' ? `${from + i}.` : '-'} ${w}`)
      .join('\n')
  }
  if (name === 'BLOCKQUOTE') {
    const words = inlineToMd(n).trim()
    return words ? `> ${words}` : ''
  }
  const words = inlineToMd(n).trim()
  if (look && words) return `<p style="${look}">${words}</p>`
  // a paragraph whose first characters would read as a heading, a list or a quote stays a
  // paragraph: "1. Term" as `1\. Term`, the escape on the dot, which markdown reads as a dot
  return words.replace(/^(\d+)([.)]\s)/, '$1\\$2').replace(/^(#{1,6}\s|[-*+]\s|\d+[.)]\s|>)/, '\\$1')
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
 * An empty paragraph as it is saved. Markdown has no empty paragraph (blank lines between
 * blocks fold into one), so a blank line the reader made is a paragraph holding only a
 * non-breaking space, which Word shows as an empty line and the page draws as one.
 */
export const BLANK_PARAGRAPH = '&nbsp;'

/**
 * Every changed block as one guarded op: a block whose run now reads differently is replaced
 * with the run (several paragraphs when Enter split it, an empty one among them saved as a
 * blank line), a block with nothing left is deleted, and a page that started empty has its
 * words added at the end.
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
  // A run with words keeps its empty paragraphs too (Enter twice is a blank line); a run with
  // none has nothing to save. `mds` stay what the page reads ('' for a blank one), as the base.
  const kept = (els: number[]) => (els.some((i) => page[i].md.trim()) ? els : [])
  const content = (mds: string[]) => mds.map((m) => (m.trim() ? m : BLANK_PARAGRAPH)).join('\n\n')
  for (const b of base) {
    const run = runOf.get(b.id)
    const els = kept(run?.els ?? [])
    const mds = els.map((i) => page[i].md)
    const md = els.length ? content(mds) : ''
    if (!md) {
      // a block that is still on the page empty (a spacer line from Word) is left alone: only a
      // block whose words the reader removed, or whose empty line was taken off the page, is deleted
      if (!b.md && run) continue
      ops.push({ op: 'delete', target: { kind: 'blocks', ids: [b.id] }, ifRev: revision, ifHash: b.hash })
      sent.push({ id: b.id, els: [], mds: [] })
    } else if (md !== b.md) {
      ops.push({ op: 'replace', target: { kind: 'blocks', ids: [b.id] }, with: { kind: 'markdown', content: md }, ifRev: revision, ifHash: b.hash })
      sent.push({ id: b.id, els, mds })
    }
  }
  if (!base.length) {
    const els = kept(page.map((_, i) => i))
    if (els.length) {
      const mds = els.map((i) => page[i].md)
      ops.push({ op: 'insert', at: 'end', with: { kind: 'markdown', content: content(mds) }, ifRev: revision })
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

/**
 * A Word paragraph's own alignment and indents, as the browser works them out from the file
 * (LB-506), in the one form `blockStyle` keeps: '' when it is left-aligned and not indented.
 */
export function paraLook(textAlign: string, marginLeft: string, textIndent: string): string {
  return blockStyle(`text-align:${textAlign};margin-left:${marginLeft};text-indent:${textIndent}`)
}

/**
 * A block drawn with the look of the Word paragraph it came from: the style goes on its opening
 * `<p>` or heading tag. A block that already has a look of its own keeps it, and a list, table or
 * shown-only block is left as it is.
 */
export function withLook(html: string, look?: string): string {
  if (!look) return html
  return html.replace(/^<(p|h[1-6]) (data-id="[^"]*")>/, (_, tag: string, id: string) => `<${tag} ${id} style="${esc(look)}">`)
}

/** A block drawn from its markdown, its words set in `size` points (the look of the line it came from). */
export function blockToHtmlSized(id: string, md: string, size?: number): string {
  const html = blockToHtml(id, md)
  if (!size) return html
  const m = /^(<(p|h[1-6]|blockquote) [^>]*>)([\s\S]*)(<\/\2>)$/.exec(html)
  return m ? `${m[1]}<span style="font-size:${size}pt">${m[3]}</span>${m[4]}` : html
}

/**
 * The block's first words set bold, when they are the file line's bold first run (`lead`), with
 * or without the clause number Word draws before it. Anything else is left as it is.
 */
function boldLead(html: string, lead: string, num?: string): string {
  if (lead.length < 3) return html
  const m = /^(<(?:p|h[1-6])\b[^>]*>(?:<span [^>]*>)?)([\s\S]*)$/.exec(html)
  if (!m) return html
  for (const words of [num ? `${num} ${lead}` : '', lead]) {
    const at = words && esc(words)
    if (at && m[2].startsWith(at)) return `${m[1]}<strong>${at}</strong>${m[2].slice(at.length)}`
  }
  return html
}

/**
 * One block as the page draws it when it changes after the page was drawn (someone else's save,
 * a card's Apply): in the look of its line in the Word file, found anywhere in the file, as
 * `drawPage` draws it on the first draw. Without the file's lines, or with no line like it, it is
 * drawn from its markdown alone (LB-541: an applied clause came back in the editor's own look).
 */
export function drawBlock(id: string, md: string, paras: { lines: DocxLook[] }[]): string {
  const lines = paras.flatMap((p) => p.lines)
  if (!lines.length) return blockToHtml(id, md)
  const heading = /^(#{1,6})\s/.exec(md)
  const text = blockToHtml(id, md)
    .replace(/<ins\b[^>]*>[\s\S]*?<\/ins>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
  const num = leadNumber(md)
  const words = num && text.trimStart().startsWith(num) ? text.trimStart().slice(num.length) : text
  let best = -1
  let score = 0
  lines.forEach((l, i) => {
    const s = sameWords(l.text, text) || sameWords(l.text, words) ? 1 : Math.max(likeness(l.text, text), likeness(l.text, words))
    if (s > score) {
      score = s
      best = i
    }
  })
  if (best < 0 || score < 0.5) return blockToHtml(id, md)
  const kind = { type: heading ? 'heading' : 'paragraph', text: blockToHtml(id, md).replace(/<(?!\/?(ins|del)\b)[^>]*>/gi, ''), level: heading ? heading[1].length : undefined }
  return drawPage([{ id, md }], new Map([[id, kind]]), [{ lines: lines.slice(best) }])
}

/** One line of a Word paragraph as `docxRuns.ts` reads it: its words, runs and alignment. */
export interface DocxLook {
  text: string
  runs: DocxRun[]
  look?: string
}

/**
 * The clause number a block's markdown starts with — "1.", "1.1", "(a)", "a)", "(iv)", "A." —
 * as written, past a heading's `#`, an escape and the marks around the first words; undefined
 * when it starts with none. Word draws such a number itself, so the file's line does not hold
 * it, while the live doc's markdown does (LB-506).
 */
export function leadNumber(md: string): string | undefined {
  let s = md.replace(/^\s*#{1,6}\s+/, '')
  for (let prev = ''; prev !== s; ) {
    prev = s
    s = s.replace(/^\s*(<span[^>]*>|<u>|\*\*|__|_|\*)/i, '')
  }
  s = s.replace(/^(\d+(?:\.\d+)*)\\(?=[.)])/, '$1')
  // the number may carry marks of its own before the words: "**1.** Title", "<u>1.</u> Title"
  return /^(\d+(?:\.\d+)+\.?|\d+[.)]|\((?:\d+|[a-zA-Z]|[ivxlcIVXLC]{1,6})\)|(?:[a-zA-Z]|[ivxlcIVXLC]{1,6})[.)])(?=(?:\*\*|__|\*|_|<\/u>|<\/span>)*[\s\u00a0])/.exec(s)?.[1]
}

/**
 * A heading drawn in the file's look: its runs (or its saved sizes and bold) decide how it
 * looks, so the page's heading style — every word bold, large, widely spaced — is set aside
 * (`data-file-look`, clavia.css). It stays a heading tag: the outline and the save read it so.
 */
const fileLook = (html: string, bold = false) => html.replace(/^<(h[1-6]) ([^>]*)>/, `<$1 $2 data-file-look${bold ? '="bold"' : ''}>`)

/**
 * The page's markup, in the Word file's look. Each block is matched, in order, to a line of the
 * file (Word keeps lines inside one paragraph; the live doc keeps each as a block):
 * - a block already saved with sizes is drawn from its own markdown;
 * - a block with the same words as a line is drawn from that line's runs, with the clause
 *   number its markdown starts with when the file's line lacks it (Word draws it itself);
 * - a block edited since (its words mostly the line's) is drawn from its markdown, in that
 *   line's size, so "Empxdty" still looks like the bold line "Empty" it was;
 * - anything else is drawn from its markdown.
 * A matched block also takes its line's alignment and indents, and a matched heading drawn with
 * the file's own runs or sizes keeps the file's weight and size, not the heading's (LB-506).
 */
export function drawPage(blocks: { id: string; md: string }[], kinds: Map<string, { type: string; text: string; level?: number }>, paras: { lines: DocxLook[] }[]): string {
  const lines = paras.flatMap((p) => p.lines)
  let at = 0
  return blocks
    .map((b) => {
      const k = kinds.get(b.id)
      const typed = !!k && (k.type === 'paragraph' || k.type === 'heading') && !!k.text.trim()
      if (!typed) return blockToHtml(b.id, b.md)
      // saved with its sizes since an edit: drawn from its own markdown, but still matched to its
      // line, for the line's alignment and indents (LB-506)
      const sized = /font-size:/i.test(b.md)
      // links, code and underline live only in the doc's markdown: keep them, in the file's size
      // so do tracked changes, highlights, and a block's own alignment or indent
      const ownLook = /^<(p|h[2-6]) style=/i.test(b.md)
      const ownMarks = ownLook || /\]\(|`|<u>|~~|<ins|<del|<mark>/i.test(b.md)
      // Word draws its own clause numbers, so the file's line may lack the "(a)" the outline's
      // words start with, and the outline's words may lack the "1." the line has: the line is
      // the block's when the words agree, number or not (LB-506)
      // the outline's words may still carry their tags (a span with sizes, a tracked change):
      // matched by the words alone (LB-506)
      // a tracked change is matched by the words the file had: what it added is not in the file's
      // line, what it struck still is, so an applied suggestion keeps its line's look (LB-541)
      const plain = k.text
        .replace(/<ins\b[^>]*>[\s\S]*?<\/ins>/gi, '')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
      // a heading may be numbered with a bare number, "1 Definitions", which a paragraph's
      // "30 days" must not be taken for
      const num = leadNumber(b.md) ?? (k.type === 'heading' ? /^\s*(\d+(?:\.\d+)*)\s+(?=\p{L})/u.exec(plain)?.[1] : undefined)
      const kt = plain.trimStart()
      const bare = num && kt.startsWith(num) ? kt.slice(num.length) : kt
      let best = -1
      let score = 0
      for (let i = at; i < Math.min(lines.length, at + 12); i++) {
        const w = lines[i].text
        const s = sameWords(w, plain) || sameWords(w, bare) || (!!num && sameWords(w, `${num} ${bare}`)) ? 1 : likeness(w, plain)
        if (s > score) {
          score = s
          best = i
        }
        if (s === 1) break
      }
      if (best < 0 || score < 0.5) return blockToHtml(b.id, b.md)
      // a block rewritten since may now look more like a later line than its own: it claims a
      // line only when that is the next one or a close match, or every block after it would lose
      // its line, and an edit would then save the wrong line's alignment (LB-506)
      if (sized && best !== at && score < 0.8) return blockToHtml(b.id, b.md)
      at = best + 1
      const id = esc(b.id)
      // the line's alignment and indents too (LB-506), unless the block has its own: read back
      // as the block's markdown, they are saved only once its words change, as its sizes are
      const look = ownLook ? undefined : lines[best].look
      if (sized) return fileLook(withLook(blockToHtml(b.id, b.md), look))
      if (score === 1 && !ownMarks) {
        const tag = k.type === 'heading' ? `h${Math.min((k.level ?? 1) + 1, 6)}` : 'p'
        let runs = lines[best].runs
        // the number the file's line lacks comes from the markdown, in the look of the words it
        // stands before, as Word draws it (LB-506)
        if (num && runs.length && !lines[best].text.trimStart().startsWith(num)) runs = [{ ...runs[0], text: `${num} ` }, ...runs]
        return fileLook(withLook(`<${tag} data-id="${id}">${runsToHtml(runs)}</${tag}>`, look))
      }
      // drawn from its markdown (a link, an underline, a tracked change): in the file's look too;
      // a line bold throughout in the file (a title) stays bold, which the markdown does not say
      // because a heading is drawn bold (LB-506)
      const sizedHtml = withLook(blockToHtmlSized(b.id, b.md, mainSize(lines[best].runs)), look)
      const titleLine = lines[best].runs.every((r) => r.bold || !r.text.trim())
      // a clause whose title the file sets bold ("7. No Inducement or Commitment") keeps it bold
      // when it is drawn from its markdown, as after an applied suggestion (LB-541)
      const lead = lines[best].runs[0]
      const titled = !titleLine && lead?.bold ? boldLead(sizedHtml, lead.text.trim(), num) : sizedHtml
      return fileLook(titled, titleLine)
    })
    .join('')
}
