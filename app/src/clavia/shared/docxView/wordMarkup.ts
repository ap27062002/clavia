// Ours: Word markup docx-preview cannot draw, rewritten or marked before it parses the file
// (LB-506, Apoorva Ankit, 2026-11-14: "Moved text is lost, page numbers repeat and some files get
// empty pages. For Monday, fix these").
//
// Each pass is a plain string transform over one part's XML, so it can be tested without a DOM:
//   - convertMoves: w:moveFrom / w:moveTo, which docx-preview skips (the words vanish), become a
//     deletion and an insertion, tagged so the hover says the words were moved;
//   - expandSimpleFields: w:fldSimple, which docx-preview drops with its words, becomes the
//     complex field it stands for;
//   - markPageFields, markSections, markPart, markFootnoteRefs, markFormatChanges: empty
//     bookmarks, which docx-preview draws as an empty <span id="name">, placed where the drawn
//     page needs to be found again (a page number, a section's first page, a header's part, a
//     footnote reference, a formatting change). drawnMarks.ts reads them and removes them;
//   - dropDoubledPageBreaks: Word's saved "a page started here" marker right after a manual page
//     break would start a second, empty page.

/** Every marker's name starts with this (a Word bookmark name never starts with `_lbx`). */
export const MARK = '_lbx'

const bookmark = (name: string) => `<w:bookmarkStart w:id="0" w:name="${name}"/>`

interface Tag {
  name: string
  close: boolean
  self: boolean
  attrs: string
  start: number
  end: number
}

// The w: element tags only (`<?xml …?>`, comments, text and other namespaces' tags are skipped).
// The w: tags of well-formed XML nest among themselves, and every pass reads only them; skipping a
// drawing's own markup keeps the walk short.
const TAG = /<(\/?)(w:[\w.-]+)((?:\s[^>]*?)?)(\/?)>/g

function* tags(xml: string): Generator<Tag> {
  const re = new RegExp(TAG.source, 'g')
  let m: RegExpExecArray | null
  while ((m = re.exec(xml)) !== null) {
    yield { close: m[1] === '/', name: m[2], attrs: m[3], self: m[4] === '/', start: m.index, end: m.index + m[0].length }
  }
}

interface Open {
  name: string
  start: number
  /** offset just after the opening tag */
  inner: number
  attrs: string
  /** this element or one above it is w:body */
  inBody: boolean
  /** this element and every one above it is the document, the body or a body-level content control */
  bodyPath: boolean
  /** the nearest w:r at or above this element */
  run?: Open
}

/** Deeper than this, a part is not prepared: Word nests far less, and every pass must stay linear. */
export const MAX_DEPTH = 256

/** A part the passes will not prepare (too deep, or tags that do not close in order): drawn as it is. */
export class UnpreparedMarkup extends Error {}

const BODY_PATH = new Set(['w:document', 'w:body', 'w:sdt', 'w:sdtContent'])

/**
 * Walks the tags with the stack of open elements; `visit` sees each tag with its ancestors. Linear:
 * a close tag pops the top only, and what a pass asks of the ancestors is kept on each entry.
 * Throws UnpreparedMarkup past MAX_DEPTH or on a close tag that does not match the open one.
 */
function walk(xml: string, visit: (tag: Tag, stack: Open[]) => void) {
  const stack: Open[] = []
  for (const tag of tags(xml)) {
    if (tag.close) {
      visit(tag, stack)
      if (stack[stack.length - 1]?.name !== tag.name) throw new UnpreparedMarkup(`</${tag.name}> closes nothing open`)
      stack.pop()
      continue
    }
    visit(tag, stack)
    if (tag.self) continue
    if (stack.length >= MAX_DEPTH) throw new UnpreparedMarkup('nested too deep')
    const up = stack[stack.length - 1]
    const self: Open = {
      name: tag.name,
      start: tag.start,
      inner: tag.end,
      attrs: tag.attrs,
      inBody: tag.name === 'w:body' || (up?.inBody ?? false),
      bodyPath: BODY_PATH.has(tag.name) && (up ? up.bodyPath : true),
    }
    self.run = tag.name === 'w:r' ? self : up?.run
    stack.push(self)
  }
}

