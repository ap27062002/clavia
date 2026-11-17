// A .docx drawn as one self-contained html page, for a sandboxed frame (view only).
//
// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/
// adapters/docx/renderDocxHtml.ts): the same docx-preview options, the same parsed-tree and DOM
// fixups, the same frame CSP and styles. Added here, from this app's own preview (LB-140, #475,
// #477) and from checking real files: Word's stand-in fonts as data URIs, the file's hyphenation
// setting, symbol bullets and each level's number format from numbering.xml, light words on a dark
// table fill, each tracked change's author on hover, and the check that the drawn body text is the
// file's, to the character. Not taken: the platform's comment markers (comments are off, see OPTIONS).
import JSZip from 'jszip'
import { fixBulletStyles } from '@/clavia/shared/docxBullets'
import { compareDocxText, docxBodyText, type TextCheck } from '@/clavia/shared/docxText'
import { cellFill, darkFill } from '@/data/liveDocMd'
import { markChangeAuthors, trackedChanges } from './changeAuthors'
import { finishDrawnMarks, FORMAT_ATTR, ROW_ATTR } from './drawnMarks'
import { fillLastColumnsPageSequentially, mapSymbolBullets, suppressUnnumberedLevelIndents } from './fidelityFixups'
import { frameFontCss } from './frameFonts'
import { finishHeaderArt, placeHeaderArt } from './headerImages'
import { neutralizeDocxLinks } from './neutralizeDocxLinks'
import { markHeadingRows, markKeepNext, paginate, REPEAT_ATTR } from './paginate'
import { prepareDocx } from './prepareDocx'
import { collectSectionProps, inheritHeaderFooterRefs } from './sectionInheritance'
import { collectSplitContinuationLeads, markSplitContinuations, SPLIT_CONTINUATION_CLASS } from './splitContinuations'
import { hoistRunFontSizes } from './styleOverrides'
import { DOC_STYLES_MARKER, orderNumberingBeforeStyles } from './styleSheetOrder'
import { footnoteNumberSups } from './noteMarks'
import { alignBidiParagraphs, rtlTableCss } from './bidiLayout'
import { markColumnBreaks, settleColumnBreaks } from './columnBreaks'
import { frameWidth, openLayoutFrame } from './layoutFrame'
import { alignDisplayMath, displayMathAlignments } from './displayMath'
import { drawLineNumbers, markSuppressedLineNumbers } from './lineNumbers'
import { drawSectionBorders, readSectionDecor } from './sectionDecor'
import { drawableObjects, undrawnObjectText, withUndrawnText } from './wordObjects'
import { breakBeforeSections, dropEmptyPages, finishBandLayout, finishWordLayout, fixParsedTree, moveLeadingPageBreaks } from './wordFidelity'

export const CLASS_NAME = 'docx'

// Isolate untrusted docx content in a sandboxed iframe: the sandbox disables all scripts and gives
// it an opaque origin, and the CSP blocks every external fetch (only self-contained data: images
// and fonts, and inline styles). Link navigation is handled by neutralizeDocxLinks.
export const CSP = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; media-src data:"

