// The Review Tables list (screen.review-tables-list, feat.review-tables-list): the title and New
// review table, the toolbar (the status view, the Owner filter, + Add filter › Last updated and the
// search box) and the table, one row per review table.
//
// Its look is the prototype the book reads as a screens source
// (prototype/review-tables/review-tables.html, the `#rl` list): the same controls, words, order and
// icons. Behaviour is the book's (legal-review-table.r.*): All status is the default view, the Owner
// menu searches its own owners with the signed-in person first, Owner ticks mean OR and combine with
// the rest by AND, every heading sorts and a second click reverses, Last updated newest first by
// default, and each row menu item shows only to who may use it
// (legal-review-table.r.every-control-shows-only-to-who-may).
//
// Everything it reads comes from app/src/data/reviewTables.ts, which answers from SAMPLE DATA: there
// is no backend (decided by Harshal Kotti, 2 Dec 2026). New review table's two ways open the template
// picker (LB-1987) and the question-first Create page (LB-1987); a row opens its table
// (screen.review-table, LB-1988), and the delete dialog (LB-1988) is named where its control is and
// opens nothing yet.
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import TemplatePickerDialog from './TemplatePickerDialog'
import type { TemplateChip } from './templatePicker'
import PopMenu, { type GlyphKey, type MenuEntry } from '@/clavia/chat/PopMenu'
import EmptyState from '@/clavia/shared/EmptyState'
import { Face } from '@/clavia/shared/Face'
import { NavIcon, SearchGlyph } from '@/clavia/icons'
import { Popover, TICK, useMenuAnchor } from '@/clavia/shared/Menus'
import { useFormatters } from '@/lib/i18n'
import PageLoader from '@/clavia/shared/PageLoader'
import {
  REVIEW_TABLE_VIEW_LABEL,
  REVIEW_TABLE_VIEWS,
  archiveReviewTable,
  duplicateReviewTable,
  listReviewTables,
  mayChangeDocuments,
  maySeeArchived,
  mayUseRowItem,
  restoreReviewTable,
  reviewTablesVersion,
  sampleCurrentUser,
  subscribeReviewTables,
  type ReviewTableListResult,
  type ReviewTableListRow,
  type ReviewTableView,
  type RowMenuItem,
} from '@/data/reviewTables'
import './reviewTables.css'

const NEW_MENU: { key: string; name: string; line: string; d: string }[] = [
  {
    key: 'chat',
    name: 'Start in chat',
    line: 'Add documents and say what you need. AI sets up the columns.',
    d: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V16A2 2 0 0 1 4 14z',
  },
  {
    key: 'tpl',
    name: 'Start from a template',
    line: 'Use columns your team has already refined.',
    d: 'M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8l-5-5Zm0 0v5h5M9 13h6M9 17h4',
  },
]

const LAST_UPDATED_OPTIONS = [
  ['this-week', 'This week'],
  ['this-month', 'This month'],
  ['past-3-months', 'Past 3 months'],
  ['older', 'Older'],
] as const
type LastUpdated = (typeof LAST_UPDATED_OPTIONS)[number][0]

const ROW_ITEM_LABEL: Record<RowMenuItem, string> = {
  open: 'Open',
  'edit-with-chat': 'Edit with Chat',
  duplicate: 'Duplicate',
  archive: 'Archive',
  restore: 'Restore',
  delete: 'Delete',
}

/** The kebab the prototype draws at the right of a row (`.kb`). */
const KEBAB = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="1.4" />
    <circle cx="12" cy="12" r="1.4" />
    <circle cx="19" cy="12" r="1.4" />
  </svg>
)

const CHEV = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 10 5 5 5-5" />
  </svg>
)

/** The sheet tile the Name cell carries (the prototype's SHEET glyph). */
const SHEET = (
  <svg viewBox="0 0 24 20" fill="none" aria-hidden="true" className="rt-doc">
    <rect x=".5" y=".5" width="23" height="19" rx="3.5" fill="var(--cv-surface)" stroke="currentColor" strokeOpacity=".3" />
    <path d="M.5 6h23M.5 10.5h23M.5 15h23M8 .5v19M16 .5v19" stroke="currentColor" strokeOpacity=".16" />
  </svg>
)

