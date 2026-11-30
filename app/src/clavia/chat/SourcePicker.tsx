// The Source picker, from the @ menu's sticky View all: every resource @ can tag, in tabs, many
// at a time (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out; PM
// request 2026-11-28, "4. Source picker"). People are the @ menu's alone; Agents, Skills and
// Projects are in neither. Every list is `LB | Tag Source Search`: All reads three of each kind
// (and every kind's count), a single tab fifty at a time with Load more, and a search fifty of each
// kind as one flat list. Every tab the PM names stands, its count the kind's real total, so an empty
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
  useSourceSearch,
  type SourceTab,
  type TagItem,
} from '@/clavia/chat/tagSources'
import { PER_KIND_MAX } from '@/data/tagSourceSearch'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { RingNote } from '@/clavia/shared/Ring'

import './source-picker.css'

const ICON: Record<TagItem['kind'], string> = {
  person: '<circle cx="12" cy="8.4" r="3.6"/><path d="M4.8 19.6c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
  web: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.4 2.7 2.4 14.1 0 16.8M12 3.6c-2.4 2.7-2.4 14.1 0 16.8"/>',
  playbook: '<path d="M12 6.6C10.4 5.3 8.2 4.7 5 4.8v12.6c3.2-.1 5.4.5 7 1.8 1.6-1.3 3.8-1.9 7-1.8V4.8c-3.2-.1-5.4.5-7 1.8z"/><path d="M12 6.6v12.6"/>',
  template: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/><path d="M9 12.6h6M9 16h4"/>',
  'review-table': '<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2"/><path d="M3.8 9.4h16.4M9.6 9.4v10M3.8 14.4h16.4"/>',
  artifact: '<path d="M6.5 3.6h7.3l4.2 4.2v12.6H6.5z"/><path d="M13.6 3.6v4.4h4.4"/>',
}

/** The mark a kind wears on its rows, here and in the @ menu. */
export function TagKindIcon({ kind, className }: { kind: TagItem['kind']; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICON[kind] }}
    />
  )
}

/** The Add context window's own marks, as the chat input prototype draws them
 * (prototype/chat-input-v1, LB-1562): a playbook is a bound book, a template a page with blanks,
 * a review table a page with a grid, an artifact the document tile. People and the web keep the
 * line marks they wear in the @ menu. */
const PICK_ICON: Partial<Record<TagItem['kind'], { box: string; svg: string }>> = {
  playbook: {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-skB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c8a9e"/><stop offset="1" stop-color="#5d6b80"/></linearGradient></defs><path d="M6.6 4.2h12.6a1 1 0 0 1 1 1v15.3a1 1 0 0 1-1 1H6.6Z" fill="#f6f5f1" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M19 6v13.8M17.9 6v13.8" stroke="#dcdad4" stroke-width=".6"/><rect x="3.8" y="2.6" width="14.4" height="17.6" rx="1.4" fill="url(#srcp-skB)" stroke="rgba(24,24,24,.38)" stroke-width=".8"/><path d="M6.4 2.9v17" stroke="rgba(0,0,0,.18)" stroke-width="1"/><path d="M7 2.9v17" stroke="rgba(255,255,255,.18)" stroke-width=".6"/><rect x="9" y="6.6" width="6.6" height="3" rx=".6" fill="#fff" opacity=".93"/><path d="M14 20v2.6l1-.8 1 .8V20" fill="#c9a463" stroke="rgba(24,24,24,.25)" stroke-width=".4"/>',
  },
  template: {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-skP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1ef"/></linearGradient><linearGradient id="srcp-skF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset="1" stop-color="#dcdcd8"/></linearGradient></defs><path d="M6 2.5h8.2l4.3 4.3v13.7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" fill="url(#srcp-skP)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M14.2 2.6v3.4c0 .5.4.8.8.8h3.4" fill="url(#srcp-skF)" stroke="rgba(24,24,24,.24)" stroke-width=".8" stroke-linejoin="round"/><path d="M7.8 8.2h4.6" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/><rect x="7.6" y="10.9" width="8.8" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/><rect x="7.6" y="15.6" width="5.6" height="2.9" rx=".8" fill="#fbf7ee" stroke="#c9a463" stroke-width=".75" stroke-dasharray="1.3 .9"/>',
  },
  'review-table': {
    box: '0 0 24 24',
    svg: '<defs><linearGradient id="srcp-rtP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1f1ef"/></linearGradient><linearGradient id="srcp-rtF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f2"/><stop offset="1" stop-color="#dcdcd8"/></linearGradient></defs><path d="M6 2.5h8.2l4.3 4.3v13.7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" fill="url(#srcp-rtP)" stroke="rgba(24,24,24,.3)" stroke-width=".8"/><path d="M14.2 2.6v3.4c0 .5.4.8.8.8h3.4" fill="url(#srcp-rtF)" stroke="rgba(24,24,24,.24)" stroke-width=".8" stroke-linejoin="round"/><rect x="7.4" y="10" width="9.2" height="8.6" rx=".8" fill="#fff" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.4 12.9h9.2M7.4 15.8h9.2M10.6 10v8.6" stroke="#b9b9b9" stroke-width=".8"/><path d="M7.8 7.8h4" stroke="#8c8c8c" stroke-width="1.3" stroke-linecap="round"/>',
  },
  artifact: {
    box: '0 0 52 52',
    svg: '<defs><radialGradient id="srcp-arA" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4 -7) scale(62)"><stop stop-color="#5E58F2"/><stop offset="1" stop-color="#2A2390"/></radialGradient><linearGradient id="srcp-arB" x1="50" y1="1" x2="33" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#F1F0FF"/><stop offset="1" stop-color="#C9C5FA"/></linearGradient></defs><path d="M0 5.909C0 2.646 2.918 0 6.518 0H31.496L51.236 17.035C51.725 17.478 52 18.079 52 18.706V46.091C52 49.354 49.082 52 45.482 52H6.518C2.918 52 0 49.354 0 46.091V5.909Z" fill="url(#srcp-arA)"/><path d="M31.49 12.64V.01L50.77 16.68H35.94C33.48 16.68 31.49 14.87 31.49 12.64Z" fill="url(#srcp-arB)"/><path d="M17 13a.75.75 0 0 1 .75.75v.57a.75.75 0 0 1-1.48.18h-1.52V27h1.5a.75.75 0 0 1 1.5.05v.7a.75.75 0 0 1-.75.75h-6a.75.75 0 0 1-.75-.75v-.7a.75.75 0 0 1 1.5-.05h1.5V14.5h-1.52a.75.75 0 0 1-1.48-.18v-.57A.75.75 0 0 1 11 13h6Z" fill="#E6E4FF"/><path d="M40 29.82H11c-1.1 0-2 1.19-2 2.67V38h33v-5.51c0-1.48-.9-2.67-2-2.67Z" fill="#5B51F5"/><path d="M40 46.18H11c-1.1 0-2-1.2-2-2.67V38h33v5.51c0 1.47-.9 2.67-2 2.67Z" fill="#9D97F7"/>',
  },
}

