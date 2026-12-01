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
import { TruncatedText } from '@/clavia/shared/TruncatedText'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { setDetail, versionDetail, type TemplateDetailKey } from '@/clavia/templates/api/publish'
import { archive, restore } from '@/clavia/templates/list/statusActions'
import { StatusMenu } from '@/clavia/templates/list/toolbar'
import { usePage } from '@/clavia/templates/page/context'
import { fmtDate } from '@/clavia/templates/page/details/dates'
import { JURISDICTIONS, LANGUAGES, flagOf } from '@/clavia/templates/page/details/lists'
import SearchPick, { PICK_W, type PickOption } from '@/clavia/templates/page/details/SearchPick'
import { personLabel, useUserNames } from '@/data/users'
import './details.css'

// the prototype's Details (template-chat.js tplDetails): a label and its value per row, the chevron shown on hover
const CHEV = (
  <span className="tpl-prop-chev" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 6.5 8 10l3.5-3.5" />
    </svg>
  </span>
)

/** A language's short code beside its name, as the prototype's `.tpl-lang` (EN, FR, ZH…). */
const LANG_CODE: Record<string, string> = {
  Arabic: 'AR', Chinese: 'ZH', Czech: 'CS', Danish: 'DA', Dutch: 'NL', English: 'EN', Finnish: 'FI', French: 'FR', German: 'DE', Greek: 'EL',
  Hebrew: 'HE', Hindi: 'HI', Hungarian: 'HU', Italian: 'IT', Japanese: 'JA', Korean: 'KO', Norwegian: 'NO', Polish: 'PL', Portuguese: 'PT',
  Romanian: 'RO', Russian: 'RU', Spanish: 'ES', Swedish: 'SV', Turkish: 'TR', Ukrainian: 'UK',
}
const langCode = (name: string) => LANG_CODE[name] ?? name.slice(0, 2).toUpperCase()

const OPTIONS: Record<TemplateDetailKey, PickOption[]> = {
  type: CONTRACT_TYPES.map((c) => ({ value: c.value, label: c.label })),
  jurisdiction: JURISDICTIONS.map((j) => ({ value: j.name, label: j.name, lead: j.flag })),
  // found by its code too (EN, FR), as the prototype's picker finds a choice by its short form
  // each with its code tile (EN) before the name, as the prototype's language picker draws it (template-chat.js:594)
  language: LANGUAGES.map((l) => ({
    value: l.name,
    label: l.name,
    keys: langCode(l.name),
    mark: (
      <span className="tpl-lang" aria-hidden="true">
        {langCode(l.name)}
      </span>
    ),
  })),
}

/** legal-template.r.only-the-allowed-status-changes-are-offered: the refusals, in the book's words. */
export const STATUS_REFUSAL: Partial<Record<`${TemplateStatus}>${TemplateStatus}`, string>> = {
  'draft>published': 'Use Publish to publish this template.',
  'published>draft': 'Archive it, then restore it as a draft.',
  'archived>published': 'Restore it to a draft first.',
}
const docSt = (s: TemplateStatus) => (s === 'published' ? 'live' : s)

function Row({ label, ro, children }: { label: string; ro?: boolean; children: ReactNode }) {
  return (
    <div className={`tpl-prop${ro ? ' is-ro' : ''}`}>
      <span className="tpl-prop-l">{label}</span>
      {children}
    </div>
  )
}

/** A value: a button that opens its list for who may change it, else plain words. */
function Pick({ disabled, label, onClick, children }: { disabled: boolean; label: string; onClick: (el: HTMLElement) => void; children: ReactNode }) {
  if (disabled)
    return (
      <span className="tpl-prop-v">
        <span className="tpl-prop-who">{children}</span>
      </span>
    )
  return (
    <button className="tpl-prop-v is-act" type="button" aria-haspopup="listbox" aria-label={label} onClick={(e) => onClick(e.currentTarget)}>
      <span className="tpl-prop-who">{children}</span>
      {CHEV}
    </button>
  )
}

/** A worked-out value nobody changes (Owner, Version, Created, Last updated). */
const Plain = ({ children }: { children: ReactNode }) => (
  <span className="tpl-prop-v">
    <span className="tpl-prop-who">{children}</span>
  </span>
)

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
          <>
            {k === 'jurisdiction' && flagOf(shown) && (
              <span className="tpl-flag" aria-hidden="true">
                {flagOf(shown)}
              </span>
            )}
            {k === 'language' && (
              <span className="tpl-lang" aria-hidden="true">
                {langCode(shown)}
              </span>
            )}
            <TruncatedText className="tpl-prop-n" text={shown} />
          </>
        ) : (
          <span className="tpl-prop-n tpl-prop-none">—</span>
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
  if (!manage)
    return (
      <Row label="Status">
        <Plain>
          <DocStatus st={docSt(t.status)} />
        </Plain>
      </Row>
    )
  return (
    <Row label="Status">
      <button className="tpl-prop-v is-act" type="button" aria-haspopup="menu" aria-label="Change status" onClick={(e) => setAt(at ? null : e.currentTarget)}>
        <span className="tpl-prop-who">
          <DocStatus st={docSt(t.status)} />
        </span>
        {CHEV}
      </button>
      {at && (
        // the list's Status menu, each status with its mark (as the Status cell on the list opens)
        <StatusMenu anchor={at} status={t.status} onPick={pick} onClose={() => setAt(null)} span={PICK_W} />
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
    // what it is, where it applies; who answers for it; the record, read only (the prototype's order and rules)
    <div className="tpl-props tpl-det">
      <DetailRow t={t} k="type" value={d.type} mayChange={mayChange} />
      <DetailRow t={t} k="jurisdiction" value={d.jurisdiction} mayChange={mayChange} />
      <DetailRow t={t} k="language" value={d.language} mayChange={mayChange} />
      <div className="tpl-prop-rule" />
      <Row label="Owner">
        <Plain>
          <Face name={owner} className="tpl-prop-av" />
          <TruncatedText className="tpl-prop-n" text={owner} />
        </Plain>
      </Row>
      {viewing ? (
        <Row label="Status">
          <Plain>
            <DocStatus st={docSt(t.status)} />
          </Plain>
        </Row>
      ) : (
        <StatusRow t={t} />
      )}
      <div className="tpl-prop-rule" />
      <Row label="Version" ro>
        <Plain>{serverRead ? versionDetail(serverRead) : `v${t.versions[t.versions.length - 1]?.number ?? 1}`}</Plain>
      </Row>
      <Row label="Created" ro>
        <Plain>{fmtDate(t.createdOn)}</Plain>
      </Row>
      <Row label="Last updated" ro>
        <Plain>{fmtDate(t.lastUpdated)}</Plain>
      </Row>
    </div>
  )
}
