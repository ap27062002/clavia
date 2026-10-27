import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import type { Clause } from '@/clavia/data/playbooks'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { ArrowLeft, ChevronDown, GripVertical, History, Plus, Search, X } from 'lucide-react'
import { toast } from 'sonner'

const POSITION_STYLE: Record<'preferred' | 'fallback' | 'walkaway', string> = {
  preferred: 'border-[var(--success-border)] bg-[var(--success-subtle)]',
  fallback: 'border-[var(--warning-border)] bg-[var(--warning-subtle)]',
  walkaway: 'border-[var(--destructive-border)] bg-[var(--destructive-subtle)]',
}
const POSITION_LABEL = { preferred: 'Starting Position', fallback: 'Fallback', walkaway: 'Not acceptable' } as const

function EditableText({
  value,
  onSave,
  className,
}: {
  value: string
  onSave: (v: string) => void
  className?: string
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  if (!editing) {
    return (
      <p
        className={`cursor-text rounded-sm px-0.5 ${className ?? ''}`}
        onClick={() => {
          setDraft(value)
          setEditing(true)
        }}
      >
        {value}
      </p>
    )
  }
  return (
    <Textarea
      autoFocus
      rows={3}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        setEditing(false)
        onSave(draft)
      }}
      className="text-sm"
    />
  )
}