interface Edit {
  at: number
  /** characters removed from `at` */
  cut?: number
  put: string
}

/** Applies edits; edits at the same offset keep the order they were made in. */
function applyEdits(xml: string, edits: Edit[]): string {
  if (edits.length === 0) return xml
  const ordered = edits.map((e, i) => ({ ...e, i })).sort((a, b) => a.at - b.at || a.i - b.i)
  let out = ''
  let from = 0
  for (const e of ordered) {
    if (e.at < from) continue
    out += xml.slice(from, e.at) + e.put
    from = e.at + (e.cut ?? 0)
  }
  return out + xml.slice(from)
}

const attr = (attrs: string, name: string) => new RegExp(`w:${name}="([^"]*)"`).exec(attrs)?.[1]
const parent = (stack: Open[], back = 1) => stack[stack.length - back]?.name

/** Puts `put` right inside the paragraph opened by `p` (a `<w:p/>` is opened up first). */
function intoParagraph(xml: string, p: { start: number; end: number; self: boolean; inner?: number }, put: string): Edit {
  if (p.self) return { at: p.start, cut: p.end - p.start, put: `${xml.slice(p.start, p.end - 2).trimEnd()}>${put}</w:p>` }
  return { at: p.inner ?? p.end, put }
}

/**
 * The file's own look-alikes of our marks taken out first, so a file cannot fake a hover or a page
 * number: any attribute named `…:lbx…` and any bookmark whose name starts with MARK (any case).
 */
export function stripOwnMarks(xml: string): string {
  if (!/lbx/i.test(xml)) return xml
  return xml
    .replace(/\s+[\w.-]+:lbx[\w.-]*="[^"]*"/gi, '')
    .replace(/<w:bookmarkStart\b[^>]*\bw:name="_lbx[^"]*"[^>]*\/>/gi, '')
}

/** Moved words: the source becomes a deletion, the destination an insertion, both tagged as a move. */
export function convertMoves(xml: string): string {
  if (!xml.includes('<w:move')) return xml
  const edits: Edit[] = []
  let inMoveFrom = 0
  walk(xml, (tag) => {
    const len = tag.end - tag.start
    if (tag.name === 'w:moveFromRangeStart' || tag.name === 'w:moveFromRangeEnd' || tag.name === 'w:moveToRangeStart' || tag.name === 'w:moveToRangeEnd') {
      edits.push({ at: tag.start, cut: len, put: '' })
      return
    }
    if (tag.name === 'w:moveFrom' || tag.name === 'w:moveTo') {
      const to = tag.name === 'w:moveFrom' ? 'w:del' : 'w:ins'
      const move = tag.name === 'w:moveFrom' ? 'from' : 'to'
      if (tag.close) {
        edits.push({ at: tag.start, cut: len, put: `</${to}>` })
        if (tag.name === 'w:moveFrom') inMoveFrom--
      } else {
        const attrs = tag.attrs.trimEnd()
        edits.push({ at: tag.start, cut: len, put: `<${to}${attrs} w:lbxMove="${move}"${tag.self ? '/' : ''}>` })
        if (tag.name === 'w:moveFrom' && !tag.self) inMoveFrom++
      }
      return
    }
    if (inMoveFrom > 0 && tag.name === 'w:t') {
      edits.push({ at: tag.start, cut: len, put: tag.close ? '</w:delText>' : `<w:delText${tag.attrs}${tag.self ? '/' : ''}>` })
    }
  })
  return applyEdits(xml, edits)
}

/**
 * Each content control (w:sdt) replaced by what it holds (w:sdtContent), its properties dropped.
 * docx-preview reads a control only in the body or a paragraph: one around a table row, a cell, a
 * cell's paragraphs or a link's runs is skipped with all its words (a form's rows, "Insert the
 * business address"). The control draws nothing of its own, so unwrapping it everywhere draws what
 * docx-preview drew before where it read the control, and the words where it did not. Placeholder
 * text (w:showingPlcHdr) is the control's content, so it stays, in the file's own placeholder style.
 */
