// Area A — the Templates list (feat.templates-list): the header with New Template for Legal roles; the toolbar, as
// the Intake list's (the status view, the Type, Owner and Language filters, + Add, Clear filters; Group By, Columns
// and Search on the right); and the table, sorted newest updated first, with each row's Status cell and ⋯.
// What it shows is the server's (Legal Template | Read, op list: listRead.ts), laid out by listModel.ts; it changes
// templates only through api/* (statusActions, the dialogs). The server counts and says who may do what (LB-1544).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { MoreDots, NavIcon, SortArrow } from '@/clavia/icons'
import EmptyState from '@/clavia/shared/EmptyState'
import { useFitColumns } from '@/clavia/shared/ListPage'
import { RingWords } from '@/clavia/shared/Ring'
import { ScrollMore } from '@/clavia/shared/ScrollMore'
import { OwnerCell, Tile } from '@/clavia/shared/cells'
import { personLabel, useUserNames } from '@/data/users'
import { useSignedInUser } from '@/data/signedInUser'
import ExtractDialog from '@/clavia/templates/chat/ExtractDialog'
import UploadTemplatesDialog from '@/clavia/templates/chat/UploadTemplatesDialog'
import CloneDialog from '@/clavia/templates/list/CloneDialog'
import NewTemplateMenu from '@/clavia/templates/list/NewTemplateMenu'
import {
  ADD_FILTERS,
  BAR_FILTERS,
  COLUMN_LABEL,
  COLUMN_TRACK,
  FILTER_LABEL,
  NUM_COLUMNS,
  STATUS_LABEL,
  choicesFrom,
  cleanColumns,
  dropEmptyAdded,
  emptyFor,
  filterButtonLabel,
  filtersOn,
  fromSearch,
  paramsOf,
  groupRows,
  isRange,
  listDate,
  nextSort,
  placeUnder,
  rangeValue,
  toSearch,
  viewChoices,
  viewLabel,
  type ColumnKey,
  type FilterKey,
  type Row,
  type StatusView,
} from '@/clavia/templates/list/listModel'
import { rowMay, rowOf, useTemplateList, useTemplateMaySee } from '@/clavia/templates/list/listRead'
import { readColumns, rememberListSearch, rememberedListSearch, searchBoxOpen, useAddressState, useListUi, usePausedSearch, writeColumns } from '@/clavia/templates/list/listUi'
import { archive, askDelete, restore } from '@/clavia/templates/list/statusActions'
import { downloadAndSay } from '@/clavia/templates/page/word/downloadEntry'
import ShareDialog from '@/clavia/templates/page/review/ShareDialog'
import {
  AddFilterMenu,
  COLUMNS_IC,
  Chev,
  ColumnsMenu,
  FilterMenu,
  GROUP_IC,
  GroupMenu,
  LangMark,
  OwnerFace,
  PLUS_IC,
  StatusButton,
  StatusMarkIcon,
  StatusWord,
  flagOf,
  type MenuChoice,
} from '@/clavia/templates/list/toolbar'
import './templatesList.css'

type Pop = { key: string; anchor: HTMLElement } | null

