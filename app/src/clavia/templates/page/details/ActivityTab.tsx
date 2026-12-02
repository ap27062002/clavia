// Area B — the Activity tab: one line per event, newest first, each with the person's face, who ("You" for the
// reader), what happened and when, version numbers as small vN tags (feat.template-page.scope.activity,
// legal-template.r.activity-lines-newest-first, kinds-legal-template-activity.md). Shown only to who may see the
// draft (legal-template.r.who-sees-activity). A line never holds a comment's words; a thread's "commented" line
// shows a deleted mark once the thread is deleted.
// LB-1672: each line's time reads as the prototype's trail does ("Today, 13:05", "12 Sept, 13:05"; dates.ts fmtWhen).
// LB-1569: a template the server read shows Read activity's lines (activityRead.ts); who sees them is the server's
// rights.seeDraft, and the names come from the users lookup. A template only the store holds keeps the store's lines.
import { Fragment, useMemo, type ReactNode } from 'react'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import type { TemplateActivity } from '@/clavia/data/templates'
import EmptyState from '@/clavia/shared/EmptyState'
import { Face } from '@/clavia/shared/Face'
import { RingWords } from '@/clavia/shared/Ring'
import { usePage } from '@/clavia/templates/page/context'
import { isClaviaLine, useServerActivity, whatParts } from '@/clavia/templates/page/details/activityRead'
import { fmtWhen } from '@/clavia/templates/page/details/dates'
import { maySeeDraft } from '@/clavia/templates/who'
import { useSignedInUser } from '@/data/signedInUser'
import { personLabel, useUserNames } from '@/data/users'
import './details.css'

const Tag = ({ n }: { n?: number }) => (n ? <span className="tpl-act-tag tpl-ev-v">v{n}</span> : null)

/** The mark on the trail's thread for each kind of line (the prototype's TPL_EV_IC, template-chat.js). */
type Ev = 'create' | 'version' | 'publish' | 'field' | 'detail' | 'export' | 'comment' | 'archive'
const EV_IC: Record<Ev, string> = {
  create: '<path d="M12 5.5v13M5.5 12h13"/>',
  version: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5"/>',
  publish: '<circle cx="12" cy="12" r="8"/><path d="m8.8 12.2 2.2 2.2 4.4-4.6"/>',
  field: '<path d="M8.5 4.5H7A2 2 0 0 0 5 6.5v11a2 2 0 0 0 2 2h1.5M15.5 4.5H17a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1.5"/>',
  detail: '<path d="M4.5 7.5h9M17.5 7.5h2M4.5 16.5h3M11.5 16.5h8"/><circle cx="15.5" cy="7.5" r="2"/><circle cx="9.5" cy="16.5" r="2"/>',
  export: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  comment: '<path d="M6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.2 3.3a.5.5 0 0 1-.8-.4v-2.9h.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>',
  archive: '<rect x="3.5" y="4.5" width="17" height="4" rx="1.5"/><path d="M5 8.5v9.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5"/><path d="M10 12.5h4"/>',
}
const EV_OF_KIND: Record<TemplateActivity['kind'], Ev> = {
  created: 'create', cloned: 'create', published: 'publish', 'clavia-saved-a-version': 'version', 'version-restored': 'version',
  archived: 'archive', restored: 'archive', 'detail-changed': 'detail', 'placeholder-style-changed': 'field', 'field-added': 'field',
  'field-renamed': 'field', 'field-deleted': 'field', 'change-suggested': 'version', 'change-accepted': 'version', 'change-rejected': 'version',
  'opened-in-word': 'export', commented: 'comment', 'comment-deleted': 'comment', 'comment-replied': 'comment', 'comment-resolved': 'comment',
  'comment-reopened': 'comment',
}
/** A server line has only its words: its kind is read off the verb. */
function evOfWords(what: string): Ev {
  const w = what.toLowerCase()
  if (w.startsWith('published')) return 'publish'
  if (w.startsWith('created') || w.startsWith('cloned')) return 'create'
  if (w.includes('comment')) return 'comment'
  if (w.includes('field') || w.includes('placeholder')) return 'field'
  if (w.startsWith('archived') || (w.startsWith('restored') && !/v\d/.test(w))) return 'archive'
  if (w.includes('word') || w.startsWith('downloaded')) return 'export'
  if (w.startsWith('changed')) return 'detail'
  return 'version'
}
/** The node on the thread, its mark saying what kind of thing happened. */
const Node = ({ ev }: { ev: Ev }) => (
  <span className={`tpl-ev-node is-${ev}`} aria-hidden="true">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: EV_IC[ev] }} />
  </span>
)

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
    <ul className="tpl-act tpl-tl" aria-label="Activity">
      {lines.map((l) => {
        // the users lookup names the person; the name the line kept stands in when the lookup has none
        const name = personLabel(lookup, l.userId, l.name)
        return (
          <li key={l.id} className="tpl-act-i tpl-ev">
            <Node ev={evOfWords(l.what)} />
            <span className="tpl-ev-b">
              <span className="tpl-ev-line">
                {/* Clavia's own lines carry no face (the prototype's trail) */}
                {!isClaviaLine(l) && <Face name={name} className="tpl-ev-face" />}
                <span className="tpl-ev-who">{me && l.userId === me ? 'You' : name}</span> <What what={l.what} />
              </span>
              <span className="tpl-ev-meta">{fmtWhen(l.at)}</span>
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
    <ul className="tpl-act tpl-tl" aria-label="Activity">
      {rows.map((a) => {
        const who = a.who === me ? 'You' : nameOf(a.who)
        return (
          <li key={a.id} className="tpl-act-i tpl-ev">
            <Node ev={EV_OF_KIND[a.kind] ?? 'detail'} />
            <span className="tpl-ev-b">
              <span className="tpl-ev-line">
                {/* Clavia's own lines carry no face (the prototype's trail) */}
                {a.who !== 'clavia' && <Face name={nameOf(a.who)} className="tpl-ev-face" />}
                <span className="tpl-ev-who">{who}</span> <Fragment>{activityWords(a, nameOf)}</Fragment>
                {a.kind === 'commented' && a.threadId && deletedThreads.has(a.threadId) && <span className="tpl-act-del">deleted</span>}
              </span>
              <span className="tpl-ev-meta">{fmtWhen(Date.parse(a.at))}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
