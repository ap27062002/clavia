// Area E — the header button where Open in Word stands (screen.template-page.open-in-word,
// feat.template-word-and-download).
// - Word mode (the setting is Word and SharePoint is connected): Open in Word, for the owner, Legal Admins and
//   Editors only; hidden, not greyed, from a Commenter and from everyone else (legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word),
//   and while the template is read only, Archived or an older version on show (r.not-for-a-read-only-template).
// - Clavia mode, or Word mode with SharePoint missing (legal-template.c.wording-is-edited-in-word counts it as
//   Clavia): Download, for everyone who may see the template (legal-template.download.r.the-header-download-in-clavia-mode).
import { useState } from 'react'
import { toast } from 'sonner'
import word from '@/clavia/icons/brand/word.svg'
import { openInWord, refusalWords, wordModeLive } from '@/clavia/templates/api/word'
import { usePage } from '@/clavia/templates/page/context'
import { downloadAndSay, saveAndSay } from '@/clavia/templates/page/word/downloadEntry'
import { wordButtonKind } from '@/clavia/templates/page/word/wordLines'

export default function WordButton() {
  const { t, viewer, can, serverRead } = usePage()
  const [busy, setBusy] = useState(false)
  // a template the server read: Word mode is its Read get `mode` (the wiring guide's wordModeLive row), and Open in
  // Word has no server call, so in Word mode nothing is drawn here; in Clavia mode Download is (LB-1552)
  const live = serverRead ? serverRead.mode === 'word' : wordModeLive(viewer.settings)
  const kind = wordButtonKind(live, can)
  if (!kind) return null
  const name = t.name || 'Untitled template'

  const onClick = () => {
    if (busy) return
    setBusy(true)
    if (kind === 'download') {
      // a server template is downloaded by the key its Read get answered, never by what the store row holds
      void downloadAndSay(t.id, serverRead?.template?.key, name).finally(() => setBusy(false))
      return
    }
    void openInWord(t.id)
      .then((r) => {
        if (r.kind === 'download') return saveAndSay(r.blob, r.fileName)
        // PM: Word for the web should open the one SharePoint file in a new tab here (window.open(r.url)); there is
        // no real file yet, so the session is only recorded and said.
        toast(`“${name}” is open in Word`, { description: 'Your changes come back into the draft when the Word session closes.' })
      })
      .catch((e: unknown) => toast(refusalWords(e)))
      .finally(() => setBusy(false))
  }

  return (
    <button className="btn mx-word" type="button" onClick={onClick} disabled={busy} aria-busy={busy || undefined}>
      <img src={word} alt="" aria-hidden="true" />
      {kind === 'open' ? 'Open in Word' : 'Download'}
    </button>
  )
}