// The platform's frame styles, one entry per rule (renderDocxHtml.ts FRAME_STYLE), then ours:
// - pages on the app's paper: a soft shadow and a gap between pages instead of the library's grey
// - pages centred only while they fit (safe center): the frame is scaled from the most common page
//   width (measurePageWidths), and a wider page (a landscape section) starts at the left edge,
//   where it can be scrolled sideways, instead of being cut off on both sides
// - a shaded cell whose fill is dark draws Word's automatic-colour words light (#477)
// - people's tracked changes in the app's red/green, not the platform's blue (LB-581, pm:answers.md
//   "inserted words green and underlined, deleted words red and struck through")
// - a formatting change (LB-506): its words with a dotted green underline, its paragraph with a
//   green bar in the margin; a row inserted whole green, deleted whole red, as Word marks them
export const FRAME_STYLE = `
html,body{margin:0;padding:0;background:transparent}
body .${CLASS_NAME}-wrapper{background:transparent;padding:12px 12px 24px;align-items:safe center}
body .${CLASS_NAME}-wrapper>section.${CLASS_NAME}{box-shadow:0 1px 2px rgba(20,20,19,.08),0 12px 28px -18px rgba(20,20,19,.3);margin-bottom:24px}
body .${CLASS_NAME}-wrapper>section.${CLASS_NAME}:last-child{margin-bottom:0}
.${CLASS_NAME} ins{text-decoration:underline;text-decoration-color:rgba(31,110,70,.45);text-underline-offset:3px;color:#1F6E46;background:#E8F2EC;border-radius:2px}
.${CLASS_NAME} del{text-decoration:line-through;text-decoration-color:rgba(180,72,60,.6);color:#B4483C}
.${CLASS_NAME} :where(td,th){padding:4pt 5.4pt}
.${CLASS_NAME} p.${SPLIT_CONTINUATION_CLASS}::before{content:none}
.${CLASS_NAME} p.${SPLIT_CONTINUATION_CLASS}{text-indent:0}
.${CLASS_NAME} td[data-dark-fill]{color:#fff}
.${CLASS_NAME} [${FORMAT_ATTR}=run]{text-decoration:underline dotted rgba(31,110,70,.75);text-underline-offset:3px}
.${CLASS_NAME} p[${FORMAT_ATTR}=paragraph]{position:relative}
.${CLASS_NAME} p[${FORMAT_ATTR}=paragraph]::after{content:"";position:absolute;left:-40px;top:0;bottom:0;border-left:2px solid #1F6E46}
.${CLASS_NAME} tr[${ROW_ATTR}=ins]>td{background:#E8F2EC}
.${CLASS_NAME} tr[${ROW_ATTR}=del]>td{background:#F8E7E4}
.${CLASS_NAME} td[data-dark-fill] :is(p,span):not([style^="color"]):not([style*=" color"]):not([style*=";color"]){color:#fff}
`

// docx-preview registers comment ranges in the HOST document's CSS highlight registry under this
// key (comments are off here, but the release stays, as in the platform's copy, should they be
// turned on). It cannot cross into the frame and would pin the staging tree in memory: dropped after.
const COMMENT_HIGHLIGHT_KEY = `${CLASS_NAME}-comments`

const PT_TO_PX = 96 / 72
// .docx-wrapper's side padding (FRAME_STYLE): part of the page's natural width
const WRAPPER_GUTTER_PX = 12

/** The platform's docx-preview options (renderDocxHtml.ts OPTIONS), word for word. */
export const OPTIONS = {
  className: CLASS_NAME,
  inWrapper: true,
  breakPages: true,
  // Must be false despite the name: true puts every <w:sectPr> on its own page, where Word flows
  // continuous sections onto the same page. Off, Word's own cached page-break markers are used.
  ignoreLastRenderedPageBreak: false,
  // Off, a redline is silently flattened: <w:ins> reads as accepted and <w:del> text vanishes.
  renderChanges: true,
  // ON in the platform; OFF here until the PM decides (q.legal-document-view-only-word-comments). A
  // stored file carries its own Word comments, and drawing them would show every one to everyone who
  // opens the version, where Download gives each person only the threads they may read.
  renderComments: false,
  // base64 keeps images inside the srcdoc: object URLs are unreachable from an opaque origin
  useBase64URL: true,
}

export interface DocxRender {
  srcDoc: string
  /** The most common page width: the frame is scaled from it. Undefined when no page width can be read; the frame is then not scaled. */
  naturalWidth: number | undefined
  /** The widest page's width: shown whole when the panel has room, else scrolled to inside the frame. */
  widestWidth: number | undefined
  /** whether the drawn body text is the file's, character for character */
  check: TextCheck
}

/**
 * The frame's natural width and its widest page's, each plus the wrapper's gutters. The natural
 * width is the MOST COMMON page width (a tie goes to the first page's): the frame is scaled from it,
 * so one landscape section does not shrink every portrait page (review of #770; Word keeps the
 * portrait scale and draws the wide page wider). A wider page is drawn at the same scale and scrolls
 * sideways inside the frame (FRAME_STYLE's safe center keeps its left edge reachable); before, the
 * first page alone was read and a later wider page was cut off on both sides (loop3 bug hunt:
 * n16-orient, uk-msc-sched). Both undefined when no page's width can be read.
 */
