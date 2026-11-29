// The composer's "Add from Repository" picker: search, the All / Counterparty / Type tabs, and
// the documents under their headings, read from the Repository's own List. The grouping, the
// sample and the selection live in repositoryPickerModel.ts.
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { RingNote } from '@/clavia/shared/Ring'
import {
  NO_FILTERS,
  REPOSITORY_PAGE_SIZE,
  listParams,
  todayIso,
  useRepositoryList,
  type RepositoryList,
  type RepositoryRead,
  type RepositoryRow,
  type RepositorySort,
} from '@/data/repository'
import {
  PICKER_TEXT,
  TAB_LABEL,
  confirmLabel,
  groupState,
  joinPages,
  pickerItems,
  rowMeta,
  stepIndex,
  tabCounts,
  toggleGroup,
  toggleRow,
  type GroupState,
  type PickerItem,
  type PickerTab,
  type Selection,
  type Toggled,
} from './repositoryPickerModel'
import './repository-picker.css'

const TABS: PickerTab[] = ['all', 'counterparty', 'type']
const BY_NAME: RepositorySort = { field: 'name', dir: 'asc' }
const SEARCH_WAIT_MS = 250

export interface RepositoryPickerProps {
  /** the chosen documents; the picker closes itself after */
  onConfirm: (rows: RepositoryRow[]) => void
  onClose: () => void
  /** with it, a pick past this many is refused with a toast naming the limit */
  maximumCount?: number
}

// List answers at most REPOSITORY_PAGE_SIZE rows whatever limit is asked, so the picker reads
// page after page (joinPages) and groups them here rather than on the server
const readParams = (q: string, today: string, at = 0) =>
  listParams({ filters: NO_FILTERS, q, sort: BY_NAME, group: '' }, today, { offset: at * REPOSITORY_PAGE_SIZE, limit: REPOSITORY_PAGE_SIZE })

/** One page of the read, as the list screen's own batches are: a hook per page, drawn as nothing. */
function PageRead({ at, today, onRead }: { at: number; today: string; onRead: (at: number, read: RepositoryRead<RepositoryList>) => void }) {
  const read = useRepositoryList(useMemo(() => readParams('', today, at), [today, at]))
  useEffect(() => onRead(at, read), [at, read, onRead])
  return null
}

function Box({ state }: { state: GroupState }) {
  return (
    <span className={`rpk-box is-${state}`} aria-hidden="true">
      {state === 'all' && (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      )}
      {state === 'some' && (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 8h8" />
        </svg>
      )}
    </span>
  )
}

const SearchMark = () => (
  <svg className="rpk-find-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </svg>
)

