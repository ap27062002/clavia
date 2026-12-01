// Area C — placeholders as the wording's DOM draws them: a paragraph's words and blanks painted into
// an element, and read back. The stored text names a blank as {{key}}; the chip shows the field's name in
// the template's style (legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style).
// Also the pure rules the editor and the Fields tab share: brackets typed, field order and counts.
import { PLACEHOLDER_STYLES, textOf, type PlaceholderStyle, type TemplateBlock, type TemplateField } from '@/clavia/data/templates'

/* a paragraph's words and blanks, as the DOM a block shows them in */
export function paint(el: HTMLElement, text: string) {
  el.replaceChildren(
    ...text
      .split(/(\{\{[a-z0-9_]+\}\})/i)
      .filter(Boolean)
      .map((part) => {
        const m = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part)
        if (!m) return document.createTextNode(part)
        return makeChip(m[1]!)
      }),
  )
}

export function makeChip(key: string) {
  const c = document.createElement('span')
  c.className = 'mx-chip'
  c.dataset.key = key
  c.contentEditable = 'false'
  c.tabIndex = -1
  return c
}

/* reading a paragraph back off the page: its words, and its blanks by key; struck words of a tracked change
   (`.mx-tc-del`, LB-1491) are not its words, and words inside an inserted one are */
export const read = (el: Node): string =>
  [...el.childNodes]
    .map((n) => {
      if (n.nodeType === 3) return (n as Text).data
      const h = n as HTMLElement
      if (h.classList?.contains('mx-chip')) return `{{${h.dataset.key}}}`
      if (h.classList?.contains('mx-tc-del')) return ''
      return read(n)
    })
    .join('')

export const EDITABLE = '[contenteditable="plaintext-only"]'

/** The style's open and close marks. */
export const marksOf = (style: PlaceholderStyle) => PLACEHOLDER_STYLES.find((s) => s.value === style) ?? PLACEHOLDER_STYLES[0]!

/* ------------------------------------------------------------------ brackets typed in the wording */

// what may sit between brackets: no other bracket and no line break
const INNER = '[^\\[\\]{}()«»\\n]'
// PM: the book sets no longest field name; 120 characters keeps a whole clause from becoming one by mistake
const MAX_NAME = 120
const CLOSED: RegExp[] = [
  new RegExp(`\\{\\{(${INNER}+)\\}\\}$`),
  new RegExp(`(?<!\\{)\\{(${INNER}+)\\}$`),
  new RegExp(`\\[(${INNER}+)\\]$`),
  new RegExp(`\\((${INNER}+)\\)$`),
  new RegExp(`«(${INNER}+)»$`),
]

/**
 * legal-template-field.add.r.a-closing-bracket-makes-the-placeholder, legal-template-field.r.every-bracket-style-makes-a-field:
 * the text just before the caret ends with a name closed in any of the five styles. Empty brackets, or only
 * spaces, are left as typed (legal-template-field.add.r.empty-brackets-and-two-at-once). `{{name}` waits for its
 * second brace.
 */
export function closedBracket(before: string): { start: number; name: string } | null {
  for (const rx of CLOSED) {
    const m = rx.exec(before)
    if (!m) continue
    const name = m[1]!.trim()
    if (!name || name.length > MAX_NAME) return null
    return { start: m.index, name }
  }
  return null
}

/** legal-template-field.add.r.the-field-list-opens-on-a-bracket: `[`, `{`, `{{` or `«` and what is typed after it. */
export function openBracket(before: string): { start: number; query: string } | null {
  const m = new RegExp(`(\\{\\{|\\[|\\{|«)(${INNER}{0,60})$`).exec(before)
  return m ? { start: m.index, query: m[2]! } : null
}

/** legal-template-field.r.how-field-names-are-compared: case and spaces at the ends do not count. */
export const sameFieldName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()
export const fieldNamed = (fields: TemplateField[], name: string) => fields.find((f) => sameFieldName(f.name, name))

export type ListRow = { field: TemplateField } | { create: string }
/** The field list's rows: fields matching what is typed, then Create “<words>” when no field has that name. */
export function listRows(fields: TemplateField[], query: string): ListRow[] {
  const q = query.trim().toLowerCase()
  const rows: ListRow[] = fields.filter((f) => !q || f.name.toLowerCase().includes(q)).map((field) => ({ field }))
  if (q && !fieldNamed(fields, query)) rows.push({ create: query.trim() })
  return rows
}

/* ------------------------------------------------------------------ fields, their places */

/** How many placeholders of the field there are (legal-template-field.r.how-many-places-a-field-is-used). */
export const countOf = (blocks: TemplateBlock[], key: string) => blocks.reduce((n, b) => n + textOf(b).split(`{{${key}}}`).length - 1, 0)

export const usedLabel = (n: number) => (n === 0 ? 'Not in the document yet' : n === 1 ? 'Used once' : `Used in ${n} places`)

/** legal-template-field.r.fields-list-in-the-order-they-first-appear: used ones by first place, then unused ones. */
export function fieldsInOrder(blocks: TemplateBlock[], fields: TemplateField[]): TemplateField[] {
  const text = blocks.map(textOf).join('\n')
  const at = (f: TemplateField) => {
    const i = text.indexOf(`{{${f.key}}}`)
    return i < 0 ? Number.MAX_SAFE_INTEGER : i
  }
  return fields
    .map((f, i) => ({ f, i, at: at(f) }))
    .sort((a, b) => a.at - b.at || a.i - b.i)
    .map((x) => x.f)
}

/**
 * Pasted words, cut where a bracketed name is a field the template already has (any of the five styles,
 * legal-template-field.r.every-bracket-style-makes-a-field, r.how-field-names-are-compared): those become that field's
 * placeholder, as typing the name would place it (r.one-field-per-name). A bracketed name no field has stays as words:
 * pasting makes no field (the book makes one on a typed closing bracket, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder).
 * A line break reads as a space: Enter, not a pasted line, starts a paragraph (legal-template.update.r.enter-in-the-title-and-in-a-paragraph).
 */
export function pastedParts(text: string, fields: TemplateField[]): (string | { key: string })[] {
  const flat = text.replace(/\s*\r?\n\s*/g, ' ')
  const rx = new RegExp(`\\{\\{(${INNER}+)\\}\\}|\\{(${INNER}+)\\}|\\[(${INNER}+)\\]|\\((${INNER}+)\\)|«(${INNER}+)»`, 'g')
  const out: (string | { key: string })[] = []
  let last = 0
  for (const m of flat.matchAll(rx)) {
    const name = m.slice(1).find((x) => x != null) ?? ''
    const f = name.trim() ? fieldNamed(fields, name) : undefined
    if (!f) continue
    if (m.index > last) out.push(flat.slice(last, m.index))
    out.push({ key: f.key })
    last = m.index + m[0].length
  }
  if (last < flat.length) out.push(flat.slice(last))
  return out
}
