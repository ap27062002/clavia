// Word's default fonts inside the document frame, for machines that do not have them (LB-140).
//
// A .docx names its fonts (Calibri, Cambria). Where one is missing the browser falls back to a
// font of other widths, and lines break in other places than Word breaks them. Carlito and
// Caladea (SIL OFL) are metric-compatible stand-ins, registered UNDER WORD'S NAMES after the
// real font, so a machine with Calibri still uses Calibri. Each face asks for its own local file
// (localFaceSrc, LB-910).
//
// The frame is sandboxed with a CSP that loads fonts from `data:` only (render.ts), so the
// faces go in as data URIs, and only the families the document actually names.
import carlito400 from '@fontsource/carlito/files/carlito-latin-400-normal.woff2?url'
import carlito400i from '@fontsource/carlito/files/carlito-latin-400-italic.woff2?url'
import carlito700 from '@fontsource/carlito/files/carlito-latin-700-normal.woff2?url'
import carlito700i from '@fontsource/carlito/files/carlito-latin-700-italic.woff2?url'
import caladea400 from '@fontsource/caladea/files/caladea-latin-400-normal.woff2?url'
import caladea400i from '@fontsource/caladea/files/caladea-latin-400-italic.woff2?url'
import caladea700 from '@fontsource/caladea/files/caladea-latin-700-normal.woff2?url'
import caladea700i from '@fontsource/caladea/files/caladea-latin-700-italic.woff2?url'
import { localFaceSrc } from '@/clavia/shared/wordFontFaces'

type Face = [family: 'Calibri' | 'Cambria', url: string, weight: string, style: string]

const FACES: Face[] = [
  ['Calibri', carlito400, '400', 'normal'],
  ['Calibri', carlito400i, '400', 'italic'],
  ['Calibri', carlito700, '700', 'normal'],
  ['Calibri', carlito700i, '700', 'italic'],
  ['Cambria', caladea400, '400', 'normal'],
  ['Cambria', caladea400i, '400', 'italic'],
  ['Cambria', caladea700, '700', 'normal'],
  ['Cambria', caladea700i, '700', 'italic'],
]

/** Each face's data URI, read once per page. */
const read = new Map<string, Promise<string | null>>()

function asDataUri(url: string): Promise<string | null> {
  let p = read.get(url)
  if (!p) {
    p = fetch(url)
      .then((res) => (res.ok ? res.blob() : null))
      .then(
        (blob) =>
          blob &&
          new Promise<string | null>((done) => {
            const reader = new FileReader()
            reader.onload = () => done(typeof reader.result === 'string' ? reader.result.replace(/^data:[^;,]*/, 'data:font/woff2') : null)
            reader.onerror = () => done(null)
            reader.readAsDataURL(blob)
          }),
      )
      .catch(() => null)
    read.set(url, p)
  }
  return p
}

/** The Word families the frame's html names, of the ones there is a stand-in for. */
export function familiesUsed(html: string): Set<Face[0]> {
  const used = new Set<Face[0]>()
  if (/calibri/i.test(html)) used.add('Calibri')
  if (/cambria/i.test(html)) used.add('Cambria')
  return used
}

/**
 * `@font-face` rules for the stand-ins `html` needs, as data URIs. A face that cannot be read is
 * left out: the browser then falls back as it would anyway.
 */
export async function frameFontCss(html: string): Promise<string> {
  const used = familiesUsed(html)
  const faces = FACES.filter(([family]) => used.has(family))
  const rules = await Promise.all(
    faces.map(async ([family, url, weight, style]) => {
      const data = await asDataUri(url)
      return data ? `@font-face{font-family:"${family}";src:${localFaceSrc(family, weight, style)},url(${data}) format("woff2");font-weight:${weight};font-style:${style}}` : ''
    }),
  )
  return rules.filter(Boolean).join('\n')
}