export default function RepositoryPicker({ onConfirm, onClose, maximumCount }: RepositoryPickerProps) {
  const [today] = useState(todayIso)
  const [tab, setTab] = useState<PickerTab>('all')
  const [q, setQ] = useState('')
  const [asked, setAsked] = useState('')
  const [selected, setSelected] = useState<Selection>(() => new Map())
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const optionId = (key: string) => `${listId}-${key.replace(/[^\w-]/g, '_')}`

  const [reads, setReads] = useState<RepositoryRead<RepositoryList>[]>([])
  const [mounted, setMounted] = useState(1)
  const onRead = useCallback((at: number, read: RepositoryRead<RepositoryList>) =>
    setReads((was) => {
      const next = [...was]
      next[at] = read
      return next
    }), [])
  // a page keeps its answer while it is asked again, so rows only ever grow as pages come in
  const joined = useMemo(
    () => joinPages(Array.from({ length: mounted }, (_, i) => (reads[i]?.data ? { rows: reads[i].data!.rows, hasMore: reads[i].data!.hasMore } : undefined))),
    [reads, mounted],
  )
  useEffect(() => {
    if (joined.next !== null && joined.next >= mounted) setMounted(joined.next + 1)
  }, [joined.next, mounted])
  const base = reads[0]
  const baseRows = joined.rows
  // a later page that failed: the rows before it stay, with a way to ask it again
  const brokenPage = reads.findIndex((r, i) => i > 0 && !!r && !r.data && !r.loading && (!!r.error || r.forbidden))
  // the pages read hold every document unless the Repository is past READ_CAP: only then does a
  // search go to the server, and the rows already here are matched meanwhile
  useEffect(() => {
    const t = window.setTimeout(() => setAsked(q.trim()), SEARCH_WAIT_MS)
    return () => window.clearTimeout(t)
  }, [q])
  const needsServer = !!asked && joined.truncated
  const found = useRepositoryList(useMemo(() => (needsServer ? readParams(asked, today) : null), [needsServer, asked, today]))
  const rows = q.trim() && needsServer && found.data ? found.data.rows : baseRows

  const counts = useMemo(() => tabCounts(baseRows), [baseRows])
  const items = useMemo(() => pickerItems(rows, tab, q), [rows, tab, q])
  const activeAt = items.findIndex((i) => i.key === activeKey)

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    if (activeKey) document.getElementById(optionId(activeKey))?.scrollIntoView({ block: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey])

  const apply = ({ selected: next, refused }: Toggled) => {
    if (refused && maximumCount !== undefined) toast.error(PICKER_TEXT.tooMany(maximumCount))
    else setSelected(next)
  }
  const pick = (item: PickerItem) => {
    setActiveKey(item.key)
    apply(item.kind === 'heading' ? toggleGroup(selected, item.group, maximumCount) : toggleRow(selected, item.row, maximumCount))
  }
  const search = (value: string) => {
    setQ(value)
    setActiveKey(null)
  }
  const chooseTab = (next: PickerTab) => {
    setTab(next)
    setActiveKey(null)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.getAttribute('role') === 'tab' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault()
      const next = TABS[stepIndex(TABS.indexOf(tab), e.key === 'ArrowRight' ? 1 : -1, TABS.length)]
      chooseTab(next)
      target.parentElement?.querySelector<HTMLElement>(`[data-tab="${next}"]`)?.focus()
      return
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const at = stepIndex(activeAt, e.key === 'ArrowDown' ? 1 : -1, items.length)
      setActiveKey(at < 0 ? null : items[at].key)
      if (target !== inputRef.current) inputRef.current?.focus({ preventScroll: true })
    } else if (e.key === 'Enter' && target === inputRef.current && activeAt >= 0) {
      e.preventDefault()
      pick(items[activeAt])
    }
  }

  // Escape steps back: a typed search goes first, and only then does the picker close
  const onEscape = (close: () => void) => {
    if (q) {
      search('')
      inputRef.current?.focus({ preventScroll: true })
    } else close()
  }

  const failed = !!base && !base.data && !base.loading && (!!base.error || base.forbidden)

  const body = () => {
    if (!base) return <RingNote label={PICKER_TEXT.loading} />
    if (!base.available) return <p className="rpk-note">{PICKER_TEXT.notConnected}</p>
    if (failed)
      return (
        <div className="rpk-note rpk-note--error" role="alert">
          <p>{base.error || PICKER_TEXT.failed}</p>
          <button type="button" className="pb-btn" onClick={() => void base.refetch()}>
            {PICKER_TEXT.tryAgain}
          </button>
        </div>
      )
    if (!base.data) return <RingNote label={PICKER_TEXT.loading} />
    if (!baseRows.length) return <p className="rpk-note">{PICKER_TEXT.empty}</p>
    if (!items.length) {
      if (q.trim() && needsServer && found.loading) return <RingNote label={PICKER_TEXT.loading} />
      return <p className="rpk-note">{PICKER_TEXT.noMatch(q.trim())}</p>
    }
    return (
      <div className="rpk-list" id={listId} role="listbox" aria-multiselectable="true" aria-label={PICKER_TEXT.title}>
        {items.map((item) => {
          const at = item.key === activeKey ? ' is-at' : ''
          if (item.kind === 'heading') {
            const state = groupState(item.group, selected)
            return (
              <div
                key={item.key}
                id={optionId(item.key)}
                role="option"
                aria-selected={state === 'all'}
                aria-label={`${item.group.label}, ${item.group.rows.length}${state === 'some' ? ', some selected' : ''}`}
                className={`rpk-head${at}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(item)}
              >
                <Box state={state} />
                <span className="rpk-head-n">{item.group.label}</span>
                <span className="rpk-count">{item.group.rows.length}</span>
              </div>
            )
          }
          const on = selected.has(item.row.id)
          const meta = rowMeta(item.row, item.under)
          return (
            <div
              key={item.key}
              id={optionId(item.key)}
              role="option"
              aria-selected={on}
              className={`rpk-row${on ? ' is-on' : ''}${at}${item.under ? ' is-under' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(item)}
            >
              <Box state={on ? 'all' : 'none'} />
              <span className="rpk-n">{item.row.name}</span>
              {meta && <span className="rpk-meta">{meta}</span>}
              {item.row.fileFormat && <span className="rpk-ft">{item.row.fileFormat.toUpperCase()}</span>}
            </div>
          )
        })}
        {brokenPage > 0 && !q.trim() && (
          <div className="rpk-more-failed" role="alert">
            <span>{reads[brokenPage].error || PICKER_TEXT.failed}</span>
            <button type="button" className="pb-btn" onClick={() => void reads[brokenPage].refetch()}>
              {PICKER_TEXT.tryAgain}
            </button>
          </div>
        )}
      </div>
    )
  }

  const count = selected.size
  return (
    <ClaviaDialog label={PICKER_TEXT.title} className="rpk" onClose={onClose} onEscape={onEscape}>
      {(close) => (
        <div className="rpk-inner" onKeyDown={onKeyDown}>
          {Array.from({ length: mounted }, (_, at) => (
            <PageRead key={at} at={at} today={today} onRead={onRead} />
          ))}
          <div className="rpk-find">
            <SearchMark />
            <input
              ref={inputRef}
              className="rpk-q"
              type="search"
              placeholder={PICKER_TEXT.search}
              aria-label={PICKER_TEXT.search}
              aria-controls={listId}
              aria-activedescendant={activeKey ? optionId(activeKey) : undefined}
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <CloseX onClick={close} />
          </div>
          <div className="rpk-tabs" role="tablist" aria-label={PICKER_TEXT.title}>
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                data-tab={t}
                aria-selected={tab === t}
                tabIndex={tab === t ? 0 : -1}
                className={`rpk-tab${tab === t ? ' is-on' : ''}`}
                onClick={() => chooseTab(t)}
              >
                <span>{TAB_LABEL[t]}</span>
                <span className="rpk-count">{base?.data ? counts[t] : ''}</span>
              </button>
            ))}
          </div>
          <div className="rpk-body">{body()}</div>
          <footer className="rpk-foot">
            <button type="button" className="pb-btn" onClick={close}>
              {PICKER_TEXT.cancel}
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
              {confirmLabel(count)}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}
