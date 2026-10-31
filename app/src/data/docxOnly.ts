// LB-192: a request takes only Word .docx documents, for a new document and for a new version
// alike (legal-document.r.a-document-and-each-version-is-a-docx-file,
// dec.2026-10-30.documents-are-docx-only). This is the one place the screen decides it, so every
// upload control on intake reads the same test and says the same sentence. `Legal Document | Add`
// refuses the same files on the server with the same sentence, so a caller that skips this screen
// (the chat agent, a crafted call) is refused too.
//
// Documents already stored in another format are NOT touched by this: they stay listed and
// downloadable as they are. Only what is added from now on is tested.

/** What the file pickers offer. `accept` narrows the dialog only — "All files" and a drop
 *  still reach the handler, which is why every handler also runs `splitDocx`. */
export const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
export const DOCX_ACCEPT = `.docx,${DOCX_MIME}`
/** The uploader's own allow-list (Uppy takes extensions and mime types). */
export const DOCX_FILE_TYPES = ['.docx', DOCX_MIME]

/** True when the file's name ends in `.docx`, in any case. The name decides, not the mime type:
 *  browsers leave the type empty or guess it, and a .docx renamed to .pdf is not a .docx to us. */
export function isDocx(name: string | null | undefined): boolean {
  return /\.docx$/i.test((name ?? '').trim())
}

/** The one sentence a refused file is named in — the same words the server answers with. */
export function docxRefusal(names: string[]): string {
  const list =
    names.length <= 1
      ? (names[0] ?? 'This file')
      : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return `Only Word .docx files can be added. ${list} ${names.length > 1 ? 'were' : 'was'} not added.`
}

/** Splits what was picked or dropped into the .docx files to add and the names of the rest.
 *  `message` is the refusal to show, or '' when nothing was refused. */
export function splitDocx<T extends { name: string }>(picked: T[]): { ok: T[]; refused: string[]; message: string } {
  const ok = picked.filter((f) => isDocx(f.name))
  const refused = picked.filter((f) => !isDocx(f.name)).map((f) => f.name)
  return { ok, refused, message: refused.length ? docxRefusal(refused) : '' }
}