export function unwrapContentControls(xml: string): string {
  if (!xml.includes('<w:sdt')) return xml
  const edits: Edit[] = []
  const open: { start: number; inner?: number; close?: number }[] = []
  walk(xml, (tag, stack) => {
    if (tag.name === 'w:sdt') {
      if (tag.self) edits.push({ at: tag.start, cut: tag.end - tag.start, put: '' })
      else if (!tag.close) open.push({ start: tag.start })
      else {
        const control = open.pop()
        if (!control) return
        if (control.inner === undefined || control.close === undefined) edits.push({ at: control.start, cut: tag.end - control.start, put: '' })
        else {
          edits.push({ at: control.start, cut: control.inner - control.start, put: '' })
          edits.push({ at: control.close, cut: tag.end - control.close, put: '' })
        }
      }
      return
    }
    if (tag.name !== 'w:sdtContent' || tag.self) return
    const control = open[open.length - 1]
    // the content's own tag is a child of the control (the stack's top on open, under it on close)
    if (!control || parent(stack, tag.close ? 2 : 1) !== 'w:sdt') return
    if (tag.close) control.close = tag.start
    else control.inner = tag.end
  })
  return applyEdits(xml, edits)
}

/**
 * A note reference is drawn with no w:vertAlign of its run's own. docx-preview draws such a run's
 * contents twice (once thrown away) to wrap them in <sup>, so each reference was counted twice:
 * notes numbered 2, 4, 6 and drawn twice at the foot. The reference is drawn as a <sup> anyway. A
 * run holding only the reference loses its w:vertAlign; one holding words too is split, the
 * reference put in a run of its own with the same properties less w:vertAlign, so the words keep
 * their superscript.
 */
export function plainNoteRefRuns(xml: string): string {
  if (!xml.includes('vertAlign') || !/<w:(?:footnote|endnote)Reference\b/.test(xml)) return xml
  const edits: Edit[] = []
  type Run = { aligns: Tag[]; refs: Tag[]; others: number; rPr?: { start: number; end: number } }
  let run: Run | undefined
  walk(xml, (tag, stack) => {
    if (tag.name === 'w:r' && !tag.self) {
      if (!tag.close) run = { aligns: [], refs: [], others: 0 }
      else {
        if (run && run.refs.length > 0 && run.aligns.length > 0) {
          if (run.others === 0) for (const a of run.aligns) edits.push({ at: a.start, cut: a.end - a.start, put: '' })
          else {
            const rPr = run.rPr ? xml.slice(run.rPr.start, run.rPr.end) : ''
            const plain = rPr.replace(/<w:vertAlign\b[^>]*\/>/g, '')
            for (const ref of run.refs) edits.push({ at: ref.start, cut: ref.end - ref.start, put: `</w:r><w:r>${plain}${xml.slice(ref.start, ref.end)}</w:r><w:r>${rPr}` })
          }
        }
        run = undefined
      }
      return
    }
    if (!run) return
    // a direct child of the run (on a close tag the element itself is the stack's top)
    const child = parent(stack, tag.close ? 2 : 1) === 'w:r'
    if (tag.name === 'w:rPr' && child && !tag.self) {
      if (!tag.close) run.rPr = { start: tag.start, end: tag.end }
      else if (run.rPr) run.rPr.end = tag.end
    } else if (tag.close) return
    else if (tag.name === 'w:vertAlign' && parent(stack) === 'w:rPr' && parent(stack, 2) === 'w:r') run.aligns.push(tag)
    else if ((tag.name === 'w:footnoteReference' || tag.name === 'w:endnoteReference') && child) run.refs.push(tag)
    else if (child && tag.name !== 'w:rPr') run.others++
  })
  return applyEdits(xml, edits)
}

// a w:val that switches an on/off property off
const OFF = new Set(['0', 'false', 'off'])

