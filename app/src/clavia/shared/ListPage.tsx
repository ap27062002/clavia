// The list page every Clavia module shares (playbooks.js pbList, modules.js
// mxList): a sticky title with its New button, status tabs with counts, a search
// box, and a sortable table whose columns are spaced evenly to fit (pbFit). The
// DOM and class names follow the reference one for one so clavia.css lays it out
// identically.
import { useCallback, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import PopMenu, { type GlyphKey } from '@/clavia/chat/PopMenu'
import { rowMenuEntries } from '@/clavia/shared/rowMenuEntries'
import EmptyState, { type EmptyAction, type EmptyGlyph } from '@/clavia/shared/EmptyState'
import { fitColumns, tracksWidth } from '@/clavia/shared/fitColumns'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { MoreDots, NavIcon, SearchGlyph, SortArrow } from '@/clavia/icons'
import Ring, { RingWords } from '@/clavia/shared/Ring'

export interface ListColumn<T> {
  key: string
  label: string
  render: (row: T) => ReactNode
  /** Sortable when given. */
  sortValue?: (row: T) => string | number
  /** Right-aligned numbers (Clauses, Version, Files…). */
  num?: boolean
  /** Extra class on the cell (pb-td-when, pb-td-owner…). */
  cellClass?: string
}

export interface ListTab<T> {
  key: string
  label: string
  match: (row: T) => boolean
}

export interface ListMenuItem<T> {
  label: string
  /** The line glyph before the label, as the reference's row menus draw one. */
  icon?: GlyphKey
  /** A `false` back means it did not happen, and `done` is not said. */
  onSelect: (row: T) => void | Promise<unknown>
  danger?: boolean
  separator?: boolean
  /** Shown but not pickable; `why` says what stops it, as the item's tooltip. */
  disabled?: boolean
  why?: string
  /**
   * Said in the item's place once it ran, with a tick, the menu left open: the enterprise
   * chat's Playbooks page turns Copy Link into Copied. The menu's next opening starts afresh.
   */
  done?: string
}

/** A tab that shows something other than the table. */
export interface ListBodyTab {
  key: string
  label: string
  body: (query: string) => ReactNode
}

export interface ListTableProps<T> {
  /** The table's accessible name. */
  label: string
  /** The first tab's name; "All" on a list page. */
  allLabel?: string
  items: T[]
  getId: (row: T) => string
  columns: ListColumn<T>[]
  tabs: ListTab<T>[]
  searchPlaceholder: string
  searchText: (row: T) => string
  defaultSort?: { key: string; dir: 1 | -1 }
  /**
   * A list sorted by the SERVER (it reads in batches, so the rows on screen are not all of
   * them): the page owns the sort, every column's head sorts it, and the table draws the rows
   * as they came. `null` is the list's own order, with no column claiming it.
   */
  serverSort?: { key: string; dir: 1 | -1 } | null
  onSortChange?: (sort: { key: string; dir: 1 | -1 }) => void
  rowHref?: (row: T) => string
  /** Router state the row's page opens with, such as the list's own address for its Back. */
  rowState?: unknown
  /** Opens a row in place (a dialog), when it has no page of its own. */
  onOpen?: (row: T) => void
  rowMenu?: (row: T) => ListMenuItem<T>[]
  /** Grid columns before the fit pass runs (the reference's --pb-cols). */
  cols?: string
  /**
   * When even closed gaps cannot hold the columns, the widest ones may narrow to this width
   * (their cells cut long text with an ellipsis) instead of the table running past its card.
   */
  shrinkTo?: number
  emptyLabel: string
  /** The empty state's bold line and glyph (shared/EmptyState); `emptyLabel` is the sentence under it. */
  emptyTitle?: string
  emptyIcon?: EmptyGlyph
  /** What fills an empty list, as a button in the empty state (New Playbook, New Request). */
  emptyAction?: EmptyAction
  /**
   * What a search that finds nothing says, in a page's own words (the Playbooks page's "No
   * match found"), with a button that clears the search. Left out, the shared wording.
   */
  noMatch?: { title: string; line: string; clear: string }
  /**
   * A search that finds nothing keeps the table's head and says this one plain line under it,
   * as the prototype's Playbooks list does (pb-empty). Wins over `noMatch`.
   */
  noMatchLine?: string
  bodyTabs?: ListBodyTab[]
  /** Replaces the tabs with other controls (Intake's view and filter dropdowns). */
  toolbar?: ReactNode
  /** No tabs at all, the rows all shown (the Playbooks page while sharing is off). */
  hideTabs?: boolean
  /** Beside the tabs, before the search: a second control that keeps the tabs (Playbooks'
   *  status filter next to its owner tabs). */
  controls?: ReactNode
  /** Narrows the rows before the tab and search do. */
  where?: (row: T) => boolean
  /** A live list: nothing has arrived yet. Shown instead of the empty state. */
  loading?: boolean
  /** A live list: the read failed. Shown instead of the rows, in the product's voice. */
  errorLabel?: string
  /**
   * Hands the search box's text to the caller, which then searches on the SERVER.
   * Given, the rows are shown as they came — filtering them here would only ever search
   * the page already on screen.
   */
  onQuery?: (query: string) => void
  /** The search box's text, when the caller keeps it (with `onQuery`, it is then controlled). */
  searchValue?: string
  /** Below the table: a live list's pager. */
  footer?: ReactNode
  /**
   * Draws this many rows, and this many more each time the end of the table comes into
   * reach — for a list read whole, so search, sort and the tab counts still see every row
   * and only the drawing waits. Left out, every row is drawn at once.
   */
  revealBy?: number
  /** Extra classes on the card, as the prototype marks a module's list (Intake's `mx-intake mx-iv2`). */
  cardClass?: string
  /**
   * The selected tab, when the PAGE owns it. A page whose rows are fetched per
   * tab has to: the read needs the tab before the table is drawn. Leave both out
   * and the card keeps the tab itself, as every list did before.
   */
  tab?: string
  onTabChange?: (key: string) => void
  /**
   * The number beside a tab. A page that fetches only the selected tab's rows
   * cannot count the others from `items`, so it counts them from its own read.
   */
  tabCount?: (tab: ListTab<T>) => number
  /** The rows behind the tab counts are still being read: each tab shows the ring, not a 0
   *  (LB-571). Defaults to `loading`. */
  counting?: boolean
  /**
   * Shown instead of the table and the empty line: a list that is loading, or
   * whose read failed, has no rows to draw and must not read as "none yet".
   */
  status?: ReactNode
}

interface ListPageProps<T> extends Omit<ListTableProps<T>, 'label'> {
  title: string
  newLabel: string
  onNew?: (e: React.MouseEvent<HTMLButtonElement>) => void
  /** Adds the reference's `mx` class: the module pages (everything but Playbooks). */
  module?: boolean
  /**
   * The page's own root, for a page that needs to reach the scroller around it: a switch of
   * tab starts the list again at its first row (LB-1283), through `closest('.view')`.
   */
  rootRef?: React.Ref<HTMLDivElement>
  children?: ReactNode
}

/* pbFit, ported: every column as wide as its widest content, the widest one
   gives way first when space is short, and the space left over is shared equally
   between the columns. Also measures the sticky offsets for the list page. */
export function useFitColumns(tableRef: React.RefObject<HTMLDivElement | null>, deps: unknown[], shrinkTo?: number) {
  useLayoutEffect(() => {
    const table = tableRef.current
    if (!table) return
    // the width the columns were last fitted at; -1 until a fit has run
    let width = -1
    const fit = () => {
      const head = table.querySelector<HTMLElement>('.pb-thead')
      if (!head || !head.offsetWidth) return
      const lines = [head, ...table.querySelectorAll<HTMLElement>('.pb-row')]
      // Only the cells a line DRAWS take a grid track. A page may hide a column at a narrow
      // width (Intake does, with container queries), and a hidden cell counted here would
      // give the grid one track per hidden column too many, sliding every heading after it
      // out from over its cells.
      const drawn = (line: HTMLElement) => Array.from(line.children).filter((c) => getComputedStyle(c).display !== 'none')
      const n = drawn(head).length
      if (n < 2) return
      table.style.setProperty('--pb-fit', `repeat(${n}, max-content)`)
      table.classList.add('is-measuring')
      // measured as a table that fits: a wide one draws its head row as wide as its columns
      table.classList.remove('is-fit', 'is-wide')
      const w = new Array<number>(n).fill(0)
      for (const line of lines) {
        drawn(line).forEach((c, i) => {
          if (i < n) w[i] = Math.max(w[i]!, Math.ceil(c.getBoundingClientRect().width))
        })
      }
      table.classList.remove('is-measuring')
      const cs = getComputedStyle(head)
      // the room as laid out, to the fraction of a pixel (clientWidth rounds; see fitColumns)
      const avail =
        head.getBoundingClientRect().width -
        parseFloat(cs.borderLeftWidth) -
        parseFloat(cs.borderRightWidth) -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight)
      const { tracks, gap } = fitColumns(w, avail, shrinkTo)
      table.style.setProperty('--pb-fit', tracks.join(' '))
      table.style.setProperty('--pb-gap', `${gap}px`)
      table.classList.add('is-fit')
      width = table.getBoundingClientRect().width
      // still wider than the card once every column has given way: the table scrolls sideways
      // in its own box, with the ⋯ column pinned at its right edge, as the platform's lists do
      // (LB-358). Never the whole page, which ran the ⋯ out of sight.
      table.classList.toggle('is-wide', tracksWidth(tracks, gap) > avail + 0.5)

      const page = table.closest<HTMLElement>('.pb')
      const lh = page?.querySelector<HTMLElement>(':scope > .lib-head')
      const bar = page?.querySelector<HTMLElement>('.pb-card > .pb-bar-list')
      if (page && lh) {
        page.style.setProperty('--stk1', `${lh.offsetHeight}px`)
        page.style.setProperty('--stk2', `${lh.offsetHeight + (bar ? bar.offsetHeight : 0)}px`)
        // the column titles' bottom edge, where a list's group header pins (LB-909)
        page.style.setProperty('--stk3', `${lh.offsetHeight + (bar ? bar.offsetHeight : 0) + head.offsetHeight}px`)
      }
    }
    fit()
    let raf = 0
    // only a change of WIDTH refits: a table that grows taller (more rows) or reorders has the
    // same room, and refitting then made the columns jump on every sort and every batch.
    // Hidden is no change of width either: a table hidden while a read is out and shown again
    // at the width it was fitted at keeps its columns (the Repository's grouped sort, LB-932).
    const ro = new ResizeObserver(() => {
      const now = table.getBoundingClientRect().width
      if (now === 0 || now === width) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    })
    ro.observe(table)
    void document.fonts?.ready.then(fit)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

export default function ListPage<T>({ title, newLabel, onNew, module = false, rootRef, children, ...table }: ListPageProps<T>) {
  return (
    <div className={`pb${module ? ' mx' : ''} is-list`} ref={rootRef}>
      <header className="lib-head pb-head">
        <h1 className="view-title">{title}</h1>
        {/* no onNew, no New button: a page may offer it only to some people (Playbooks' New Playbook) */}
        {onNew && (
          <button className="btn btn--primary pb-new" type="button" onClick={onNew}>
            <NavIcon name="plus" className="ico ico-14" />
            {newLabel}
          </button>
        )}
      </header>
      <ListTable label={title} {...table} />
      {children}
    </div>
  )
}

/** The card: tabs with counts, search, and the table that fits its columns. */
export function ListTable<T>({
  label,
  allLabel = 'All',
  bodyTabs = [],
  toolbar,
  hideTabs = false,
  controls,
  where,
  items,
  getId,
  columns,
  tabs,
  searchPlaceholder,
  searchText,
  defaultSort,
  serverSort,
  onSortChange,
  rowHref,
  rowState,
  onOpen,
  rowMenu,
  cols,
  shrinkTo,
  emptyLabel,
  emptyTitle,
  emptyIcon,
  emptyAction,
  noMatch,
  noMatchLine,
  loading = false,
  errorLabel,
  onQuery,
  searchValue,
  footer,
  revealBy,
  cardClass,
  tab: tabProp,
  onTabChange,
  tabCount,
  counting = loading,
  status,
}: ListTableProps<T>) {
  const navigate = useNavigate()
  const allTabs = useMemo<ListTab<T>[]>(() => [{ key: 'all', label: allLabel, match: () => true }, ...tabs], [tabs, allLabel])
  const [ownTab, setOwnTab] = useState('all')
  // controlled when the page passes a tab, so its read and the chosen tab agree
  // with the tabs hidden, every row is shown: no tab the person cannot see narrows them
  const tab = hideTabs ? 'all' : (tabProp ?? ownTab)
  const setTab = (key: string) => (onTabChange ? onTabChange(key) : setOwnTab(key))
  const [query, setQuery] = useState('')
  const [ownSort, setOwnSort] = useState<{ key: string; dir: 1 | -1 } | null>(defaultSort ?? null)
  const sort = onSortChange ? (serverSort ?? null) : ownSort

  const rows = useMemo(() => {
    const t = allTabs.find((x) => x.key === tab) ?? allTabs[0]!
    // A server-searched list is shown as it came: searching it again here would narrow
    // the page to the rows that happen to be on it.
    const q = onQuery ? '' : query.trim().toLowerCase()
    const list = items.filter((r) => (!where || where(r)) && t.match(r) && (!q || searchText(r).toLowerCase().includes(q)))
    const col = sort && columns.find((c) => c.key === sort.key)
    if (col?.sortValue && !onSortChange) {
      const sv = col.sortValue
      list.sort((a, b) => {
        const x = sv(a)
        const y = sv(b)
        return (x < y ? -1 : x > y ? 1 : 0) * sort!.dir
      })
    }
    return list
  }, [allTabs, tab, query, items, searchText, sort, columns, where, onQuery, onSortChange])

  // back to the first batch whenever what is listed changes: a new tab, search or sort
  // starts at the top, as it would on a list read from the server
  const [reveal, setReveal] = useState({ at: '', n: revealBy ?? Infinity })
  const revealAt = JSON.stringify([tab, query, sort])
  const revealed = reveal.at === revealAt ? reveal.n : (revealBy ?? Infinity)
  const shown = useMemo(() => (revealed < rows.length ? rows.slice(0, revealed) : rows), [rows, revealed])
  const revealMore = useCallback(
    () => setReveal((r) => ({ at: revealAt, n: (r.at === revealAt ? r.n : (revealBy ?? Infinity)) + (revealBy ?? 0) })),
    [revealAt, revealBy],
  )

  const tableRef = useRef<HTMLDivElement>(null)
  // A list sorted by the server measures its columns once, when its first rows arrive, and
  // keeps them: each sort brings a different set of rows, and refitting to each one made the
  // columns grow and shrink on every header click (asked 2026-11-02). A longer cell than the
  // first rows held is cut with an ellipsis, as a narrow window already does.
  useFitColumns(tableRef, onSortChange ? [shown.length > 0, columns.map((c) => c.key).join()] : [shown, columns], shrinkTo)
  // a search that found nothing, said as one line under the table's head
  const lineOnly = !!noMatchLine && rows.length === 0 && query.trim() !== '' && !loading && !errorLabel

  // the bar that would slide under the selected tab (the CSS draws a filled pill instead)
  const tabsRef = useRef<HTMLDivElement>(null)
  const [bar, setBar] = useState<{ w: number; x: number; placed: boolean }>({ w: 0, x: 0, placed: false })
  useLayoutEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (el) setBar((b) => ({ w: el.offsetWidth, x: el.offsetLeft, placed: b.w > 0 }))
  }, [tab, items.length])

  const clickSort = (key: string) => (onSortChange ? onSortChange(nextSort(sort, key)) : setOwnSort((s) => nextSort(s, key)))

  const bodyTab = bodyTabs.find((b) => b.key === tab)

  return (
      <div className={`pb-card${cardClass ? ` ${cardClass}` : ''}`}>
        <div className={`pb-bar-list${toolbar ? ' has-drops' : ''}`}>
          {toolbar}
          <div className="pb-tabs" role="tablist" ref={tabsRef} hidden={!!toolbar || hideTabs}>
            {allTabs.map((t) => (
              <button
                key={t.key}
                className="pb-tab"
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
              >
                {t.label}
                <span className="pb-tab-n">{counting ? <Ring label={`Counting ${t.label}…`} /> : tabCount ? tabCount(t) : items.filter(t.match).length}</span>
              </button>
            ))}
            {bodyTabs.map((b) => (
              <button key={b.key} className="pb-tab" type="button" role="tab" aria-selected={tab === b.key} onClick={() => setTab(b.key)}>
                {b.label}
              </button>
            ))}
            <span
              className={`pb-tab-bar${bar.placed ? ' is-placed' : ''}`}
              aria-hidden="true"
              style={{ width: bar.w, transform: `translateX(${bar.x}px)` }}
            />
          </div>
          {controls}
          <div className="pb-find pb-list-find">
            <button className="pb-find-btn" type="button" aria-label={searchPlaceholder} tabIndex={-1}>
              <SearchGlyph />
            </button>
            <input
              type="search"
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              value={searchValue ?? query}
              onChange={(e) => {
                setQuery(e.target.value)
                onQuery?.(e.target.value)
              }}
            />
          </div>
        </div>

        <div
          className="pb-table"
          role="table"
          aria-label={label}
          ref={tableRef}
          hidden={
            (rows.length === 0 && !lineOnly) ||
            !!bodyTab ||
            !!status ||
            !!errorLabel ||
            (loading && rows.length === 0)
          }
          style={cols ? ({ '--pb-cols': cols } as CSSProperties) : undefined}
        >
          <div className="pb-tr pb-thead" role="row">
            {columns.map((c) => {
              const on = sort?.key === c.key
              const cls = `pb-th${c.num ? ' pb-th-num' : ''}${on ? ' is-on' : ''}`
              return c.sortValue || onSortChange ? (
                <button
                  key={c.key}
                  className={cls}
                  type="button"
                  role="columnheader"
                  aria-sort={on ? (sort!.dir === 1 ? 'ascending' : 'descending') : 'none'}
                  onClick={() => clickSort(c.key)}
                >
                  {c.label}
                  <span className="pb-th-ar" data-dir={on ? sort!.dir : 0}>
                    <SortArrow />
                  </span>
                </button>
              ) : (
                <span key={c.key} className={cls} role="columnheader">
                  {c.label}
                </span>
              )
            })}
            <span className="pb-th pb-th-act" role="columnheader" aria-label="Actions" />
          </div>
          <div className="pb-tbody" role="rowgroup">
            {shown.map((r) => {
              const href = rowHref?.(r)
              const open = () => (onOpen ? onOpen(r) : href && navigate(href, { state: rowState }))
              const menu = rowMenu?.(r)
              return (
                <div
                  key={getId(r)}
                  className="pb-tr pb-row"
                  role="row"
                  tabIndex={0}
                  onClick={open}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target === e.currentTarget) open()
                  }}
                >
                  {columns.map((c) => (
                    <span
                      key={c.key}
                      className={`pb-td${c.num ? ' pb-td-num' : ''}${c.cellClass ? ` ${c.cellClass}` : ''}`}
                      role="cell"
                    >
                      {c.render(r)}
                    </span>
                  ))}
                  <span className="pb-td pb-td-act" role="cell" onClick={(e) => e.stopPropagation()}>
                    {menu && menu.length > 0 && <RowMenu row={r} items={menu} />}
                  </span>
                </div>
              )
            })}
          </div>
          {lineOnly && <p className="pb-empty">{noMatchLine}</p>}
        </div>
        {status ? (
          status
        ) : bodyTab ? (
          bodyTab.body(query.trim().toLowerCase())
        ) : errorLabel ? (
          <EmptyState size="page" tone="error" title="This list could not be loaded" line={errorLabel} className="mx-alt" />
        ) : loading && rows.length === 0 ? (
          // the ring and its words in the exact centre of the room under the bar (LB-571)
          <div className="pb-loading">
            <RingWords size="md" label="Loading the list…" />
          </div>
        ) : (
          rows.length === 0 &&
          emptyLabel !== '' &&
          !lineOnly &&
          (query ? (
            noMatch ? (
              <EmptyState
                size="page"
                icon="search"
                title={noMatch.title}
                line={noMatch.line}
                actions={[
                  {
                    label: noMatch.clear,
                    onClick: () => {
                      setQuery('')
                      onQuery?.('')
                    },
                  },
                ]}
                className="mx-alt"
              />
            ) : (
              <EmptyState size="page" icon="search" title={`Nothing matches “${query}”`} line="Try another word, or clear the search." className="mx-alt" />
            )
          ) : (
            <EmptyState size="page" icon={emptyIcon} title={emptyTitle} line={emptyLabel} actions={emptyAction ? [emptyAction] : undefined} className="mx-alt" />
          ))
        )}
        {revealBy !== undefined && !status && !bodyTab && !errorLabel && rows.length > 0 && (
          // the reveal is local (no read to wait for), so the next 25 are drawn only when the
          // end of the list shows, not 800px ahead (obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time)
          <ScrollMore
            reach="0px"
            hasMore={shown.length < rows.length}
            loadingMore={false}
            failed={false}
            onMore={revealMore}
            count={shown.length}
          />
        )}
        {footer}
      </div>
  )
}

/* A row's ⋯: the prototype's menu() under the dots, its items as the list gave them. */
function RowMenu<T>({ row, items }: { row: T; items: ListMenuItem<T>[] }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  // the item that ran and now says its `done`
  const [ran, setRan] = useState<string | null>(null)
  const entries = rowMenuEntries(items, row, ran, setRan)
  const closeMenu = () => {
    setAnchor(null)
    setRan(null)
  }
  return (
    <>
      <button
        className="pb-row-more"
        type="button"
        aria-label="More Actions"
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        onClick={(e) => {
          const el = e.currentTarget
          setRan(null)
          setAnchor((a) => (a ? null : el))
        }}
      >
        <MoreDots />
      </button>
      {anchor && <PopMenu anchor={anchor} items={entries} onClose={closeMenu} />}
    </>
  )
}

/**
 * The sort a click on a column's head makes, as the prototype's tables do (modules.js,
 * paintHead): a new column sorts A to Z first, the same column again turns it round, and no
 * click ever goes back to unsorted.
 */
export function nextSort(s: { key: string; dir: 1 | -1 } | null, key: string): { key: string; dir: 1 | -1 } {
  return s?.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: 1 }
}
