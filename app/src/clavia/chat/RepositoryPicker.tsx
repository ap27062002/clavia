// The composer's "Add from Repository" picker: search or a pasted link, the All / Counterparty /
// Type tabs, and the documents under their headings. The counts, the groups and the search are
// the server's, over every document the person may see (`Legal Repository | Groups`, read page by
// page as the list scrolls); a link goes to `Legal Repository | Resolve Link`. What the list draws
// and the selection live in repositoryPickerModel.ts.
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type UIEvent } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { RingNote, RingWords } from '@/clavia/shared/Ring'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { fileGlyph } from '@/data/composerAttachments'
import { looksLikeLink, useRepositoryGroups, useRepositoryLink, type GroupsRead } from '@/data/repositoryPicker'
import {
  PICKER_TEXT,
  TAB_LABEL,
  confirmLabel,
  groupState,
  nearEnd,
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
import { sourceSummary } from './tagSources'
import './repository-picker.css'

const TABS: PickerTab[] = ['all', 'counterparty', 'type']
const SEARCH_WAIT_MS = 250

export interface RepositoryPickerProps {
  /** the ids of the chosen documents; the picker closes itself after */
  onConfirm: (docIds: string[]) => void
  onClose: () => void
  /** with it, a pick past this many is refused with a toast naming the limit */
  maximumCount?: number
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
  const [tab, setTab] = useState<PickerTab>('all')
  const [q, setQ] = useState('')
  const [asked, setAsked] = useState('')
  const [selected, setSelected] = useState<Selection>(() => new Set())
  const [activeKey, setActiveKey] = useState<string | null>(null)
  // a tab is read the first time it is opened, and kept while the picker is open
  const [opened, setOpened] = useState<ReadonlySet<PickerTab>>(() => new Set(['all']))
  const inputRef = useRef<HTMLInputElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  // Tab stays in the window, and the focus goes back to what opened it (LB-1331, LB-1640)
  useFocusTrap(innerRef)
  const optionId = (key: string) => `${listId}-${key.replace(/[^\w-]/g, '_')}`

  useEffect(() => {
    const t = window.setTimeout(() => setAsked(q.trim()), SEARCH_WAIT_MS)
    return () => window.clearTimeout(t)
  }, [q])
  const typing = q.trim() !== asked
  const searching = !!q.trim()
  const link = looksLikeLink(asked) ? asked : ''

  const all = useRepositoryGroups({ kind: 'all' }, true)
  const byCounterparty = useRepositoryGroups({ kind: 'groups', by: 'counterparty' }, opened.has('counterparty'))
  const byType = useRepositoryGroups({ kind: 'groups', by: 'type' }, opened.has('type'))
  const found = useRepositoryGroups({ kind: 'search', q: asked }, !!asked && !link)
  const resolved = useRepositoryLink(link)

  // the read the list draws now, and so the one a scroll pages and Try again asks again
  const read: GroupsRead = searching ? found : tab === 'counterparty' ? byCounterparty : tab === 'type' ? byType : all
  const items: PickerItem[] = (() => {
    if (searching) {
      if (typing) return []
      if (link) return resolved.result?.ok ? pickerItems({ flat: [resolved.result.doc] }) : []
      return found.data ? pickerItems({ flat: found.data.items }) : []
    }
    return read.data ? pickerItems({ groups: read.data.groups }) : []
  })()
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
    apply(item.kind === 'heading' ? toggleGroup(selected, item.group, maximumCount) : toggleRow(selected, item.row.id, maximumCount))
  }
  // a pasted link that names a document the person may add selects it, once: an untick then stays
  const took = useRef('')
  const linked = resolved.result?.ok ? resolved.result.doc.id : ''
  useEffect(() => {
    if (!linked || took.current === linked) return
    took.current = linked
    setActiveKey(`q:${linked}`)
    if (!selected.has(linked)) apply(toggleRow(selected, linked, maximumCount))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linked])

  const search = (value: string) => {
    setQ(value)
    setActiveKey(null)
  }
  const chooseTab = (next: PickerTab) => {
    setTab(next)
    setOpened((was) => (was.has(next) ? was : new Set(was).add(next)))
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

  // the next page as the list nears its end; a page that failed waits for its Try again
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!link && read.hasMore && !read.loadingMore && !read.moreError && nearEnd(e.currentTarget)) read.loadMore()
  }

  const failedNote = (said: string, retry: () => void) => (
    <div className="rpk-note rpk-note--error" role="alert">
      <p>{said || PICKER_TEXT.failed}</p>
      <button type="button" className="pb-btn" onClick={retry}>
        {PICKER_TEXT.tryAgain}
      </button>
    </div>
  )

  const body = () => {
    // All's read answers first, and says whether the Repository can be read at all
    if (!all.available) return <p className="rpk-note">{PICKER_TEXT.notConnected}</p>
    if (all.error) return failedNote(all.error, all.refetch)
    if (!all.data) return <RingNote label={PICKER_TEXT.loading} />
    if (!all.data.totals.all && !link) return <p className="rpk-note">{PICKER_TEXT.empty}</p>
    if (searching && typing) return <RingNote label={PICKER_TEXT.loading} />
    if (link) {
      if (resolved.loading || !resolved.result) return <RingNote label={PICKER_TEXT.readingLink} />
      // a link to nothing the person may add says why where the list would be
      if (!resolved.result.ok) return <p className="rpk-note" role="status">{resolved.result.error}</p>
    } else {
      if (read.error) return failedNote(read.error, read.refetch)
      if (!read.data) return <RingNote label={PICKER_TEXT.loading} />
      if (!items.length) return <p className="rpk-note">{searching ? PICKER_TEXT.noMatch(asked) : PICKER_TEXT.empty}</p>
    }
    return (
      <div className="rpk-list" id={listId} role="listbox" aria-multiselectable="true" aria-label={PICKER_TEXT.title} onScroll={onScroll}>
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
                aria-label={`${item.group.label}, ${item.group.count}${state === 'some' ? ', some selected' : ''}`}
                className={`rpk-head${at}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(item)}
              >
                <Box state={state} />
                <span className="rpk-head-n">{item.group.label}</span>
                <span className="rpk-count">{item.group.count}</span>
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
              <img className="rpk-glyph" src={fileGlyph(item.row.name)} alt="" />
              <span className="rpk-n">{item.row.name}</span>
              {meta && <span className="rpk-meta">{meta}</span>}
            </div>
          )
        })}
        {!link && read.loadingMore && (
          <div className="rpk-more">
            <RingWords label={PICKER_TEXT.loadingMore} />
          </div>
        )}
        {!link && read.moreError && (
          <div className="rpk-more-failed" role="alert">
            <span>{read.moreError}</span>
            <button type="button" className="pb-btn" onClick={read.refetch}>
              {PICKER_TEXT.tryAgain}
            </button>
          </div>
        )}
      </div>
    )
  }

  const counts = all.data ? tabCounts(all.data.totals) : null
  const count = selected.size
  return (
    <ClaviaDialog label={PICKER_TEXT.title} className="rpk" onClose={onClose} onEscape={onEscape}>
      {(close) => (
        <div ref={innerRef} className="rpk-inner" onKeyDown={onKeyDown}>
          {/* the prototype's heading: '<b>Add from Repository</b>' and the close */}
          <header className="rpk-h">
            <b className="rpk-ttl">{PICKER_TEXT.title}</b>
            <CloseX onClick={close} />
          </header>
          <div className="rpk-find">
            <SearchMark />
            <input
              ref={inputRef}
              className="rpk-q"
              type="search"
              placeholder={PICKER_TEXT.search}
              aria-label={PICKER_TEXT.searchLabel}
              aria-controls={listId}
              aria-activedescendant={activeKey ? optionId(activeKey) : undefined}
              value={q}
              onChange={(e) => search(e.target.value)}
            />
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
                <span className="rpk-count">{counts ? counts[t] : ''}</span>
              </button>
            ))}
          </div>
          <div className="rpk-body">{body()}</div>
          <footer className="rpk-foot">
            {/* "n selected" on the left, as the Add context window says it */}
            <span className="rpk-sum" aria-live="polite">
              {sourceSummary(count)}
            </span>
            <button type="button" className="pb-btn" onClick={close}>
              {PICKER_TEXT.cancel}
            </button>
            <button
              type="button"
              className="pb-btn pb-btn--primary"
              disabled={!count}
              onClick={() => {
                onConfirm([...selected])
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
