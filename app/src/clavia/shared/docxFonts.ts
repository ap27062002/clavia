// Word's default fonts, for machines that do not have them (LB-140).
//
// A .docx names its fonts (Calibri, Cambria). Where one is missing the browser falls back to a
// font of other widths, and lines break in other places than Word breaks them. Carlito and
// Caladea (SIL OFL) are metric-compatible: every character has the same width as in Calibri and
// Cambria. They are registered UNDER WORD'S NAMES, after the real font, so a machine with
// Calibri still uses Calibri and every other machine gets the same line breaks. Each face asks for
// its own local file (localFaceSrc, LB-910).
import carlito400 from '@fontsource/carlito/files/carlito-latin-400-normal.woff2?url'
import carlito400i from '@fontsource/carlito/files/carlito-latin-400-italic.woff2?url'
import carlito700 from '@fontsource/carlito/files/carlito-latin-700-normal.woff2?url'
import carlito700i from '@fontsource/carlito/files/carlito-latin-700-italic.woff2?url'
import caladea400 from '@fontsource/caladea/files/caladea-latin-400-normal.woff2?url'
import caladea400i from '@fontsource/caladea/files/caladea-latin-400-italic.woff2?url'
import caladea700 from '@fontsource/caladea/files/caladea-latin-700-normal.woff2?url'
import caladea700i from '@fontsource/caladea/files/caladea-latin-700-italic.woff2?url'
import { localFaceSrc } from '@/clavia/shared/wordFontFaces'

const FACES: [family: string, url: string, weight: string, style: string][] = [
  ['Calibri', carlito400, '400', 'normal'],
  ['Calibri', carlito400i, '400', 'italic'],
  ['Calibri', carlito700, '700', 'normal'],
  ['Calibri', carlito700i, '700', 'italic'],
  ['Cambria', caladea400, '400', 'normal'],
  ['Cambria', caladea400i, '400', 'italic'],
  ['Cambria', caladea700, '700', 'normal'],
  ['Cambria', caladea700i, '700', 'italic'],
]

let added = false

/** Register the stand-ins once; fonts load only when a document actually uses them. */
export function addWordFonts() {
  if (added || typeof document === 'undefined' || !('fonts' in document)) return
  added = true
  for (const [family, url, weight, style] of FACES) {
    document.fonts.add(new FontFace(family, `${localFaceSrc(family, weight, style)}, url(${url}) format("woff2")`, { weight, style }))
  }
}
