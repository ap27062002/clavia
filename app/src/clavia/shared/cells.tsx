// Table cells the Clavia list pages share: the name with its tile, a status
// with its mark, an owner with their face, and the short date.
import { Face } from '@/clavia/shared/Face'
import { StatusGlyph, type StatusMark } from '@/clavia/icons'

/** "24 Sept", as the reference prints a last-updated date. */
export const fmtDay = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** The name cell. `tile` picks the reference's mx-tile variant; none draws the playbook's page. */
export function NameCell({ name, tile, ext }: { name: string; tile?: 'tpl' | 'vault' | 'proj' | 'file' | 'chat' | 'req'; ext?: string }) {
  return (
    <>
      {tile ? <Tile kind={tile} ext={ext} /> : <span className="pb-doc-ic" aria-hidden="true" />}
      <span className="pb-row-name">{name}</span>
    </>
  )
}

const ASK_IC = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 8a5.5 5.5 0 0 1-8 4.9L2.5 13.5l.8-2.9A5.5 5.5 0 1 1 13.5 8z"/></svg>'
const REQ_IC = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 4 3.5h8l1.5 6v2.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z"/><path d="M2.5 9.5h3l.8 1.5h3.4l.8-1.5h3"/></svg>'

/** The reference's mxTile: a vault, a project, a template, or a file with its extension on it. */
export function Tile({ kind, ext }: { kind: 'tpl' | 'vault' | 'proj' | 'file' | 'chat' | 'req'; ext?: string }) {
  if (kind === 'chat' || kind === 'req')
    return <span className={`mx-tile mx-tile--${kind}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: kind === 'chat' ? ASK_IC : REQ_IC }} />
  return (
    <span className={`mx-tile mx-tile--${kind}`} aria-hidden="true">
      {ext && <span className="mx-tile-ext">{ext}</span>}
    </span>
  )
}

/** "doc", "pdf", "xls", "msg" — what the tile says, from the file's name. */
export const extOf = (name: string) =>
  (/\.([a-z0-9]{2,4})$/i.exec(name)?.[1] ?? 'doc').toLowerCase().replace('docx', 'doc').replace('xlsx', 'xls')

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