// what may sit between a style separator's paragraph and the next one, kept inside the joined paragraph
const BETWEEN_PARAGRAPHS = new Set(['w:bookmarkStart', 'w:bookmarkEnd', 'w:commentRangeStart', 'w:commentRangeEnd', 'w:proofErr', 'w:permStart', 'w:permEnd'])

/**
 * Word's style separator: a paragraph whose mark is hidden as a separator (w:specVanish in the
 * mark's w:rPr) runs on into the next paragraph, on one line ("5.3 Heading. Text…"). docx-preview
 * draws two paragraphs, and numbers the second too ("5.4", then "5.5 ."). The next paragraph's runs
 * are moved into the first, which keeps its own properties and number. Nothing is joined across a
 * table, a cell's end or a section break.
 */
export function joinStyleSeparators(xml: string): string {
  if (!xml.includes('specVanish')) return xml
  const edits: Edit[] = []
  type Para = { start: number; inner: number; depth: number; sep: boolean; sect: boolean; pPrEnd?: number; after?: { at: number; end: number } }
  const paras: Para[] = []
  // a separator's paragraph just closed, waiting for its next paragraph at the same depth
  let waiting: { at: number; end: number; depth: number } | undefined
  walk(xml, (tag, stack) => {
    if (waiting && !(tag.name === 'w:p' && !tag.close && stack.length === waiting.depth)) {
      if (!(BETWEEN_PARAGRAPHS.has(tag.name) && stack.length === waiting.depth)) waiting = undefined
    }
    if (tag.name === 'w:p') {
      if (!tag.close) {
        const after = waiting
        waiting = undefined
        if (tag.self) {
          // an empty paragraph joined: it simply goes
          if (after) edits.push({ at: tag.start, cut: tag.end - tag.start, put: '' })
          return
        }
        paras.push({ start: tag.start, inner: tag.end, depth: stack.length, sep: false, sect: false, after: after && { at: after.at, end: after.end } })
        return
      }
      const p = paras.pop()
      if (!p) return
      if (p.after && p.pPrEnd === undefined) join(p, p.inner)
      if (p.sep && !p.sect) waiting = { at: tag.start, end: tag.end, depth: p.depth }
      return
    }
    const p = paras[paras.length - 1]
    if (!p) return
    // only the paragraph's own properties: the stack is [..., w:p, w:pPr(, w:rPr)]
    const inOwnPPr = stack.length >= p.depth + 2 && stack[p.depth + 1]?.name === 'w:pPr'
    if (tag.name === 'w:specVanish' && inOwnPPr && parent(stack) === 'w:rPr' && stack.length === p.depth + 3) p.sep = !OFF.has(attr(tag.attrs, 'val') ?? '')
    else if (tag.name === 'w:sectPr' && !tag.close && stack.length === p.depth + 2 && inOwnPPr) p.sect = true
    else if (tag.name === 'w:pPr' && tag.close && stack.length === p.depth + 2) {
      p.pPrEnd = tag.end
      if (p.after) join(p, tag.end)
    } else if (p.after && p.pPrEnd === undefined && !tag.close && stack.length === p.depth + 1 && tag.name !== 'w:pPr') join(p, p.inner)
  })
  function join(p: Para, cutTo: number) {
    const after = p.after
    p.after = undefined
    if (!after || p.sect) return
    edits.push({ at: after.at, cut: after.end - after.at, put: '' })
    edits.push({ at: p.start, cut: cutTo - p.start, put: '' })
  }
  return applyEdits(xml, edits)
}

const escapeXml = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, '&amp;').replace(/</g, '&lt;')

