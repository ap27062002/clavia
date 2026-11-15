// Ours: the second round of Word fidelity (comparison of 14 public contracts against Word's own
// viewer, 2026-11-14), in one place so render.ts calls it twice: on the parsed tree before drawing
// (fixParsedTree) and on the drawn pages after the text check (finishWordLayout).
//   at-least line spacing as a floor ......... atLeastSpacing.ts
//   tab stops, list numbers' tab ............. tabStops.ts
//   contents entries as plain text ........... tocLinks.ts
//   a footnote's own mark, numbered .......... noteMarks.ts
//   first-page and even-page headers ......... headerFooterChoice.ts
//   list numbers in their words' font ........ numberFonts.ts
//   list counters as Word counts them ........ numberCounters.ts
import type JSZip from 'jszip'
import { floorAtLeastLineHeights } from './atLeastSpacing'
import { chooseHeadersAndFooters, type SectionRefs } from './headerFooterChoice'
import { fillNoteMarks, footnoteNumbering, noteCss, type NoteNumbering } from './noteMarks'
import { applyLevelRestarts, applyStartOverrides, deeperResetCss, levelRestarts, orphanLevels, startOverrides } from './numberCounters'
import { numberFontsFromRuns, paragraphFontCss } from './numberFonts'
import type { ParsedDocument } from './parsedTree'
import { collectSectionProps } from './sectionInheritance'
import { DOC_STYLES_MARKER, COMMENT_NODE } from './styleSheetOrder'
import { layoutTabs, numberWidthCss, planTabs, tabCss, type TabPlan } from './tabStops'
import { contentsLinkCss } from './tocLinks'

export { breakBeforeSections, dropEmptyPages, moveLeadingPageBreaks } from './leadingBreaks'

export interface WordLayout {
  tabs: TabPlan[]
  css: string[]
  footnotes: NoteNumbering
}

/** The parsed tree repaired before docx-preview draws it (after the ported passes in render.ts). */
export async function fixParsedTree(parsed: unknown, zip: JSZip, className: string): Promise<WordLayout> {
  const doc = parsed as ParsedDocument
  const read = async (name: string) => (await zip.file(name)?.async('string')) ?? ''
  const [numberingXml, stylesXml, settingsXml] = await Promise.all([read('word/numbering.xml'), read('word/styles.xml'), read('word/settings.xml')])

  chooseHeadersAndFooters(collectSectionProps(doc) as SectionRefs[], doc.settingsPart?.settings?.evenAndOddHeaders ?? false)
  applyStartOverrides(doc, startOverrides(numberingXml))
  applyLevelRestarts(doc, levelRestarts(numberingXml))
  orphanLevels(doc, className)
  const { plans, numberWidths } = planTabs(doc)
  return {
    tabs: plans,
    footnotes: footnoteNumbering(settingsXml),
    css: [deeperResetCss(doc, className), numberWidthCss(numberWidths, className), tabCss(className), contentsLinkCss(stylesXml, className), noteCss(className)],
  }
}

/** The drawn pages finished: line heights, list number fonts, tab stops, note marks, and their rules. */
export function finishWordLayout(staging: HTMLElement, layout: WordLayout, className: string): void {
  const sheets = [...staging.children].filter((el) => el.tagName === 'STYLE')
  const docStyles = sheets.find((el) => el.previousSibling?.nodeType === COMMENT_NODE && el.previousSibling.nodeValue === DOC_STYLES_MARKER)
  const css = [paragraphFontCss(docStyles?.textContent ?? ''), ...layout.css].filter(Boolean).join('\n')
  floorAtLeastLineHeights(staging)
  numberFontsFromRuns(staging, className)
  layoutTabs(staging, layout.tabs)
  fillNoteMarks(staging, className, layout.footnotes)
  const sheet = staging.ownerDocument.createElement('style')
  sheet.textContent = css
  const last = sheets[sheets.length - 1]
  if (last) last.after(sheet)
  else staging.prepend(sheet)
}

/** A header or footer drawn again for the cut pages (paginate.ts): its line heights and tab stops. */
export function finishBandLayout(root: HTMLElement, layout: WordLayout): void {
  floorAtLeastLineHeights(root)
  layoutTabs(root, layout.tabs)
}