/** The status mark: a filled ring Active, the same ring dashed Archived (the prototype's GLY.act / GLY.ar). */
function StatusMark({ status }: { status: 'active' | 'archived' }) {
  return (
    <span className="rt-st-ic" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="6.5" fill="currentColor" />
        {status === 'archived' && <path d="M5.3 8h5.4" stroke="var(--cv-surface)" strokeWidth="1.5" strokeLinecap="round" />}
      </svg>
    </span>
  )
}

type Sort = { key: string; dir: 1 | -1 }

const DEFAULT_SORT: Sort = { key: 'updated', dir: -1 }

/**
 * The list, from the sample store. It loads on the first paint, says when the read failed, and reads
 * again whenever this module changes anything (a rename, an archive, a delete).
 */
function useList(view: ReviewTableView, ownerIds: string[], search: string, lastUpdated: LastUpdated | null) {
  const version = useSyncExternalStore(subscribeReviewTables, reviewTablesVersion)
  const [state, setState] = useState<{ loading: boolean; error: unknown; data: ReviewTableListResult | null }>({
    loading: true,
    error: null,
    data: null,
  })
  const owners = ownerIds.join(',')
  useEffect(() => {
    let live = true
    setState((s) => ({ ...s, loading: true, error: null }))
    listReviewTables({ view, ownerIds: owners ? owners.split(',') : [], search, lastUpdated })
      .then((data) => live && setState({ loading: false, error: null, data }))
      .catch((error) => live && setState({ loading: false, error, data: null }))
    return () => {
      live = false
    }
  }, [view, owners, search, lastUpdated, version])
  return state
}

