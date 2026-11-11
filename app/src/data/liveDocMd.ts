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

/**
 * A list item that starts with its own clause number ("1.", "1.1.", "2.2 The", "b)", "(iv)", or a
 * list marker of its own) — never a word that only looks like one ("v. Smith", "2.5 hours"): the upload keeps Word's number in the words of a `- ` item, so the page
 * draws no bullet before it, as Word draws none (2026-11-11).
 */
const OWN_NUMBER =
  /^(?:\*\*|__)?\\?(?:\d+(?:\.\d+)*[.)](?=\s|\*\*|$)|\d+(?:\.\d+)+(?=\s+(?:\*\*)?\p{Lu})|\((?:\d+|[a-zA-Z]|(?:x{0,2}(?:ix|iv|v?i{1,3}|v)|x{1,2}|X{0,2}(?:IX|IV|V?I{1,3}|V)|X{1,2}))\)(?=\s)|(?:[a-zA-Z]|(?:x{0,2}(?:ix|iv|v?i{1,3}|v)|x{1,2}|X{0,2}(?:IX|IV|V?I{1,3}|V)|X{1,2}))\)(?=\s)|[-*+](?=\s))/u

/**
 * A list with lists inside it, drawn as nested lists (2026-11-11), in a block that is shown and not
 * edited; undefined when the block is not a list throughout. Every item's words are escaped.
 */
function nestedListHtml(lines: string[]): string | undefined {
  const open: { indent: number; tag: string }[] = []
  let html = ''
  for (const l of lines) {
    const m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(l)
    if (!m) {
      if (!open.length || !l.trim()) return undefined
      html += `<br>${inlineToHtml(l.trim())}`
      continue
    }
    const indent = m[1].length
    const tag = /\d/.test(m[2]) ? 'ol' : 'ul'
    while (open.length && indent < open[open.length - 1].indent) html += `</li></${open.pop()?.tag}>`
    if (!open.length || indent > open[open.length - 1].indent) {
      const first = Number(/\d+/.exec(m[2])?.[0] ?? 1)
      html += `<${tag}${tag === 'ol' && first !== 1 ? ` start="${first}"` : ''}>`
      open.push({ indent, tag })
    } else html += '</li>'
    // an item with its own clause number shows no bullet, at any level (2026-11-11)
    html += `<li${tag === 'ul' && OWN_NUMBER.test(m[3]) ? ' data-own-number' : ''}>${inlineToHtml(lineBreaks(m[3]))}`
  }
  while (open.length) html += `</li></${open.pop()?.tag}>`
  return html
}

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
    // a list inside a list is drawn as nested lists, each with its own bullets (2026-11-11)
    const nested = /!\[[^\]]*\]\(/.test(text) ? undefined : nestedListHtml(text.split('\n'))
    return `<div ${attr} ${fixedAttr(md)} title="Shown as it is; open it in Word to change it.">${nested ?? esc(text)}</div>`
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
    // an item with its own clause number shows no bullet as well (2026-11-11)
    const li = (i: string) => (tag === 'ul' && OWN_NUMBER.test(i) ? '<li data-own-number>' : '<li>')
    return `<${tag} ${attr}${start}>${items.map((i) => `${li(i)}${inlineToHtml(lineBreaks(i))}</li>`).join('')}</${tag}>`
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
      // a "\n" in the words is a line break the browser typed (Shift+Enter in a pre-wrap line,
      // LB-537 round 3): drawn as one, so saved as one, never folded to a space when read back
      if (c.nodeType === TEXT) return escMd(c.textContent ?? '').replace(/\r?\n/g, '<br>')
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
  /** the run's own colour (`runColor`), drawn only: never saved (LB-537) */
  color?: string
}

/**
 * A Word paragraph's runs as page markup the editor can type into: same words, same look. A run's
 * colour is drawn in a span of its own inside the run's marks and size (LB-537), so runs that differ
 * only in colour still read back as one run, as they did before colour was drawn.
 */
