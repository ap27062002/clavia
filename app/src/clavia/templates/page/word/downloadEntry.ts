// Area E — Download, as one call every screen uses: the row ⋯ of the Templates list (area A hooks
// `downloadMenuItem` into its row menu), the header's Download in Clavia mode, and Open in Word's fallback.
// legal-template.download.r.a-docx-with-placeholders-in-the-style: the browser saves "<name>.docx" and the one
// message area says "Downloading <name>.docx". Nothing is stored and nothing is written in Activity.
import { toast } from 'sonner'
import type { ListMenuItem } from '@/clavia/shared/ListPage'
import { downloadTemplate, refusalWords, saveFile } from '@/clavia/templates/api/word'

/** Saves a file already made and says so. */
export function saveAndSay(blob: Blob, fileName: string) {
  saveFile(blob, fileName)
  toast(`Downloading ${fileName}`, { closeButton: true })
}

/** Downloads the template as the person gets it (draft or published) and says so; a refusal is said in the message area. */
export function downloadAndSay(id: string): Promise<boolean> {
  return downloadTemplate(id)
    .then(({ blob, fileName }) => {
      saveAndSay(blob, fileName)
      return true
    })
    .catch((e: unknown) => {
      toast(refusalWords(e))
      return false
    })
}

/**
 * The row ⋯ Download item (screen.templates-list.row-download), for every template the person may see, in any
 * status (legal-template.download.r.who-may). Area A: `items.push(downloadMenuItem())`.
 */
export function downloadMenuItem<R extends { id: string }>(): ListMenuItem<R> {
  return { label: 'Download', icon: 'download', onSelect: (r) => downloadAndSay(r.id) }
}
