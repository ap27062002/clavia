import { useNavigate } from 'react-router-dom'
import type { Position, ReviewClause } from '@/clavia/data/review'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'

const ORDER: Position[] = ['walkaway', 'fallback', 'preferred']
const BAR_STYLE: Record<Position, string> = {
  walkaway: 'bg-[var(--destructive)]',
  fallback: 'bg-[var(--warning)]',
  preferred: 'bg-[var(--success)]',
}
const LABEL: Record<Position, string> = { walkaway: 'Not acceptable', fallback: 'Fallback', preferred: 'Starting Position' }

export default function PlaybookReadingPane({
  clauses,
  playbookId,
  onApply,
}: {
  clauses: ReviewClause[]
  playbookId: string
  onApply: (clause: ReviewClause, mode: 'tracked' | 'clean' | 'comment') => void
}) {
  const navigate = useNavigate()
  const sorted = [...clauses].sort((a, b) => ORDER.indexOf(a.position) - ORDER.indexOf(b.position))

  return (
    <div className="flex flex-col gap-4 p-4">
      {sorted.map((c) => (
        <div key={c.clauseId} className="rounded-lg border border-[var(--cv-line)] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h4 className="text-sm font-medium text-[var(--cv-text)]">{c.topic}</h4>
            <button
              type="button"
              className="text-xs text-[var(--cv-gold)] underline"
              onClick={() => navigate(`/playbooks/${playbookId}`)}
            >
              View playbook clause
            </button>
          </div>

          {/* three-position bar */}
          <div className="mb-2 flex h-1.5 overflow-hidden rounded-full bg-[var(--cv-line)]">
            {ORDER.map((p) => (
              <div
                key={p}
                className={`h-full flex-1 ${p === c.position ? BAR_STYLE[p] : 'opacity-20 ' + BAR_STYLE[p]}`}
              />
            ))}
          </div>
          <div className="mb-2 text-xs font-medium text-[var(--cv-text-soft)]">{LABEL[c.position]}</div>

          <p className="mb-1 text-sm text-[var(--cv-text)]">{c.ask}</p>
          <p className="mb-2 text-xs text-[var(--cv-text-soft)]">
            {c.reasoning} <span className="text-[var(--cv-gold)]">[{c.citation}]</span>
          </p>
          {c.benchmark && <p className="mb-2 text-xs text-[var(--cv-text-soft)] italic">{c.benchmark}</p>}
          <p className="mb-3 rounded-md bg-[var(--cv-panel)] p-2 text-sm text-[var(--cv-text)]">{c.comment}</p>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="outline">
                Apply <ChevronDown size={12} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => onApply(c, 'tracked')}>As tracked change</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onApply(c, 'clean')}>As clean redraft</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onApply(c, 'comment')}>With a comment</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ))}
    </div>
  )
}