export function measurePageWidths(staging: HTMLElement): { natural: number | undefined; widest: number | undefined } {
  const counts = new Map<number, number>()
  for (const page of staging.querySelectorAll<HTMLElement>(`section.${CLASS_NAME}`)) {
    const width = page.style.width
    if (!width.endsWith('pt')) continue
    const points = Number.parseFloat(width)
    if (!Number.isFinite(points) || points <= 0) continue
    const px = Math.round(points * PT_TO_PX) + WRAPPER_GUTTER_PX * 2
    counts.set(px, (counts.get(px) ?? 0) + 1)
  }
  if (counts.size === 0) return { natural: undefined, widest: undefined }
  let natural = 0
  let most = 0
  // a Map keeps first-seen order, so a tie keeps the earlier page's width
  for (const [px, n] of counts) if (n > most) [natural, most] = [px, n]
  return { natural, widest: Math.max(...counts.keys()) }
}

function releaseCommentHighlight() {
  const highlights = (globalThis.CSS as { highlights?: { delete: (key: string) => void } } | undefined)?.highlights
  highlights?.delete(COMMENT_HIGHLIGHT_KEY)
}

function throwIfAborted(signal?: AbortSignal) {
  if (signal?.aborted) throw new DOMException('docx render aborted', 'AbortError')
}

/**
 * The body text docx-preview drew: every text node under each page's <article>, in order, leaving
 * out deleted tracked text (a <del>) and equations (<math>), which the file's body text leaves out too.
 */
export function drawnBodyText(root: HTMLElement, { footnoteNumbers = true } = {}): string {
  let out = ''
  const doc = root.ownerDocument
  // footnotes that restart each page: their numbers are left out on both sides (docxBodyText)
  const skip = footnoteNumbers ? undefined : footnoteNumberSups(root)
  for (const article of root.querySelectorAll(`section.${CLASS_NAME} > article`)) {
    const walker = doc.createTreeWalker(article, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const text = walker.currentNode as Text
      // a table's heading row repeated on the next page (paginate.ts) is the file's text once
      // an equation is left out on both sides (docxBodyText): its drawn signs are not the file's text
      if (text.parentElement?.closest(`del, math, [${REPEAT_ATTR}]`)) continue
      if (skip && skip.has(text.parentElement?.closest('sup') as Element)) continue
      out += text.data
    }
  }
  return out
}

/**
 * A shaded cell whose fill is dark is marked, so its words in Word's automatic colour are drawn
 * light (#477). Read off the cell's own style: the staging tree is never laid out.
 */
export function markDarkFills(root: HTMLElement): void {
  for (const cell of root.querySelectorAll<HTMLElement>(`section.${CLASS_NAME} td`)) {
    const fill = cellFill(cell.style.backgroundColor)
    if (fill && darkFill(fill)) cell.dataset.darkFill = ''
  }
}

/** Word hyphenates only when the document turns it on; docx-preview's own sheet turns it on always. */
export function autoHyphenation(settingsXml: string): boolean {
  return /<w:autoHyphenation(?![^>]*w:val="(?:0|false|off)")[^>]*\/>/.test(settingsXml)
}

/**
 * Style text with every `<` written as the CSS escape `\3c `, so nothing from the file (a style id
 * holding `</style>`) can close the <style> element once the tree is serialized into the srcdoc.
 * In CSS, `\3c ` is the same character, so a selector keeps its meaning.
 */
export function sealStyleText(css: string): string {
  return css.replace(/</g, '\\3c ')
}

/** Seals the text of every <style> in the drawn tree (sealStyleText). */
export function sealStyles(root: ParentNode): void {
  for (const style of root.querySelectorAll('style')) {
    const text = style.textContent ?? ''
    if (text.includes('<')) style.textContent = sealStyleText(text)
  }
}

