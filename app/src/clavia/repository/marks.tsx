// The Repository's small marks: a status and a source each show an icon beside their word
// (legal-repository-document.r.status-and-source-show-their-icon). The source marks are drawn as
// the prototype draws them (prototype/src/repository.js rpSourceMark); the status marks follow
// the design (LB-854), not the prototype's half-full Active.
import type { CSSProperties } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import { Tip } from '@/clavia/shared/Tip'
import { foldMarks } from './repositoryView'
import sharepoint from '@/clavia/icons/brand/sharepoint.svg'
import drive from '@/clavia/icons/brand/drive.svg'

// LB-854, the design's marks: three filled discs of one size with a white sign on each.
const ACTIVE =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const EXPIRED =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.3 8h5.4" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>'
const TERMINATED =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>'

/** Active green with a tick, Expired grey with a dash, Terminated red with a cross (LB-854). */
export const STATUS_MARK: Record<string, { color: string; svg: string }> = {
  active: { color: '#3A8457', svg: ACTIVE },
  expired: { color: '#9A968E', svg: EXPIRED },
  terminated: { color: '#B4472F', svg: TERMINATED },
}

export function StatusIcon({ status, className = 'mx-st-mi mx-fpop-st' }: { status: string; className?: string }) {
  const m = STATUS_MARK[status]
  if (!m) return null
  return <span className={className} style={{ color: m.color }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: m.svg }} />
}

/** A status cell: its icon and its word. */
export function StatusCell({ status, label }: { status: string; label: string }) {
  const m = STATUS_MARK[status]
  if (!label) return <span className="rqv-none">—</span>
  return (
    <span className="pb-st mx-st" style={{ '--st': m?.color ?? 'var(--text-faint)' } as CSSProperties}>
      {m && <span className="pb-st-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: m.svg }} />}
      <span className="mx-cell-t" title={label}>{label}</span>
    </span>
  )
}

// Upload details' amber mark for Could not be read (LB-906 design, Hitansh Chandra 17 Nov): the
// same filled disc with a white !
const WARNING =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M8 4.6v4.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="11.2" r="0.95" fill="#fff"/></svg>'
export const WARNING_MARK = { color: '#C28A1E', svg: WARNING }

/**
 * A failure reason's mark in Upload details (screen.repository-upload-details.reason): Not signed
 * by all parties takes the Repository's own red Terminated mark, not the Intake list's pale one
 * (hp.red-terminated-mark); Could not be read an amber !.
 */
export function ReasonMark({ notSigned }: { notSigned: boolean }) {
  const m = notSigned ? STATUS_MARK.terminated! : WARNING_MARK
  return <span className="rp-ud-mk" style={{ color: m.color }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: m.svg }} />
}

// LB-924, the design's Device upload mark: a laptop, a screen over a base line, on a 24 grid.
const DEVICE_IC =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="11" rx="1.8"/><path d="M2.5 19.5h19"/></svg>'

/** A source's own mark: SharePoint's and Google Drive's logos, Clavia's quill, a laptop for a device upload. */
export function SourceIcon({ source }: { source: string }) {
  if (source === 'sharepoint') return <img src={sharepoint} alt="" />
  if (source === 'google-drive') return <img src={drive} alt="" />
  if (source === 'clavia')
    return (
      <span className="mx-dlg-q">
        <ClaviaQuill tone="paper" className="mx-dlg-qi" />
      </span>
    )
  if (source === 'device-upload') return <span className="rp-src-up" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DEVICE_IC }} />
  return null
}

/** A source cell: its mark and its name. */
export function SourceCell({ source, label }: { source: string; label: string }) {
  if (!label) return <span className="rqv-none">—</span>
  return (
    <span className="mx-srcc">
      <SourceIcon source={source} />
      <span className="mx-cell-t" title={label}>{label}</span>
    </span>
  )
}

/**
 * A group header's pictures, exactly as the design linked from LB-853 draws them, on a 24px grid
 * (legal-repository-document.r.a-group-header-says-its-name-and-count): the building is a tall
 * block with three short lines and a lower wing, over a base line from 3 to 21; the layers are a
 * closed diamond over two V lines.
 */
export const GROUP_PICTURE_PATHS = {
  building: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3',
  layers: 'M12 4 4 8l8 4 8-4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4',
} as const

/**
 * The Group button's picture, exactly as the design linked from LB-851 draws it (QA: "there should
 * be a bit more space between the rectangles"): two 17x6 rounded boxes, 4 apart, on a 24px grid
 * with a 1.7 stroke. Not the three-layer pile a type group's header keeps
 * (legal-repository-document.r.the-group-button-shows-it-is-on).
 */
export const GROUP_BUTTON_BOXES = [
  { x: 3.5, y: 4, width: 17, height: 6 },
  { x: 3.5, y: 14, width: 17, height: 6 },
] as const

export const GroupButtonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {GROUP_BUTTON_BOXES.map((b) => (
      <rect key={b.y} {...b} rx="1.5" />
    ))}
  </svg>
)

/**
 * Collapse all / Expand all (LB-852): two V marks, named by the app's own tooltip (Tip), which
 * shows a moment after the pointer rests, in the same dark bubble as every other icon button,
 * not the browser's slow, grey title text.
 */
export function FoldButton({ anyShut, onClick }: { anyShut: boolean; onClick: () => void }) {
  const say = anyShut ? 'Expand all' : 'Collapse all'
  return (
    <Tip label={say}>
      <button className="pbv-icon rp-fold" type="button" aria-label={say} onClick={onClick}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={foldMarks(!anyShut)} />
        </svg>
      </button>
    </Tip>
  )
}