/** A w:fldSimple, which docx-preview drops with its words, as the complex field it stands for. */
export function expandSimpleFields(xml: string): string {
  if (!xml.includes('<w:fldSimple')) return xml
  const edits: Edit[] = []
  const fld = (type: string) => `<w:r><w:fldChar w:fldCharType="${type}"/></w:r>`
  walk(xml, (tag) => {
    if (tag.name !== 'w:fldSimple') return
    const len = tag.end - tag.start
    if (tag.close) {
      edits.push({ at: tag.start, cut: len, put: fld('end') })
      return
    }
    const instr = escapeXml(attr(tag.attrs, 'instr') ?? '')
    const head = `${fld('begin')}<w:r><w:instrText xml:space="preserve">${instr}</w:instrText></w:r>${fld('separate')}`
    edits.push({ at: tag.start, cut: len, put: tag.self ? head + fld('end') : head })
  })
  return applyEdits(xml, edits)
}

const PAGE_FIELD = /^\s*(PAGE|NUMPAGES|SECTIONPAGES)\b(.*)$/i
const FORMAT_SWITCH = /\\\*\s*(roman|alphabetic|arabic)\b/i

/**
 * Marks each PAGE, NUMPAGES and SECTIONPAGES field's result: a start mark after the run holding
 * its separator (named for the field and its number format) and an end mark before the run
 * holding its end. Only a field at the top level whose separator and end sit in the same parent.
 */
export function markPageFields(xml: string): string {
  if (!xml.includes('fldChar')) return xml
  const edits: Edit[] = []
  let depth = 0
  let instr = ''
  let field: { kind: string; format: string } | null = null
  let awaitSeparatorRunEnd = false
  let result: { at: number; parent: number } | null = null
  walk(xml, (tag, stack) => {
    if (tag.name === 'w:instrText' && !tag.close && !tag.self && depth === 1) {
      instr += xml.slice(tag.end, xml.indexOf('</w:instrText>', tag.end))
      return
    }
    if (tag.name === 'w:r' && tag.close && awaitSeparatorRunEnd) {
      // the run holding the separator just closed: the result starts here
      awaitSeparatorRunEnd = false
      result = { at: tag.end, parent: stack[stack.length - 2]?.start ?? -1 }
      return
    }
    if (tag.name !== 'w:fldChar' || parent(stack) !== 'w:r') return
    const type = attr(tag.attrs, 'fldCharType')
    if (type === 'begin') {
      depth++
      if (depth === 1) {
        instr = ''
        field = null
        result = null
      }
    } else if (type === 'separate' && depth === 1) {
      const m = PAGE_FIELD.exec(instr)
      if (m) {
        field = { kind: m[1].toUpperCase(), format: FORMAT_SWITCH.exec(m[2])?.[1] ?? '' }
        awaitSeparatorRunEnd = true
      }
    } else if (type === 'end') {
      const run = stack[stack.length - 1]
      const runParent = stack[stack.length - 2]?.start
      if (depth === 1 && field && result && runParent === result.parent) {
        edits.push({ at: result.at, put: bookmark(`${MARK}p-${field.kind}-${field.format}`) })
        edits.push({ at: run.start, put: bookmark(`${MARK}q`) })
      }
      depth = Math.max(0, depth - 1)
      if (depth === 0) {
        field = null
        result = null
        awaitSeparatorRunEnd = false
      }
    }
  })
  return applyEdits(xml, edits)
}

export interface SectionNumbering {
  start?: number
  fmt?: string
}

/**
 * Marks the first paragraph of each section of the body (`${MARK}s<k>`) and reads each section's
 * page numbering (w:pgNumType). Old properties kept by a tracked change are not a section.
 */
