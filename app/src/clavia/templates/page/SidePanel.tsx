// SHELL — the side panel on the left with its three tabs: Fields (area C), Details and Activity (area B)
// (legal-template.r.the-side-panel), drawn as the prototype's segmented control (template-chat.js, `.tpl-seg`).
// The shell widens, narrows and hides it (PageShell's edge and knob); hidden, it stays in the grid, empty and inert.
import ActivityTab from '@/clavia/templates/page/details/ActivityTab'
import { useServerActivity } from '@/clavia/templates/page/details/activityRead'
import DetailsTab from '@/clavia/templates/page/details/DetailsTab'
import FieldsTab from '@/clavia/templates/page/fields/FieldsTab'
import { usePage, type SideTab } from '@/clavia/templates/page/context'
import { maySeeDraft } from '@/clavia/templates/who'

export default function SidePanel() {
  const { t, viewer, sideTab: picked, setSideTab, serverRead } = usePage()
  // only who may see the draft gets the Activity tab (legal-template.r.who-sees-activity): on a template the server
  // read, its rights.seeDraft; on one only the store holds, the stand-in's rule
  const seesActivity = serverRead ? !!serverRead.rights?.seeDraft : maySeeDraft(t, viewer.person)
  // the Activity read starts with the page, as it did for the count, so the tab opens with its lines ready
  useServerActivity(t.id, !!serverRead && seesActivity)
  // the words only, no counts (LB-1666): the prototype hides its .tpl-tab-n (template-chat.css:109)
  const tabs: [SideTab, string][] = [
    ['fields', 'Fields'],
    ['details', 'Details'],
    ...(seesActivity ? ([['activity', 'Activity']] as [SideTab, string][]) : []),
  ]
  // the Activity tab was on and the person no longer sees the draft (a share taken away, re-read): Fields shows
  const sideTab = picked === 'activity' && !seesActivity ? 'fields' : picked
  if (!sideTab) return <aside className="mx-tpl-side" inert aria-hidden="true" />
  return (
    <aside className="mx-tpl-side has-tabs" aria-label="Side panel">
      <div className="tpl-tabs">
        <div className="tpl-seg" role="tablist">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={sideTab === key} className="tpl-tab" data-k={key} onClick={() => setSideTab(key)}>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      {sideTab === 'fields' && <FieldsTab />}
      {sideTab === 'details' && (
        <div className="tpl-side-scroll">
          <DetailsTab />
        </div>
      )}
      {sideTab === 'activity' && (
        <div className="tpl-side-scroll">
          <ActivityTab />
        </div>
      )}
    </aside>
  )
}
