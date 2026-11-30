// Area B — the Activity tab: one line per event, newest first, each with the person's face, who ("You" for the
// reader), what happened and when, version numbers as small vN tags (feat.template-page.scope.activity,
// legal-template.r.activity-lines-newest-first, kinds-legal-template-activity.md). Shown only to who may see the
// draft (legal-template.r.who-sees-activity). A line never holds a comment's words; a thread's "commented" line
// shows a deleted mark once the thread is deleted.
// LB-1569: a template the server read shows Read activity's lines (activityRead.ts); who sees them is the server's
// rights.seeDraft, and the names come from the users lookup. A template only the store holds keeps the store's lines.
import { Fragment, useMemo, type ReactNode } from 'react'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateActivity } from '@/clavia/data/templates'
import EmptyState from '@/clavia/shared/EmptyState'
import { Face } from '@/clavia/shared/Face'
import { RingWords } from '@/clavia/shared/Ring'
import { usePage } from '@/clavia/templates/page/context'
import { useServerActivity, whatParts } from '@/clavia/templates/page/details/activityRead'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { maySeeDraft } from '@/clavia/templates/who'
import { useSignedInUser } from '@/data/signedInUser'
import { personLabel, useUserNames } from '@/data/users'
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

/** The empty tab's words, the same for a store template and a server one. */
const NONE = 'Nothing has happened here yet.'

/** A server line's words, its version numbers as small vN tags. */
const What = ({ what }: { what: string }) => (
  <>
    {whatParts(what).map((p, i) => ('version' in p ? <Tag key={i} n={p.version} /> : <Fragment key={i}>{p.text}</Fragment>))}
  </>
)

/** The Activity tab of a template the server read: Read activity, shown only to who the server says sees the draft. */
function ServerActivity({ templateId, seeDraft }: { templateId: string; seeDraft: boolean }) {
  const q = useServerActivity(templateId, seeDraft)
  const me = useSignedInUser().userId
  const lines = useMemo(() => q.data ?? [], [q.data])
  const { lookup } = useUserNames(lines.map((l) => l.userId))
  if (!seeDraft) return null
  // a placeholder until the read answers; a failed read says so in its own place with Try again, and the rest of the
  // page stays (legal-template.r.the-template-page-loads-in-pieces)
  if (q.isPending) return <RingWords label="Loading…" />
  if (q.isError)
    return <EmptyState size="box" tone="error" title="Couldn't load" actions={[{ label: 'Try again', primary: true, onClick: () => void q.refetch() }]} />
  if (!lines.length) return <p className="tpl-act-none">{NONE}</p>
  return (
    <ul className="tpl-act" aria-label="Activity">
      {lines.map((l) => {
        // the users lookup names the person; the name the line kept stands in when the lookup has none
        const name = personLabel(lookup, l.userId, l.name)
        return (
          <li key={l.id} className="tpl-act-i">
            <Face name={name} className="tpl-act-av" />
            <span className="tpl-act-b">
              <span className="tpl-act-who">{me && l.userId === me ? 'You' : name}</span> <What what={l.what} />
              <span className="tpl-act-when">{Number.isNaN(l.at) ? '' : fmtDate(new Date(l.at).toISOString())}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export default function ActivityTab() {
  const { t, serverRead } = usePage()
  if (serverRead) return <ServerActivity templateId={t.id} seeDraft={!!serverRead.rights?.seeDraft} />
  return <StoreActivity />
}

/** The Activity tab of a template only the in-memory store holds: the store's lines, as before. */
function StoreActivity() {
  const { t, viewer } = usePage()
  const all = useTemplateStore((s) => s.activity)
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const rows = useMemo(() => all.filter((a) => a.templateId === t.id).sort((a, b) => b.at.localeCompare(a.at)), [all, t.id])
  const deletedThreads = useMemo(() => new Set(rows.filter((a) => a.kind === 'comment-deleted' && a.threadId).map((a) => a.threadId!)), [rows])
  if (!maySeeDraft(t, viewer.person)) return null
  const nameOf = (id: string) => personName({ people }, id)
  if (!rows.length) return <p className="tpl-act-none">{NONE}</p>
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