export default function ReviewTablesListScreen() {
  const { date } = useFormatters()
  const navigate = useNavigate()
  const me = sampleCurrentUser()
  // the empty state's New review table opens the header's own menu, as the book says
  // (screen.review-tables-list.empty-new-review-table)
  const newBtn = useRef<HTMLButtonElement>(null)

  const [view, setView] = useState<ReviewTableView>('all')
  const [ownerIds, setOwnerIds] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  // Last updated is on the bar while `lastUpdatedOn`; `lastUpdated` holds the bucket once one is
  // picked, and stays null while the filter is on the bar with nothing chosen
  // (legal-review-table.r.offers-last-updated-only-version-picking).
  const [lastUpdatedOn, setLastUpdatedOn] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<LastUpdated | null>(null)
  const [sort, setSort] = useState<Sort>(DEFAULT_SORT)

  const viewMenu = useMenuAnchor()
  const ownerMenu = useMenuAnchor()
  const addMenu = useMenuAnchor()
  const newMenu = useMenuAnchor()
  // Start from a template opens the template picker first, never the Create page straight away
  // (screen.review-tables-list.new-start-from-a-template: it opens screen.review-template-picker)
  const [picker, setPicker] = useState(false)

  const { loading, error, data: list } = useList(view, ownerIds, search, lastUpdated)

  const nameOf = useCallback((id: string) => list?.counts.owners.find((o) => o.id === id)?.name ?? id, [list])

  const ordered = useMemo(() => {
    if (!list) return []
    const val = (r: ReviewTableListRow): string | number => {
      switch (sort.key) {
        case 'name':
          return r.name.toLowerCase()
        case 'status':
          return r.status === 'active' ? 0 : 1
        case 'documents':
          return r.documents
        case 'source':
          return r.source.toLowerCase()
        case 'owner':
          return r.ownerName.toLowerCase()
        default:
          return r.lastUpdated
      }
    }
    return [...list.rows].sort((a, b) => {
      const x = val(a)
      const y = val(b)
      return (x < y ? -1 : x > y ? 1 : 0) * sort.dir
    })
  }, [list, sort])

  const clearFilters = () => {
    setOwnerIds([])
    setLastUpdated(null)
    setLastUpdatedOn(false)
  }
  // Last updated is on the bar from the moment it is added, before any bucket is chosen
  // (legal-review-table.r.offers-last-updated-only-version-picking)
  const lastUpdatedOnBar = lastUpdatedOn || lastUpdated !== null
  // every way the Add filter card closes with nothing chosen takes Last updated off the bar again
  const closeAddFilter = () => {
    addMenu.close()
    if (lastUpdated === null) setLastUpdatedOn(false)
  }
  const toggleAddFilter = (e: React.SyntheticEvent<HTMLElement>) => {
    e.stopPropagation()
    if (addMenu.anchor) closeAddFilter()
    else addMenu.toggle(e)
  }
  const filtersOn = ownerIds.length > 0 || lastUpdated !== null
  const words = search.trim()
  // Which empty state the book names, in the order the Templates list uses: the filters, then the
  // search, then nothing at all, then this status view (legal-review-table.r.empty-*, as the Intake
  // list does — legal-review-table.r.the-list-loads-as-the-intake-list-does).
  const empty: 'filters' | 'search' | 'none' | 'status' | null =
    !list || list.rows.length > 0
      ? null
      : filtersOn
        ? 'filters'
        : words
          ? 'search'
          : (list.counts.all ?? 0) === 0
            ? 'none'
            : 'status'

  const heading = (key: string, label: string, className = '') => (
    <div className={className} role="columnheader" aria-sort={sort.key === key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
      <button
        type="button"
        // the first click's order is the column's own: A→Z for the text columns and Active first
        // for Status, dates newest first and numbers largest first
        // (legal-review-table.r.every-column-heading-sorts-first-click)
        onClick={() => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : key === 'updated' || key === 'documents' ? -1 : 1 }))}
      >
        {label}
        {sort.key === key && <span className="rt-sort">{CHEV}</span>}
      </button>
    </div>
  )

  return (
    <div className="pb is-list rt-list">
      <header className="lib-head pb-head">
        <h1 className="view-title">Review Tables</h1>
        <div className="rt-newwrap">
          <button
            ref={newBtn}
            className={`btn btn--primary pb-new${newMenu.anchor ? ' open' : ''}`}
            type="button"
            aria-haspopup="menu"
            aria-expanded={!!newMenu.anchor}
            onClick={newMenu.toggle}
          >
            <NavIcon name="plus" className="ico ico-14" />
            New review table
          </button>
          {newMenu.anchor && (
            <Popover anchor={newMenu.anchor} onClose={newMenu.close} className="rt-newmenu" label="New review table">
              {NEW_MENU.map((n) => (
                <button
                  key={n.key}
                  className="rt-newrow"
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    newMenu.close()
                    // Start from a template opens the template picker first, then the Create page with
                    // the picked fields as a chip (screen.review-template-picker, LB-1987); Start in
                    // chat opens the Create page question-first
                    // (dec.2026-12-02.start-in-chat-is-question-first)
                    if (n.key === 'tpl') setPicker(true)
                    else navigate('/review-tables/new', { state: { question: true } })
                  }}
                >
                  <span className="rt-newic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d={n.d} />
                    </svg>
                  </span>
                  <span className="rt-newt">
                    {n.name}
                    <small>{n.line}</small>
                  </span>
                </button>
              ))}
            </Popover>
          )}
        </div>
      </header>

      <div className="rt-tools">
        <button
          className={`rt-flt${view !== 'all' ? ' set' : ''}${viewMenu.anchor ? ' open' : ''}`}
          type="button"
          aria-haspopup="menu"
          aria-expanded={!!viewMenu.anchor}
          onClick={viewMenu.toggle}
        >
          <span>{REVIEW_TABLE_VIEW_LABEL[view]}</span>
          {CHEV}
        </button>
        {viewMenu.anchor && (
          <Popover anchor={viewMenu.anchor} onClose={viewMenu.close} className="rt-menu" label="Status view">
            {REVIEW_TABLE_VIEWS.filter((v) => v !== 'archived' || maySeeArchived(me.id)).map((v) => (
              <button
                key={v}
                className={`rt-mrow${view === v ? ' cur' : ''}`}
                type="button"
                role="menuitem"
                data-st={v}
                onClick={() => {
                  setView(v)
                  viewMenu.close()
                }}
              >
                <span className="rt-mic">{v === 'all' ? null : <StatusMark status={v} />}</span>
                <span className="rt-mt">{REVIEW_TABLE_VIEW_LABEL[v]}</span>
                <span className="rt-mn">{list?.counts[v] ?? 0}</span>
                <span className="rt-tick">{view === v && TICK}</span>
              </button>
            ))}
          </Popover>
        )}

        <button
          className={`rt-flt${ownerIds.length ? ' set' : ''}${ownerMenu.anchor ? ' open' : ''}`}
          type="button"
          aria-haspopup="menu"
          aria-expanded={!!ownerMenu.anchor}
          onClick={ownerMenu.toggle}
        >
          <span>
            {ownerIds.length === 0
              ? 'Owner'
              : ownerIds.length === 1
                ? `Owner: ${nameOf(ownerIds[0]!)}`
                : `Owner: ${nameOf(ownerIds[0]!)} +${ownerIds.length - 1}`}
          </span>
          {CHEV}
        </button>
        {ownerMenu.anchor && (
          <OwnerMenu anchor={ownerMenu.anchor} list={list} ownerIds={ownerIds} setOwnerIds={setOwnerIds} onClose={ownerMenu.close} meId={me.id} />
        )}

        <button
          className={`rt-flt${lastUpdatedOnBar ? ' set' : ''}${addMenu.anchor ? ' open' : ''}`}
          type="button"
          aria-haspopup="menu"
          aria-expanded={!!addMenu.anchor}
          onClick={toggleAddFilter}
        >
          <span>{lastUpdatedOnBar ? 'Last updated' : '+ Add filter'}</span>
          {lastUpdatedOnBar ? CHEV : null}
        </button>
        {addMenu.anchor && (
          <Popover
            anchor={addMenu.anchor}
            // closing it with nothing chosen takes it off the bar again; a bucket already picked
            // keeps it there (legal-review-table.r.offers-last-updated-only-version-picking)
            onClose={closeAddFilter}
            className="rt-menu"
            label="Add filter"
          >
            {!lastUpdatedOnBar ? (
              <button
                className="rt-mrow"
                type="button"
                role="menuitem"
                // it goes on the bar and opens its buckets in the same card, with nothing chosen
                onClick={() => setLastUpdatedOn(true)}
              >
                <span className="rt-mt">Last updated</span>
              </button>
            ) : (
              LAST_UPDATED_OPTIONS.map(([key, label]) => (
                <button
                  key={key}
                  className={`rt-mrow${lastUpdated === key ? ' cur' : ''}`}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLastUpdated(key)
                    addMenu.close()
                  }}
                >
                  <span className="rt-mt">{label}</span>
                  <span className="rt-tick">{lastUpdated === key && TICK}</span>
                </button>
              ))
            )}
          </Popover>
        )}

        {filtersOn && (
          <button className="rt-flt rt-clear" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}

        <span className="rt-sp" />

        <div className={`rt-sbox${searchOpen || search ? ' on' : ''}`}>
          <span className="rt-sglass" aria-hidden="true">
            <SearchGlyph />
          </span>
          <input
            type="text"
            placeholder="Search review tables"
            aria-label="Search review tables"
            autoComplete="off"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setSearch('')
                setSearchOpen(false)
              }
            }}
          />
        </div>
        {!search && !searchOpen && (
          <button className="rt-icb" type="button" aria-label="Search review tables" onClick={() => setSearchOpen(true)}>
            <SearchGlyph />
          </button>
        )}
      </div>

      {loading && !list ? (
        <div className="rt-loading">
          <PageLoader label="Reading review tables…" />
        </div>
      ) : error ? (
        <EmptyState
          size="page"
          tone="error"
          title="The review tables could not be read"
          line="The sample data did not answer. Try again in a moment."
        />
      ) : ordered.length === 0 ? (
        <EmptyState
          size="page"
          icon="clause"
          title={
            empty === 'search'
              ? `Nothing matches “${words}”`
              : empty === 'filters'
                ? 'No review tables match these filters'
                : empty === 'status'
                  ? `Nothing under ${REVIEW_TABLE_VIEW_LABEL[view]}.`
                  : 'No review tables yet.'
          }
          line={
            empty === 'search'
              ? 'Try another word, or clear the search.'
              : empty === 'filters'
                ? 'Take a filter off, or clear them all to see every table.'
                : empty === 'status'
                  ? 'Pick All status to see every table.'
                  : 'New review table starts one.'
          }
          actions={
            empty === 'none'
              ? [
                  {
                    label: 'New review table',
                    primary: true,
                    onClick: () => {
                      // the same menu as the header's button (screen.review-tables-list.empty-new-review-table)
                      const el = newBtn.current
                      if (el) newMenu.toggle({ stopPropagation: () => {}, currentTarget: el } as unknown as React.SyntheticEvent<HTMLElement>)
                    },
                  },
                ]
              : empty === 'filters'
                ? [{ label: 'Clear filters', primary: true, onClick: clearFilters }]
                : undefined
          }
        />
      ) : (
        <div className="rt-tbl" role="table" aria-label="Review tables">
          <div className="rt-tr rt-head" role="row">
            {heading('name', 'Name', 'rt-c-nm')}
            {heading('status', 'Status', 'rt-c-st')}
            {heading('documents', 'Documents', 'rt-c-docs num')}
            {heading('source', 'Source', 'rt-c-src')}
            {heading('owner', 'Owner', 'rt-c-own')}
            {heading('updated', 'Last updated', 'rt-c-when num')}
            <div className="rt-c-act" />
          </div>
          <div className="rt-tbody" role="rowgroup">
            {ordered.map((r) => (
              <Row
                key={r.id}
                row={r}
                onOpen={() => navigate(`/review-tables/${r.id}`, { state: { chat: false } })}
                onEditWithChat={() => navigate(`/review-tables/${r.id}`, { state: { chat: true } })}
                formatDay={(iso) => date(new Date(iso), { day: 'numeric', month: 'short' })}
              />
            ))}
          </div>
        </div>
      )}
      {picker && (
        <TemplatePickerDialog
          onClose={() => setPicker(false)}
          onAddColumns={(templateChips: TemplateChip[]) => {
            setPicker(false)
            // Add columns opens the Create page with the template as a chip
            // (legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip)
            navigate('/review-tables/new', { state: { templateChips } })
          }}
        />
      )}
    </div>
  )
}

