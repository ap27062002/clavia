// The Google Drive, OneDrive and Dropbox pickers of the composer's Add menu. Each is styled as
// its service, with its brand, the account it reads, a left rail and the file count
// (pm:request-2026-11-28-chat-composer-and-prompts.md "Each cloud service opens a picker styled as
// that service, with its brand, account line, left rail and file count."). The folders are browsed
// and searched on the service through `LB | Cloud List Files` (data/cloudDrives.ts); the picked
// files go back to the composer, which copies them in.
// Book: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import Ring, { RingNote } from '@/clavia/shared/Ring'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { fileGlyph } from '@/data/composerAttachments'
import {
  CLOUD_NAME,
  CLOUD_TEXT,
  cloudFailure,
  joinCloudPages,
  useCloudListFiles,
  type CloudApp,
  type CloudRow,
  type CloudRowState,
} from '@/data/cloudDrives'
import { DRIVE_ROWS_ENABLED } from '@/data/plusMenu'
import { stepIndex } from './repositoryPickerModel'
import drive from '@/clavia/icons/brand/drive.svg'
import onedrive from '@/clavia/icons/brand/onedrive.svg'
import dropbox from '@/clavia/icons/brand/dropbox.svg'
import './repository-picker.css'
import './cloud-picker.css'

const MARK: Record<CloudApp, string> = { gdrive: drive, microsoft_onedrive: onedrive, dropbox }
const SEARCH_WAIT_MS = 300

/** The service's own mark, drawn from the app's brand set. */
export const CloudMark = ({ app, className = 'ic' }: { app: CloudApp; className?: string }) => (
  <img className={className} src={MARK[app]} width={16} height={16} alt="" aria-hidden="true" />
)

/** The prototype's › on a row with a submenu (svg chevr, 13px). */
export const SubChevron = () => (
  <svg className="cpa-cr" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
)

/** New Chat's drive submenu, for the rows that have one (data/plusMenu.ts). */
export interface CloudRowSub {
  /** the service whose submenu is open, and its submenu's id */
  open: CloudApp | null
  menuId: string
  has: (state: CloudRowState) => boolean
  /** `keys`: opened from the keyboard, so its first row takes the focus */
  onOpen: (app: CloudApp, row: HTMLButtonElement, keys: boolean) => void
  onPointerLeave: () => void
}

/** One Add menu row per service, after SharePoint, in the SharePoint row's states. */
export function CloudMenuRows({
  rows,
  full,
  onPick,
  sub,
}: {
  rows: readonly { app: CloudApp; state: CloudRowState; reason?: string }[]
  /** the box holds as many files as a message takes */
  full: boolean
  onPick: (app: CloudApp, state: CloudRowState) => void
  /** given (New Chat), a connected service's row opens its submenu instead of the picker */
  sub?: CloudRowSub
}) {
  return (
    <>
      {rows.map(({ app, state, reason }) => {
        // off until the connectors are supported (dec.2026-12-01.the-drive-rows-are-plain-names-and-off):
        // the row reads only its name and none of them is choosable
        const disabled = !DRIVE_ROWS_ENABLED || state === 'loading' || state === 'unavailable' || (state === 'add' && full)
        const hasSub = DRIVE_ROWS_ENABLED && !!sub && !disabled && sub.has(state)
        const open = hasSub && sub.open === app
        return (
          <button
            key={app}
            type="button"
            role="menuitem"
            disabled={disabled}
            title={DRIVE_ROWS_ENABLED && state === 'unavailable' ? reason : undefined}
            data-drive={hasSub ? app : undefined}
            className={open ? 'is-sub-open' : undefined}
            aria-haspopup={hasSub ? 'menu' : undefined}
            aria-expanded={hasSub ? open : undefined}
            aria-controls={open ? sub.menuId : undefined}
            onMouseEnter={hasSub ? (e) => sub.onOpen(app, e.currentTarget, false) : undefined}
            onMouseLeave={hasSub ? sub.onPointerLeave : undefined}
            onClick={(e) => {
              if (hasSub) {
                e.stopPropagation()
                // Enter or Space presses the row (detail 0): its first file takes the focus
                sub.onOpen(app, e.currentTarget, e.detail === 0)
              } else onPick(app, state)
            }}
          >
            <CloudMark app={app} />
            <span className="lbl">
              <span className="nmm">
                {!DRIVE_ROWS_ENABLED || state === 'add' ? CLOUD_TEXT.add(app) : state === 'connect' ? CLOUD_TEXT.connect(app) : CLOUD_TEXT.unavailable(app)}
              </span>
            </span>
            {DRIVE_ROWS_ENABLED && state === 'loading' && <Ring className="sp-row-spin" />}
            {hasSub && <SubChevron />}
          </button>
        )
      })}
    </>
  )
}

