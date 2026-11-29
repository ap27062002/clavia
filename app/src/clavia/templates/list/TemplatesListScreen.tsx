// Area A — the Templates list (feat.templates-list): the header with New Template for Legal roles; the toolbar, as
// the Intake list's (the status view, the Type, Owner and Language filters, + Add, Clear filters; Group By, Columns
// and Search on the right); and the table, sorted newest updated first, with each row's Status cell and ⋯.
// What it shows is worked out in listModel.ts; it changes templates only through api/* (statusActions, the dialogs).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { MoreDots, NavIcon, SortArrow } from '@/clavia/icons'
import EmptyState from '@/clavia/shared/EmptyState'
import { useFitColumns } from '@/clavia/shared/ListPage'
import { OwnerCell, Tile } from '@/clavia/shared/cells'
import { takeDeleteNotices } from '@/clavia/templates/api/list'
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
  STATUS_ORDER,
  choicesFor,
  cleanColumns,
  emptyFor,
  filterButtonLabel,
  filtersOn,
  fromSearch,
  groupRows,
  isRange,
  listDate,
  narrow,
  nextSort,
  placeUnder,
  rangeValue,
  rowsFor,
  sortRows,
  toSearch,
  viewCounts,
  viewLabel,
  type ColumnKey,
  type FilterKey,
  type ListState,
  type Row,
  type StatusView,
} from '@/clavia/templates/list/listModel'
import { readColumns, rememberListSearch, rememberedListSearch, useListUi, writeColumns } from '@/clavia/templates/list/listUi'
import { archive, askDelete, mayChangeStatus, restore } from '@/clavia/templates/list/statusActions'
import {
  AddFilterMenu,
  COLUMNS_IC,
  Chev,
  ColumnsMenu,
  FilterMenu,
  GROUP_IC,
  GroupMenu,
  OwnerFace,
  PLUS_IC,
  StatusButton,
  StatusMarkIcon,
  StatusWord,
  flagOf,
  type MenuChoice,
} from '@/clavia/templates/list/toolbar'
import ShareDialog from '@/clavia/templates/page/review/ShareDialog'
import { downloadAndSay } from '@/clavia/templates/page/word/downloadEntry'
import { can, useViewer } from '@/clavia/templates/who'
import './templatesList.css'

type Pop = { key: string; anchor: HTMLElement } | null

