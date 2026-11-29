// The Source picker, from the @ menu's sticky View all: every resource @ can tag, in tabs, many
// at a time (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out; PM
// request 2026-11-28, "4. Source picker"). People are the @ menu's alone; Agents, Skills and
// Projects are in neither.
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { kindName, listRows, sourceConfirmLabel, sourceList, useTagSources, type SourceTab, type TagItem } from '@/clavia/chat/tagSources'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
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

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

const Find = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.6" />
    <path d="M10.4 10.4L14 14" />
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
  const { kinds, loading } = useTagSources(caseId, true)
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<SourceTab>('all')
  const [chosen, setChosen] = useState<Map<string, TagItem>>(() => new Map())
  const [cur, setCur] = useState(0)
  const search = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  // a tab whose kind has gone (its last row left) falls back to All
  const shownTab: SourceTab = tab === 'all' || kinds.some((k) => k.kind === tab) ? tab : 'all'
  const list = useMemo(() => sourceList(kinds, shownTab, query), [kinds, shownTab, query])
  const rows = useMemo(() => listRows(list), [list])
  const at = rows.length ? Math.min(cur, rows.length - 1) : -1
  const total = kinds.reduce((n, k) => n + k.items.length, 0)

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
        className={`srcp-row${on ? ' on' : ''}${i === at ? ' at' : ''}`}
        onMouseMove={() => i !== at && setCur(i)}
        onClick={() => {
          setCur(i)
          toggle(item)
        }}
      >
        <span className="pb-src-box srcp-box">
          <Check />
        </span>
        <TagKindIcon kind={item.kind} className="srcp-ic" />
        <span className="srcp-txt">
          <span className="srcp-name">{item.label}</span>
          {item.sub && <span className="srcp-sub">{item.sub}</span>}
        </span>
        {showKind && <span className="srcp-kind">{kindName(item.kind)}</span>}
      </button>
    )
  }

  const body = () => {
    if (loading && !total) return <RingNote label="Loading sources…" />
    if (!rows.length) {
      const q = query.trim()
      return <p className="srcp-empty">{q ? `Nothing matches “${q}”.` : 'There is nothing to tag yet.'}</p>
    }
    if (list.mode === 'flat') return list.items.map((item, i) => row(item, i, list.showKind))
    let i = 0
    return list.sections.map((s) => (
      <div key={s.kind} role="group" aria-label={s.label} className="srcp-group">
        <div className="srcp-sec">
          <span>{s.label}</span>
          <span className="srcp-n">{kinds.find((k) => k.kind === s.kind)?.items.length ?? s.items.length}</span>
        </div>
        {s.items.map((item) => row(item, i++, false))}
      </div>
    ))
  }

  const tabBtn = (key: SourceTab, label: string, n: number) => (
    <button key={key} type="button" role="tab" aria-selected={shownTab === key} className={`srcp-tab${shownTab === key ? ' on' : ''}`} onClick={() => setTab(key)}>
      <span>{label}</span>
      <span className="srcp-n">{n}</span>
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
              placeholder="Search sources"
              aria-label="Search sources"
              aria-controls={listId}
              aria-activedescendant={at >= 0 ? `${listId}-${at}` : undefined}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <CloseX onClick={close} />
          </div>
          {kinds.length > 0 && (
            <div className="srcp-tabs" role="tablist" aria-label="Kinds">
              {tabBtn('all', 'All', total)}
              {kinds.map((k) => tabBtn(k.kind, k.label, k.items.length))}
            </div>
          )}
          <div ref={listRef} id={listId} className="srcp-list" role="listbox" aria-multiselectable="true" aria-label="Sources">
            {body()}
          </div>
          <footer className="srcp-foot">
            <button type="button" className="pb-btn" onClick={close}>
              Cancel
            </button>
            <button
              type="button"
              className="pb-btn pb-btn--primary"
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
