// Area B — the Activity tab: one line per event, newest first, each with the person's face, who ("You" for the
// reader), what happened and when, version numbers as small vN tags (feat.template-page.scope.activity,
// legal-template.r.activity-lines-newest-first, kinds-legal-template-activity.md). Shown only to who may see the
// draft (legal-template.r.who-sees-activity). A line never holds a comment's words; a thread's "commented" line
// shows a deleted mark once the thread is deleted.
import { Fragment, useMemo, type ReactNode } from 'react'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateActivity } from '@/clavia/data/templates'
import { Face } from '@/clavia/shared/Face'
import { usePage } from '@/clavia/templates/page/context'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { maySeeDraft } from '@/clavia/templates/who'
import './details.css'

const Tag = ({ n }: { n?: number }) => (n ? <span className="tpl-act-tag">v{n}</span> : null)

/** What happened, in the kind's own words (kinds-legal-template-activity.md). */
export function activityWords(a: TemplateActivity, nameOf: (id: string) => string): ReactNode {
  switch (a.kind) {
    case 'created':
      // PM: how "described / uploaded <file> / built from N signed contracts" is worded on the line
      return a.from ? `created the template from ${a.from}` : 'created the template'
    case 'published':
      return (
        <>
          published <Tag n={a.version} />
        </>
      )
    case 'clavia-saved-a-version':
      return (
        <>
          saved <Tag n={a.version} />
          {a.aboutUserId ? ` on ${nameOf(a.aboutUserId)}’s ask` : ''}
        </>
      )
    case 'archived':
      return 'archived'
    case 'restored':
      return 'restored'
    case 'version-restored':
      return (
        <>
          restored <Tag n={a.version} /> into the draft
        </>
      )
    case 'detail-changed':
      return `changed ${a.detail ?? 'a detail'} to ${a.value ?? ''}`.trimEnd()
    case 'field-added':
      return 'added a field'
    case 'field-renamed':
      return 'renamed a field'
    case 'field-deleted':
      return 'deleted a field'
    case 'placeholder-style-changed':
      return `changed placeholders to ${a.value ?? a.detail ?? ''}`.trimEnd()
    case 'change-suggested':
      return 'suggested a change'
    case 'change-accepted':
      return `accepted ${a.aboutUserId ? nameOf(a.aboutUserId) : 'someone'}’s change`
    case 'change-rejected':
      return `rejected ${a.aboutUserId ? nameOf(a.aboutUserId) : 'someone'}’s change`
    case 'opened-in-word':
      return 'opened in Word'
    case 'cloned':
      return `cloned this from ${a.from ?? 'another template'}`
    case 'commented':
      return 'commented'
    case 'comment-deleted':
      return 'deleted a comment'
    case 'comment-replied':
      return 'replied to a comment'
    case 'comment-resolved':
      return 'resolved a comment'
    case 'comment-reopened':
      return 'reopened a comment'
  }
}

export default function ActivityTab() {
  const { t, viewer } = usePage()
  const all = useTemplateStore((s) => s.activity)
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const rows = useMemo(() => all.filter((a) => a.templateId === t.id).sort((a, b) => b.at.localeCompare(a.at)), [all, t.id])
  const deletedThreads = useMemo(() => new Set(rows.filter((a) => a.kind === 'comment-deleted' && a.threadId).map((a) => a.threadId!)), [rows])
  if (!maySeeDraft(t, viewer.person)) return null
  const nameOf = (id: string) => personName({ people }, id)
  if (!rows.length) return <p className="tpl-act-none">Nothing has happened here yet.</p>
  return (
    <ul className="tpl-act" aria-label="Activity">
      {rows.map((a) => {
        const who = a.who === me ? 'You' : nameOf(a.who)
        return (
          <li key={a.id} className="tpl-act-i">
            <Face name={a.who === 'clavia' ? 'Clavia' : nameOf(a.who)} className="tpl-act-av" />
            <span className="tpl-act-b">
              <span className="tpl-act-who">{who}</span> <Fragment>{activityWords(a, nameOf)}</Fragment>
              {a.kind === 'commented' && a.threadId && deletedThreads.has(a.threadId) && <span className="tpl-act-del">deleted</span>}
              <span className="tpl-act-when">{fmtDate(a.at)}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
