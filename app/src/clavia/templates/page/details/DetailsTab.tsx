// Area B — the Details tab (feat.template-page.scope.details, legal-template.set-detail): Type, Jurisdiction and
// Language, each a searchable list that saves at once, for the owner, Legal Admins and Editors, in either edit
// mode; read only for a Commenter and everyone else, and for everyone while the template is Archived or an older
// version is on show (then the version's own details show). Owner is read only for everyone; Status offers the
// allowed changes to the owner and Legal Admins (legal-template.r.only-the-allowed-status-changes-are-offered);
// Version, Created and Last updated are worked out (r.the-version-detail, r.dates-on-the-template-page).
// LB-1546: a detail is Change set-detail. On a template the server read, who may change a detail or the status is its
// rights (through the page's `can`), and the Version row is read off Read get. A template only the in-memory store
// holds shows its details read only: the server does not know it, so nothing can be saved.
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useTemplateStore, personName } from '@/clavia/data/templateStore'
import { CONTRACT_TYPES, typeLabel, type Template, type TemplateStatus } from '@/clavia/data/templates'
import { DocStatus } from '@/clavia/shared/cells'
import { Face } from '@/clavia/shared/Face'
import { ChoiceMenu } from '@/clavia/shared/Menus'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { setDetail, versionDetail, type TemplateDetailKey } from '@/clavia/templates/api/publish'
import { archive, restore } from '@/clavia/templates/list/statusActions'
import { usePage } from '@/clavia/templates/page/context'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { JURISDICTIONS, LANGUAGES, flagOf } from '@/clavia/templates/page/details/lists'
import SearchPick, { type PickOption } from '@/clavia/templates/page/details/SearchPick'
import { personLabel, useUserNames } from '@/data/users'
import './details.css'

const CHEV = (
  <span className="rqv-chev">
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 6.5 8 10l3.5-3.5" />
    </svg>
  </span>
)

const OPTIONS: Record<TemplateDetailKey, PickOption[]> = {
  type: CONTRACT_TYPES.map((c) => ({ value: c.value, label: c.label })),
  jurisdiction: JURISDICTIONS.map((j) => ({ value: j.name, label: j.name, lead: j.flag })),
  language: LANGUAGES.map((l) => ({ value: l.name, label: l.name })),
}

/** legal-template.r.only-the-allowed-status-changes-are-offered: the refusals, in the book's words. */
export const STATUS_REFUSAL: Partial<Record<`${TemplateStatus}>${TemplateStatus}`, string>> = {
  'draft>published': 'Use Publish to publish this template.',
  'published>draft': 'Archive it, then restore it as a draft.',
  'archived>published': 'Restore it to a draft first.',
}
const STATUS_WORD: Record<TemplateStatus, string> = { draft: 'Draft', published: 'Published', archived: 'Archived' }
const docSt = (s: TemplateStatus) => (s === 'published' ? 'live' : s)

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rqd-c">
      <span className="rqd-l">{label}</span>
      <span className="rqd-v">{children}</span>
    </div>
  )
}

function Pick({ disabled, label, onClick, children }: { disabled: boolean; label: string; onClick: (el: HTMLElement) => void; children: ReactNode }) {
  if (disabled) return <span className="tpl-det-ro">{children}</span>
  return (
    <button className="rqv-pick" type="button" aria-haspopup="listbox" aria-label={label} onClick={(e) => onClick(e.currentTarget)}>
      {children}
      {CHEV}
    </button>
  )
}

function DetailRow({ t, k, value, mayChange }: { t: Template; k: TemplateDetailKey; value: string; mayChange: boolean }) {
  const [at, setAt] = useState<HTMLElement | null>(null)
  const label = k === 'type' ? 'Type' : k === 'jurisdiction' ? 'Jurisdiction' : 'Language'
  const shown = k === 'type' ? typeLabel(value as Template['type']) : value
  const pick = (v: string) =>
    void setDetail(t.id, k, v, value).catch((e) => toast(isTemplateError(e) ? e.message : `${label} was not saved. Try again.`))
  return (
    <Row label={label}>
      <Pick disabled={!mayChange} label={`Change ${label.toLowerCase()}`} onClick={setAt}>
        {shown ? (
          <span className="tpl-det-val">
            {k === 'jurisdiction' && flagOf(shown) && <span aria-hidden="true">{flagOf(shown)}</span>}
            {shown}
          </span>
        ) : (
          <span className="rqv-none">—</span>
        )}
      </Pick>
      {at && <SearchPick anchor={at} label={label} options={OPTIONS[k]} current={value} clear={k === 'type' ? undefined : 'Leave blank'} onPick={pick} onClose={() => setAt(null)} />}
    </Row>
  )
}

function StatusRow({ t }: { t: Template }) {
  const { can } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  // the page's own test: the server's rights for a server template, the stand-in's for one only the store holds
  const manage = can('archive') || can('restore')
  const pick = (to: TemplateStatus) => {
    if (to === t.status) return
    const refusal = STATUS_REFUSAL[`${t.status}>${to}`]
    if (refusal) return void toast(refusal)
    if (to === 'archived') return void archive(t)
    if (to === 'draft') return void restore(t)
  }
  if (!manage) return <Row label="Status">{<DocStatus st={docSt(t.status)} />}</Row>
  return (
    <Row label="Status">
      <button className="rqv-pick" type="button" aria-haspopup="menu" aria-label="Change status" onClick={(e) => setAt(at ? null : e.currentTarget)}>
        <DocStatus st={docSt(t.status)} />
        {CHEV}
      </button>
      {at && (
        <ChoiceMenu
          anchor={at}
          choices={(['draft', 'published', 'archived'] as TemplateStatus[]).map((s) => ({ key: s, name: STATUS_WORD[s], on: s === t.status }))}
          onPick={(k) => pick(k as TemplateStatus)}
          onClose={() => setAt(null)}
        />
      )}
    </Row>
  )
}

export default function DetailsTab() {
  const { t, viewing, can, serverRead } = usePage()
  const people = useTemplateStore((s) => s.people)
  // a server template's owner is a user id: named by the users lookup, never the stand-in's people
  const { lookup } = useUserNames(serverRead ? [t.owner] : [])
  const name = (id: string) => (serverRead ? personLabel(lookup, id) : personName({ people }, id))
  // the older version on show is read only, and shows its own details (legal-template.set-detail.r.read-only-details-take-no-change)
  const d = viewing ? viewing.details : t
  // the page's `can` is the server's rights, and says no while an older version is on show; a store-only template is
  // read only, as no call can save it
  const mayChange = !!serverRead && can('set-detail')
  const owner = name(t.owner)
  return (
    <div className="rqv tpl-det">
      <div className="rqv-rows">
        <DetailRow t={t} k="type" value={d.type} mayChange={mayChange} />
        <DetailRow t={t} k="jurisdiction" value={d.jurisdiction} mayChange={mayChange} />
        <DetailRow t={t} k="language" value={d.language} mayChange={mayChange} />
        <Row label="Owner">
          <span className="rqv-who">
            <Face name={owner} className="rqv-av" />
            <span>{owner}</span>
          </span>
        </Row>
        {viewing ? <Row label="Status">{<DocStatus st={docSt(t.status)} />}</Row> : <StatusRow t={t} />}
        <Row label="Version">{serverRead ? versionDetail(serverRead) : `v${t.versions[t.versions.length - 1]?.number ?? 1}`}</Row>
        <Row label="Created">{fmtDate(t.createdOn)}</Row>
        <Row label="Last updated">{fmtDate(t.lastUpdated)}</Row>
      </div>
    </div>
  )
}
