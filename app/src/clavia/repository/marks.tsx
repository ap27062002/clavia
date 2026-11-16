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
      {label}
    </span>
  )
}

const UPLOAD_IC =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.5V3.5M8 7.5l4-4 4 4"/><path d="M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/></svg>'

/** A source's own mark: SharePoint's and Google Drive's logos, Clavia's quill, an arrow up for a device upload. */
export function SourceIcon({ source }: { source: string }) {
  if (source === 'sharepoint') return <img src={sharepoint} alt="" />
  if (source === 'google-drive') return <img src={drive} alt="" />
  if (source === 'clavia')
    return (
      <span className="mx-dlg-q">
        <ClaviaQuill tone="paper" className="mx-dlg-qi" />
      </span>
    )
  if (source === 'device-upload') return <span className="rp-src-up" aria-hidden="true" dangerouslySetInnerHTML={{ __html: UPLOAD_IC }} />
  return null
}

/** A source cell: its mark and its name. */
export function SourceCell({ source, label }: { source: string; label: string }) {
  if (!label) return <span className="rqv-none">—</span>
  return (
    <span className="mx-srcc">
      <SourceIcon source={source} />
      {label}
    </span>
  )
}

/**
 * A group header's pictures, as the design draws them on a 20px grid (LB-853,
 * legal-repository-document.r.a-group-header-says-its-name-and-count): the building is a tall
 * block (x 2.2 to 11.4) with three short lines, a lower wing out to x 17.6, over a base line from
 * 1 to 19; the layers are a closed diamond over two V lines, 17 wide and 16 high.
 */
export const GROUP_PICTURE_PATHS = {
  building: 'M1 18.8h18M2.2 18.8V2.6a1 1 0 0 1 1-1h7.2a1 1 0 0 1 1 1v16.2M11.4 7.2h5.2a1 1 0 0 1 1 1v10.6M5.8 5.5h3M5.8 9.5h3M5.8 13.5h3',
  layers: 'M10 2.5 18.5 6.25 10 10 1.5 6.25zM1.5 10.25 10 14l8.5-3.75M1.5 14.25 10 18l8.5-3.75',
} as const

/**
 * The Group button's picture, as the design draws it (LB-851, QA: "check the icons" 16 Nov): two
 * rounded boxes, one over the other, on a 24px grid — the prototype's own numbers
 * (repository.js RP_ROWS), not a rescale of them, so the stroke is exactly as bold as the design's
 * (1.7 of 24, not a 16-grid approximation) and the gap between the boxes matches to the pixel.
 * Not the three-layer pile a type group's header keeps (legal-repository-document.r.the-group-
 * button-shows-it-is-on).
 */
export const GROUP_BUTTON_BOXES = [
  { x: 3.75, y: 4.1, width: 16.5, height: 6.75 },
  { x: 3.75, y: 13.1, width: 16.5, height: 6.75 },
] as const

export const GroupButtonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {GROUP_BUTTON_BOXES.map((b) => (
      <rect key={b.y} {...b} rx="1.9" />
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