export default function PlaybookPage() {
  const { playbookId } = useParams()
  const playbook = usePlaybookStore((s) => s.playbooks.find((p) => p.id === playbookId))
  const updateClause = usePlaybookStore((s) => s.updateClause)
  const reorderClauses = usePlaybookStore((s) => s.reorderClauses)
  const [selected, setSelected] = useState<string | null>(playbook?.clauses[0]?.id ?? null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [versionsOpen, setVersionsOpen] = useState(false)
  const [foldedSections, setFoldedSections] = useState<Set<string>>(new Set())
  const [dragId, setDragId] = useState<string | null>(null)

  const clauses = playbook?.clauses ?? []

  const sections = useMemo(() => {
    const order: string[] = []
    const bySection = new Map<string, Clause[]>()
    for (const c of clauses) {
      if (!bySection.has(c.section)) {
        bySection.set(c.section, [])
        order.push(c.section)
      }
      bySection.get(c.section)!.push(c)
    }
    return order.map((name, i) => ({ name, number: i + 1, clauses: bySection.get(name)! }))
  }, [clauses])

  const matches = useMemo(() => {
    if (!query.trim()) return null
    const q = query.toLowerCase()
    return new Set(
      clauses.filter((c) => [c.topic, c.preferred, c.fallback, c.walkaway].join(' ').toLowerCase().includes(q)).map((c) => c.id),
    )
  }, [query, clauses])

  if (!playbook) return <Navigate to="/playbooks" replace />

  const clause = playbook.clauses.find((c) => c.id === selected)

  const toggleFold = (name: string) =>
    setFoldedSections((s) => {
      const next = new Set(s)
      next.has(name) ? next.delete(name) : next.add(name)
      return next
    })

  const onDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return
    const ids = playbook.clauses.map((c) => c.id)
    const from = ids.indexOf(dragId)
    const to = ids.indexOf(targetId)
    ids.splice(from, 1)
    ids.splice(to, 0, dragId)
    reorderClauses(playbook.id, ids)
    setDragId(null)
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--cv-line)] px-6 py-3">
        <div className="flex items-center gap-3">
          <Link to="/playbooks" className="text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
            <ArrowLeft size={16} />
          </Link>
          <span className="text-base font-medium text-[var(--cv-text)]">{playbook.name}</span>
          <span className="text-xs text-[var(--cv-text-soft)]">v{playbook.version}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setVersionsOpen(true)}>
            <History size={14} /> Versions
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast('Opening Edit with Chat…')}>
            Edit with Chat
          </Button>
          <Button size="sm" onClick={() => toast(`${playbook.name} published`)}>
            Publish
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-72 flex-none flex-col border-r border-[var(--cv-line)] bg-[var(--cv-panel)]">
          <div className="flex items-center gap-2 border-b border-[var(--cv-line)] px-3 py-2">
            {searchOpen ? (
              <>
                <Search size={14} className="flex-none text-[var(--cv-text-soft)]" />
                <Input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-7 flex-1 border-none bg-transparent px-0 shadow-none focus-visible:ring-0"
                  placeholder="Search clauses"
                />
                <span className="flex-none text-xs text-[var(--cv-text-soft)]">{matches ? matches.size : ''}</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setSearchOpen(false)
                  }}
                  className="flex-none text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]"
                >
                  <X size={14} />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 text-xs text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]"
              >
                <Search size={14} /> Search
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            {sections.map((sec) => {
              const folded = foldedSections.has(sec.name)
              return (
                <div key={sec.name} className="mb-1">
                  <button
                    type="button"
                    onClick={() => toggleFold(sec.name)}
                    className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase hover:bg-black/5"
                  >
                    <ChevronDown size={12} className={folded ? '-rotate-90' : ''} />
                    {sec.number}. {sec.name}
                  </button>
                  {!folded &&
                    sec.clauses.map((c, i) => {
                      const dim = matches && !matches.has(c.id)
                      return (
                        <div
                          key={c.id}
                          draggable
                          onDragStart={() => setDragId(c.id)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => onDrop(c.id)}
                          onClick={() => setSelected(c.id)}
                          className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 pl-6 text-[13px] ${
                            selected === c.id ? 'bg-[var(--cv-gold)]/15 font-medium text-[var(--cv-text)]' : 'text-[var(--cv-text)] hover:bg-black/5'
                          } ${dim ? 'opacity-35' : ''}`}
                        >
                          <GripVertical size={12} className="flex-none cursor-grab text-[var(--cv-text-soft)]" />
                          <span className="truncate">
                            {sec.number}.{i + 1} {c.topic}
                          </span>
                        </div>
                      )
                    })}
                </div>
              )
            })}
          </div>
        </aside>

        <div className="min-w-0 flex-1 overflow-y-auto p-6">
          {!clause ? (
            <p className="text-sm text-[var(--cv-text-soft)]">No clauses yet. Add one to get started.</p>
          ) : (
            <div className="mx-auto max-w-2xl">
              <h2 className="cv-serif mb-1 text-lg text-[var(--cv-text)]">{clause.topic}</h2>
              <p className="mb-4 text-sm text-[var(--cv-text-soft)]">{clause.covers}</p>

              {(['preferred', 'fallback', 'walkaway'] as const).map((pos) => (
                <div key={pos} className={`mb-3 rounded-lg border p-3 ${POSITION_STYLE[pos]}`}>
                  <div className="mb-1 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">
                    {POSITION_LABEL[pos]}
                  </div>
                  <EditableText
                    value={clause[pos]}
                    onSave={(v) => updateClause(playbook.id, clause.id, { [pos]: v })}
                    className="text-sm text-[var(--cv-text)]"
                  />
                </div>
              ))}

              <button
                type="button"
                className="flex items-center gap-1 text-sm text-[var(--cv-gold)] underline"
                onClick={() => toast('Fallback added')}
              >
                <Plus size={13} /> Add Fallback
              </button>
              <div className="mt-6 border-t border-[var(--cv-line)] pt-4">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm text-[var(--cv-gold)] underline"
                  onClick={() => toast('New clause added')}
                >
                  <Plus size={13} /> Add Clause
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Sheet open={versionsOpen} onOpenChange={setVersionsOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Versions</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-2 px-4">
            {Array.from({ length: playbook.version }, (_, i) => playbook.version - i).map((v) => (
              <div key={v} className="flex items-center justify-between rounded-md border border-[var(--cv-line)] px-3 py-2 text-sm">
                <span>
                  v{v} {v === playbook.version && <span className="text-[var(--cv-text-soft)]">(current)</span>}
                </span>
                {v !== playbook.version && (
                  <Button variant="outline" size="sm" onClick={() => toast(`Restored v${v}`)}>
                    Restore
                  </Button>
                )}
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