/** A row's mark in the Add context window. */
function PickIcon({ kind }: { kind: TagItem['kind'] }) {
  // each mark gets its own gradient ids, so a list of twenty playbooks holds no id twice
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const own = PICK_ICON[kind]
  if (!own) return <TagKindIcon kind={kind} className="srcp-ic" />
  return <svg className="srcp-ic is-own" viewBox={own.box} fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: own.svg.replace(/srcp-/g, `srcp-${uid}-`) }} />
}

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
  // a search: one flat list across every kind, whatever the tab
  const findRead = useSourceSearch({ enabled: !!q, query: q, perKind: PER_KIND_MAX, chatId: caseId, settleMs: SEARCH_SETTLE_MS })
  const read = q ? findRead : tab === 'all' ? allRead : tabRead
  const kinds = read.lists
  const loading = read.loading
  const [chosen, setChosen] = useState<Map<string, TagItem>>(() => new Map())
  const [cur, setCur] = useState(0)
  // the highlight shows once the person moves through the list or types, so Enter never acts on a hidden row
  const [moved, setMoved] = useState(false)
  const search = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  const shownTab = tab
  const list = useMemo(() => sourceList(kinds, shownTab, query), [kinds, shownTab, query])
  const rows = useMemo(() => listRows(list), [list])
  const at = rows.length ? Math.min(cur, rows.length - 1) : -1
  // the tabs' counts are the kinds' real totals, from the All read; unknown until it answers
  const totalOf = (kind: TagItem['kind']) => allRead.lists.find((k) => k.kind === kind)?.total
  const allTotal = allRead.lists.length ? allRead.lists.reduce((n, k) => n + k.total, 0) : undefined
  const problems = problemLines(read.failed, read.error, q || tab === 'all' ? undefined : tab)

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
          <span className="srcp-name">{item.label}</span>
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
      label="Sources"
      className="srcp"
      dimClassName="srcp-dim"
      // Escape steps back: it clears the search first, and only then closes
      onEscape={(close) => (query ? setQuery('') : close())}
      onClose={onClose}
    >
      {(close) => (
        <div className="srcp-in" onKeyDown={onKeyDown}>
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
            <button className="pb-icon-btn" type="button" aria-label="Close" onClick={close}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="srcp-tabs" role="tablist" aria-label="Kinds">
            {tabBtn('all', 'All', allTotal)}
            {TAG_KINDS.map((k) => tabBtn(k.kind, k.label, totalOf(k.kind)))}
          </div>
          <div ref={listRef} id={listId} className="srcp-list" role="listbox" aria-multiselectable="true" aria-label="Sources">
            {body()}
          </div>
          <footer className="srcp-foot">
            <button type="button" className="srcp-btn" onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className="srcp-btn srcp-btn--primary"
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
