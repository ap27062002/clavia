// Area B — Settings › Templates: where the company's templates are edited, Edit in Word or Edit in Clavia, one
// value for every template (legal-intake-settings.set-template-edit-mode, kind.template-edit-mode). LB-1450, LB-1451,
// LB-1545: the server keeps it. The mode is the settings row's `templateEditMode`, read with the company name
// (useIntakeSettings); a pick is saved at once by Legal Intake | Save Settings, which refuses anyone who is not a
// Legal Admin and Word without SharePoint. A Legal Admin picks it, as the company name (isLegalAdmin); everyone else
// sees the mode set, greyed and disabled. With no mode set, Edit in Clavia shows picked. Edit in Word is greyed with
// "Connect SharePoint first" while the organization's SharePoint connection (the read Settings › Connectors shows) is
// not connected. A failed save shows the mode that was set again, with the server's refusal or "The setting was not
// saved." under the choice. After a save the settings row and every Templates read are read again, so an open
// template page follows the new mode on its next read (r.someone-is-editing-when-it-is-switched).
// The section sits on General (the smallest place in today's Settings); PM: its own Templates tab, as the book's
// "Settings › Templates" reads?
import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RingWords } from '@/clavia/shared/Ring'
import { adoptEditSettings } from '@/clavia/templates/api/editSettings'
import { organizationState } from '@/data/connectors'
import { useIntakeSettings } from '@/data/intakeRecords'
import { isLegalAdmin } from '@/data/members'
import { useOrganizationConnections } from '@/data/organizationConnections'
import { useSaveSettingsField } from '@/data/saveSettings'
import { useSignedInUser } from '@/data/signedInUser'
import { TEMPLATE_READS } from '@/data/templateCall'
import { MODES, editModeView, failedWords, picksSave, storedEditMode, type Mode } from './editModeView'
import './editMode.css'

export default function TemplateEditModeSection() {
  const row = useIntakeSettings()
  const stored = storedEditMode(row.data?.[0])
  const sharePoint = organizationState('sharepoint', useOrganizationConnections(true))
  const admin = isLegalAdmin(useSignedInUser())
  const save = useSaveSettingsField()
  const queryClient = useQueryClient()
  const [failed, setFailed] = useState<string | null>(null)
  const [saving, setSaving] = useState<Mode | null>(null)
  const view = editModeView({ stored, admin, sharePoint, saving })

  const pick = (mode: Mode) => {
    if (saving || !admin || !picksSave(mode, stored, sharePoint)) return
    setFailed(null)
    setSaving(mode)
    save('templateEditMode', mode)
      .then(() => {
        // the pages that still read the store follow at once; every Templates read is read again for the server's say
        adoptEditSettings({ templateEditMode: mode })
        void queryClient.invalidateQueries({ queryKey: [TEMPLATE_READS] })
      })
      .catch((e: unknown) => setFailed(failedWords(e)))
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
          {row.loading ? (
            <RingWords label="Loading…" />
          ) : (
            <div className="tpl-mode" role="radiogroup" aria-labelledby="tpl-mode-l" aria-busy={!!saving}>
              {MODES.map(({ mode, label }) => (
                <button
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={view.picked === mode}
                  disabled={view.off[mode]}
                  title={mode === 'word' ? view.wordTitle : undefined}
                  className={`tpl-mode-o${view.picked === mode ? ' is-on' : ''}`}
                  onClick={() => pick(mode)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        {view.sharePointLine && (
          <p className={view.sharePointLine.failed ? 'sm-error' : 'sm-sub'} role={view.sharePointLine.failed ? 'alert' : undefined}>
            {view.sharePointLine.text}
          </p>
        )}
        {failed && (
          <p className="sm-error" role="alert">
            {failed}
          </p>
        )}
      </div>
    </section>
  )
}
