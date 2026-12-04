// The composer's "Add from Repository" window, as the prototype draws it
// (proto:chat-input-v1/chat-input.html "Add from Repository", openRepo): the search, or a pasted
// link; the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with
// a count; "N documents · most recent first"; one flat list with a tick, the file's mark, its name
// and a grey line under it; and Cancel / Add to chat. The list, the filtering and every count are
// the server's (`Legal Repository | Groups` with `filters`), over every document the person may
// see, read page by page as the list scrolls; a link goes to `Legal Repository | Resolve Link`.
// What the chips and the rows say and the selection live in repositoryPickerModel.ts.
// Book: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group and
// chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type UIEvent } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import { RingNote, RingWords } from '@/clavia/shared/Ring'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { fileGlyph } from '@/data/composerAttachments'
import { NO_COUNTERPARTY, TYPE_LABEL } from '@/data/repository'
import {
  NO_PICKER_FACETS,
  NO_PICKER_FILTERS,
  looksLikeLink,
  useRepositoryGroups,
  useRepositoryLink,
  type PickerDoc,
  type PickerFacetKey,
  type PickerFilters,
} from '@/data/repositoryPicker'
import { personLabel, useUserNames } from '@/data/users'
import {
  FILTERS,
  MODIFIED,
  PICKER_TEXT,
  anyActive,
  chipLabel,
  clampIndex,
  clearFilter,
  confirmLabel,
  countLine,
  isActive,
  menuValues,
  nearEnd,
  rowMeta,
  toggleRow,
  toggleValue,
  type FilterKey,
  type Selection,
  type Toggled,
} from './repositoryPickerModel'
import { sourceSummary } from './tagSources'
import './repository-picker.css'

const SEARCH_WAIT_MS = 250

export interface RepositoryPickerProps {
  /** the ids of the chosen documents; the picker closes itself after */
  onConfirm: (docIds: string[]) => void
  onClose: () => void
  /** with it, a pick past this many is refused with a toast naming the limit */
  maximumCount?: number
}

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 10 5 5 5-5" />
  </svg>
)
const X = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
)
const SearchMark = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </svg>
)

/** The file's mark by its format: PDF, Word, or the extension's own. */
const glyphOf = (doc: PickerDoc) => fileGlyph(`f.${doc.format === 'DOC' ? 'docx' : (doc.format || 'pdf').toLowerCase()}`)

