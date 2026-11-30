// Area E — Download, as one call every screen uses: the row ⋯ of the Templates list (area A hooks
// `downloadMenuItem` into its row menu), the header's Download in Clavia mode, and Open in Word's fallback.
// legal-template.download.r.a-docx-with-placeholders-in-the-style: the browser saves "<name>.docx" and the one
// message area says "Downloading <name>.docx". Nothing is stored and nothing is written in Activity.
// LB-1552: a template the server knows is downloaded through Legal Template | Word (api/word.ts downloadTemplate); a
// list row passes its key, a page its row's.
import { toast } from 'sonner'
import type { ListMenuItem } from '@/clavia/shared/ListPage'
import { downloadTemplate, refusalWords, saveFile } from '@/clavia/templates/api/word'

/** Saves a file already made and says so. */
export function saveAndSay(blob: Blob, fileName: string) {
  saveFile(blob, fileName)
  toast(`Downloading ${fileName}`, { closeButton: true })
}

/** The downloads still going, by template: a second press while one runs sends nothing (no double send). */
const going = new Set<string>()

/** Is a download of this template still going? */
export const downloadGoing = (id: string) => going.has(id)

/**
 * Downloads the template as the person gets it (draft or published) and says so; a refusal is said in the message
 * area. `key`: the server's key (a list row's, or the page's Read get), so a server template is never read from the
 * store row. `name`: while the server builds the file, "Preparing <name>…" shows, and goes when it lands. A press
 * while one download of the template is going does nothing and answers false.
 */
export function downloadAndSay(id: string, key?: string, name?: string): Promise<boolean> {
  if (going.has(id)) return Promise.resolve(false)
  going.add(id)
  const preparing = `template-download-${id}`
  if (name) toast(`Preparing ${name}…`, { id: preparing })
  return downloadTemplate(id, key)
    .then(({ blob, fileName }) => {
      toast.dismiss(preparing)
      saveAndSay(blob, fileName)
      return true
    })
    .catch((e: unknown) => {
      toast.dismiss(preparing)
      toast(refusalWords(e))
      return false
    })
    .finally(() => going.delete(id))
}

/**
 * The row ⋯ Download item (screen.templates-list.row-download), for every template the person may see, in any
 * status (legal-template.download.r.who-may). Area A: `items.push(downloadMenuItem())`.
 */
export function downloadMenuItem<R extends { id: string; key?: string }>(): ListMenuItem<R> {
  return { label: 'Download', icon: 'download', onSelect: (r) => downloadAndSay(r.id, r.key) }
}