function Row({
  row,
  onOpen,
  onEditWithChat,
  formatDay,
}: {
  row: ReviewTableListRow
  onOpen: () => void
  onEditWithChat: () => void
  formatDay: (iso: string) => string
}) {
  // One anchor per row: a shared one left every row's menu mounted at once (six at the same spot)
  const menu = useMenuAnchor()
  const done = (what: string) => {
    menu.close()
    toast.success(what)
  }
  const items: MenuEntry[] = []
  const add = (item: RowMenuItem, run: () => void, danger = false, icon?: GlyphKey) => {
    if (!mayUseRowItem(row.id, item)) return
    items.push({ label: ROW_ITEM_LABEL[item], danger, icon, run })
  }
  add('open', onOpen, false, 'files')
  add('edit-with-chat', onEditWithChat, false, 'ask')
  add('duplicate', () => {
    void duplicateReviewTable(row.id).then((copy) => copy && done(`Duplicated “${row.name}”`))
  }, false, 'copy')
  if (row.status === 'active') {
    add('archive', () => {
      void archiveReviewTable(row.id).then(() => done(`Archived “${row.name}”`))
    }, false, 'archive')
  } else {
    add('restore', () => {
      void restoreReviewTable(row.id).then(() => done(`Restored “${row.name}”`))
    }, false, 'retry')
  }
  // the Delete table dialog is LB-1988: the item exists, and it asks first there
  add('delete', () => toast.info('Deleting a table asks first, from LB-1988.'), true, 'trash')

  return (
    <div className="rt-tr rt-row" role="row" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen()}>
      <div className="rt-td rt-c-nm" role="cell">
        {SHEET}
        <b className="rt-nm" title={row.name}>
          {row.name}
        </b>
        {row.newCount > 0 && mayChangeDocuments(row.id) && (
          <span className="rt-new" title="New files in the folders this table uses since it was last updated">
            {row.newCount} new
          </span>
        )}
      </div>
      <div className="rt-td rt-c-st" data-st={row.status} role="cell">
        <StatusMark status={row.status} />
        {row.statusLabel}
      </div>
      <div className="rt-td rt-c-docs num" role="cell">
        {row.documents}
      </div>
      <div className="rt-td rt-c-src" role="cell" title={row.source}>
        <span className="rt-cut">{row.source}</span>
      </div>
      <div className="rt-td rt-c-own" role="cell">
        <Face name={row.ownerName} className="rt-av" />
        <span className="rt-cut">{row.ownerName}</span>
      </div>
      <div className="rt-td rt-c-when num" role="cell" title={row.lastUpdated}>
        {formatDay(row.lastUpdated)}
      </div>
      <div className="rt-td rt-c-act" role="cell">
        <button
          className="rt-kb"
          type="button"
          aria-label={`More for ${row.name}`}
          aria-haspopup="menu"
          aria-expanded={!!menu.anchor}
          onClick={(e) => {
            e.stopPropagation()
            menu.toggle(e)
          }}
        >
          {KEBAB}
        </button>
        {menu.anchor && <PopMenu anchor={menu.anchor} items={items} onClose={menu.close} />}
      </div>
    </div>
  )
}

