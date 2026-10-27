import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { ArrowDown, ArrowUp, MoreHorizontal, Search } from 'lucide-react'

export interface TableColumn<T> {
  key: string
  label: string
  render: (row: T) => ReactNode
  sortValue?: (row: T) => string | number
  className?: string
}

export interface TableTab {
  key: string
  label: string
}

export interface RowMenuItem<T> {
  label: string
  onSelect: (row: T) => void
  danger?: boolean
  separator?: boolean
}

// The shared list pattern every area's list page uses: status/area tabs with
// counts, a search box, sortable columns, and a row menu — ported from the
// reference app's mxTable.
export default function SharedTable<T>({
  items,
  columns,
  tabs,
  tabOf,
  getId,
  rowHref,
  searchText,
  rowMenu,
  emptyLabel = 'Nothing here yet.',
  defaultSort,
}: {
  items: T[]
  columns: TableColumn<T>[]
  tabs?: TableTab[]
  tabOf?: (row: T) => string
  getId: (row: T) => string
  rowHref?: (row: T) => string
  searchText: (row: T) => string
  rowMenu?: (row: T) => RowMenuItem<T>[]
  emptyLabel?: string
  defaultSort?: string
}) {
  const [tab, setTab] = useState<string>('all')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 }>({
    key: defaultSort ?? columns[0]?.key,
    dir: -1,
  })

  const filtered = useMemo(() => {
    let list = items
    if (tabs && tab !== 'all' && tabOf) list = list.filter((row) => tabOf(row) === tab)
    const query = q.trim().toLowerCase()
    if (query) list = list.filter((row) => searchText(row).toLowerCase().includes(query))
    const col = columns.find((c) => c.key === sort.key)
    if (col?.sortValue) {
      list = [...list].sort((a, b) => {
        const av = col.sortValue!(a)
        const bv = col.sortValue!(b)
        if (av === bv) return 0
        return av > bv ? sort.dir : -sort.dir
      })
    }
    return list
  }, [items, tab, q, sort, tabs, tabOf, searchText, columns])

  const toggleSort = (key: string) => {
    setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: -1 }))
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        {tabs ? (
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setTab('all')}
              className={`rounded-md px-3 py-1.5 text-[13px] ${
                tab === 'all' ? 'bg-[var(--cv-panel)] font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)] hover:bg-[var(--cv-panel)]'
              }`}
            >
              All
            </button>
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`rounded-md px-3 py-1.5 text-[13px] ${
                  tab === t.key ? 'bg-[var(--cv-panel)] font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text-soft)] hover:bg-[var(--cv-panel)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : (
          <div />
        )}
        <div className="relative w-56">
          <Search size={14} className="absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--cv-text-soft)]" />
          <Input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="pl-8" />
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[var(--cv-line)]">
        <div
          className="grid border-b border-[var(--cv-line)] bg-[var(--cv-panel)] text-xs font-medium text-[var(--cv-text-soft)]"
          style={{ gridTemplateColumns: `${columns.map(() => '1fr').join(' ')} 32px` }}
        >
          {columns.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => c.sortValue && toggleSort(c.key)}
              className={`flex items-center gap-1 px-3 py-2 text-left ${c.sortValue ? 'cursor-pointer hover:text-[var(--cv-text)]' : ''} ${c.className ?? ''}`}
            >
              {c.label}
              {sort.key === c.key && (sort.dir === 1 ? <ArrowUp size={11} /> : <ArrowDown size={11} />)}
            </button>
          ))}
          <span />
        </div>

        {filtered.length === 0 && (
          <p className="px-3 py-6 text-center text-sm text-[var(--cv-text-soft)]">{emptyLabel}</p>
        )}

        {filtered.map((row) => {
          const id = getId(row)
          const content = (
            <>
              {columns.map((c) => (
                <span key={c.key} className={`flex items-center px-3 py-2.5 text-[13px] text-[var(--cv-text)] ${c.className ?? ''}`}>
                  {c.render(row)}
                </span>
              ))}
              <span className="flex items-center justify-end px-2">
                {rowMenu && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal size={15} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {rowMenu(row).map((item, i) => (
                        <div key={item.label}>
                          {item.separator && i > 0 && <DropdownMenuSeparator />}
                          <DropdownMenuItem
                            variant={item.danger ? 'destructive' : 'default'}
                            onSelect={() => item.onSelect(row)}
                          >
                            {item.label}
                          </DropdownMenuItem>
                        </div>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </span>
            </>
          )
          return rowHref ? (
            <Link
              key={id}
              to={rowHref(row)}
              className="grid border-b border-[var(--cv-line)] last:border-b-0 hover:bg-[var(--cv-panel)]"
              style={{ gridTemplateColumns: `${columns.map(() => '1fr').join(' ')} 32px` }}
            >
              {content}
            </Link>
          ) : (
            <div
              key={id}
              className="grid border-b border-[var(--cv-line)] last:border-b-0 hover:bg-[var(--cv-panel)]"
              style={{ gridTemplateColumns: `${columns.map(() => '1fr').join(' ')} 32px` }}
            >
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}