export default function RepositoryPicker({ onConfirm, onClose, maximumCount }: RepositoryPickerProps) {
  const [q, setQ] = useState('')
  const [asked, setAsked] = useState('')
  const [filters, setFilters] = useState<PickerFilters>(NO_PICKER_FILTERS)
  const [menu, setMenu] = useState<FilterKey | null>(null)
  const [selected, setSelected] = useState<Selection>(() => new Set())
  // the row the arrows are on; the first row from the start, as the prototype has it
  const [at, setAt] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  // Tab stays in the window, and the focus goes back to what opened it (LB-1331, LB-1640)
  useFocusTrap(innerRef)
  const optionId = (id: string) => `${listId}-${id.replace(/[^\w-]/g, '_')}`

  useEffect(() => {
    const t = window.setTimeout(() => setAsked(q.trim()), SEARCH_WAIT_MS)
    return () => window.clearTimeout(t)
  }, [q])
  const link = looksLikeLink(asked) ? asked : ''

  const read = useRepositoryGroups({ kind: 'list', q: link ? '' : asked, filters }, true)
  const resolved = useRepositoryLink(link)
  const facets = read.data?.facets ?? NO_PICKER_FACETS

  const rows: PickerDoc[] = link ? (resolved.result?.ok ? [resolved.result.doc] : []) : (read.data?.items ?? [])

  // the owners' names: the Owner menu and the grey line under each row
  const { lookup } = useUserNames([...facets.owner.map((f) => f.value), ...rows.map((r) => r.owner)])
  const ownerName = (id: string) => (id ? personLabel(lookup, id) : '')
  const labelOf = (key: PickerFacetKey, value: string): string => {
    if (key === 'owner') return ownerName(value)
    const known = facets[key].find((f) => f.value === value)?.label
    if (known) return known
    if (key === 'counterparty') return value || NO_COUNTERPARTY
    if (key === 'type') return (TYPE_LABEL as Record<string, string>)[value] ?? value
    return value
  }

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])
  // the arrows' row stays in sight
  const atId = rows[at]?.id
  useEffect(() => {
    if (atId) document.getElementById(optionId(atId))?.scrollIntoView({ block: 'nearest' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atId])

  // a filter's menu opens under its chip, kept inside the window
  useLayoutEffect(() => {
    const m = menuRef.current
    const bar = barRef.current
    const chip = menu && bar?.querySelector<HTMLElement>(`[data-f="${menu}"]`)
    if (m && bar && chip) m.style.left = `${Math.max(0, Math.min(chip.offsetLeft, bar.clientWidth - m.offsetWidth - 8))}px`
  }, [menu, facets])

  // the selection as of the last toggle, so two quick clicks before a render both count
  const current = useRef<Selection>(selected)
  current.current = selected
  const apply = ({ selected: next, refused }: Toggled) => {
    if (refused && maximumCount !== undefined) toast.error(PICKER_TEXT.tooMany(maximumCount))
    else {
      current.current = next
      setSelected(next)
    }
  }
  const pick = (row: PickerDoc, i: number) => {
    setAt(i)
    apply(toggleRow(current.current, row.id, maximumCount))
  }
  // a pasted link that names a document the person may add selects it, once: an untick then stays
  const took = useRef('')
  const linked = resolved.result?.ok ? resolved.result.doc.id : ''
  useEffect(() => {
    if (!linked || took.current === linked) return
    took.current = linked
    setAt(0)
    if (!current.current.has(linked)) apply(toggleRow(current.current, linked, maximumCount))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linked])

  const search = (value: string) => {
    setQ(value)
    setAt(0)
  }
  const narrow = (next: PickerFilters) => {
    setFilters(next)
    setAt(0)
  }
  const clearEverything = () => {
    narrow(NO_PICKER_FILTERS)
    setMenu(null)
    search('')
    inputRef.current?.focus({ preventScroll: true })
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (menuRef.current?.contains(target)) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!rows.length) return
      e.preventDefault()
      setAt(clampIndex(at, e.key === 'ArrowDown' ? 1 : -1, rows.length))
      if (target !== inputRef.current) inputRef.current?.focus({ preventScroll: true })
    } else if (e.key === 'Enter' && target === inputRef.current && rows[at]) {
      e.preventDefault()
      pick(rows[at]!, at)
    }
  }

  // Escape steps back: an open filter menu first, then a typed search, and only then the window
  const onEscape = (close: () => void) => {
    if (menu) {
      setMenu(null)
      barRef.current?.querySelector<HTMLElement>(`[data-f="${menu}"]`)?.focus()
    } else if (q) {
      search('')
      inputRef.current?.focus({ preventScroll: true })
    } else close()
  }

  // the next page as the list nears its end; a page that failed waits for its Try again
  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!link && read.hasMore && !read.loadingMore && !read.moreError && nearEnd(e.currentTarget)) read.loadMore()
  }

  const narrowed = !!asked || anyActive(filters)

  const menuBody = (key: FilterKey) => {
    if (key === 'modified')
      return MODIFIED.map((m) => (
        <button
          key={m.days}
          type="button"
          role="menuitemradio"
          aria-checked={filters.modifiedDays === m.days}
          className={`rpk-mrow${filters.modifiedDays === m.days ? ' is-cur' : ''}`}
          onClick={() => {
            narrow({ ...filters, modifiedDays: m.days })
            setMenu(null)
          }}
        >
          <span className="rpk-mt">{m.label}</span>
          <span className="rpk-mtk">
            <Tick />
          </span>
        </button>
      ))
    const values = menuValues(facets[key])
    if (!values.length) return <p className="rpk-mnone">{read.data ? PICKER_TEXT.noValues : PICKER_TEXT.loading}</p>
    return values.map((f) => {
      const on = filters[key].includes(f.value)
      return (
        <button
          key={f.value || '∅'}
          type="button"
          role="menuitemcheckbox"
          aria-checked={on}
          className={`rpk-mrow${on ? ' is-cur' : ''}${f.count ? '' : ' is-dim'}`}
          onClick={() => narrow(toggleValue(filters, key, f.value))}
        >
          <span className={`rpk-cbx${on ? ' is-on' : ''}`}>
            <Tick />
          </span>
          <span className="rpk-mt">{labelOf(key, f.value) || '…'}</span>
          <span className="rpk-mn">{f.count}</span>
        </button>
      )
    })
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
    if (!read.available) return <p className="rpk-note">{PICKER_TEXT.notConnected}</p>
    if (link) {
      if (resolved.loading || !resolved.result) return <RingNote label={PICKER_TEXT.readingLink} />
      // a link to nothing the person may add says why where the list would be
      if (!resolved.result.ok) return <p className="rpk-note" role="status">{resolved.result.error}</p>
    } else {
      if (read.error) return failedNote(read.error, read.refetch)
      if (!read.data) return <RingNote label={PICKER_TEXT.loading} />
      // the Repository holds nothing at all: worded apart from a search or filter that finds nothing
      if (!read.data.totals.all) return <p className="rpk-note">{PICKER_TEXT.empty}</p>
      if (!rows.length)
        return (
          <div className="rpk-em" role="status">
            {PICKER_TEXT.noMatch(asked)}
            <button type="button" className="rpk-lnk" onClick={clearEverything}>
              {PICKER_TEXT.clearFilters}
            </button>
          </div>
        )
    }
    return (
      <>
        {rows.map((row, i) => {
          const on = selected.has(row.id)
          const meta = rowMeta(row, ownerName(row.owner))
          return (
            <div
              key={row.id}
              id={optionId(row.id)}
              role="option"
              aria-selected={on}
              className={`rpk-dr${i === at ? ' is-at' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseMove={() => i !== at && setAt(i)}
              onClick={() => pick(row, i)}
            >
              <span className={`rpk-dbx${on ? ' is-on' : ''}`}>
                <Tick />
              </span>
              <img className="rpk-ft" src={glyphOf(row)} alt="" />
              <span className="rpk-dn">
                <span className="rpk-dt">{row.name}</span>
                {/* a long type name (LB-1654) can cut the line with "…"; the whole of it shows on hover */}
                {meta && <small title={meta}>{meta}</small>}
              </span>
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
      </>
    )
  }

  const total = link ? rows.length : (read.data?.totals.matched ?? read.data?.totals.all ?? 0)
  const showCount = read.available && !read.error && (link ? !!resolved.result?.ok : !!read.data?.totals.all)
  const count = selected.size
  return (
    <ClaviaDialog label={PICKER_TEXT.title} className="rpk" onClose={onClose} onEscape={onEscape}>
      {(close) => (
        <div
          ref={innerRef}
          className="rpk-inner"
          onKeyDown={onKeyDown}
          onMouseDown={(e) => {
            // a press anywhere but the open menu or a chip closes the menu
            if (menu && !(e.target as HTMLElement).closest('.rpk-menu, [data-f]')) setMenu(null)
          }}
        >
          <header className="rpk-h">
            <b className="rpk-ttl">{PICKER_TEXT.title}</b>
            <CloseX onClick={close} />
          </header>
          <label className="rpk-s">
            <SearchMark />
            <input
              ref={inputRef}
              type="search"
              placeholder={PICKER_TEXT.search}
              aria-label={PICKER_TEXT.searchLabel}
              aria-controls={listId}
              aria-activedescendant={atId ? optionId(atId) : undefined}
              value={q}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div ref={barRef} className="rpk-f">
            {FILTERS.map(({ key }) => {
              const on = isActive(filters, key)
              return (
                <button
                  key={key}
                  type="button"
                  data-f={key}
                  aria-haspopup="menu"
                  aria-expanded={menu === key}
                  className={`rpk-chip${on ? ' is-on' : ''}${menu === key ? ' is-open' : ''}`}
                  onClick={() => setMenu(menu === key ? null : key)}
                >
                  {chipLabel(filters, key, labelOf)}
                  {on ? (
                    <span
                      className="rpk-xx"
                      role="button"
                      tabIndex={-1}
                      aria-label={`${PICKER_TEXT.clear} ${FILTERS.find((f) => f.key === key)!.label}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        narrow(clearFilter(filters, key))
                        setMenu(null)
                      }}
                    >
                      <X />
                    </span>
                  ) : (
                    <Chevron />
                  )}
                </button>
              )
            })}
            {anyActive(filters) && (
              <button
                type="button"
                className="rpk-clr"
                onClick={() => {
                  narrow(NO_PICKER_FILTERS)
                  setMenu(null)
                }}
              >
                {PICKER_TEXT.clearFilters}
              </button>
            )}
            {menu && (
              <div ref={menuRef} className="rpk-menu" role="menu" aria-label={FILTERS.find((f) => f.key === menu)!.label}>
                {menuBody(menu)}
              </div>
            )}
          </div>
          <div className="rpk-c" aria-live="polite">
            {showCount ? countLine(total, narrowed || !!link) : ''}
          </div>
          <div
            className={`rpk-b${read.refreshing ? ' is-refreshing' : ''}`}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            aria-label={PICKER_TEXT.title}
            aria-busy={read.refreshing || undefined}
            onScroll={onScroll}
          >
            {body()}
          </div>
          <footer className="rpk-foot">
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