const Check = ({ on }: { on: boolean }) => (
  <span className={`rpk-box is-${on ? 'all' : 'none'}`} aria-hidden="true">
    {on && (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    )}
  </span>
)
const FolderGlyph = () => (
  <svg className="ckp-folder" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.2l2 2.2H19a1.5 1.5 0 0 1 1.5 1.5v9.3A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z" />
  </svg>
)

interface Read {
  rows: CloudRow[]
  hasMore: boolean
  cursor?: string
  loading: boolean
  more: boolean
  error?: string
  moreError?: string
}
const FRESH: Read = { rows: [], hasMore: false, loading: true, more: false }

export interface CloudFilePickerProps {
  app: CloudApp
  /** the account to name before the first page answers; the list's own answer replaces it */
  account?: string
  /** a pick past this many is refused with a toast naming the limit */
  maximumCount: number
  /** the picked files; the picker closes itself after */
  onConfirm: (rows: CloudRow[]) => void
  onClose: () => void
}

export default function CloudFilePicker({ app, account: named, maximumCount, onConfirm, onClose }: CloudFilePickerProps) {
  const list = useCloudListFiles()
  const name = CLOUD_NAME[app]
  const [path, setPath] = useState<{ id: string; name: string }[]>([])
  const [q, setQ] = useState('')
  const [asked, setAsked] = useState('')
  const [read, setRead] = useState<Read>(FRESH)
  const [account, setAccount] = useState(named)
  const [selected, setSelected] = useState<Map<string, CloudRow>>(() => new Map())
  const [activeId, setActiveId] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  // Tab stays in the window, and the focus goes back to what opened it (LB-1331)
  useFocusTrap(innerRef)
  const optionId = (id: string) => `${listId}-${id.replace(/[^\w-]/g, '_')}`
  // only the newest read may land: a folder opened or a search typed meanwhile wins
  const ask = useRef(0)

  const folderId = path.at(-1)?.id
  const searching = !!asked

  useEffect(() => {
    const t = window.setTimeout(() => setAsked(q.trim()), SEARCH_WAIT_MS)
    return () => window.clearTimeout(t)
  }, [q])

  const params = useCallback(
    (cursor?: string) => ({
      appName: app,
      ...(asked ? { search: asked } : folderId ? { folderId } : {}),
      ...(cursor ? { cursor } : {}),
    }),
    [app, asked, folderId],
  )

  useEffect(() => {
    const me = ++ask.current
    setRead(FRESH)
    setActiveId(null)
    list(params())
      .then((page) => {
        if (ask.current !== me) return
        if (page.account) setAccount(page.account)
        setRead({ rows: page.rows, hasMore: page.hasMore, cursor: page.cursor, loading: false, more: false })
      })
      .catch((e: unknown) => {
        if (ask.current !== me) return
        setRead({ ...FRESH, loading: false, error: cloudFailure(e, app, CLOUD_TEXT.listFailed).words })
      })
  }, [list, params, app, attempt])

  const loadMore = () => {
    if (!read.cursor || read.more) return
    const me = ask.current
    setRead((r) => ({ ...r, more: true, moreError: undefined }))
    list(params(read.cursor))
      .then((page) => {
        if (ask.current !== me) return
        setRead((r) => ({ rows: joinCloudPages(r.rows, page.rows), hasMore: page.hasMore, cursor: page.cursor, loading: false, more: false }))
      })
      .catch((e: unknown) => {
        if (ask.current !== me) return
        setRead((r) => ({ ...r, more: false, moreError: cloudFailure(e, app, CLOUD_TEXT.listFailed).words }))
      })
  }

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    if (activeId) document.getElementById(optionId(activeId))?.scrollIntoView({ block: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId])

  const search = (value: string) => {
    setQ(value)
    if (!value.trim()) setAsked('')
  }
  const openFolder = (row: CloudRow) => {
    // a folder found by a search opens on its own, from the top of My files
    setPath((p) => (searching ? [{ id: row.id, name: row.name }] : [...p, { id: row.id, name: row.name }]))
    setQ('')
    setAsked('')
  }
  const toTop = () => {
    setPath([])
    setQ('')
    setAsked('')
  }
  const toggle = (row: CloudRow) => {
    setSelected((s) => {
      const next = new Map(s)
      if (next.has(row.id)) next.delete(row.id)
      else if (next.size >= maximumCount) {
        toast.error(CLOUD_TEXT.tooMany(maximumCount))
        return s
      } else next.set(row.id, row)
      return next
    })
  }
  const press = (row: CloudRow) => {
    setActiveId(row.id)
    if (row.isFolder) openFolder(row)
    else toggle(row)
  }

  const rows = read.rows
  const activeAt = rows.findIndex((r) => r.id === activeId)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const at = stepIndex(activeAt, e.key === 'ArrowDown' ? 1 : -1, rows.length)
      setActiveId(at < 0 ? null : rows[at]!.id)
      if (e.target !== inputRef.current) inputRef.current?.focus({ preventScroll: true })
    } else if (e.key === 'Enter' && e.target === inputRef.current && activeAt >= 0) {
      e.preventDefault()
      press(rows[activeAt]!)
    }
  }
  // Escape steps back: a typed search first, then up one folder, and only then does it close
  const onEscape = (close: () => void) => {
    if (q) {
      search('')
      inputRef.current?.focus({ preventScroll: true })
    } else if (path.length) {
      setPath((p) => p.slice(0, -1))
      inputRef.current?.focus({ preventScroll: true })
    } else close()
  }

  const body = () => {
    if (read.loading) return <RingNote label={CLOUD_TEXT.loading} />
    if (read.error)
      return (
        <div className="rpk-note rpk-note--error" role="alert">
          <p>{read.error}</p>
          <button type="button" className="pb-btn" onClick={() => setAttempt((n) => n + 1)}>
            {CLOUD_TEXT.tryAgain}
          </button>
        </div>
      )
    if (!rows.length) return <p className="rpk-note">{searching ? CLOUD_TEXT.noMatch(asked) : CLOUD_TEXT.empty}</p>
    return (
      <div className="rpk-list ckp-list" id={listId} role="listbox" aria-multiselectable="true" aria-label={name}>
        {rows.map((row) => {
          const on = selected.has(row.id)
          return (
            <div
              key={row.id}
              id={optionId(row.id)}
              role="option"
              aria-selected={row.isFolder ? undefined : on}
              className={`rpk-row ckp-row${on ? ' is-on' : ''}${row.id === activeId ? ' is-at' : ''}${row.isFolder ? ' is-folder' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => press(row)}
            >
              {row.isFolder ? <span className="ckp-nobox" /> : <Check on={on} />}
              {row.isFolder ? <FolderGlyph /> : <img className="ckp-glyph" src={fileGlyph(row.name)} alt="" />}
              <span className="rpk-n">{row.name}</span>
              <span className="ckp-type">{row.typeText}</span>
              <span className="ckp-date">{row.modified}</span>
            </div>
          )
        })}
        {read.hasMore && (
          <div className="ckp-more">
            {read.moreError && <span role="alert">{read.moreError}</span>}
            <button type="button" className="pb-btn" disabled={read.more} onClick={loadMore}>
              {read.more ? <Ring label={CLOUD_TEXT.loading} /> : read.moreError ? CLOUD_TEXT.tryAgain : CLOUD_TEXT.loadMore}
            </button>
          </div>
        )}
      </div>
    )
  }

  const count = selected.size
  return (
    <ClaviaDialog label={name} className={`ckp ckp--${app}`} onClose={onClose} onEscape={onEscape}>
      {(close) => (
        <div ref={innerRef} className="ckp-inner" onKeyDown={onKeyDown}>
          <header className="ckp-head">
            <CloudMark app={app} className="ckp-mark" />
            <div className="ckp-who">
              <span className="ckp-name">{name}</span>
              {account && <span className="ckp-account">{account}</span>}
            </div>
            <CloseX onClick={close} />
          </header>
          <div className="ckp-main">
            <nav className="ckp-rail" aria-label={name}>
              <button type="button" className={`ckp-rail-i${!searching ? ' is-on' : ''}`} aria-current={!searching || undefined} onClick={toTop}>
                {CLOUD_TEXT.myFiles}
              </button>
              <button
                type="button"
                className={`ckp-rail-i${searching ? ' is-on' : ''}`}
                aria-current={searching || undefined}
                disabled={!searching}
                onClick={() => inputRef.current?.focus()}
              >
                {CLOUD_TEXT.searchResults}
              </button>
            </nav>
            <div className="ckp-pane">
              <div className="rpk-find ckp-find">
                <svg className="rpk-find-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <circle cx="7" cy="7" r="4.5" />
                  <path d="M10.5 10.5L14 14" />
                </svg>
                <input
                  ref={inputRef}
                  className="rpk-q"
                  type="search"
                  placeholder={CLOUD_TEXT.search(app)}
                  aria-label={CLOUD_TEXT.search(app)}
                  aria-controls={listId}
                  aria-activedescendant={activeId ? optionId(activeId) : undefined}
                  value={q}
                  onChange={(e) => search(e.target.value)}
                />
              </div>
              <nav className="ckp-crumbs" aria-label="Folder">
                {searching ? (
                  <span className="ckp-crumb is-here">{CLOUD_TEXT.searchResults}</span>
                ) : (
                  <>
                    <button type="button" className={`ckp-crumb${path.length ? '' : ' is-here'}`} onClick={() => setPath([])} disabled={!path.length}>
                      {CLOUD_TEXT.myFiles}
                    </button>
                    {path.map((p, i) => (
                      <span key={p.id} className="ckp-crumb-w">
                        <span className="ckp-sep" aria-hidden="true">›</span>
                        <button
                          type="button"
                          className={`ckp-crumb${i === path.length - 1 ? ' is-here' : ''}`}
                          disabled={i === path.length - 1}
                          onClick={() => setPath((was) => was.slice(0, i + 1))}
                        >
                          {p.name}
                        </button>
                      </span>
                    ))}
                  </>
                )}
              </nav>
              <div className="rpk-body">{body()}</div>
            </div>
          </div>
          <footer className="rpk-foot ckp-foot">
            <span className="ckp-count" aria-live="polite">
              {count || (!read.loading && !read.error) ? CLOUD_TEXT.foot(count, rows.length, read.hasMore) : ''}
            </span>
            <button type="button" className="pb-btn" onClick={close}>
              {CLOUD_TEXT.cancel}
            </button>
            <button
              type="button"
              className="pb-btn pb-btn--primary"
              disabled={!count}
              onClick={() => {
                onConfirm([...selected.values()])
                close()
              }}
            >
              {CLOUD_TEXT.confirm(count)}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}
