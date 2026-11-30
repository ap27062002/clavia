// Area E — the words of a document attached with the paperclip on Use Template, read in the browser so the describe
// box can fill the fields from it (screen.use-template.attach). The picker offers PDF, DOC and DOCX; a .docx gives its
// paragraphs here. Any other file, a PDF or DOC (no reader in the browser yet: backend owed), or one that cannot be
// opened gives nothing, and the page says "<file> could not be read." and fills nothing from it
// (legal-template.fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files, as the page stood).
import JSZip from 'jszip'

/** What the paperclip's file picker offers. */
export const ATTACH_ACCEPT = '.pdf,.doc,.docx'

/** The words "<file> could not be read." */
export const couldNotRead = (fileName: string) => `${fileName} could not be read.`

const unesc = (x: string) => x.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

/** A .docx's paragraphs as text, one a line (any w:p, with or without attributes). */
export function docxParagraphs(xml: string): string[] {
  return [...xml.matchAll(/<w:p[\s>][\s\S]*?<\/w:p>/g)]
    .map((m) => unesc([...m[0].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((t) => t[1]).join('')))
    .filter((p) => p.trim())
}

/** The file's words, or null when they cannot be read here. */
export async function readAttached(file: File): Promise<string | null> {
  const name = file.name.toLowerCase()
  try {
    if (name.endsWith('.docx')) {
      const zip = await JSZip.loadAsync(await file.arrayBuffer())
      const xml = await zip.file('word/document.xml')?.async('string')
      const text = xml ? docxParagraphs(xml).join('\n') : ''
      return text.trim() ? text : null
    }
  } catch {
    return null
  }
  return null
}
