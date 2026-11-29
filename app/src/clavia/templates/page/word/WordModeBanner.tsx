// Area E — the band over the wording while the company edits templates in Word: the content is read only in
// Clavia (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), who has it open in Word now
// (legal-template.s.open-in-word), and SharePoint missing (legal-template.c.wording-is-edited-in-word counts it as
// Clavia mode, so the header offers Download). The shell renders it above the wording.
import { useState } from 'react'
import { personName, useTemplateStore } from '@/clavia/data/templateStore'
import { usePage } from '@/clavia/templates/page/context'
import WordSessionSim from '@/clavia/templates/page/word/WordSessionSim'
import { openInWordLine } from '@/clavia/templates/page/word/wordLines'
import { isWordMode } from '@/clavia/templates/who'
import './word.css'

export default function WordModeBanner() {
  const { t, viewer, readOnly } = usePage()
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const [sim, setSim] = useState(false)
  if (!isWordMode(viewer.settings) || readOnly) return null

  if (!viewer.settings.sharePointConnected)
    return (
      <div className="mx-tpl-band mx-wband" role="status">
        <span>Word is not connected, so Download stands in for Open in Word until it is back.</span>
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
