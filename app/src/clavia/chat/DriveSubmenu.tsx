// A connected drive's submenu in New Chat's Add menu, as the chat input prototype's `svcsub`
// (prototype/chat-input-v1, LB-1562; Harshal Kotti, 2026-12-01): "Recent in <drive>", up to three
// of its newest files, a line, then "Browse <drive>", which opens the drive's own picker. It stands
// beside the menu, outside it, so the menu's own scrolling never clips it. data/plusMenu.ts has the rules.
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import Ring from '@/clavia/shared/Ring'
import { CLOUD_TEXT, cloudFailure, useRecentCloudFiles, type CloudApp, type CloudRow } from '@/data/cloudDrives'
import { DRIVE_SUB_TEXT, closesSub, recentHasHead, recentView } from '@/data/plusMenu'
import { fileMarkKind, fileMarkSvg } from '@/clavia/chat/input/fileMarks'

/** px, the prototype's: the submenu's width and its gap from the row */
const SUB_W = 290
const SUB_GAP = 4

const Find = () => (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
)

function FileMark({ name }: { name: string }) {
  const uid = useId()
  // the prototype's own fixed drawings, never user text
  return <span className="fti" dangerouslySetInnerHTML={{ __html: fileMarkSvg(fileMarkKind(name), 16, uid) }} />
}

export interface DriveSubmenuProps {
  id: string
  name: string
  /** the cloud drive whose recent files are listed; none for SharePoint, which has only Browse */
  app?: CloudApp
  connectionId?: string
  /** the row it opened from, the menu it stands beside, and the box both are placed in */
  anchor: HTMLElement | null
  menu: HTMLElement | null
  wrap: HTMLElement | null
  /** opened from the keyboard: its first row takes the focus */
  focusFirst: boolean
  onPick: (row: CloudRow) => void
  onBrowse: () => void
  /** Left or Escape: back to the row */
  onBack: () => void
  onPointerEnter: () => void
  onPointerLeave: () => void
}

export default function DriveSubmenu({ id, name, app, connectionId, anchor, menu, wrap, focusFirst, onPick, onBrowse, onBack, onPointerEnter, onPointerLeave }: DriveSubmenuProps) {
  const el = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState<{ top: number; left: number } | null>(null)
  const recent = useRecentCloudFiles(app ?? null, connectionId, !!app)
  const view = recentView({
    listed: !!app,
    loading: !!app && recent.isPending,
    error: recent.isError && app ? cloudFailure(recent.error, app, CLOUD_TEXT.listFailed).words : undefined,
    rows: recent.data,
  })

  // beside the row, its first row level with the row it opened from; flipped to the menu's left
  // where the window has no room on the right, and kept inside the window
  useLayoutEffect(() => {
    const m = el.current
    if (!m || !anchor || !menu || !wrap) return
    const place = () => {
      const row = anchor.getBoundingClientRect()
      const box = menu.getBoundingClientRect()
      const base = wrap.getBoundingClientRect()
      const h = m.offsetHeight
      const pad = parseFloat(getComputedStyle(m).paddingTop) || 0
      const top = Math.max(12, Math.min(row.top - pad, innerHeight - 12 - h))
      // the prototype's `left: calc(100% + 4px)` of the row, so it overlaps the menu's 6px edge by 2px
      const right = row.right + SUB_GAP
      const left = right + SUB_W > innerWidth - 12 ? Math.max(12, box.left - SUB_GAP - SUB_W) : right
      setAt({ top: Math.round(top - base.top), left: Math.round(left - base.left) })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(m)
    return () => ro.disconnect()
  }, [anchor, menu, wrap])

  useLayoutEffect(() => {
    const root = el.current
    const active = document.activeElement
    // a row the person already moved to keeps the focus when the files land
    const moved = !!root && !!active && root.contains(active) && active !== root.querySelector('button:not(:disabled)')
    if (focusFirst && at && !moved) root?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus({ preventScroll: true })
    // the first row once placed, and again once the files land in place of the loading line
  }, [focusFirst, !!at, view.kind]) // eslint-disable-line react-hooks/exhaustive-deps

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (closesSub(e.key)) {
      e.preventDefault()
      e.stopPropagation()
      onBack()
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    e.stopPropagation()
    const rows = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
    if (!rows.length) return
    const n = rows.length
    const now = rows.indexOf(document.activeElement as HTMLButtonElement)
    const down = e.key === 'ArrowDown'
    rows[now < 0 ? (down ? 0 : n - 1) : (now + (down ? 1 : n - 1)) % n]!.focus()
  }

  return (
    <div
      ref={el}
      id={id}
      className="plusmenu cpa-menu cpa-sub opening"
      role="menu"
      aria-label={name}
      style={at ? { top: at.top, left: at.left } : { visibility: 'hidden' }}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={onKeyDown}
      onMouseEnter={onPointerEnter}
      onMouseLeave={onPointerLeave}
    >
      {recentHasHead(view) && (
        <div className="cpa-h" role="presentation">
          {DRIVE_SUB_TEXT.recentIn(name)}
        </div>
      )}
      {view.kind === 'loading' && (
        <div className="cpa-sub-note" role="status">
          <Ring className="sp-row-spin" />
          <span>{DRIVE_SUB_TEXT.loading}</span>
        </div>
      )}
      {view.kind === 'failed' && <div className="cpa-sub-note">{view.words}</div>}
      {view.kind === 'files' &&
        view.files.map((f) => (
          <button key={f.id} type="button" role="menuitem" title={f.name} onClick={() => onPick(f)}>
            <FileMark name={f.name} />
            <span className="lbl">
              <span className="nmm">{f.name}</span>
            </span>
          </button>
        ))}
      {recentHasHead(view) && <div className="sep" role="separator" />}
      <button type="button" role="menuitem" onClick={onBrowse}>
        <Find />
        <span className="lbl">
          <span className="nmm">{DRIVE_SUB_TEXT.browse(name)}</span>
        </span>
      </button>
    </div>
  )
}
