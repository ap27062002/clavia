// The Source picker, from the @ menu's sticky View all: every resource @ can tag, in tabs, many
// at a time (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out; PM
// request 2026-11-28, "4. Source picker"). Its words and footer are the chat input prototype's
// openSources (prototype/chat-input-v1, LB-1562): no Web tab, "n selected" on the left, and
// "Add to chat" / "Add n to chat", disabled until something is picked. People are the @ menu's
// alone; Agents, Skills and Projects are in neither. Every list is `LB | Tag Source Search`: All
// reads three of each kind (and every kind's count), a single tab fifty at a time with Load more,
// and a search fifty of each kind in the open tab (every kind on All) as one flat list. Every
// listed kind's tab stands, its count the kind's real total, so an empty
// kind reads 0 rather than vanishing; the All tab, like the @ menu, leaves out a heading with nothing
// under it (dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today).
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import {
  ALL_PER_KIND,
  SEARCH_SETTLE_MS,
  TAG_KINDS,
  kindLabel,
  kindName,
  listRows,
  problemLines,
  sourceConfirmLabel,
  sourceList,
  sourceSummary,
  useSourceSearch,
  type SourceTab,
  type TagItem,
} from '@/clavia/chat/tagSources'
import { PER_KIND_MAX } from '@/data/tagSourceSearch'
import { PickIcon, TagKindIcon } from '@/clavia/chat/input/kindMarks'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { RingNote } from '@/clavia/shared/Ring'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'

import './source-picker.css'
import { TruncatedText } from '@/clavia/shared/TruncatedText'

// the marks live in input/kindMarks; TagKindIcon is re-exported for the screens that import it here
export { TagKindIcon }

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const Find = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
)

/** The window's title and its name (screen.composer.source-window). */
const SOURCE_WINDOW_TITLE = 'Add context'

const keyOf = (i: TagItem) => `${i.kind}:${i.id}`