export function runsToHtml(runs: DocxRun[]): string {
  const merged: (DocxRun & { parts: { text: string; color?: string }[] })[] = []
  for (const r of runs) {
    const last = merged[merged.length - 1]
    if (last && last.bold === r.bold && last.italic === r.italic && last.underline === r.underline && last.strike === r.strike && last.size === r.size) {
      const part = last.parts[last.parts.length - 1]
      if (part.color === r.color) part.text += r.text
      else last.parts.push({ text: r.text, color: r.color })
    } else merged.push({ ...r, parts: [{ text: r.text, color: r.color }] })
  }
  return merged
    .map((r) => {
      let h = r.parts.map((p) => (p.color ? inkSpan(p.color, esc(p.text)) : esc(p.text))).join('')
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

/**
 * The file's spacing for a paragraph, as the browser works it out (LB-537): its line spacing
 * (`lineSpacing`), the space before and after it, and its right indent, rounded to a tenth of a
 * px. Drawn only: none of these is one `blockStyle` keeps, so reading the page back never saves them.
 */
export function paraSpace(cs: { line?: string; marginTop: string; marginBottom: string; marginRight: string }): string {
  const right = pxOf(cs.marginRight)
  return [
    cs.line,
    `margin-top:${Math.max(0, pxOf(cs.marginTop) ?? 0)}px`,
    `margin-bottom:${Math.max(0, pxOf(cs.marginBottom) ?? 0)}px`,
    right && right >= 1 && `margin-right:${right}px`,
  ]
    .filter(Boolean)
    .join(';')
}

const pxOf = (v: string) => {
  const m = /^(-?\d+(?:\.\d+)?)px$/.exec(v.trim())
  return m ? Math.round(parseFloat(m[1]) * 10) / 10 : undefined
}

/**
 * A paragraph's line spacing as the file draws it (LB-537, review round 2). Word's "auto" spacing
 * (`w:spacing w:lineRule="auto"`) is drawn by docx-preview as a bare multiplier (line/240), so each
 * run's line is its own size times it; "exact" and "at least" are a length every run takes as it
 * is. Read from the browser's work: the paragraph's line (`lineHeight`, at its own `fontSize`) and
 * its runs' — a run of another size whose line is the paragraph's own length shows a length, else
 * the multiplier is the run's line over its size.
 *
 * Drawn as the paragraph's own line, which sets the least a line can be as it does in the file,
 * and `--lh` for every run in it (clavia.css): `line-height:20.9px;--lh:1.57`. Never a length
 * worked out from the paragraph's size for runs of another size. Draw only, never saved.
 */
export function lineSpacing(p: { lineHeight: string; fontSize: string }, runs: { lineHeight: string; fontSize: string }[]): string {
  const lh = pxOf(p.lineHeight)
  const fs = parseFloat(p.fontSize)
  if (!lh || lh <= 0 || !(fs > 0)) return ''
  const sized = runs.map((r) => ({ lh: parseFloat(r.lineHeight), fs: parseFloat(r.fontSize) })).filter((r) => r.lh > 0 && r.fs > 0)
  const other = sized.find((r) => Math.abs(r.fs - fs) > 0.5)
  const fixed = !!other && Math.abs(other.lh - parseFloat(p.lineHeight)) < 0.1
  const mult = Math.round(((other ? other.lh / other.fs : parseFloat(p.lineHeight) / fs) + Number.EPSILON) * 100) / 100
  return `line-height:${lh}px;--lh:${fixed ? `${lh}px` : mult}`
}

/** A word in an ink of its own (LB-537): `rqp-ink`, so the editor can drop it once the block is edited. */
const inkSpan = (color: string, inner: string) => `<span class="rqp-ink" style="color:${esc(color)}">${inner}</span>`

/** A run's colour as `#rrggbb`, or undefined for black (the file's usual ink) or one it cannot read. */
export function runColor(css: string): string | undefined {
  const m = /^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/.exec(css.trim())
  if (!m || (m[4] !== undefined && Number(m[4]) === 0)) return undefined
  const hex = [m[1], m[2], m[3]].map((x) => Math.min(255, Number(x)).toString(16).padStart(2, '0')).join('')
  return hex === '000000' ? undefined : `#${hex}`
}

/**
 * The wide gaps in a line: a run of two or more spaces, or any tab (docx-preview draws a tab as
 * an em space). Spaces at the line's end are not a gap. In the live doc a file's tab is a row of
 * spaces; which of a block's gaps are the file's tabs is `pairTabs`'s to say (`tabGapsOf`).
 */
export function bigGaps(text: string): { start: number; end: number }[] {
  const out: { start: number; end: number }[] = []
  for (const m of text.matchAll(/[ \u00a0\t\u2002\u2003]+(?=\S)/g)) {
    if (m[0].length >= 2 || /[\t\u2003]/.test(m[0])) out.push({ start: m.index!, end: m.index! + m[0].length })
  }
  return out
}

/**
 * The wide gaps of a line of the FILE that are tab places (LB-537, review round 2): a gap with a
 * real tab in it (docx-preview draws a tab as an em space). Two spaces typed between words are
 * not a tab place, however wide they are drawn.
 */
export function tabGapsOf(text: string): { start: number; end: number }[] {
  return bigGaps(text).filter((g) => /[\t\u2003]/.test(text.slice(g.start, g.end)))
}

/**
 * How wide a tab gap is drawn (LB-537, review round 2): `want`, where the file sets the words after
 * it, unless that leaves them no `room` on the line (the words that belong together after it would
 * wrap); then as wide as leaves them room; never under one space (`space`). When even one space
 * leaves them no room, the gap takes the rest of the line (`line`, the width left from the gap to
 * the line's end), so those words start the next line together, never split across two.
 */
export function gapWidth(g: { want: number; room: number; space: number; line?: number }): number {
  if (g.room < g.space) return Math.max(Math.round(g.space), Math.floor((g.line ?? 0) - 1))
  return Math.round(Math.max(g.space, Math.min(g.want, g.room)))
}

/**
 * A spacer drawn 0 wide with no tab place (`withBlanks`' spaces the file does not draw, a tab's
 * first stretch): it shows no space, so a key beside it (Delete, Backspace, the arrows) goes to its
 * far side and acts on the next visible character, its spaces kept (LB-537 final check). `x` is its
 * `data-x`, `width` its drawn width.
 */
export function hiddenBlank(g: { x?: string; width: string }): boolean {
  return !g.x && /^0(\.0+)?px$/.test(g.width.trim())
}

/**
 * A table cell's fill as drawn (the file's `w:shd` fill, 2026-11-11), as `#rrggbb`; undefined for
 * none, transparent, "auto" or white, which the page draws as it always has.
 */
export function cellFill(css?: string): string | undefined {
  const m = /^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/.exec((css ?? '').trim())
  if (!m || (m[4] !== undefined && Number(m[4]) < 1)) return undefined
  const hex = [m[1], m[2], m[3]].map((x) => Math.min(255, Number(x)).toString(16).padStart(2, '0')).join('')
  return hex === 'ffffff' ? undefined : `#${hex}`
}

/**
 * Whether words on a `#rrggbb` fill read better light than dark: Word draws a cell's words in its
 * automatic colour white on a dark fill, so the page does too (WCAG contrast, 2026-11-11).
 */
export function darkFill(hex: string): boolean {
  const lum = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0)
  // contrast with white (1.05 / (lum + .05)) beats contrast with black ((lum + .05) / .05)
  return 1.05 / (lum + 0.05) > (lum + 0.05) / 0.05
}

/**
 * One table cell's look from the file (LB-537): alignment, size, weight, and each border as drawn;
 * and its fill, with light words on a dark one (2026-11-11). Drawn only: a table is never edited.
 */
export function cellLook(c: { textAlign: string; size?: number; bold: boolean; borders: [string, string, string, string]; fill?: string }): string {
  const align = /^(center|right|justify)$/.test(c.textAlign) ? c.textAlign : c.textAlign === 'end' ? 'right' : 'left'
  const side = (v: string) => {
    const m = /^(\d+(?:\.\d+)?)px (solid|dashed|dotted|double) (rgba?\([\d., ]+\)|#[0-9a-f]{3,8})$/i.exec(v.trim())
    return m && parseFloat(m[1]) > 0 ? `${Math.round(parseFloat(m[1]) * 10) / 10}px ${m[2]} ${m[3]}` : '0'
  }
  const [top, right, bottom, left] = c.borders.map(side)
  const fill = cellFill(c.fill)
  return [
    `text-align:${align}`,
    c.size && `font-size:${c.size}pt`,
    `font-weight:${c.bold ? 700 : 400}`,
    `background:${fill ?? 'transparent'}`,
    fill && darkFill(fill) && 'color:#ffffff',
    `border-top:${top}`,
    `border-right:${right}`,
    `border-bottom:${bottom}`,
    `border-left:${left}`,
  ]
    .filter(Boolean)
    .join(';')
}

/**
 * The room above each paragraph Word changed too, for its note (LB-507), and its mark. `!important`
 * (LB-537 round 3): the file's own space before the paragraph is drawn on it inline, and would win.
 */
export function clashRoomCss(ids: string[], escape: (s: string) => string): string {
  return ids
    .map((id) => `.rqp-live > [data-id="${escape(id)}"] { margin-top: 44px !important; box-shadow: inset 3px 0 0 #C8963E; background: rgba(200,150,62,.08); }`)
    .join('\n')
}

/** The draw-only look of a line (spacing, right indent, tab places) put on its block. */
function withSpace(html: string, line: DocxLook, size?: number): string {
  const gapped = line.tabs?.length ? withGaps(html, line.tabs, line.text) : html
  if (!line.space && !size) return gapped
  return gapped.replace(/^<(p|h[1-6]) (data-id="[^"]*")(?: style="([^"]*)")?/, (_, tag: string, id: string, st?: string) => {
    // a size here is drawn only too: `blockStyle` keeps no size (LB-537 round 3)
    const css = [st, line.space && esc(line.space), size && `font-size:${size}pt`].filter(Boolean).join(';')
    return `<${tag} ${id}${css ? ` style="${css}"` : ''}`
  })
}

/**
 * A long row of spaces (three or more) drawn as wide as the file draws it (LB-537 round 3). The
 * page keeps every space of the doc (pre-wrap), and the doc can hold far more than the file shows:
 * Elite's "entered into on" has 34 where the file draws one underlined blank of 16, and 56 where
 * the file draws none (a deletion the doc lost). The file's row of spaces before the same words
 * (`line`) says how many to draw, and which are underlined; with none there, or no line, one is
 * drawn, as the page drew it before pre-wrap. The rest go in a spacer drawn 0 wide that the caret
 * cannot enter (`rqp-gap`, as a tab's), the underline in a drawn-only span (`rqp-ink`): both keep
 * the block's own spaces, so the page reads back exactly as without them. A row already set as a
 * tab place, or one the file has a tab in, is left as it is. Two spaces are drawn as two.
 */
export function withBlanks(html: string, line?: { text: string; runs: DocxRun[] }): string {
  const open = /^<(p|h[1-6])\b[^>]*>/.exec(html)
  const close = /<\/(p|h[1-6])>$/.exec(html)
  if (!open || !close) return html
  const inner = html.slice(open[0].length, html.length - close[0].length)
  const chars = htmlChars(inner, true)
  const text = chars.map((c) => c.ch).join('')
  const rows = [...text.matchAll(/[ \u00a0]{3,}(?=\S)/g)]
  if (!rows.length) return html
  const taken = [...inner.matchAll(/<span class="rqp-gap"[^>]*>[^<]*<\/span>/g)].map((m) => [m.index!, m.index! + m[0].length])
  const fileText = line?.text ?? ''
  // which of the file line's characters are underlined (when its runs are its words)
  const under: boolean[] = []
  if (line && line.runs.map((r) => r.text).join('') === fileText) for (const r of line.runs) for (let i = 0; i < r.text.length; i++) under.push(!!r.underline)
  const zero = '<span class="rqp-gap" contenteditable="false" style="width:0px">'
  let from = 0
  const plan = rows.map((m) => {
    const start = m.index!
    const end = start + m[0].length
    const piece = chars.slice(start, end)
    if (piece.some((c) => taken.some(([a, b]) => c.from >= a && c.from < b))) return undefined
    // the file's row of spaces before the same words, in order along the line
    const after = text.slice(end, end + 10)
    let keep = 1
    let ul: boolean[] = []
    const at = fileText ? fileText.indexOf(after, from) : -1
    if (at >= 0) {
      let s = at
      while (s > from && /[ \u00a0\t\u2002\u2003]/.test(fileText[s - 1])) s--
      // a tab of the file's (docx-preview's em space): a tab place, drawn by `withGaps` or left as it is
      if (/[\t\u2002\u2003]/.test(fileText.slice(s, at))) return undefined
      keep = Math.max(1, Math.min(piece.length, at - s))
      ul = under.slice(at - keep, at)
      from = at + after.length
    }
    return { piece, keep, ul }
  })
  let out = inner
  for (let i = plan.length - 1; i >= 0; i--) {
    const p = plan[i]
    if (!p) continue
    const shown = p.piece.slice(p.piece.length - p.keep)
    const lined = shown.filter((_, j) => p.ul[j])
    if (lined.length) out = wrapChars(out, lined, '<span class="rqp-ink" style="text-decoration:underline">')
    const hidden = p.piece.slice(0, p.piece.length - p.keep)
    if (hidden.length) out = wrapChars(out, hidden, zero)
  }
  return open[0] + out + close[0]
}

/**
 * The words of a piece of page markup, character by character, with where each sits in the
 * markup (`from`, `to`). Tags are not words; `&amp;` and the like are one character. A tracked
 * deletion's words are left out when `skipDel`: the file's line does not have them.
 */
function htmlChars(html: string, skipDel = false): { ch: string; from: number; to: number }[] {
  const ent: Record<string, string> = { '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"' }
  const out: { ch: string; from: number; to: number }[] = []
  let del = 0
  for (const m of html.matchAll(/<(\/?)([a-zA-Z0-9]+)[^>]*>|&(?:nbsp|amp|lt|gt|quot);|[\s\S]/g)) {
    if (m[2]) {
      if (m[2].toLowerCase() === 'del') del = Math.max(0, del + (m[1] ? -1 : 1))
      continue
    }
    if (skipDel && del) continue
    out.push({ ch: ent[m[0]] ?? m[0], from: m.index!, to: m.index! + m[0].length })
  }
  return out
}

/**
 * `chars` (in order, from `htmlChars`) wrapped in spans, one per stretch of markup with no tag in
 * it: the last in `open`, any before it in `before` (or `open` when not given).
 */
function wrapChars(html: string, chars: { from: number; to: number }[], open: string, before = open): string {
  const runs: { from: number; to: number }[] = []
  for (const c of chars) {
    const last = runs[runs.length - 1]
    if (last && last.to === c.from) last.to = c.to
    else runs.push({ from: c.from, to: c.to })
  }
  let out = html
  for (let i = runs.length - 1; i >= 0; i--) {
    const r = runs[i]
    out = `${out.slice(0, r.from)}${i === runs.length - 1 ? open : before}${out.slice(r.from, r.to)}</span>${out.slice(r.to)}`
  }
  return out
}

/**
 * A tab-aligned line's gaps as spacers (LB-537, review round 2). Each gap of the block that is one
 * of the file's tab places (paired by the words after it, `pairTabs`) has its spaces put in `rqp-gap`
 * spans the caret cannot enter (`contenteditable="false"`): the last stretch with the place the
 * file draws the next words at (`data-x`, px from the block's left edge; `tabGaps.ts` sets its
 * width), any stretch before it (spaces split by a tracked change) drawn 0 wide. In such a line, a
 * gap the file's line does not have at all (the live doc's own row of spaces) is drawn one space
 * wide; one the file has as spaces, as its spaces. The spaces stay the block's own words, so the
 * page reads back exactly as without the spans (`inlineToMd` keeps a span's words), and typing
 * next to a gap goes into the words beside it, where it is seen.
 */
function withGaps(html: string, tabs: TabPlace[], fileText = ''): string {
  const open = /^<(p|h[1-6])\b[^>]*>/.exec(html)
  const close = /<\/(p|h[1-6])>$/.exec(html)
  if (!open || !close) return html
  const inner = html.slice(open[0].length, html.length - close[0].length)
  const chars = htmlChars(inner, true)
  const text = chars.map((c) => c.ch).join('')
  const gaps = bigGaps(text)
  const pair = pairTabs(
    gaps.map((g) => nextWord(text, g.end)),
    tabs,
  )
  if (!pair.some((i) => i >= 0 && tabs[i].x >= 0)) return html
  const zero = '<span class="rqp-gap" contenteditable="false" style="width:0px">'
  // the file's own row of spaces before a word (two or more), or none there
  const fileGap = (w: string) => {
    const k = w.replace(/\\/g, '').slice(0, 6)
    if (!k) return true
    for (const m of fileText.matchAll(/[ \u00a0]*/g)) if (fileText.startsWith(k, m.index! + m[0].length) && m[0].length >= 2) return true
    return false
  }
  let out = inner
  for (let g = gaps.length - 1; g >= 0; g--) {
    const piece = chars.slice(gaps[g].start, gaps[g].end)
    if (pair[g] >= 0) {
      const x = tabs[pair[g]].x
      // the file wraps there: its spaces, as the page draws them
      if (!(x >= 0)) continue
      out = wrapChars(out, piece, `<span class="rqp-gap" contenteditable="false" data-x="${Math.round(x)}">`, zero)
    } else if (!fileGap(nextWord(text, gaps[g].end)))
      out = wrapChars(out, piece, '<span class="rqp-gap" contenteditable="false" style="width:0.28em">', zero)
  }
  return open[0] + out + close[0]
}

/**
 * Where a run in its own ink sits in a table cell's words (LB-537, review round 2): its words, and
 * where they start in the cell's words with every row of spaces folded to one and the cell's
 * leading spaces gone, as the page draws a cell. `raw` is the cell's words as drawn, the run is
 * `raw[start, end)`. Undefined for a run of spaces only.
 */
export function normInk(raw: string, start: number, end: number): { start: number; text: string } | undefined {
  const fold = (s: string) => s.replace(/\s+/g, ' ')
  const text = fold(raw.slice(start, end)).trim()
  if (!text) return undefined
  const lead = start + (raw.slice(start, end).length - raw.slice(start, end).trimStart().length)
  return { start: fold(raw.slice(0, lead)).trimStart().length, text }
}

/** A cell's words drawn in their inks: at the run's own place, else a whole run with the same words. */
function inkCell(cell: string, inks: CellInk[]): string {
  if (!inks.length) return cell
  const chars = htmlChars(cell)
  // the cell's words with spaces folded and leading ones gone, as `normInk` counts them
  const kept: number[] = []
  let prevSpace = true
  chars.forEach((c, i) => {
    const sp = /\s/.test(c.ch)
    if (sp && prevSpace) return
    kept.push(i)
    prevSpace = sp
  })
  const text = kept.map((i) => (/\s/.test(chars[i].ch) ? ' ' : chars[i].ch)).join('')
  // a run's words where it was; else the same words standing alone (never part of a longer word)
  const whole = (at: number, w: string) => text.slice(at, at + w.length) === w && (at === 0 || text[at - 1] === ' ') && (at + w.length === text.length || text[at + w.length] === ' ')
  const spans: { at: number; ink: CellInk }[] = []
  for (const ink of inks) {
    let at = text.slice(ink.start, ink.start + ink.text.length) === ink.text ? ink.start : -1
    for (let i = 0; at < 0 && i <= text.length - ink.text.length; i++) if (whole(i, ink.text)) at = i
    if (at >= 0 && !spans.some((s) => at < s.at + s.ink.text.length && s.at < at + ink.text.length)) spans.push({ at, ink })
  }
  let out = cell
  for (const sp of spans.sort((a, b) => b.at - a.at)) {
    const picked = kept.slice(sp.at, sp.at + sp.ink.text.length).map((i) => chars[i])
    out = wrapChars(out, picked, `<span class="rqp-ink" style="color:${esc(sp.ink.color)}">`)
  }
  return out
}

/** A shown-only table drawn in the file's table's look, when it has the same rows and columns. */
function withTable(html: string, t: DocxTableLook): string | undefined {
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) => (r[1].match(/<t[hd]>/g) ?? []).length)
  if (rows.length !== t.rows.length || rows.some((n, i) => n !== t.rows[i].length)) return undefined
  let r = -1
  let c = 0
  return html
    .replace(/<table>/, `<table style="${t.width ? `width:${Math.round(t.width)}px;max-width:100%` : 'max-width:100%'}">`)
    .replace(/<tr>|<(t[hd])>([\s\S]*?)<\/t[hd]>/g, (tag: string, cell?: string, inner?: string) => {
      if (!cell) {
        r++
        c = 0
        return tag
      }
      const at = c++
      // a word in an ink of its own, in the cell the file has it in (LB-537)
      const inks = (t.inks ?? []).filter((k) => k.r === r && k.c === at)
      return `<${cell} style="${esc(t.rows[r][at])}">${inkCell(inner ?? '', inks)}</${cell}>`
    })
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
  /** the line's spacing and right indent (`paraSpace`): drawn only, never saved (LB-537) */
  space?: string
  /** for each tab in the line (`tabGapsOf`), in order, where the file draws the words after it */
  tabs?: TabPlace[]
  /** the line's list mark in the file: its bullet as Word shows it, or "#" for a number (2026-11-11) */
  mark?: string
}

/**
 * Where the file draws the words after one tab of a line (LB-537): `x` in px from the
 * paragraph's left edge (-1 when the file wraps there), and `next`, the word that starts there,
 * so a gap the live doc has and the file does not is never taken for one it has. Drawn only.
 */
export interface TabPlace {
  x: number
  next: string
}

/** The word a wide gap's words start with, as a tab place keeps it: up to 12 characters. */
export const nextWord = (text: string, at: number) => (/^\S{1,12}/.exec(text.slice(at))?.[0] ?? '')

/**
 * Which of a block's wide gaps (`next`: the word after each, in order) is which of the file's tab
 * places, by the word after it, in order: the index into `tabs` for each gap, or -1 for a gap the
 * file does not have. Two gaps sharing a word are paired in order.
 */
export function pairTabs(next: string[], tabs: TabPlace[]): number[] {
  const key = (w: string) => w.replace(/\\/g, '').slice(0, 6)
  let from = 0
  return next.map((w) => {
    const i = tabs.findIndex((t, k) => k >= from && key(t.next) === key(w) && key(w) !== '')
    if (i < 0) return -1
    from = i + 1
    return i
  })
}

/**
 * A table of the Word file as drawn: its width (px), each cell's look (`cellLook`) row by row, and
 * the words drawn in an ink of their own (a white placeholder), cell by cell, all drawn only (LB-537).
 */
export interface DocxTableLook {
  width?: number
  rows: string[][]
  inks?: CellInk[]
}

/** A run of a table cell in an ink of its own: its row and column, and its words and place (`normInk`). */
export interface CellInk {
  r: number
  c: number
  start: number
  text: string
  color: string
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
/** A block's markdown as the plain words the file's line has: no tags, escapes, bold or strike marks. */
const plainWords = (md: string) =>
  md
    .replace(/<[^>]*>/g, '')
    .replace(/\\(.)/g, '$1')
    .replace(/\*\*|~~/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')

export function drawPage(
  blocks: { id: string; md: string }[],
  kinds: Map<string, { type: string; text: string; level?: number }>,
  paras: { lines: DocxLook[] }[],
  tables: DocxTableLook[] = [],
): string {
  const lines = paras.flatMap((p) => p.lines)
  let at = 0
  let tableAt = 0
  // the last line lent to a block that matched none (a signature line): each is lent once, in order
  let lent = -1
  // the file line a block is drawn with, for its long rows of spaces (withBlanks)
  let used: DocxLook | undefined
  const lend = (html: string, line: DocxLook, size?: number) => {
    used = line
    return withSpace(html, line, size)
  }
  // A list block's items are the file's list lines, one each, in order (2026-11-11): when every
  // item matches the file's lines in order, the list takes the first one's left indent and bullet,
  // drawn only (a list's style is never read back, `elementToMd`). It claims no line: the blocks
  // after it are matched to the same lines as before, so nothing they save changes (review).
  const listLook = (html: string, md: string): string => {
    const items = md
      .replace(/\r\n/g, '\n')
      .split('\n')
      .filter((l) => LIST_LINE.test(l))
      .map((l) => plainWords(l.replace(LIST_LINE, '')))
    if (!items.length) return html
    const near = (line: DocxLook, words: string) => sameWords(line.text, words) || likeness(line.text, words) >= 0.8
    let first = -1
    for (let i = at; i < Math.min(lines.length, at + 12) && first < 0; i++) if (near(lines[i], items[0])) first = i
    if (first < 0) return html
    let last = first
    while (last + 1 < lines.length && last - first + 1 < items.length && near(lines[last + 1], items[last - first + 1])) last++
    if (last - first + 1 !== items.length) return html
    const line = lines[first]
    const left = /margin-left:(\d+(?:\.\d+)?)px/.exec(line.look ?? '')?.[1]
    // only a bullet a style can hold: one or two characters, no quote, no markup
    const mark = /^ul$/.test(/^<(\w+)/.exec(html)?.[1] ?? '') && line.mark && line.mark !== '#' && /^[^\s"'\\<>&;]{1,2}$/u.test(line.mark) ? line.mark : undefined
    const style = [left ? `padding-left:${left}px` : '', mark ? `--mark:"${mark}"` : ''].filter(Boolean).join(';')
    return style ? html.replace(/^<(ul|ol) (data-id="[^"]*")/, `<$1 $2 style="${esc(style)}"`) : html
  }
  const one = (b: { id: string; md: string }): string => {
    const k = kinds.get(b.id)
    const typed = !!k && (k.type === 'paragraph' || k.type === 'heading') && !!k.text.trim()
    if (!typed) {
      const html = blockToHtml(b.id, b.md)
      // a list, in the file's indent and with the file's bullet, drawn only (2026-11-11)
      if (/^<(ul|ol) /.test(html)) return listLook(html, b.md)
      // a table, shown and not edited, in the look of the file's table (LB-537)
      if (!/^<div [^>]*class="rqp-live-fixed"[^>]*><table>/.test(html)) return html
      // the doc's tables are the file's, in order: the n-th is drawn in the n-th's look, or as
      // the page draws it when that one has other rows or columns — never in a later one's
      const file = tables[tableAt++]
      return (file && withTable(html, file)) ?? html
    }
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
    if (best < 0 || score < 0.5) {
      // The outline's words can be far from the block's (a signature line: the service drops its
      // underscores). Read by the block's own words, a close line still lends its spacing and tab
      // places — drawn only (LB-537) — but not its alignment or indent, which a save would keep,
      // and it claims no line, so every block after finds the same line it did before.
      const own = plainWords(b.md)
      let near = -1
      const from = Math.max(at, lent + 1)
      for (let i = from; i < Math.min(lines.length, from + 12); i++) if (likeness(lines[i].text, own) >= 0.8 && (near < 0 || likeness(lines[i].text, own) > likeness(lines[near].text, own))) near = i
      const html = blockToHtml(b.id, b.md)
      if (near < 0) return html
      lent = near
      return lend(html, lines[near], mainSize(lines[near].runs))
    }
    // a block rewritten since may now look more like a later line than its own: it claims a
    // line only when that is the next one or a close match, or every block after it would lose
    // its line, and an edit would then save the wrong line's alignment (LB-506)
    if (sized && best !== at && score < 0.8) return blockToHtml(b.id, b.md)
    at = best + 1
    const id = esc(b.id)
    // the line's alignment and indents too (LB-506), unless the block has its own: read back
    // as the block's markdown, they are saved only once its words change, as its sizes are
    const look = ownLook ? undefined : lines[best].look
    // and the line's spacing, right indent and tab places, drawn only (LB-537)
    const line = lines[best]
    if (sized) return fileLook(lend(withLook(blockToHtml(b.id, b.md), look), line))
    if (score === 1 && !ownMarks) {
      const tag = k.type === 'heading' ? `h${Math.min((k.level ?? 1) + 1, 6)}` : 'p'
      let runs = lines[best].runs
      // the number the file's line lacks comes from the markdown, in the look of the words it
      // stands before, as Word draws it (LB-506)
      if (num && runs.length && !lines[best].text.trimStart().startsWith(num)) runs = [{ ...runs[0], text: `${num} ` }, ...runs]
      return fileLook(lend(withLook(`<${tag} data-id="${id}">${runsToHtml(runs)}</${tag}>`, look), line))
    }
    // drawn from its markdown (a link, an underline, a tracked change): in the file's look too;
    // a line bold throughout in the file (a title) stays bold, which the markdown does not say
    // because a heading is drawn bold (LB-506)
    const sizedHtml = lend(withLook(blockToHtmlSized(b.id, b.md, mainSize(lines[best].runs)), look), line)
    const titleLine = lines[best].runs.every((r) => r.bold || !r.text.trim())
    // a clause whose title the file sets bold ("7. No Inducement or Commitment") keeps it bold
    // when it is drawn from its markdown, as after an applied suggestion (LB-541)
    const lead = lines[best].runs[0]
    const titled = !titleLine && lead?.bold ? boldLead(sizedHtml, lead.text.trim(), num) : sizedHtml
    return fileLook(titled, titleLine)
  }
  return blocks
    .map((b) => {
      used = undefined
      return withBlanks(one(b), used)
    })
    .join('')
}