function sectionsPass(documentXml: string) {
  const edits: Edit[] = []
  const sections: SectionNumbering[] = []
  let needMark = true
  let paragraphEndsSection = false
  let current: SectionNumbering | null = null
  const visit = (tag: Tag, stack: Open[]) => {
    const owner = parent(stack)
    if (tag.name === 'w:sectPr' && !tag.close) {
      const isSection = owner === 'w:body' || (owner === 'w:pPr' && parent(stack, 2) === 'w:p')
      if (!isSection) return
      sections.push((current = {}))
      if (owner === 'w:pPr') paragraphEndsSection = true
      if (tag.self) current = null
      return
    }
    if (tag.name === 'w:sectPr' && tag.close) {
      if (owner === 'w:sectPr' && (parent(stack, 2) === 'w:body' || parent(stack, 2) === 'w:pPr')) current = null
      return
    }
    // only the section's own w:pgNumType, not one kept in a w:sectPrChange
    if (tag.name === 'w:pgNumType' && current && owner === 'w:sectPr' && parent(stack, 2) !== 'w:sectPrChange') {
      const start = attr(tag.attrs, 'start')
      const fmt = attr(tag.attrs, 'fmt')
      if (start !== undefined && start !== '' && Number.isFinite(Number(start))) current.start = Number(start)
      if (fmt) current.fmt = fmt
      return
    }
    if (tag.name !== 'w:p') return
    if (!tag.close && needMark && stack[stack.length - 1]?.inBody) {
      edits.push(intoParagraph(documentXml, tag, bookmark(`${MARK}s${sections.length}`)))
      needMark = false
    }
    const bodyLevel = parent(stack, tag.close ? 2 : 1) === 'w:body'
    if (bodyLevel && (tag.close || tag.self) && paragraphEndsSection) {
      paragraphEndsSection = false
      needMark = true
    }
  }
  return { visit, edits, sections }
}

/** Marks a header or footer part at its first paragraph (`${MARK}h<index>`). */
export function markPart(xml: string, index: number): string {
  for (const tag of tags(xml)) {
    if (tag.name === 'w:p' && !tag.close) return applyEdits(xml, [intoParagraph(xml, tag, bookmark(`${MARK}h${index}`))])
  }
  return xml
}

/** Marks each run holding a footnote reference (`${MARK}n`). */
function footnotesPass(xml: string) {
  void xml
  const edits: Edit[] = []
  const visit = (tag: Tag, stack: Open[]) => {
    if (tag.name !== 'w:footnoteReference' || tag.close) return
    const run = stack[stack.length - 1]?.run
    if (run) edits.push({ at: run.start, put: bookmark(`${MARK}n`) })
  }
  return { visit, edits }
}

export interface FormatMark {
  kind: 'run' | 'paragraph' | 'row-ins' | 'row-del'
  author: string
  date?: string
}

// docx-preview reads only runs inside these: a mark is put before the container instead
const RUN_ONLY = new Set(['w:hyperlink', 'w:smartTag'])

/**
 * Marks each formatting change (`${MARK}f<n>`, n from `first`): a run with w:rPrChange (before the
 * run), a paragraph with w:pPrChange (after its properties), and a row inserted or deleted as a
 * whole (w:trPr holding w:ins or w:del: in the row's first paragraph).
 */
function formatPass(xml: string, first: number) {
  const edits: Edit[] = []
  const marks: FormatMark[] = []
  const add = (mark: FormatMark, place: (put: string) => Edit) => {
    edits.push(place(bookmark(`${MARK}f${first + marks.length}`)))
    marks.push(mark)
  }
  let pendingParagraph: FormatMark | null = null
  let pendingRow: FormatMark | null = null
  const visit = (tag: Tag, stack: Open[]) => {
    if (tag.close) {
      if (tag.name === 'w:pPr' && pendingParagraph && parent(stack, 2) === 'w:p') {
        add(pendingParagraph, (put) => ({ at: tag.end, put }))
        pendingParagraph = null
      }
      return
    }
    const who = { author: attr(tag.attrs, 'author') ?? '', date: attr(tag.attrs, 'date') }
    if (tag.name === 'w:rPrChange' && parent(stack) === 'w:rPr' && parent(stack, 2) === 'w:r') {
      const runAt = stack.length - 2
      const target = RUN_ONLY.has(stack[runAt - 1]?.name ?? '') ? stack[runAt - 1] : stack[runAt]
      add({ kind: 'run', ...who }, (put) => ({ at: target.start, put }))
      return
    }
    if (tag.name === 'w:pPrChange' && parent(stack) === 'w:pPr' && parent(stack, 2) === 'w:p') {
      pendingParagraph = { kind: 'paragraph', ...who }
      return
    }
    if ((tag.name === 'w:ins' || tag.name === 'w:del') && parent(stack) === 'w:trPr') {
      pendingRow = { kind: tag.name === 'w:ins' ? 'row-ins' : 'row-del', ...who }
      return
    }
    if (tag.name === 'w:p' && pendingRow) {
      const row = pendingRow
      pendingRow = null
      add(row, (put) => intoParagraph(xml, tag, put))
    }
  }
  return { visit, edits, marks }
}