export default function SourcePicker({
  caseId,
  onConfirm,
  onClose,
}: {
  caseId?: string
  /** the picked sources, in the order they were picked; the picker closes itself after */
  onConfirm: (items: TagItem[]) => void
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<SourceTab>('all')
  const q = query.trim()
  // All: a few of each kind, and every kind's count for the tabs
  const allRead = useSourceSearch({ enabled: true, perKind: ALL_PER_KIND, chatId: caseId })
  // one tab with nothing typed: its full list, a page at a time
  const tabRead = useSourceSearch({ enabled: tab !== 'all' && !q, kinds: tab === 'all' ? undefined : [tab], perKind: PER_KIND_MAX, chatId: caseId })
  // a search: one flat list across every kind on All, within the open tab's kind otherwise
  const findRead = useSourceSearch({ enabled: !!q, query: q, kinds: tab === 'all' ? undefined : [tab], perKind: PER_KIND_MAX, chatId: caseId, settleMs: SEARCH_SETTLE_MS })
  const read = q ? findRead : tab === 'all' ? allRead : tabRead
  const kinds = read.lists
  const loading = read.loading
  const [chosen, setChosen] = useState<Map<string, TagItem>>(() => new Map())
  const [cur, setCur] = useState(0)
  // the highlight shows once the person moves through the list or types, so Enter never acts on a hidden row
  const [moved, setMoved] = useState(false)
  const search = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  // Tab stays in the window, and the focus goes back to what opened it (LB-1331, LB-1640)
  useFocusTrap(inRef)

  const shownTab = tab
  const list = useMemo(() => sourceList(kinds, shownTab, query), [kinds, shownTab, query])
  const rows = useMemo(() => listRows(list), [list])
  const at = rows.length ? Math.min(cur, rows.length - 1) : -1
  // the tabs' counts are the kinds' real totals, from the All read; unknown until it answers
  const totalOf = (kind: TagItem['kind']) => allRead.lists.find((k) => k.kind === kind)?.total
  const allTotal = allRead.lists.length ? allRead.lists.reduce((n, k) => n + k.total, 0) : undefined
  const problems = problemLines(read.failed, read.error, tab === 'all' ? undefined : tab)

  useEffect(() => search.current?.focus({ preventScroll: true }), [])
  useEffect(() => setCur(0), [shownTab, query])
  useEffect(() => {
    listRef.current?.querySelector('.srcp-row.at')?.scrollIntoView({ block: 'nearest' })
  }, [at, list])

  const toggle = (item: TagItem) =>
    setChosen((c) => {
      const next = new Map(c)
      if (next.has(keyOf(item))) next.delete(keyOf(item))
      else next.set(keyOf(item), item)
      return next
    })

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!rows.length) return
      setMoved(true)
      setCur((at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length)
    } else if (e.key === 'Enter') {
      // Enter on a tab or a footer button is that button's own
      const t = e.target as HTMLElement
      if (t !== search.current && !t.classList.contains('srcp-row')) return
      e.preventDefault()
      if (at >= 0) toggle(rows[at])
    }
  }

  const row = (item: TagItem, i: number, showKind: boolean) => {
    const on = chosen.has(keyOf(item))
    return (
      <button
        key={keyOf(item)}
        id={`${listId}-${i}`}
        type="button"
        role="option"
        aria-selected={on}
        tabIndex={-1}
        className={`srcp-row${on ? ' on' : ''}${(moved || query) && i === at ? ' at' : ''}`}
        title={item.sub || undefined}
        onMouseMove={() => {
          setMoved(true)
          if (i !== at) setCur(i)
        }}
        onClick={() => {
          setCur(i)
          toggle(item)
        }}
      >
        <span className="srcp-box">
          <Check />
        </span>
        <PickIcon kind={item.kind} />
        <span className="srcp-txt">
          <TruncatedText className="srcp-name" text={item.label} />
        </span>
        {showKind && <span className="srcp-kind">{kindName(item.kind)}</span>}
      </button>
    )
  }

  // a read that failed says why, never "Nothing matches." (chat-thread.tag-in-an-ask.k.a-read-fails)
  const problemNote = problems.length ? (
    <div className="srcp-problem" role="alert">
      {problems.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  ) : null

  const body = () => {
    if (loading && !rows.length) return <RingNote label="Loading sources…" />
    if (!rows.length) {
      if (problemNote) return problemNote
      return (
        <p className="srcp-empty">
          {q ? `Nothing matches “${q}”.` : tab === 'all' ? 'There is nothing to tag yet.' : `There are no ${kindLabel(tab).toLowerCase()} to tag yet.`}
        </p>
      )
    }
    if (list.mode === 'flat')
      return (
        <>
          {problemNote}
          {list.items.map((item, i) => row(item, i, list.showKind))}
          {!q && tab !== 'all' && tabRead.cursor && (
            <button type="button" className="srcp-more" disabled={tabRead.loadingMore} onClick={tabRead.loadMore}>
              {tabRead.loadingMore ? 'Loading…' : 'Load more'}
            </button>
          )}
        </>
      )
    let i = 0
    return (
      <>
        {problemNote}
        {list.sections.map((s) => (
          <div key={s.kind} role="group" aria-label={s.label} className="srcp-group">
            <div className="srcp-sec">{s.label}</div>
            {s.items.map((item) => row(item, i++, false))}
          </div>
        ))}
      </>
    )
  }

  const tabBtn = (key: SourceTab, label: string, n: number | undefined) => (
    <button key={key} type="button" role="tab" aria-selected={shownTab === key} className={`srcp-tab${shownTab === key ? ' on' : ''}`} onClick={() => setTab(key)}>
      {label}
      {n !== undefined && <em className="srcp-n">{n}</em>}
    </button>
  )

  return (
    <ClaviaDialog
      // the window's title (screen.composer.source-window "Add context, the window's title")
      label={SOURCE_WINDOW_TITLE}
      className="srcp"
      dimClassName="srcp-dim"
      // Escape steps back: it clears the search first, and only then closes
      onEscape={(close) => (query ? setQuery('') : close())}
      onClose={onClose}
    >
      {(close) => (
        <div ref={inRef} className="srcp-in" onKeyDown={onKeyDown}>
          <header className="srcp-h">
            <b className="srcp-ttl">
              {SOURCE_WINDOW_TITLE}
            </b>
            <button className="pb-icon-btn" type="button" aria-label="Close" onClick={close}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </header>
          <div className="srcp-find">
            <Find />
            <input
              ref={search}
              type="search"
              className="srcp-q"
              placeholder="Search your playbooks, templates and documents"
              aria-label="Search sources"
              aria-controls={listId}
              aria-activedescendant={at >= 0 ? `${listId}-${at}` : undefined}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="srcp-tabs" role="tablist" aria-label="Kinds">
            {tabBtn('all', 'All', allTotal)}
            {TAG_KINDS.map((k) => tabBtn(k.kind, k.label, totalOf(k.kind)))}
          </div>
          <div ref={listRef} id={listId} className="srcp-list" role="listbox" aria-multiselectable="true" aria-label="Sources">
            {body()}
          </div>
          <footer className="srcp-foot">
            <span className="srcp-sum" aria-live="polite">
              {sourceSummary(chosen.size)}
            </span>
            <button type="button" className="srcp-btn" onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className="srcp-btn srcp-btn--primary"
              disabled={!chosen.size}
              onClick={() => {
                onConfirm([...chosen.values()])
                close()
              }}
            >
              {sourceConfirmLabel(chosen.size)}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}