const GROUP_CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export default function TemplatesListScreen() {
  const signedIn = useSignedInUser()
  const meId = signedIn.userId
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const flash = useListUi((s) => s.flash)
  const under = useListUi((s) => s.under)

  // ── the list's state lives in the address (feat.templates-list.scope.same-as-intake), and comes back as it was
  // after the template page (legal-template.r.the-list-comes-back-as-it-was) ──
  const go = useCallback((q: string) => setParams(new URLSearchParams(q), { replace: true }), [setParams])
  const { state, setState, latest } = useAddressState(params.toString(), fromSearch, paramsOf, go)
  useLayoutEffect(() => {
    const back = rememberedListSearch()
    if (!location.search && back) setState(() => fromSearch(back))
    // only on arriving
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => rememberListSearch(toSearch(state)), [state])

  // ── the columns, kept for the person ──
  const [columns, setColumnsState] = useState<ColumnKey[]>(() => readColumns(meId ?? ''))
  useEffect(() => setColumnsState(readColumns(meId ?? '')), [meId])
  const setColumns = (keys: ColumnKey[] | null) => {
    const next = cleanColumns(keys)
    setColumnsState(next)
    writeColumns(meId ?? '', keys ? next : null)
  }

  // ── rows: the server's, in its order, its counts and its rights (legal-template.r.the-list-counts-follow-the-other-narrowing) ──
  const list = useTemplateList(state)
  const ownerIds = useMemo(() => [...list.rows.map((r) => r.owner), ...(list.facets?.owner ?? []).map((f) => f.value)], [list.rows, list.facets])
  const { lookup } = useUserNames(ownerIds)
  // an owner the users lookup gives no name reads "Unknown user", never the raw id
  const nameOf = useCallback((id: string) => personLabel(lookup, id), [lookup])
  const rows = useMemo(() => list.rows.map((r) => rowOf(r, nameOf)), [list.rows, nameOf])
  const shown = useMemo(() => placeUnder(rows, under), [rows, under])
  const counts = list.counts
  // the open rows of the status view come from the person's own may-see, not from these narrowed counts
  // (legal-template.r.the-status-view-counts): a search or a filter that matches none of their shared drafts
  // must not take the Draft row away. A Legal person gets every row, so no read is sent for them.
  const maySee = useTemplateMaySee(list.me?.legal === false)
  // the rows this person is offered, as the view menu and the address both read them
  const viewRows = useMemo(() => viewChoices(list.me?.legal !== false, maySee), [list.me?.legal, maySee])
  // a person left on a view whose row has gone falls back to All Status (LB-1781 Q3): the view lives in the
  // address, so a Non-legal person sitting on ?view=draft when the draft's share is taken away would otherwise
  // read a view the menu no longer offers. Only once the may-see read has answered, and only for a person the
  // server calls Non-legal — a Legal person is offered every row, and a read still in flight or failed leaves
  // the rows as main showed them (LB-1781 Q4).
  useEffect(() => {
    if (maySee === undefined || viewRows.includes(state.view)) return
    setState((s) => ({ ...s, view: 'all' }))
  }, [maySee, viewRows, state.view, setState])
  const groups = useMemo(() => (state.group ? groupRows(shown, state.group, list.groups, meId, nameOf) : null), [shown, state.group, list.groups, meId, nameOf])
  const empty = list.loading || list.failed ? null : emptyFor(shown.length, counts, state)
  const [folded, setFolded] = useState<Record<string, true>>({})

  // ── menus and dialogs ──
  const [pop, setPop] = useState<Pop>(null)
  const closePop = useCallback(() => setPop(null), [])
  const open = (key: string) => (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation()
    const el = e.currentTarget
    setPop((p) => (p?.key === key ? null : { key, anchor: el }))
  }
  const [cloneOf, setCloneOf] = useState<Row | null>(null)
  const [shareOf, setShareOf] = useState<Row | null>(null)
  const [upload, setUpload] = useState<File[] | null>(null)
  const [extract, setExtract] = useState(false)
  // New Template is for Legal roles, as the server says (legal-template.c.may-create)
  const mayCreate = !!list.me?.canCreate

  // ── filters ──
  const toggle = (key: FilterKey, v: string) =>
    setState((s) => {
      const on = s.filters[key] ?? []
      return { ...s, filters: { ...s.filters, [key]: on.includes(v) ? on.filter((x) => x !== v) : [...on, v] } }
    })
  const clearOne = (key: FilterKey) => setState((s) => ({ ...s, filters: { ...s.filters, [key]: [] } }))
  // empties every filter and keeps the view, search, grouping and sort (legal-template.r.clear-filters-keeps-view-search-group-and-sort)
  const clearFilters = () => setState((s) => ({ ...s, filters: {}, extra: [] }))
  // however an added filter's menu closes (outside, Escape, its button again, another menu opening), one left with
  // nothing chosen comes off the bar (legal-template.r.a-filter-menu-closes, legal-template.r.an-added-filter-left-empty-goes)
  const wasOpen = useRef<string | null>(null)
  useEffect(() => {
    const was = wasOpen.current
    wasOpen.current = pop?.key ?? null
    const now = pop?.key ?? null
    // only when one actually goes: a change for nothing would still write the address
    const cur = latest()
    if (dropEmptyAdded(cur, was, now) !== cur) setState((s) => dropEmptyAdded(s, was, now))
    // only a menu opening or closing
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pop?.key])
  const onBar: FilterKey[] = [...BAR_FILTERS, ...state.extra]
  const addLeft = ADD_FILTERS.filter((k) => !state.extra.includes(k))
  const barRef = useRef<HTMLDivElement>(null)
  // it goes on the bar and opens, once the bar draws it: the address (and so the bar) updates a beat after the pick,
  // later than the next frame, so the menu waits for the button rather than for a frame
  const [opening, setOpening] = useState<FilterKey | null>(null)
  const addFilter = (key: 'jurisdiction' | 'updated') => {
    setState((s) => ({ ...s, extra: [...s.extra, key] }))
    setOpening(key)
  }
  useEffect(() => {
    if (!opening) return
    const el = barRef.current?.querySelector<HTMLElement>(`[data-filter="${opening}"]`)
    if (!el) return
    setOpening(null)
    setPop({ key: `filter:${opening}`, anchor: el })
  }, [opening, state.extra])
  const markFor = (key: FilterKey, value: string) => {
    if (key === 'owner') return <OwnerFace name={nameOf(value)} />
    if (key === 'language') return <LangMark language={value} />
    if (key === 'jurisdiction' && value) return <span className="tl-flag" aria-hidden="true">{flagOf(value)}</span>
    return undefined
  }

  // ── search ──
  const [searchOpen, setSearchOpen] = useState(!!state.search)
  const searchIn = useRef<HTMLInputElement>(null)
  const writeSearch = useCallback((q: string) => setState((s) => ({ ...s, search: q })), [setState])
  const { typed, setTyped, clear: clearSearch } = usePausedSearch(state.search, writeSearch)
  // a box holding words stays open, also when the search comes back after the first draw (LB-2123)
  const searchShown = searchBoxOpen(searchOpen, typed)

  // ── files dropped on the list open Upload templates with them (feat.templates-list.scope.drop-files) ──
  const [dropping, setDropping] = useState(false)
  const dropProps = mayCreate
    ? {
        onDragOver: (e: React.DragEvent) => {
          if (![...e.dataTransfer.types].includes('Files')) return
          e.preventDefault()
          setDropping(true)
        },
        onDragLeave: (e: React.DragEvent) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropping(false)
        },
        onDrop: (e: React.DragEvent) => {
          if (!e.dataTransfer.files.length) return
          e.preventDefault()
          setDropping(false)
          setUpload([...e.dataTransfer.files])
        },
      }
    : {}

  // ── the row ⋯: Open, Share, Clone, Download, then Archive or Restore and Delete, each for who may
  // (feat.templates-list.scope.row-menu). Share opens the Share dialog on the server's list (LB-1588: Read shares,
  // Manage share) for the owner, Legal Admins and Editors, the row's rights.share (legal-template.share.r.who-may). Download is
  // Legal Template | Word (LB-1552), last before the divider (screen.templates-list.row-download), on every row: a row
  // the server lists is one the person may see (legal-template.download.r.who-may). One download per row at a time:
  // a second press while the server builds the file sends nothing, and "Preparing <name>…" shows meanwhile ──
  // the page is opened by the template's key (legal-template.r.the-template-page-has-its-own-address)
  const openRow = (r: Row) => navigate(`/templates/${encodeURIComponent(r.key)}`)
  // each item only for who may, as the row's rights say (legal-template.r.every-control-shows-only-to-who-may)
  const rowMenu = (r: Row): MenuEntry[] => {
    const t = r
    const out: MenuEntry[] = [{ label: 'Open', icon: 'files', run: () => openRow(r) }]
    if (rowMay.share(r)) out.push({ label: 'Share', icon: 'share', run: () => setShareOf(r) })
    if (rowMay.clone(r)) out.push({ label: 'Clone', icon: 'copy', run: () => setCloneOf(r) })
    if (rowMay.download(r)) out.push({ label: 'Download', icon: 'download', run: () => void downloadAndSay(r.id, r.key, r.name) })
    const manage: MenuEntry[] = []
    if (rowMay.archive(r)) manage.push({ label: 'Archive', icon: 'archive', run: () => void archive(t) })
    if (rowMay.restore(r)) manage.push({ label: 'Restore', icon: 'archive', run: () => void restore(t) })
    if (rowMay.delete(r)) manage.push({ label: 'Delete', icon: 'trash', danger: true, run: () => askDelete(t) })
    return manage.length ? [...out, { rule: true }, ...manage] : out
  }

  // ── cells ──
  const cell = (r: Row, k: ColumnKey) => {
    switch (k) {
      case 'name':
        return (
          <>
            <Tile kind="tpl" />
            <span className="pb-row-name" title={r.name}>
              {r.name}
            </span>
          </>
        )
      case 'status':
        return rowMay.changeStatus(r) ? <StatusButton t={r} /> : <StatusWord status={r.status} />
      case 'version':
        return `v${r.version}`
      case 'owner':
        return <OwnerCell name={r.ownerName} />
      case 'updated':
        return (
          <span className="tl-cut" title={listDate(r.lastUpdated)}>
            {listDate(r.lastUpdated)}
          </span>
        )
      case 'type':
        return (
          <span className="tl-cut" title={r.typeName}>
            {r.typeName}
          </span>
        )
      case 'jurisdiction':
        return r.jurisdiction ? (
          <span className="tl-juris" title={r.jurisdiction}>
            <span className="tl-flag" aria-hidden="true">
              {flagOf(r.jurisdiction)}
            </span>
            <span className="tl-cut">{r.jurisdiction}</span>
          </span>
        ) : null
      case 'language':
        return (
          <span className="tl-cut" title={r.language}>
            {r.language}
          </span>
        )
      case 'fields':
        return String(r.fields)
    }
  }

  const tableRef = useRef<HTMLDivElement>(null)
  // refit once the owners' names come back from the users lookup: fitted to "Unknown user" first, a longer name
  // was cut short (the prototype's pbFit runs on every paint; ours only when the content can widen)
  const ownersKey = useMemo(() => [...new Set(rows.map((r) => r.ownerName))].sort().join('|'), [rows])
  useFitColumns(tableRef, [columns.join(), state.group, shown.length > 0, ownersKey])
  const cols = `${columns.map((c) => COLUMN_TRACK[c]).join(' ')} 32px`

  const rowEl = (r: Row) => (
    <div
      key={r.id}
      className={`pb-tr pb-row${flash.includes(r.id) || flash.includes(r.key) ? ' is-new' : ''}`}
      role="row"
      tabIndex={0}
      data-id={r.id}
      onClick={() => openRow(r)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && e.target === e.currentTarget) openRow(r)
      }}
    >
      {columns.map((k) => (
        <span
          key={k}
          className={`pb-td${k === 'name' ? ' pb-td-name' : ''}${NUM_COLUMNS.has(k) ? ' pb-td-num' : ''}${k === 'owner' ? ' pb-td-owner' : ''}${k === 'updated' ? ' pb-td-when' : ''}`}
          role="cell"
          title={k === 'owner' ? r.ownerName : undefined}
          onClick={k === 'status' && rowMay.changeStatus(r) ? (e) => e.stopPropagation() : undefined}
        >
          {cell(r, k)}
        </span>
      ))}
      <span className="pb-td pb-td-act" role="cell" onClick={(e) => e.stopPropagation()}>
        <RowMore items={rowMenu(r)} />
      </span>
    </div>
  )

  // ── the toolbar ──
  const toolbar = (
    <div className="pb-bar-list has-drops has-cols">
      <div className="mx-drops" ref={barRef}>
        <button className="mx-dd is-view" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'view'} onClick={open('view')}>
          {viewLabel(state.view)}
          <span className="mx-dd-c">
            <Chev />
          </span>
        </button>
        <span className="mx-drops-sep" />
        {onBar.map((k) => (
          <button
            key={k}
            data-filter={k}
            className={`mx-dd${state.filters[k]?.length ? ' is-on' : ''}`}
            type="button"
            aria-haspopup="true"
            aria-expanded={pop?.key === `filter:${k}`}
            title={filterButtonLabel(k, state.filters[k], meId, nameOf)}
            onClick={open(`filter:${k}`)}
          >
            <span className="tl-cut">{filterButtonLabel(k, state.filters[k], meId, nameOf)}</span>
            <span className="mx-dd-c">
              <Chev />
            </span>
          </button>
        ))}
        {addLeft.length > 0 && (
          <button className="mx-dd mx-dd-add" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'add'} onClick={open('add')}>
            {PLUS_IC}
            <span>Add</span>
          </button>
        )}
        {filtersOn(state) && (
          <button className="mx-dd" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
      {/* the right end, in the prototype's order: Search, then Group By and Columns (modules.css .mx-bartools order 3) */}
      <div className="tl-bar-r">
        <div className={`pb-find pb-list-find${searchShown ? ' is-open' : ''}`}>
          <button
            className="pb-find-btn"
            type="button"
            aria-label="Search templates"
            title="Search templates"
            onClick={() => {
              setSearchOpen(true)
              requestAnimationFrame(() => searchIn.current?.focus())
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6" />
              <path d="m15 15 5 5" />
            </svg>
          </button>
          <input
            ref={searchIn}
            type="search"
            placeholder="Search templates"
            aria-label="Search templates"
            value={typed}
            tabIndex={searchShown ? 0 : -1}
            onChange={(e) => {
              const v = e.target.value
              setTyped(v)
            }}
            onKeyDown={(e) => {
              // Escape clears the search (legal-template.r.escape-clears-search-and-clear-filters-keeps-it)
              if (e.key === 'Escape') {
                e.stopPropagation()
                clearSearch()
                setSearchOpen(false)
                e.currentTarget.blur()
              }
            }}
            onBlur={() => !typed && setSearchOpen(false)}
          />
        </div>
        <button
          className={`mx-barbtn mx-grpbtn${state.group ? ' is-on' : ''}`}
          type="button"
          aria-label="Group By"
          title="Group By"
          aria-haspopup="menu"
          aria-expanded={pop?.key === 'group'}
          onClick={open('group')}
        >
          {GROUP_IC}
        </button>
        <button className="mx-barbtn mx-colbtn" type="button" aria-label="Columns" title="Columns" aria-haspopup="dialog" aria-expanded={pop?.key === 'columns'} onClick={open('columns')}>
          {COLUMNS_IC}
        </button>
      </div>
    </div>
  )

  // ── the open menu ──
  const menu = (() => {
    if (!pop) return null
    if (pop.key === 'view') {
      // the rows this person is offered (legal-template.r.the-status-view-counts): a Non-legal person gets
      // All Status and Published, and Draft or Archived only while a template of that status is shared with them.
      // `maySee` is their own may-see, which the search and the filters do not narrow; while it has not answered
      // every row stays, as main showed it (a Legal person must not lose Draft and Archived to a slow read).
      // Each row SHOWS the list's own count, which does follow the narrowing (…-the-list-counts-follow-the-other-narrowing)
      const choices: MenuChoice[] = viewRows.map((v) => ({
        value: v,
        label: viewLabel(v),
        count: counts[v],
        on: state.view === v,
        mark: v === 'all' ? undefined : <StatusMarkIcon status={v} />,
      }))
      return <FilterMenu one anchor={pop.anchor} label="Status" choices={choices} onClose={closePop} onToggle={(v) => setState((s) => ({ ...s, view: v as StatusView }))} />
    }
    if (pop.key === 'add')
      return (
        <AddFilterMenu
          anchor={pop.anchor}
          left={addLeft.map((k) => ({ key: k, label: FILTER_LABEL[k] }))}
          onClose={closePop}
          onPick={(k) => addFilter(k as 'jurisdiction' | 'updated')}
        />
      )
    if (pop.key === 'group')
      return (
        <GroupMenu
          anchor={pop.anchor}
          group={state.group}
          onClose={closePop}
          onPick={(g) => {
            setFolded({})
            setState((s) => ({ ...s, group: g }))
          }}
        />
      )
    if (pop.key === 'columns') return <ColumnsMenu anchor={pop.anchor} shown={columns} onChange={setColumns} onReset={() => setColumns(null)} onClose={closePop} />
    if (pop.key.startsWith('filter:')) {
      const key = pop.key.slice(7) as FilterKey
      const choices: MenuChoice[] = choicesFrom(key, list.facets, state, meId, nameOf).map((c) => ({ ...c, mark: markFor(key, c.value) }))
      const range = (state.filters.updated ?? []).find(isRange)?.split(':')
      return (
        <FilterMenu
          anchor={pop.anchor}
          label={FILTER_LABEL[key]}
          choices={choices}
          onClose={closePop}
          onToggle={(v) => toggle(key, v)}
          onClear={() => clearOne(key)}
          range={
            key === 'updated'
              ? {
                  from: range?.[1],
                  to: range?.[2],
                  onApply: (a, b) =>
                    setState((s) => ({ ...s, filters: { ...s.filters, updated: [...(s.filters.updated ?? []).filter((v) => !isRange(v)), rangeValue(a, b)] } })),
                }
              : undefined
          }
        />
      )
    }
    return null
  })()

  // ── the body ──
  const body = (() => {
    // the one ring in the middle of the room under the toolbar, as a list waits (LB-571)
    if (list.loading)
      return (
        <div className="pb-loading">
          <RingWords size="md" label="Loading templates…" />
        </div>
      )
    // the first piece failed (screen.templates-list.k.piece-fails → screen.intake-list.k.piece-fails); the Templates
    // words are not in the book yet (6.1 F.13), so these follow Intake's
    if (list.failed)
      return <EmptyState size="page" icon="doc" title="Templates could not be loaded." actions={[{ label: 'Try again', onClick: list.retry }]} className="mx-alt" />
    if (!empty) return null
    // the prototype's empty line under the column headings (mxTable .pb-empty), in the book's words, with the
    // book's second line and button where it has them (legal-template.r.empty-*)
    const quiet = (title: string, line?: string, action?: { label: string; onClick: () => void; primary?: boolean }) => (
      <div className="pb-empty tl-empty">
        <p className="tl-empty-t">{title}</p>
        {line && <p className="tl-empty-l">{line}</p>}
        {action && (
          <button className={`pb-btn${action.primary ? ' pb-btn--primary' : ''} tl-empty-btn`} type="button" onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>
    )
    switch (empty.kind) {
      case 'none-yet':
        return quiet(
          'No templates yet.',
          undefined,
          mayCreate ? { label: 'New Template', primary: true, onClick: () => setPop({ key: 'new', anchor: document.querySelector<HTMLElement>('.pb-new') ?? document.body }) } : undefined,
        )
      case 'no-match-search':
        return quiet(`Nothing matches “${empty.text}”`, 'Try another word, or clear the search.')
      case 'no-match-filters':
        return quiet('No templates match these filters', 'Take a filter off, or clear them all to see every template.', { label: 'Clear filters', onClick: clearFilters })
      case 'nothing-under':
        return quiet(`Nothing under ${empty.label}.`)
    }
  })()

  return (
    <div className={`pb mx is-list${dropping ? ' tl-drop' : ''}`} {...dropProps}>
      <header className="lib-head pb-head">
        <h1 className="view-title">Templates</h1>
        {/* New Template is for Legal roles only (legal-template.c.may-create): no button for anyone else */}
        {mayCreate && (
          <button className="btn btn--primary pb-new" type="button" aria-haspopup="menu" aria-expanded={pop?.key === 'new'} onClick={open('new')}>
            <NavIcon name="plus" className="ico ico-14" />
            New Template
          </button>
        )}
      </header>
      <div className="pb-card has-filters tl-list">
        {toolbar}
        <div className="pb-table" role="table" aria-label="Templates" ref={tableRef} hidden={!shown.length && !empty} style={{ '--pb-cols': cols } as CSSProperties}>
          <div className="pb-tr pb-thead" role="row">
            {columns.map((k) => {
              const on = state.sort.key === k
              return (
                <button
                  key={k}
                  className={`pb-th${NUM_COLUMNS.has(k) ? ' pb-th-num' : ''}${on ? ' is-on' : ''}`}
                  type="button"
                  role="columnheader"
                  aria-sort={on ? (state.sort.dir === 1 ? 'ascending' : 'descending') : 'none'}
                  onClick={() => setState((s) => ({ ...s, sort: nextSort(s.sort, k) }))}
                >
                  {COLUMN_LABEL[k]}
                  <span className="pb-th-ar" data-dir={on ? state.sort.dir : 0}>
                    <SortArrow />
                  </span>
                </button>
              )
            })}
            <span className="pb-th pb-th-act" role="columnheader" aria-label="Actions" />
          </div>
          <div className={`pb-tbody${groups ? ' is-grouped' : ''}`} role="rowgroup">
            {groups
              ? groups.flatMap((g) => {
                  const fk = `${state.group}:${g.value}`
                  const shut = !!folded[fk]
                  return [
                    <button
                      key={`g-${fk}`}
                      className={`pb-grp${shut ? ' is-shut' : ''}`}
                      type="button"
                      aria-expanded={!shut}
                      onClick={() =>
                        setFolded((f) => {
                          const next = { ...f }
                          if (shut) delete next[fk]
                          else next[fk] = true
                          return next
                        })
                      }
                    >
                      <span className="pb-grp-c">{GROUP_CHEV}</span>
                      {state.group === 'status' ? (
                        <StatusMarkIcon status={g.value as keyof typeof STATUS_LABEL} />
                      ) : state.group === 'owner' ? (
                        <OwnerFace name={nameOf(g.value)} />
                      ) : state.group === 'language' ? (
                        <LangMark language={g.value} />
                      ) : state.group === 'jurisdiction' && g.value ? (
                        <span className="tl-flag" aria-hidden="true">
                          {flagOf(g.value)}
                        </span>
                      ) : null}
                      <span className="pb-grp-t" title={g.label}>
                        {g.label}
                      </span>
                      <span className="pb-grp-n">{g.count}</span>
                    </button>,
                    ...(shut ? [] : g.rows.map(rowEl)),
                  ]
                })
              : shown.map(rowEl)}
          </div>
        </div>
        {!!shown.length && <ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore} failed={list.moreFailed} onMore={list.loadMore} onRetry={list.loadMore} count={shown.length} />}
        {body}
      </div>
      {menu}
      <NewTemplateMenu
        anchor={pop?.key === 'new' ? pop.anchor : null}
        onClose={closePop}
        onPick={(way) => (way === 'upload' ? setUpload([]) : setExtract(true))}
      />
      {cloneOf && <CloneDialog of={cloneOf} taken={rows.map((r) => r.name)} onClose={() => setCloneOf(null)} />}
      {shareOf && <ShareDialog templateId={shareOf.id} server={{ key: shareOf.key, name: shareOf.name, mayShare: rowMay.share(shareOf) }} onClose={() => setShareOf(null)} />}
      {upload && <UploadTemplatesDialog files={upload.length ? upload : undefined} onClose={() => setUpload(null)} />}
      {extract && <ExtractDialog onClose={() => setExtract(false)} />}
    </div>
  )
}

/** A row's ⋯ and its menu (screen.templates-list.row-more). */
function RowMore({ items }: { items: MenuEntry[] }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <button
        className="pb-row-more"
        type="button"
        aria-label="More Actions"
        title="More Actions"
        aria-haspopup="menu"
        aria-expanded={!!anchor}
        onClick={(e) => {
          const el = e.currentTarget
          setAnchor((a) => (a ? null : el))
        }}
        onKeyDown={(e) => e.key === 'Enter' && e.stopPropagation()}
      >
        <MoreDots />
      </button>
      {anchor && <PopMenu anchor={anchor} items={items} onClose={() => setAnchor(null)} />}
    </>
  )
}