function OwnerMenu({
  anchor,
  list,
  ownerIds,
  setOwnerIds,
  onClose,
  meId,
}: {
  anchor: HTMLElement
  list: ReviewTableListResult | null
  ownerIds: string[]
  setOwnerIds: (v: string[]) => void
  onClose: () => void
  meId: string
}) {
  const [q, setQ] = useState('')
  const up = q.trim().toLowerCase()
  const owners = (list?.counts.owners ?? []).filter((o) => !up || o.name.toLowerCase().includes(up))
  return (
    <Popover anchor={anchor} onClose={onClose} className="rt-menu rt-ownmenu" label="Owner">
      <div className="rt-ownsearch">
        <input
          type="text"
          placeholder="Search owners"
          aria-label="Search owners"
          autoComplete="off"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {owners.map((o) => (
        <button
          key={o.id}
          className={`rt-mrow${ownerIds.includes(o.id) ? ' cur' : ''}`}
          type="button"
          role="menuitem"
          onClick={() => setOwnerIds(ownerIds.includes(o.id) ? ownerIds.filter((x) => x !== o.id) : [...ownerIds, o.id])}
        >
          <span className="rt-mic">
            <Face name={o.name} className="rt-av rt-av-sm" />
          </span>
          <span className="rt-mt">
            {o.name}
            {o.id === meId ? ' (You)' : ''}
          </span>
          <span className="rt-mn">{o.count}</span>
          <span className="rt-tick">{ownerIds.includes(o.id) && TICK}</span>
        </button>
      ))}
      {ownerIds.length > 0 && (
        <div className="rt-ownfoot">
          <span>{ownerIds.length} selected</span>
          <button type="button" onClick={() => setOwnerIds([])}>
            Clear
          </button>
        </div>
      )}
    </Popover>
  )
}
