// SHELL — the side panel on the left with its three tabs: Fields (N) (area C), Details and Activity (N)
// (area B) (legal-template.r.the-side-panel), drawn as the prototype's segmented control (template-chat.js, `.tpl-seg`).
// The shell widens, narrows and hides it (PageShell's edge and knob); hidden, it stays in the grid, empty and inert.
import { useMemo } from 'react'
import { useTemplateStore } from '@/clavia/data/templateStore'
import ActivityTab from '@/clavia/templates/page/details/ActivityTab'
import { useServerActivity } from '@/clavia/templates/page/details/activityRead'
import DetailsTab from '@/clavia/templates/page/details/DetailsTab'
import FieldsTab from '@/clavia/templates/page/fields/FieldsTab'
import { usePage, type SideTab } from '@/clavia/templates/page/context'
import { maySeeDraft } from '@/clavia/templates/who'

export default function SidePanel() {
  const { t, viewer, shown, sideTab: picked, setSideTab, serverRead } = usePage()
  const activity = useTemplateStore((s) => s.activity)
  // only who may see the draft gets the Activity tab (legal-template.r.who-sees-activity): on a template the server
  // read, its rights.seeDraft; on one only the store holds, the stand-in's rule
  const seesActivity = serverRead ? !!serverRead.rights?.seeDraft : maySeeDraft(t, viewer.person)
  // LB-1569: the server's lines, the same read the tab draws, so (N) is their count; no count until it answers
  const server = useServerActivity(t.id, !!serverRead && seesActivity)
  const storeCount = useMemo(() => activity.filter((a) => a.templateId === t.id).length, [activity, t.id])
  const nActivity = serverRead ? server.data?.length : storeCount
  // the words, with how many where a number means something (pm:request-2026-11-26-templates.md 9.2 "Fields (N)",
  // "Activity (N)"); the count is its own soft number, as the prototype's .tpl-tab-n
  const tabs: [SideTab, string, number | undefined][] = [
    ['fields', 'Fields', shown.fields.length],
    ['details', 'Details', undefined],
    ...(seesActivity ? ([['activity', 'Activity', nActivity]] as [SideTab, string, number | undefined][]) : []),
  ]
  // the Activity tab was on and the person no longer sees the draft (a share taken away, re-read): Fields shows
  const sideTab = picked === 'activity' && !seesActivity ? 'fields' : picked
  if (!sideTab) return <aside className="mx-tpl-side" inert aria-hidden="true" />
  return (
    <aside className="mx-tpl-side has-tabs" aria-label="Side panel">
      <div className="tpl-tabs">
        <div className="tpl-seg" role="tablist">
          {tabs.map(([key, label, n]) => (
            <button key={key} type="button" role="tab" aria-selected={sideTab === key} className="tpl-tab" data-k={key} onClick={() => setSideTab(key)}>
              <span>{label}</span>
              {n != null && <span className="tpl-tab-n">{`(${n})`}</span>}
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