/**
 * The srcdoc as the frame will parse it, with its links neutralized again on that parse: whatever
 * the serialization let through (it should be nothing once styles are sealed) cannot navigate the
 * frame. Without a DOMParser (no DOM), the srcdoc is returned as it is.
 */
export function finishSrcDoc(srcDoc: string): string {
  if (typeof DOMParser === 'undefined') return srcDoc
  const parsed = new DOMParser().parseFromString(srcDoc, 'text/html')
  neutralizeDocxLinks(parsed.documentElement)
  return `<!doctype html>${parsed.documentElement.outerHTML}`
}

/** The body as docx-preview is to read it: wordObjects.ts drawableObjects, lineNumbers.ts marks. */
async function drawableBody(zip: JSZip, fileXml: string): Promise<string> {
  const read = async (path: string) => await zip.file(path)?.async('string')
  const xml = await drawableObjects(fileXml, read, (path) => zip.file(path) !== null)
  if (!xml.includes('<w:lnNumType')) return xml
  return markSuppressedLineNumbers(xml, (await zip.file('word/styles.xml')?.async('string')) ?? '')
}

export async function renderDocxToHtml(buffer: ArrayBuffer, signal?: AbortSignal): Promise<DocxRender> {
  throwIfAborted(signal)
  const { parseAsync, renderDocument } = await import('docx-preview')
  const zip = await JSZip.loadAsync(buffer)
  const fileXml = await zip.file('word/document.xml')?.async('string')
  if (!fileXml) throw new Error('This is not a Word document: it has no word/document.xml.')
  const settingsXml = (await zip.file('word/settings.xml')?.async('string')) ?? ''
  // `let`: once its pages are cut, the tree to finish is the measuring frame's (paginate.ts)
  let staging: HTMLElement = document.createElement('div')

  throwIfAborted(signal)
  // moves, simple fields and doubled page breaks rewritten, page numbers and changes marked (LB-506)
  // embedded objects' pictures, right-to-left tables, unnumbered lines' marks (wordObjects.ts, lineNumbers.ts)
  const prepared = await prepareDocx(zip, await drawableBody(zip, fileXml), buffer)
  const documentXml = prepared.documentXml
  // read after prepareDocx: a list's own whole level is folded into its numbering there
  const numberingXml = await zip.file('word/numbering.xml')?.async('string')
  throwIfAborted(signal)
  // renderAsync is these two steps; splitting them is the one place the parsed tree can be repaired
  const parsed = await parseAsync(prepared.buffer, OPTIONS)
  throwIfAborted(signal)
  inheritHeaderFooterRefs(collectSectionProps(parsed))
  suppressUnnumberedLevelIndents(parsed)
  mapSymbolBullets(parsed)
  moveLeadingPageBreaks(parsed)
  // after it: a section whose first paragraph now breaks the page needs no break of its own
  breakBeforeSections(parsed)
  const splitLeads = collectSplitContinuationLeads(parsed)
  // tab stops, list counters, first-page headers… (wordFidelity.ts)
  const layout = await fixParsedTree(parsed, zip, CLASS_NAME)
  // right-to-left paragraphs' sides, column breaks (bidiLayout.ts, columnBreaks.ts)
  alignBidiParagraphs(parsed)
  const columnBreaks = markColumnBreaks(parsed)
  throwIfAborted(signal)
  // what the page cut needs to find in the drawn tree (paginate.ts)
  markKeepNext(parsed)
  markHeadingRows(parsed, documentXml)
  // a header's floating pictures placed as Word places them, and its watermark (headerImages.ts)
  await placeHeaderArt(parsed, async (path) => await zip.file(path)?.async('string'))
  try {
    const nodes = await renderDocument(parsed, OPTIONS)
    throwIfAborted(signal)
    for (const node of orderNumberingBeforeStyles(nodes)) staging.appendChild(node)
    // a page left empty where docx-preview broke the same page twice (leadingBreaks.ts)
    dropEmptyPages(staging, CLASS_NAME)

    hoistRunFontSizes(staging, DOC_STYLES_MARKER, CLASS_NAME)
    // ours: the bullets mapSymbolBullets does not know, and each level's own number format
    fixBulletStyles(staging, numberingXml)
    markSplitContinuations(staging, splitLeads)
    fillLastColumnsPageSequentially(staging)
    neutralizeDocxLinks(staging)
    markDarkFills(staging)
    markChangeAuthors(staging, trackedChanges(documentXml), CLASS_NAME)
    finishHeaderArt(staging)
    // column breaks, kept only where the laid-out columns fit their page (columnBreaks.ts)
    if (columnBreaks.marks) await settleColumnBreaks(staging, CLASS_NAME, async (html) => await openLayoutFrame(html, `${await frameFontCss(html)}\n${FRAME_STYLE}${rtlTableCss(CLASS_NAME)}`, CSP, frameWidth(staging, CLASS_NAME)))
    alignDisplayMath(staging, displayMathAlignments(fileXml))

    // In this order (PR #615):
    //   1. the marks finished once, kept: footnote numbers the text check counts
    //   2. the text check, on the pages as docx-preview drew them
    //   3. any layout fix that moves words or changes heights (tabs, line heights): before the cut
    //   4. the cut (paginate.ts), measured as the frame will draw the pages
    //   5. the marks finished again on the cut pages (page numbers, NUMPAGES), then removed
    finishDrawnMarks(staging, prepared, CLASS_NAME, { keepMarks: true })
    // against the FILE's own text: words moved away are drawn as deleted, so they are left out (LB-506)
    const notes = prepared.footnotes
    const check = compareDocxText(docxBodyText(fileXml, { movesDrawn: true, formFieldsDrawn: prepared.marked, footnotes: notes }), drawnBodyText(staging, { footnoteNumbers: !notes?.restartEachPage }))
    // after the check: tabs drawn at their stops no longer hold the em space the check counts
    finishWordLayout(staging, layout, CLASS_NAME)

    // a style id from the file must not close a <style> when the tree is serialized (review of #478);
    // sealed before the cut, which parses the markup again in its measuring frame
    sealStyles(staging)
    const drawn = staging.innerHTML
    const fonts = await frameFontCss(drawn)
    const hyphens = autoHyphenation(settingsXml) ? '' : `body .${CLASS_NAME}{hyphens:manual}`
    const frameCss = `${fonts}\n${FRAME_STYLE}${rtlTableCss(CLASS_NAME)}\n${hyphens}`
    throwIfAborted(signal)
    const draw = {
      options: OPTIONS,
      finish: (root: HTMLElement) => {
        neutralizeDocxLinks(root)
        finishHeaderArt(root)
        finishBandLayout(root, layout)
      },
    }
    staging = (await paginate(staging, drawn, { className: CLASS_NAME, css: frameCss, csp: CSP, signal, document: parsed, draw, numbering: prepared.sections })).tree
    throwIfAborted(signal)
    // page borders and line numbers, on the cut pages, while the section marks still show where
    // each section begins (sectionDecor.ts, lineNumbers.ts)
    const decor = readSectionDecor(fileXml, settingsXml)
    drawSectionBorders(staging, decor, CLASS_NAME)
    await drawLineNumbers(staging, decor, { className: CLASS_NAME, css: frameCss, csp: CSP })
    throwIfAborted(signal)
    // page numbers, footnote numbers, formatting changes and header/footer authors; marks removed
    finishDrawnMarks(staging, prepared, CLASS_NAME)
    sealStyles(staging)

    // a chart's or SmartArt's words are not drawn: counted by the check, so the note says so (wordObjects.ts)
    const undrawn = await undrawnObjectText(fileXml, async (path) => await zip.file(path)?.async('string'))
    throwIfAborted(signal)
    const body = staging.innerHTML
    const widths = measurePageWidths(staging)
    return {
      srcDoc: finishSrcDoc(
        `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${CSP}"><style>${frameCss}</style></head><body>${body}</body></html>`,
      ),
      naturalWidth: widths.natural,
      widestWidth: widths.widest,
      check: withUndrawnText(check, undrawn),
    }
  } finally {
    releaseCommentHighlight()
  }
}
