// History: every conversation the person has had with the agent, as the enterprise chat's
// History page lists them (/a/ua-enterprise-chat/history, seen live): a heading and a line
// under it, a search box, a sort button with its menu, the pinned conversations in a list of
// their own when there are any, and "Recents" below, 30 at a time, the next 30 read when the
// list is scrolled near its end. A row opens its conversation where the rail's row does; on
// hover its age gives way to a ⋮ with Rename and Delete.
//
// The enterprise chat's menu also has Comment. Clicking it there did nothing visible, so it is
// left out here rather than offered as a dead item.
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PopMenu from '@/clavia/chat/PopMenu'
import { SearchGlyph } from '@/clavia/icons'
import { chatAge } from '@/clavia/history/chatAge'
import { KebabGlyph, useChatRowMenu } from '@/clavia/history/chatRowActions'
import {
  HISTORY_SORTS,
  railRowsOf,
  unmark,
  useHistoryCases,
  usePlaybookKeys,
  type ChatCase,
  type HistorySort,
  type RailConversation,
} from '@/data/chatCase'
import { RingNote, RingWords } from '@/clavia/shared/Ring'

/** How long the search box waits for typing to stop before it asks. */
const SEARCH_WAIT_MS = 300

function useDebounced(value: string, ms: number) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setSettled(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return settled
}

const SortGlyph = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3v10M2.5 10.5 5 13l2.5-2.5" />
    <path d="M11 13V3M8.5 5.5 11 3l2.5 2.5" />
  </svg>
)

/** One list's rows, with the screen each opens on. */
function useRows(cases: ChatCase[], pinned: boolean) {
  const { keys, templates, isLoading } = usePlaybookKeys(cases.map((c) => c.caseId))
  return { rows: railRowsOf(cases, keys, pinned, templates), keysLoading: isLoading }
}

function HistoryTable({
  label,
  rows,
  snippets,
  menu,
  footer,
}: {
  label: string
  rows: RailConversation[]
  /** while searching, the message that matched, under each title, as the enterprise chat shows it */
  snippets?: Record<string, string | undefined>
  menu: ReturnType<typeof useChatRowMenu>
  footer?: React.ReactNode
}) {
  const navigate = useNavigate()
  return (
    <section className="hx-section" aria-label={label}>
      <h2 className="hx-section-t">{label}</h2>
      <div className="pb-table hx-table" role="table" aria-label={label}>
        <div className="pb-tr pb-thead hx-tr" role="row">
          <span className="pb-th hx-th" role="columnheader">
            Chat
          </span>
          <span className="pb-th hx-th hx-th-when" role="columnheader">
            Time &amp; Date
          </span>
        </div>
        <div className="pb-tbody" role="rowgroup">
          {rows.map((r) => {
            const open = menu.openFor === r.caseId
            const snippet = snippets?.[r.caseId]
            return (
              <div
                key={r.caseId}
                className="pb-tr pb-row hx-tr hx-row"
                role="row"
                tabIndex={0}
                data-menu={open || undefined}
                onClick={() => navigate(r.to)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target === e.currentTarget) navigate(r.to)
                }}
              >
                <span className="pb-td hx-td-name" role="cell">
                  <span className="hx-name">{r.title}</span>
                  {snippet && <span className="hx-snippet">{snippet}</span>}
                </span>
                <span className="pb-td hx-td-when" role="cell" onClick={(e) => e.stopPropagation()}>
                  <span className="hx-when">{chatAge(r.at)}</span>
                  <button
                    className="pb-row-more hx-more"
                    type="button"
                    aria-label={`More options for ${r.title}`}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    onClick={(e) => menu.toggle(r, e.currentTarget)}
                  >
                    <KebabGlyph />
                  </button>
                </span>
              </div>
            )
          })}
        </div>
      </div>
      {footer}
    </section>
  )
}

export default function HistoryScreen() {
  const [text, setText] = useState('')
  const search = useDebounced(text.trim(), SEARCH_WAIT_MS)
  const [sort, setSort] = useState<HistorySort>('recent')
  const [sortMenu, setSortMenu] = useState<HTMLElement | null>(null)
  const pinned = useHistoryCases({ pinned: true, sort, search })
  const recent = useHistoryCases({ pinned: false, sort, search })
  const pinnedRows = useRows(pinned.cases, true)
  const recentRows = useRows(recent.cases, false)
  const menu = useChatRowMenu()
  const current = HISTORY_SORTS.find((s) => s.key === sort) ?? HISTORY_SORTS[0]

  const snippets = (cases: ChatCase[]) => (search ? Object.fromEntries(cases.map((c) => [c.caseId, unmark(c.content)])) : undefined)

  // the next page, once the end of the list comes within reach
  const end = useRef<HTMLDivElement>(null)
  const loadMore = recent.loadMore
  useEffect(() => {
    const el = end.current
    if (!el) return
    const io = new IntersectionObserver((seen) => seen.some((s) => s.isIntersecting) && loadMore(), { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [loadMore, recent.cases.length])

  // A row opens on its playbook only once that is known, so nothing is drawn before then.
  const loading = pinned.loading || recent.loading || ((pinnedRows.keysLoading || recentRows.keysLoading) && !recentRows.rows.length && !pinnedRows.rows.length)
  const failed = pinned.failed && recent.failed
  const none = !loading && !failed && !pinnedRows.rows.length && !recentRows.rows.length

  return (
    <div className="pb hx">
      <header className="hx-head">
        <h1 className="view-title hx-title">History</h1>
        <p className="hx-sub">Find all your chat history here</p>
      </header>

      <div className="hx-find">
        <SearchGlyph />
        <input type="search" placeholder="Search..." aria-label="Search chats" value={text} onChange={(e) => setText(e.target.value)} />
      </div>

      <div className="hx-tools">
        <button
          className="hx-sort"
          type="button"
          aria-haspopup="menu"
          aria-expanded={!!sortMenu}
          onClick={(e) => {
            const el = e.currentTarget
            setSortMenu((a) => (a ? null : el))
          }}
        >
          <SortGlyph />
          {current.label}
        </button>
        {sortMenu && (
          <PopMenu
            anchor={sortMenu}
            align="start"
            onClose={() => setSortMenu(null)}
            items={HISTORY_SORTS.map((s) => ({ label: s.label, tick: s.key === sort, run: () => setSort(s.key) }))}
          />
        )}
      </div>

      {loading ? (
        <RingNote label="Loading your chats…" />
      ) : recent.unavailable ? (
        <p className="hx-line">Chat history is not available in this workspace.</p>
      ) : failed ? (
        <p className="hx-line">Your chats could not be loaded. Try again in a moment.</p>
      ) : none ? (
        <p className="hx-line">{search ? `No chats match “${search}”.` : 'Your chats will appear here'}</p>
      ) : (
        // a new sort or search keeps the rows it had, faded, until its answer lands
        <div className="hx-lists" data-stale={pinned.searching || recent.searching || undefined}>
          {pinnedRows.rows.length > 0 && <HistoryTable label="Pinned" rows={pinnedRows.rows} snippets={snippets(pinned.cases)} menu={menu} />}
          {recentRows.rows.length > 0 && (
            <HistoryTable
              label="Recents"
              rows={recentRows.rows}
              snippets={snippets(recent.cases)}
              menu={menu}
              footer={
                <>
                  <div ref={end} aria-hidden="true" />
                  {recent.loadingMore && (
                    <div className="hx-line hx-line-more">
                      <RingWords label="Loading more…" />
                    </div>
                  )}
                </>
              }
            />
          )}
        </div>
      )}
      {menu.ui}
    </div>
  )
}
