// Ours: the file's Word markup made drawable before docx-preview parses it (wordMarkup.ts), and
// what the drawn pages need to be finished afterwards (drawnMarks.ts). LB-506.
import type JSZip from 'jszip'
import { trackedChanges, type TrackedChange } from './changeAuthors'
import { footnoteNumbering, markNoteRefs, type NoteNumbering } from './noteMarks'
import { markPositionalTabs } from './tabStops'
import { foldLevelOverrides, resolveStyleLinks, withListLevels } from './numberCounters'
import { withDefaultFontSize } from './docDefaults'
import { drawFormFields } from './formFields'
import {
  convertMoves,
  expandSimpleFields,
  markFormatChanges,
  markPageFields,
  markPart,
  prepareBodyXml,
  stripOwnMarks,
  UnpreparedMarkup,
  unwrapContentControls,
  type FormatMark,
  type SectionNumbering,
} from './wordMarkup'

export interface PreparedDocx {
  /** false when the body could not be prepared: the file is drawn as it came, with nothing to finish */
  marked: boolean
  /** the file with its markup rewritten and marked, for docx-preview */
  buffer: ArrayBuffer
  /** word/document.xml as rewritten: what the body's text and tracked changes are read from */
  documentXml: string
  /** each section's page numbering, in body order */
  sections: SectionNumbering[]
  /** each formatting change, by its mark's number */
  formatMarks: FormatMark[]
  /** each header or footer part's tracked changes, by its mark's number */
  partChanges: TrackedChange[][]
  /** how footnotes are numbered (settings.xml w:footnotePr) */
  footnotes?: NoteNumbering
}

// a part written here is stored as it is: this copy only travels to docx-preview, in memory
const STORED = { compression: 'STORE' as const }

const HEADER_OR_FOOTER = /<w:(?:hdr|ftr)\b/
const NOTES = /<w:(?:footnotes|endnotes)\b/

/** The body prepared for drawing, or undefined when it cannot be (UnpreparedMarkup). */
function prepareBody(documentXml: string, stylesXml: string) {
  try {
    // page fields are numbered in headers and footers only: a body field keeps the number Word saved
    const { xml, sections, marks } = prepareBodyXml(documentXml, stylesXml)
    return { xml, sections, formatMarks: marks }
  } catch (failure) {
    if (failure instanceof UnpreparedMarkup) return undefined
    throw failure
  }
}

/** A part's content controls unwrapped (unwrapContentControls), or the part as it is when refused. */
function unwrapOrKeep(xml: string): string {
  try {
    return unwrapContentControls(xml)
  } catch (failure) {
    if (failure instanceof UnpreparedMarkup) return xml
    throw failure
  }
}

/**
 * Rewrites the parts of an opened .docx in place and returns the new file with what was marked.
 * A part the passes refuse (UnpreparedMarkup) is left as it is; a body they refuse leaves the whole
 * file as it came, drawn as before.
 */
export async function prepareDocx(zip: JSZip, documentXml: string, original: ArrayBuffer): Promise<PreparedDocx> {
  const stylesXml = (await zip.file('word/styles.xml')?.async('string')) ?? ''
  const body = prepareBody(documentXml, stylesXml)
  if (!body) return { marked: false, buffer: original, documentXml, sections: [], formatMarks: [], partChanges: [] }
  const formatMarks = [...body.formatMarks]
  // positional tabs drawn (tabStops.ts), legacy check boxes and drop-downs shown (formFields.ts):
  // in the copy docx-preview reads; the text check counts the form fields too (formFieldsDrawn)
  zip.file('word/document.xml', markPositionalTabs(drawFormFields(body.xml)), STORED)

  // a list that takes its levels from a numbering style is given them, and a list that replaces a
  // whole level gets its own copy of its numbering (numberCounters.ts)
  const numberingXml = await zip.file('word/numbering.xml')?.async('string')

  // a file that sets no font size is drawn at Word's 10pt, not the browser's 16px (docDefaults.ts),
  // and a list style that names no level, and that no level names, is at the first (numberCounters.ts)
  if (stylesXml) {
    const sized = withListLevels(withDefaultFontSize(stylesXml), numberingXml)
    if (sized !== stylesXml) zip.file('word/styles.xml', sized, STORED)
  }
  if (numberingXml) {
    const folded = foldLevelOverrides(resolveStyleLinks(numberingXml))
    if (folded !== numberingXml) zip.file('word/numbering.xml', folded, STORED)
  }

  const partChanges: TrackedChange[][] = []
  const names = Object.keys(zip.files).filter((name) => /^word\/[^/]+\.xml$/i.test(name) && name !== 'word/document.xml').sort()
  for (const name of names) {
    const file = zip.file(name)
    if (!file) continue
    const xml = await file.async('string')
    if (NOTES.test(xml.slice(0, 4000))) {
      // a note's own mark kept for its number (noteMarks.ts), its content controls' words kept
      zip.file(name, markNoteRefs(unwrapOrKeep(xml)), STORED)
      continue
    }
    if (!HEADER_OR_FOOTER.test(xml.slice(0, 4000))) continue
    try {
      let part = markPageFields(convertMoves(expandSimpleFields(unwrapContentControls(stripOwnMarks(xml)))))
      const partFormats = markFormatChanges(part, formatMarks.length)
      part = markPositionalTabs(drawFormFields(markPart(partFormats.xml, partChanges.length)))
      formatMarks.push(...partFormats.marks)
      partChanges.push(trackedChanges(part))
      zip.file(name, part, STORED)
    } catch (failure) {
      if (!(failure instanceof UnpreparedMarkup)) throw failure
    }
  }

  // DEFLATE here lets JSZip copy every untouched part's compressed bytes as they are (images
  // are never inflated); the parts written above are stored, so nothing is compressed again
  const buffer = await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
  const footnotes = footnoteNumbering((await zip.file('word/settings.xml')?.async('string')) ?? '')
  return { marked: true, buffer, documentXml: body.xml, sections: body.sections, formatMarks, partChanges, footnotes }
}
