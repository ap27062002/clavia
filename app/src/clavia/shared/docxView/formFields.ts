// Ours: Word's legacy form fields drawn as Word draws them (loop3 bug hunt: uk-msc-sched, 62 check
// boxes; or-mediation). A legacy form field is a complex field (fldChar begin … end) whose
// instruction is FORMCHECKBOX, FORMDROPDOWN or FORMTEXT and whose state is in the begin's
// w:ffData. Word draws a check box and a drop-down from that state, not from the field's saved
// result (which is empty); docx-preview never reads w:ffData, so the box and the choice were not
// drawn at all. Each is given a run holding what Word shows, just before the field's end: ☒ or ☐
// (w:checked, else w:default), or the chosen w:listEntry (w:result, else w:default, else the
// first). A text field's saved result is its text: docx-preview draws it already, it is left alone.
// The same rewrite is read by the text check (docxBodyText formFieldsDrawn), so both sides agree.

const CHECKED = '☒'
const UNCHECKED = '☐'

const FIELD_TOKEN =
  /<w:fldChar\b[^>]*?\bw:fldCharType="(begin|separate|end)"[^>]*?(?:\/>|>([\s\S]*?)<\/w:fldChar>)|<w:instrText\b[^>]*?(?:\/>|>([\s\S]*?)<\/w:instrText>)/g

const on = (tag: string | undefined) => tag !== undefined && !/\bw:val="(?:0|false|off)"/.test(tag)
const val = (xml: string, name: string) => new RegExp(`<w:${name}\\b[^>]*?\\bw:val="([^"]*)"`).exec(xml)?.[1]

/** What Word shows for a form field, or undefined for one it draws from its saved result. */
function shownValue(instruction: string, ffData: string): string | undefined {
  const kind = /^\s*(FORMCHECKBOX|FORMDROPDOWN)\b/.exec(instruction)?.[1]
  if (kind === 'FORMCHECKBOX') {
    const box = /<w:checkBox\b[^>]*>([\s\S]*?)<\/w:checkBox>/.exec(ffData)?.[1] ?? ''
    const checked = /<w:checked\b[^>]*>/.exec(box)?.[0]
    const ticked = on(checked ?? /<w:default\b[^>]*>/.exec(box)?.[0])
    return ticked ? CHECKED : UNCHECKED
  }
  if (kind === 'FORMDROPDOWN') {
    const list = /<w:ddList\b[^>]*>([\s\S]*?)<\/w:ddList>/.exec(ffData)?.[1] ?? ''
    const entries = [...list.matchAll(/<w:listEntry\b[^>]*?\bw:val="([^"]*)"/g)].map((m) => m[1])
    const pick = Number(val(list, 'result') ?? val(list, 'default') ?? 0)
    return entries[Number.isInteger(pick) && pick >= 0 && pick < entries.length ? pick : 0] ?? ''
  }
  return undefined
}

/** Where the run holding `at` starts (`<w:r>` or `<w:r …>`, never `<w:rPr>`), or -1. */
function runStart(xml: string, at: number): number {
  let i = at
  for (;;) {
    i = xml.lastIndexOf('<w:r', i - 1)
    if (i < 0) return -1
    const next = xml[i + 4]
    if (next === '>' || next === ' ') return i
  }
}

/** Where the run holding `at` ends (just after its `</w:r>`), or -1. */
function runEnd(xml: string, at: number): number {
  const i = xml.indexOf('</w:r>', at)
  return i < 0 ? -1 : i + '</w:r>'.length
}

/** The run's own formatting (its w:rPr, any tracked format change dropped), for the drawn run. */
function runFormat(run: string): string {
  const rPr = /<w:rPr\b[^>]*>[\s\S]*?<\/w:rPr>/.exec(run.replace(/<w:rPrChange\b[\s\S]*?<\/w:rPrChange>/g, ''))?.[0]
  return rPr ?? ''
}

const escapeText = (s: string) => s.replace(/<|>/g, (c) => (c === '<' ? '&lt;' : '&gt;'))

interface OpenField {
  beginRun: number
  ffData: string
  instruction: string
  /** just after the token the field's result follows: its separate, else its last instruction */
  resultAfter: number
}

/**
 * The part's markup with each legacy check box and drop-down given a run that shows its state, its
 * saved result text (if any) dropped. The instruction is read joined across its runs (" FORM" +
 * "CHECKBOX "), and a field whose begin, instruction and end share one run has that run split
 * around the drawn one (review of #770). Markup with no field instruction is returned as it is.
 */
export function drawFormFields(xml: string): string {
  if (!xml.includes('<w:instrText')) return xml
  const edits: { from: number; to: number; text: string }[] = []
  const open: OpenField[] = []
  for (const m of xml.matchAll(FIELD_TOKEN)) {
    const [token, charType, ffBody, instr] = m
    const at = m.index
    if (charType === 'begin') {
      const beginRun = runStart(xml, at)
      open.push({ beginRun, ffData: ffBody ?? '', instruction: '', resultAfter: at + token.length })
      continue
    }
    const field = open[open.length - 1]
    if (!field) continue
    if (instr !== undefined) {
      field.instruction += instr
      field.resultAfter = at + token.length
      continue
    }
    if (charType === 'separate') {
      field.resultAfter = at + token.length
      continue
    }
    // end
    open.pop()
    const shown = shownValue(field.instruction, field.ffData)
    const endRun = runStart(xml, at)
    const resultRunEnd = runEnd(xml, field.resultAfter)
    if (shown === undefined || field.beginRun < 0 || endRun < 0 || resultRunEnd < 0) continue
    const format = runFormat(xml.slice(field.beginRun, runEnd(xml, field.beginRun)))
    const run = shown === '' ? '' : `<w:r>${format}<w:t xml:space="preserve">${escapeText(shown)}</w:t></w:r>`
    // the saved result's words are dropped (Word shows the state, not them); its other markup stays
    const dropWords = (markup: string) => markup.replace(/<w:t\b[^>]*?(?:\/>|>[\s\S]*?<\/w:t>)/g, '')
    if (resultRunEnd <= endRun) edits.push({ from: resultRunEnd, to: endRun, text: dropWords(xml.slice(resultRunEnd, endRun)) + run })
    // the result's last token and the end share a run: that run is closed before the drawn run and opened again after it
    else edits.push({ from: field.resultAfter, to: at, text: `${dropWords(xml.slice(field.resultAfter, at))}</w:r>${run}<w:r>${format}` })
  }
  if (edits.length === 0) return xml
  let out = ''
  let from = 0
  for (const edit of edits.sort((a, b) => a.from - b.from)) {
    if (edit.from < from) continue
    out += xml.slice(from, edit.from) + edit.text
    from = edit.to
  }
  return out + xml.slice(from)
}