const VISIBLE = new Set(['w:t', 'w:delText', 'w:tab', 'w:drawing', 'w:pict', 'w:object', 'w:sym', 'w:tbl', 'w:footnoteReference', 'w:endnoteReference'])

/** Paragraph styles that start a page, their own or through the style they are based on. */
function pageBreakStyles(stylesXml: string): Set<string> {
  const based = new Map<string, string>()
  const own = new Set<string>()
  for (const m of stylesXml.matchAll(/<w:style\b[^>]*w:styleId="([^"]*)"[^>]*>([\s\S]*?)<\/w:style>/g)) {
    const [, id, inner] = m
    const base = /<w:basedOn w:val="([^"]*)"/.exec(inner)?.[1]
    if (base) based.set(id, base)
    const pbb = /<w:pageBreakBefore\b([^>]*)\/>/.exec(inner)
    if (pbb && !/w:val="(?:0|false|off)"/.test(pbb[1])) own.add(id)
  }
  const out = new Set<string>()
  for (const id of new Set([...based.keys(), ...own])) {
    let at: string | undefined = id
    for (let hops = 0; at && hops < 20; hops++, at = based.get(at)) {
      if (own.has(at)) {
        out.add(id)
        break
      }
    }
  }
  return out
}

/**
 * Drops each w:lastRenderedPageBreak that repeats a page break with nothing visible between: after
 * a manual page break (or another saved one), or at the top of a paragraph that already starts a
 * page. docx-preview breaks at both, so the page between was drawn empty. Only body-level
 * paragraphs are looked at: docx-preview breaks nowhere else.
 */
function breaksPass(documentXml: string, stylesXml: string) {
  const breakStyles = pageBreakStyles(stylesXml)
  const edits: Edit[] = []
  let seenSinceBreak = true
  // the last manual or saved break, while nothing visible follows it
  let lastBreak: Tag | null = null
  let paragraphStartsPage = false
  const drop = (tag: Tag) => edits.push({ at: tag.start, cut: tag.end - tag.start, put: '' })
  // is stack[at] a w:p whose ancestors are the body (and body-level content controls) only?
  const bodyParagraph = (stack: Open[], at: number) =>
    stack[at]?.name === 'w:p' && at > 0 && stack[at - 1].inBody && stack[at - 1].bodyPath
  const visit = (tag: Tag, stack: Open[]) => {
    if (tag.close) return
    const top = stack.length - 1
    if (tag.name === 'w:p') {
      paragraphStartsPage = false
      return
    }
    // the paragraph's own properties (not old ones kept in a w:pPrChange)
    const ownPPr = parent(stack) === 'w:pPr' && bodyParagraph(stack, top - 1)
    const startsPage =
      ownPPr &&
      ((tag.name === 'w:pageBreakBefore' && !/w:val="(?:0|false|off)"/.test(tag.attrs)) || (tag.name === 'w:pStyle' && breakStyles.has(attr(tag.attrs, 'val') ?? '')))
    if (startsPage) {
      if (paragraphStartsPage) return
      paragraphStartsPage = true
      // a break just before a paragraph that starts its own page would leave an empty page
      if (!seenSinceBreak && lastBreak) drop(lastBreak)
      seenSinceBreak = false
      lastBreak = null
      return
    }
    const inBodyRun = parent(stack) === 'w:r' && bodyParagraph(stack, top - 1)
    if (tag.name === 'w:br' && attr(tag.attrs, 'type') === 'page') {
      if (!inBodyRun) return
      seenSinceBreak = false
      lastBreak = tag
      return
    }
    if (tag.name === 'w:lastRenderedPageBreak') {
      if (!inBodyRun) return
      if (!seenSinceBreak) drop(tag)
      else lastBreak = tag
      seenSinceBreak = false
      return
    }
    if (VISIBLE.has(tag.name)) {
      // a tab STOP (<w:tabs><w:tab/>) is not a tab; an empty <w:t/> or <w:t></w:t> draws nothing
      if (tag.name === 'w:tab' && parent(stack) !== 'w:r') return
      if ((tag.name === 'w:t' || tag.name === 'w:delText') && (tag.self || documentXml.startsWith(`</${tag.name}>`, tag.end))) return
      seenSinceBreak = true
      lastBreak = null
    }
  }
  return { visit, edits }
}

