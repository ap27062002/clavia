// Table cells the Clavia list pages share: the name with its tile, a status
// with its mark, an owner with their face, and the short date.
import { Face } from '@/clavia/shared/Face'
import { StatusGlyph, type StatusMark } from '@/clavia/icons'

/** "24 Sept", as the reference prints a last-updated date. */
export const fmtDay = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** The name cell. `tile` picks the reference's mx-tile variant; none draws the playbook's page. */
export function NameCell({ name, tile }: { name: string; tile?: 'tpl' | 'vault' | 'proj' }) {
  return (
    <>
      {tile ? <span className={`mx-tile mx-tile--${tile}`} aria-hidden="true" /> : <span className="pb-doc-ic" aria-hidden="true" />}
      <span className="pb-row-name">{name}</span>
    </>
  )
}

/** Published / Draft / Archived, the playbook and template status. */
const DOC_MARK: Record<'live' | 'draft' | 'archived', StatusMark> = { live: 'done', draft: 'half', archived: 'dash' }
const DOC_LABEL: Record<'live' | 'draft' | 'archived', string> = { live: 'Published', draft: 'Draft', archived: 'Archived' }

export function DocStatus({ st }: { st: 'live' | 'draft' | 'archived' }) {
  return (
    <span className="pb-st" data-st={st}>
      <span className="pb-st-ic">
        <StatusGlyph mark={DOC_MARK[st]} />
      </span>
      {DOC_LABEL[st]}
    </span>
  )
}

/** A module status (contracts, projects): its own colour and mark. */
export function ModuleStatus({ label, color, mark }: { label: string; color: string; mark: StatusMark }) {
  return (
    <span className="pb-st mx-st mx-st-btn" style={{ '--st': color } as React.CSSProperties}>
      <span className="pb-st-ic">
        <StatusGlyph mark={mark} />
      </span>
      {label}
    </span>
  )
}

export function OwnerCell({ name }: { name: string }) {
  return (
    <>
      <Face name={name} className="pb-av" />
      <span className="pb-owner-n">{name}</span>
    </>
  )
}
