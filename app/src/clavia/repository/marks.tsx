// The Repository's small marks: a status and a source each show an icon beside their word
// (legal-repository-document.r.status-and-source-show-their-icon), drawn as the prototype draws
// them (prototype/src/repository.js rpSt, rpSourceMark) with the app's own parts.
import type { CSSProperties } from 'react'
import { ClaviaQuill } from '@/clavia/Quill'
import sharepoint from '@/clavia/icons/brand/sharepoint.svg'
import drive from '@/clavia/icons/brand/drive.svg'

const HALF =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.6a3.4 3.4 0 0 1 0 6.8z" fill="currentColor"/></svg>'
const DONE =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="currentColor"/><path d="M5.4 8.2l1.8 1.8 3.5-3.7" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const CANCEL =
  '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'

/** The prototype's colours: Active green and half full, Expired grey and ticked, Terminated pale and crossed. */
export const STATUS_MARK: Record<string, { color: string; svg: string }> = {
  active: { color: '#3A8457', svg: HALF },
  expired: { color: '#9A968E', svg: DONE },
  terminated: { color: '#B5B0A7', svg: CANCEL },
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