type Visit = (tag: Tag, stack: Open[]) => void

/** One walk over the xml for several passes; their edits are applied together, in pass order. */
function walkAll(xml: string, visits: Visit[]) {
  walk(xml, (tag, stack) => {
    for (const visit of visits) visit(tag, stack)
  })
}

const BREAK_MARKUP = /lastRenderedPageBreak|pageBreakBefore/
const needsBreaks = (xml: string, stylesXml: string) => BREAK_MARKUP.test(xml) || BREAK_MARKUP.test(stylesXml)
// a property change, or a row with an ins or del in its properties
const needsFormat = (xml: string) => xml.includes('PrChange') || /<w:trPr>(?:(?!<\/w:trPr>)[^])*?<w:(?:ins|del)\b/.test(xml)

/** Marks each section's first paragraph and reads its page numbering (see sectionsPass). */
export function markSections(documentXml: string): { xml: string; sections: SectionNumbering[] } {
  const pass = sectionsPass(documentXml)
  walk(documentXml, pass.visit)
  return { xml: applyEdits(documentXml, pass.edits), sections: pass.sections }
}

/** Marks each run holding a footnote reference (`${MARK}n`). */
export function markFootnoteRefs(xml: string): string {
  if (!xml.includes('<w:footnoteReference')) return xml
  const pass = footnotesPass(xml)
  walk(xml, pass.visit)
  return applyEdits(xml, pass.edits)
}

/** Marks each formatting change and each row inserted or deleted whole (see formatPass). */
export function markFormatChanges(xml: string, first: number): { xml: string; marks: FormatMark[] } {
  if (!needsFormat(xml)) return { xml, marks: [] }
  const pass = formatPass(xml, first)
  walk(xml, pass.visit)
  return { xml: applyEdits(xml, pass.edits), marks: pass.marks }
}

/** Drops doubled page breaks (see breaksPass). */
export function dropDoubledPageBreaks(documentXml: string, stylesXml: string): string {
  if (!needsBreaks(documentXml, stylesXml)) return documentXml
  const pass = breaksPass(documentXml, stylesXml)
  walk(documentXml, pass.visit)
  return applyEdits(documentXml, pass.edits)
}

/**
 * The body's passes in ONE walk (a large body is walked once, not four times): doubled page breaks
 * dropped, footnote references, formatting changes and sections marked. Moves and simple fields are
 * converted first, as they change the text the others read.
 */
export function prepareBodyXml(documentXml: string, stylesXml: string): { xml: string; sections: SectionNumbering[]; marks: FormatMark[] } {
  const xml = convertMoves(expandSimpleFields(joinStyleSeparators(plainNoteRefRuns(unwrapContentControls(stripOwnMarks(documentXml))))))
  const passes: { visit: Visit; edits: Edit[] }[] = []
  if (needsBreaks(xml, stylesXml)) passes.push(breaksPass(xml, stylesXml))
  if (xml.includes('<w:footnoteReference')) passes.push(footnotesPass(xml))
  const format = needsFormat(xml) ? formatPass(xml, 0) : undefined
  if (format) passes.push(format)
  const sections = sectionsPass(xml)
  passes.push(sections)
  walkAll(xml, passes.map((p) => p.visit))
  return { xml: applyEdits(xml, passes.flatMap((p) => p.edits)), sections: sections.sections, marks: format?.marks ?? [] }
}
