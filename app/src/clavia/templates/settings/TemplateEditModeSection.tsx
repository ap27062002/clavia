// Area B — Settings › Templates: where the company's templates are edited, Edit in Word or Edit in Clavia, one
// value for every template (legal-intake-settings.set-template-edit-mode, kind.template-edit-mode). A Legal Admin
// picks it and it saves at once; everyone else sees the mode set, greyed and disabled. With no mode set, Edit in
// Clavia shows picked. Edit in Word is greyed with "Connect SharePoint first" while the company has no SharePoint
// connection. A failed save shows the mode that was set again, with "The setting was not saved." under the choice.
// The section sits on General (the smallest place in today's Settings); PM: its own Templates tab, as the book's
// "Settings › Templates" reads?
import { useState } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import type { TemplateEditMode } from '@/clavia/data/templates'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { setTemplateEditMode } from '@/clavia/templates/api/publish'
import { can, useViewer } from '@/clavia/templates/who'
import './editMode.css'

type Mode = Exclude<TemplateEditMode, ''>
const MODES: { mode: Mode; label: string }[] = [
  { mode: 'word', label: 'Edit in Word' },
  { mode: 'clavia', label: 'Edit in Clavia' },
]

export default function TemplateEditModeSection() {
  const settings = useTemplateStore((s) => s.settings)
  const viewer = useViewer()
  const [failed, setFailed] = useState<string | null>(null)
  const [saving, setSaving] = useState<Mode | null>(null)
  const admin = can('set-template-edit-mode', undefined, viewer)
  // an empty setting shows Edit in Clavia picked (r.the-mode-before-anyone-sets-it)
  const set: Mode = settings.templateEditMode || 'clavia'
  const picked = saving ?? set

  const pick = (mode: Mode) => {
    if (mode === set || saving) return
    setFailed(null)
    setSaving(mode)
    setTemplateEditMode(mode)
      .catch((e) => setFailed(isTemplateError(e) && e.code === 'not-connected' ? e.message : 'The setting was not saved.'))
      .finally(() => setSaving(null))
  }

  return (
    <section className="sm-sec sm-sec--rows" aria-label="Templates">
      <h2 className="sm-sec-t is-strong">Templates</h2>
      <div className="sm-rows">
        <div className="sm-row">
          <span className="sm-row-l" id="tpl-mode-l">
            Where templates are edited
          </span>
          <div className="tpl-mode" role="radiogroup" aria-labelledby="tpl-mode-l">
            {MODES.map(({ mode, label }) => {
              const noSharePoint = mode === 'word' && !settings.sharePointConnected
              const off = !admin || noSharePoint
              return (
                <button
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={picked === mode}
                  disabled={off}
                  title={noSharePoint ? 'Connect SharePoint first' : undefined}
                  className={`tpl-mode-o${picked === mode ? ' is-on' : ''}`}
                  onClick={() => pick(mode)}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
        {!settings.sharePointConnected && <p className="sm-sub">Connect SharePoint first</p>}
        {failed && (
          <p className="sm-error" role="alert">
            {failed}
          </p>
        )}
      </div>
    </section>
  )
}