const GROUP_CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export default function TemplatesListScreen() {
  const all = useTemplateStore((s) => s.templates)
  const people = useTemplateStore((s) => s.people)
  const viewer = useViewer()
  const me = viewer.person
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const flash = useListUi((s) => s.flash)
  const under = useListUi((s) => s.under)

  // ── the list's state lives in the address (feat.templates-list.scope.same-as-intake), and comes back as it was
  // after the template page (legal-template.r.the-list-comes-back-as-it-was) ──
  useLayoutEffect(() => {
    if (!location.search && rememberedListSearch()) setParams(new URLSearchParams(rememberedListSearch()), { replace: true })
    // only on arriving
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const state = useMemo(() => fromSearch(params.toString()), [params])
  useEffect(() => rememberListSearch(toSearch(state)), [state])
  const setState = useCallback(
    (change: (s: ListState) => ListState) => setParams((prev) => new URLSearchParams(toSearch(change(fromSearch(prev.toString())))), { replace: true }),
    [setParams],
  )

  // ── a delete that could not finish brought its template back: say so to the person who deleted it ──
  useEffect(() => {
    for (const n of takeDeleteNotices()) toast(`${n.name} could not be fully deleted, so it is back. Delete it again.`)
  }, [])

  // ── the columns, kept for the person ──
  const [columns, setColumnsState] = useState<ColumnKey[]>(() => readColumns(viewer.person?.id ?? ''))
  useEffect(() => setColumnsState(readColumns(viewer.person?.id ?? '')), [viewer.person?.id])
  const setColumns = (keys: ColumnKey[] | null) => {
    const next = cleanColumns(keys)
    setColumnsState(next)
    writeColumns(viewer.person?.id ?? '', keys ? next : null)
  }

  // ── rows ──
  const rows = useMemo(() => rowsFor(all, people, me), [all, people, me])
  const now = Date.now()
  const shown = useMemo(() => placeUnder(sortRows(narrow(rows, state), state.sort), under), [rows, state, under])
  const counts = useMemo(() => viewCounts(rows, state), [rows, state])
  const groups = useMemo(() => (state.group ? groupRows(shown, state.group, me?.id, people) : null), [shown, state.group, me?.id, people])
  const empty = emptyFor(rows, shown, state, now)
  const [folded, setFolded] = useState<Record<string, true>>({})

  // ── menus and dialogs ──
  const [pop, setPop] = useState<Pop>(null)
  const closePop = useCallback(() => setPop(null), [])
  const open = (key: string) => (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation()
    const el = e.currentTarget
    setPop((p) => (p?.key === key ? null : { key, anchor: el }))
  }
  const [cloneOf, setCloneOf] = useState<string | null>(null)
  const [shareOf, setShareOf] = useState<string | null>(null)
  const [upload, setUpload] = useState<File[] | null>(null)
  const [extract, setExtract] = useState(false)
  const mayCreate = can('create', undefined, viewer)

  // ── filters ──
  const toggle = (key: FilterKey, v: string) =>
    setState((s) => {
      const on = s.filters[key] ?? []
      return { ...s, filters: { ...s.filters, [key]: on.includes(v) ? on.filter((x) => x !== v) : [...on, v] } }
    })
  const clearOne = (key: FilterKey) => setState((s) => ({ ...s, filters: { ...s.filters, [key]: [] } }))
  // empties every filter and keeps the view, search, grouping and sort (legal-template.r.clear-filters-keeps-view-search-group-and-sort)
  const clearFilters = () => setState((s) => ({ ...s, filters: {}, extra: [] }))
  // an added filter closed with nothing chosen comes off the bar again (legal-template.r.an-added-filter-left-empty-goes)
  const closeFilter = (key: FilterKey) => {
    setPop(null)
    if ((ADD_FILTERS as string[]).includes(key))
      setState((s) => (s.filters[key]?.length ? s : { ...s, extra: s.extra.filter((k) => k !== key) }))
  }
  const onBar: FilterKey[] = [...BAR_FILTERS, ...state.extra]
  const addLeft = ADD_FILTERS.filter((k) => !state.extra.includes(k))
  const barRef = useRef<HTMLDivElement>(null)
  const addFilter = (key: 'jurisdiction' | 'updated') => {
    setState((s) => ({ ...s, extra: [...s.extra, key] }))
    // it goes on the bar and opens
    requestAnimationFrame(() => {
      const el = barRef.current?.querySelector<HTMLElement>(`[data-filter="${key}"]`)
      if (el) setPop({ key: `filter:${key}`, anchor: el })
    })
  }
  const markFor = (key: FilterKey, value: string) => {
    if (key === 'owner') return <OwnerFace name={people.find((p) => p.id === value)?.name ?? 'Someone'} />
    if (key === 'jurisdiction' && value) return <span className="tl-flag" aria-hidden="true">{flagOf(value)}</span>
    return undefined
  }

  // ── search ──
  const [searchOpen, setSearchOpen] = useState(!!state.search)
  const searchIn = useRef<HTMLInputElement>(null)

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

  // ── the row ⋯: Open, Share, Clone, Download, then Archive or Restore and Delete, each for who may ──
  const openRow = (r: Row) => navigate(`/templates/${r.id}`)
  const rowMenu = (r: Row): MenuEntry[] => {
    const t = r.t
    const out: MenuEntry[] = [{ label: 'Open', icon: 'open', run: () => openRow(r) }]
    if (can('share', t, viewer)) out.push({ label: 'Share', icon: 'share', run: () => setShareOf(t.id) })
    if (can('clone', t, viewer)) out.push({ label: 'Clone', icon: 'copy', run: () => setCloneOf(t.id) })
    if (can('download', t, viewer))
      // "Downloading <name>.docx" in the message area (legal-template.download.r.a-docx-with-placeholders-in-the-style)
      out.push({ label: 'Download', icon: 'download', run: () => void downloadAndSay(t.id) })
    const manage: MenuEntry[] = []
    if (can('archive', t, viewer)) manage.push({ label: 'Archive', icon: 'archive', run: () => void archive(t) })
    if (can('restore', t, viewer)) manage.push({ label: 'Restore', icon: 'archive', run: () => void restore(t) })
    if (can('delete', t, viewer)) manage.push({ label: 'Delete', icon: 'trash', danger: true, run: () => askDelete(t) })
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
        return mayChangeStatus(r.t, viewer) ? <StatusButton t={r.t} /> : <StatusWord status={r.status} />
      case 'version':
        return `v${r.version}`
      case 'owner':
        return <OwnerCell name={r.ownerName} />
      case 'updated':
        return <span className="tl-cut">{listDate(r.lastUpdated)}</span>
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
  useFitColumns(tableRef, [columns.join(), state.group, shown.length > 0])
  const cols = `${columns.map((c) => COLUMN_TRACK[c]).join(' ')} 32px`

  const rowEl = (r: Row) => (
    <div
      key={r.id}
      className={`pb-tr pb-row${flash.includes(r.id) ? ' is-new' : ''}`}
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
          onClick={k === 'status' && mayChangeStatus(r.t, viewer) ? (e) => e.stopPropagation() : undefined}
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
            title={filterButtonLabel(k, state.filters[k], me?.id, people)}
            onClick={open(`filter:${k}`)}
          >
            <span className="tl-cut">{filterButtonLabel(k, state.filters[k], me?.id, people)}</span>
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
      <div className="tl-bar-r">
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
        <div className={`pb-find pb-list-find${searchOpen ? ' is-open' : ''}`}>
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
            value={state.search}
            tabIndex={searchOpen ? 0 : -1}
            onChange={(e) => {
              const v = e.target.value
              setState((s) => ({ ...s, search: v }))
            }}
            onKeyDown={(e) => {
              // Escape clears the search (legal-template.r.escape-clears-search-and-clear-filters-keeps-it)
              if (e.key === 'Escape') {
                e.stopPropagation()
                setState((s) => ({ ...s, search: '' }))
                setSearchOpen(false)
                e.currentTarget.blur()
              }
            }}
            onBlur={() => !state.search && setSearchOpen(false)}
          />
        </div>
      </div>
    </div>
  )

  // ── the open menu ──
  const menu = (() => {
    if (!pop) return null
    if (pop.key === 'view') {
      const choices: MenuChoice[] = (['all', ...STATUS_ORDER] as StatusView[]).map((v) => ({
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
      const choices: MenuChoice[] = choicesFor(key, rows, state, me?.id, people).map((c) => ({ ...c, mark: markFor(key, c.value) }))
      const range = (state.filters.updated ?? []).find(isRange)?.split(':')
      return (
        <FilterMenu
          anchor={pop.anchor}
          label={FILTER_LABEL[key]}
          choices={choices}
          onClose={() => closeFilter(key)}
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
    if (!empty) return null
    switch (empty.kind) {
      case 'none-yet':
        return (
          <EmptyState
            size="page"
            icon="doc"
            title="No templates yet."
            actions={mayCreate ? [{ label: 'New Template', primary: true, onClick: () => setPop({ key: 'new', anchor: document.querySelector<HTMLElement>('.pb-new') ?? document.body }) }] : undefined}
            className="mx-alt"
          />
        )
      case 'no-match-search':
        return <EmptyState size="page" icon="search" title={`Nothing matches “${empty.text}”`} line="Try another word, or clear the search." className="mx-alt" />
      case 'no-match-filters':
        return (
          <EmptyState
            size="page"
            icon="search"
            title="No templates match these filters"
            line="Take a filter off, or clear them all to see every template."
            actions={[{ label: 'Clear filters', onClick: clearFilters }]}
            className="mx-alt"
          />
        )
      case 'nothing-under':
        return <EmptyState size="page" icon="doc" title={`Nothing under ${empty.label}.`} className="mx-alt" />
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
      <div className="pb-card has-filters">
        {toolbar}
        <div className="pb-table" role="table" aria-label="Templates" ref={tableRef} hidden={!shown.length} style={{ '--pb-cols': cols } as CSSProperties}>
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
                        <OwnerFace name={people.find((p) => p.id === g.value)?.name ?? 'Someone'} />
                      ) : state.group === 'jurisdiction' && g.value ? (
                        <span className="tl-flag" aria-hidden="true">
                          {flagOf(g.value)}
                        </span>
                      ) : null}
                      <span className="pb-grp-t">{g.label}</span>
                      <span className="pb-grp-n">{g.rows.length}</span>
                    </button>,
                    ...(shut ? [] : g.rows.map(rowEl)),
                  ]
                })
              : shown.map(rowEl)}
          </div>
        </div>
        {body}
      </div>
      {menu}
      <NewTemplateMenu
        anchor={pop?.key === 'new' ? pop.anchor : null}
        onClose={closePop}
        onPick={(way) => (way === 'upload' ? setUpload([]) : setExtract(true))}
      />
      {cloneOf && <CloneDialog templateId={cloneOf} onClose={() => setCloneOf(null)} />}
      {shareOf && <ShareDialog templateId={shareOf} onClose={() => setShareOf(null)} />}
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
