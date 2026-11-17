// The text a .docx body carries, character for character, as docx-preview draws it (LB-140).
//
// The preview must show the document exactly, so what it drew is checked against the file
// itself rather than trusted. This reads `word/document.xml` the way docx-preview does:
//   - every <w:t> run's text, spaces kept as written;
//   - <w:tab/> as the em space (U+2003) docx-preview draws for a tab;
//   - <w:sym w:char="…"/> as that character;
//   - footnote references as their running number in the file's footnote format (1, 2, … or i, ii,
//     … or *, †, …; none when they restart each page, as the page they land on is not known here),
//     endnote references as their running number;
//   - <w:delText> (deleted tracked text) and field instructions (<w:instrText>) left out,
//     because neither is drawn;
//   - with `formFieldsDrawn`, each legacy check box and drop-down as the box or entry the view
//     draws for it (drawFormFields), so a view that draws them counts them on both sides;
//   - of each mc:AlternateContent (a text box written as Word's shape and again as an older copy),
//     only the mc:Fallback, the one docx-preview draws (withFallbacksOnly).
// Line and page breaks draw no text, so they add nothing here either.

import { drawFormFields } from './docxView/formFields'
import { formatNoteNumber, type NoteNumbering } from './docxView/noteMarks'

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e: string) => {
    if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? `&${e};`
    const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
    return Number.isFinite(code) ? String.fromCodePoint(code) : `&${e};`
  })
}

const TOKEN =
  /<w:t(?:\s[^>]*?)?(?<!\/)>([\s\S]*?)<\/w:t>|<w:t(?:\s[^>]*)?\/>|<w:tab\/>|<w:tab\s[^>]*\/>|<w:sym\s([^>]*)\/>|<w:(footnote|endnote)Reference\s[^>]*\/>/g

/**
 * The body with its equations (m:oMath, and each one in an m:oMathPara) cut out. docx-preview draws
 * an equation with characters the file holds only as properties (brackets, a sum's sign), so its
 * drawn text cannot be read back from the file: both sides of the check leave equations out
 * (drawnBodyText skips <math>). One forward scan: an equation with no end is left as it is.
 */
function withoutEquations(body: string): string {
  if (!body.includes('<m:oMath')) return body
  let out = ''
  let from = 0
  for (;;) {
    const at = body.indexOf('<m:oMath', from)
    const end = at < 0 ? -1 : body.indexOf('</m:oMath>', at)
    if (end < 0) return out + body.slice(from)
    out += body.slice(from, at)
    from = end + '</m:oMath>'.length
  }
}

const ALTERNATE = /<(\/?)mc:(AlternateContent|Choice|Fallback)\b[^>]*?(\/?)>/g

/**
 * The body with each mc:AlternateContent's mc:Choice cut out, keeping its mc:Fallback. docx-preview
 * supports no Choice (its list of supported namespaces is empty), so it always draws the Fallback,
 * or nothing when there is none: a text box counted from both drew a false "may not match" warning
 * on every World Bank template (loop2 bug hunt). One forward scan; a Choice inside a Fallback is cut
 * too, and markup that never closes a Choice drops what follows it, as nothing after it is drawn.
 */
export function withFallbacksOnly(body: string): string {
  if (!body.includes('<mc:AlternateContent')) return body
  let out = ''
  let from = 0
  let dropping = 0
  for (const m of body.matchAll(ALTERNATE)) {
    const [tag, closing, name, selfClosing] = m
    if (dropping === 0) out += body.slice(from, m.index)
    from = m.index + tag.length
    if (name !== 'Choice' || selfClosing) continue
    dropping += closing ? -1 : 1
    if (dropping < 0) dropping = 0
  }
  return dropping === 0 ? out + body.slice(from) : out
}

/**
 * The body text of a document.xml, as docx-preview draws it. With `movesDrawn`, words moved away
 * (w:moveFrom) are left out: the view draws them struck through, as a deletion (LB-506). With
 * `formFieldsDrawn`, legacy check boxes and drop-downs count as the view draws them (formFields.ts).
 */
export function docxBodyText(
  documentXml: string,
  { movesDrawn = false, formFieldsDrawn = false, footnotes: notes }: { movesDrawn?: boolean; formFieldsDrawn?: boolean; footnotes?: NoteNumbering } = {},
): string {
  // a paragraph's tab STOPS (<w:tabs><w:tab w:pos=…/></w:tabs>) are not tab characters: left out
  let body = (documentXml.match(/<w:body>([\s\S]*)<\/w:body>/)?.[1] ?? '').replace(/<w:tabs>[\s\S]*?<\/w:tabs>/g, '')
  body = withFallbacksOnly(withoutEquations(body))
  if (movesDrawn) body = body.replace(/<w:moveFrom\b[^>]*?(?:\/>|>[\s\S]*?<\/w:moveFrom>)/g, '')
  if (formFieldsDrawn) body = drawFormFields(body)
  let out = ''
  let footnotes = 0
  let endnotes = 0
  for (const m of body.matchAll(TOKEN)) {
    const [tag, text, symAttrs, noteKind] = m
    if (text !== undefined) out += decode(text)
    else if (tag.startsWith('<w:tab')) out += ' '
    else if (symAttrs !== undefined) {
      const hex = symAttrs.match(/w:char="([0-9a-f]+)"/i)?.[1]
      if (hex) out += String.fromCharCode(parseInt(hex, 16))
    } else if (noteKind === 'footnote') {
      ++footnotes
      if (!notes?.restartEachPage) out += notes ? formatNoteNumber(footnotes, notes.format) : String(footnotes)
    }
    else if (noteKind === 'endnote') out += String(++endnotes)
  }
  return out
}

export type TextCheck = { same: true } | { same: false; at: number; expected: string; drawn: string }

// a tab, drawn as U+2003: docx-preview drops some (one in a deleted run, a positional tab), which
// changes no word, so a difference in tabs alone is not a different document (LB-506: a false
// "may not match" warning). A difference in ordinary spaces still counts.
const TABS = /\u2003+/g

/**
 * Where the drawn text first parts from the file's, with a little context either side. Text that
 * differs only in its tabs is the same.
 */
export function compareDocxText(expected: string, drawn: string): TextCheck {
  if (expected === drawn) return { same: true }
  if (expected.replace(TABS, '') === drawn.replace(TABS, '')) return { same: true }
  let i = 0
  while (i < expected.length && i < drawn.length && expected[i] === drawn[i]) i++
  const from = Math.max(0, i - 20)
  return { same: false, at: i, expected: expected.slice(from, i + 30), drawn: drawn.slice(from, i + 30) }
}
