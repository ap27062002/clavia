// Area E — the header button where Open in Word stands (screen.template-page.open-in-word,
// feat.template-word-and-download). The mode always follows the setting (legal-template.c.wording-is-edited-in-word).
// - Word mode: Open in Word, for the owner, Legal Admins and Editors only; hidden, not greyed, from a Commenter and from
//   everyone else (legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word), and while the template is
//   read only, Archived or an older version on show (r.not-for-a-read-only-template). No Download in the header in Word
//   mode; the row ⋯ keeps it. With the company's SharePoint connection down it is still Open in Word, and pressing it
//   nudges the person to sign in to SharePoint: nothing downloads and nothing opens
//   (r.with-no-sharepoint-open-in-word-asks-to-sign-in, dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle).
// - Clavia mode: Download, for everyone who may see the template, a Commenter included, in any status and while an older
//   version is on show (legal-template.download.r.the-header-download-in-clavia-mode, screen.template-page.download);
//   no Open in Word at all (r.open-in-word-follows-the-edit-mode).
// - A template the server read, in Word mode: nothing yet, as Open in Word has no server call (LB-1552 wires Download only).
import { useState } from 'react'
import { toast } from 'sonner'
import word from '@/clavia/icons/brand/word.svg'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { openInWord, refusalWords, sharePointDown, wordModeLive } from '@/clavia/templates/api/word'
import { usePage } from '@/clavia/templates/page/context'
import { downloadAndSay } from '@/clavia/templates/page/word/downloadEntry'
import { headerMay, headerWordKind } from '@/clavia/templates/page/word/wordLines'

export default function WordButton() {
  const { t, viewer, can, serverRead, readOnlyForMe } = usePage()
  const openSettings = useSettingsModal((s) => s.open)
  const [busy, setBusy] = useState(false)
  // a template the server read: Word mode is its Read get `mode` (the wiring guide's wordModeLive row), and Open in
  // Word has no server call, so in Word mode nothing is drawn here; in Clavia mode Download is (LB-1552)
  const live = serverRead ? serverRead.mode === 'word' : wordModeLive(viewer.settings)
  const may = headerMay(can, serverRead, t.status)
  const down = !serverRead && sharePointDown(viewer.settings)
  const kind = headerWordKind(live, down, readOnlyForMe, may)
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
      .then(() => {
        // PM: Word for the web should open the one SharePoint file in a new tab here (window.open(r.url)); there is
        // no real file yet, so the session is only recorded and said.
        toast(`“${name}” is open in Word`, { description: 'Your changes come back into the draft when the Word session closes.' })
      })
      .catch((e: unknown) => {
        // no SharePoint: the nudge to sign in, with the way to the company's connection (Settings › Connectors)
        if (e instanceof TemplateError && e.code === 'not-connected')
          return void toast(e.message, { action: { label: 'Connect SharePoint', onClick: () => openSettings('connectors', 'sharepoint') } })
        toast(refusalWords(e))
      })
      .finally(() => setBusy(false))
  }

  return (
    <button className="btn mx-word" type="button" onClick={onClick} disabled={busy} aria-busy={busy || undefined}>
      <img src={word} alt="" aria-hidden="true" />
      {kind === 'open' ? 'Open in Word' : 'Download'}
    </button>
  )
}
