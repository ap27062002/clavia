// SHELL — the side panel on the left with its three tabs: Fields (N) (area C), Details and Activity (N)
// (area B) (legal-template.r.the-side-panel). TODO(shell): widen, narrow and hide.
import { useMemo } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { BackLink } from '@/clavia/shared/DetailPage'
import ActivityTab from '@/clavia/templates/page/details/ActivityTab'
import { useServerActivity } from '@/clavia/templates/page/details/activityRead'
import DetailsTab from '@/clavia/templates/page/details/DetailsTab'
import FieldsTab from '@/clavia/templates/page/fields/FieldsTab'
import { usePage, type SideTab } from '@/clavia/templates/page/context'
import { maySeeDraft } from '@/clavia/templates/who'

export default function SidePanel() {
  const { t, viewer, shown, sideTab, setSideTab, serverRead } = usePage()
  const activity = useTemplateStore((s) => s.activity)
  // only who may see the draft gets the Activity tab (legal-template.r.who-sees-activity): on a template the server
  // read, its rights.seeDraft; on one only the store holds, the stand-in's rule
  const seesActivity = serverRead ? !!serverRead.rights?.seeDraft : maySeeDraft(t, viewer.person)
  // LB-1569: the server's lines, the same read the tab draws, so (N) is their count; no count until it answers
  const server = useServerActivity(t.id, !!serverRead && seesActivity)
  const storeCount = useMemo(() => activity.filter((a) => a.templateId === t.id).length, [activity, t.id])
  const nActivity = serverRead ? server.data?.length : storeCount
  const tabs: [SideTab, string][] = [
    ['fields', `Fields (${shown.fields.length})`],
    ['details', 'Details'],
    ...(seesActivity ? ([['activity', nActivity == null ? 'Activity' : `Activity (${nActivity})`]] as [SideTab, string][]) : []),
  ]
  return (
    <aside className="mx-tpl-side">
      <BackLink to="/templates" label="Templates" />
      <div className="mx-tpl-side-head" role="tablist">
        {tabs.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={sideTab === key} className={`mx-tpl-side-t${sideTab === key ? ' is-on' : ''}`} onClick={() => setSideTab(key)}>
            <span className="pbv-cap">{label}</span>
          </button>
        ))}
      </div>
      {sideTab === 'fields' && <FieldsTab />}
      {sideTab === 'details' && <DetailsTab />}
      {sideTab === 'activity' && seesActivity && <ActivityTab />}
    </aside>
  )
}
