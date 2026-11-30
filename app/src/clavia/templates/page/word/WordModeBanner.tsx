// Area E — the band over the wording while the company edits templates in Word: the content is read only in
// Clavia (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), who has it open in Word now
// (legal-template.s.open-in-word), and, with the company's SharePoint connection down, the nudge to reconnect it: the
// mode follows the setting, so the content stays read only here until it is back
// (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). The shell renders it above the wording.
import { useState } from 'react'
import { personName, useTemplateStore } from '@/clavia/data/templateStore'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { wordModeLive } from '@/clavia/templates/api/word'
import { usePage } from '@/clavia/templates/page/context'
import WordSessionSim from '@/clavia/templates/page/word/WordSessionSim'
import { SHAREPOINT_DOWN_LINE, openInWordLine } from '@/clavia/templates/page/word/wordLines'
import './word.css'

export default function WordModeBanner() {
  const { t, viewer, readOnly } = usePage()
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const openSettings = useSettingsModal((s) => s.open)
  const [sim, setSim] = useState(false)
  if (!wordModeLive(viewer.settings) || readOnly) return null

  if (!viewer.settings.sharePointConnected)
    return (
      <div className="mx-tpl-band mx-wband" role="status">
        <span>{SHAREPOINT_DOWN_LINE}</span>
        <span className="pb-grow" />
        <button className="btn" type="button" onClick={() => openSettings('connectors', 'sharepoint')}>
          Connect SharePoint
        </button>
      </div>
    )

  const openedBy = t.editorFile?.openedBy ?? []
  const line = openInWordLine(openedBy, me, (id) => personName({ people }, id))
  return (
    <div className="mx-tpl-band mx-wband" role="status">
      <span>
        Templates are edited in Word. The wording is read only here: change it in Word, or ask Clavia in the chat.
        {line && <b className="mx-wband-who"> {line}.</b>}
      </span>
      <span className="pb-grow" />
      {openedBy.length > 0 && (
        // PM: the simulated Word session; goes when Word for the web opens the real file
        <button className="btn" type="button" onClick={() => setSim(true)}>
          Word session (simulated)
        </button>
      )}
      {sim && <WordSessionSim t={t} onClose={() => setSim(false)} />}
    </div>
  )
}
