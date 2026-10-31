import { useMemo, useState } from 'react'

import { Skeleton } from '@/components/ui/skeleton'

import { filterPlaybooks } from '../logic/filterPlaybooks'
import type { PlaybookSummary } from '../types'
import Placeholder from './Placeholder'
import PlaybookRow from './PlaybookRow'
import SearchBox from './SearchBox'

/** The searchable list of playbooks, used on the first screen and in the switch sheet. */
export function PlaybookPicker({
  playbooks,
  currentPlaybookId,
  onRun,
  onOpen,
  onRerun,
}: {
  playbooks: PlaybookSummary[]
  currentPlaybookId?: string
  onRun?: (playbookId: string) => void
  onOpen?: (playbookId: string) => void
  onRerun?: () => void
}) {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => filterPlaybooks(playbooks, query), [playbooks, query])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 px-4 pb-2">
        <SearchBox label="Search playbooks" onChange={setQuery} placeholder="Search playbooks" value={query} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4">
        {visible.length === 0 ? (
          <Placeholder
            action={{ label: 'Clear search', press: () => { setQuery('') } }}
            description="No playbook name matches this search."
            title="No matching playbooks"
          />
        ) : (
          <div className="divide-y divide-[var(--cv-line-soft)]">
            {visible.map((playbook) => (
              <PlaybookRow
                isCurrent={playbook.id === currentPlaybookId}
                key={playbook.id}
                onOpen={onOpen}
                onRerun={onRerun}
                onRun={onRun}
                playbook={playbook}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** The first screen: every published playbook, with loading, error and empty states. */
export default function LibraryList({
  playbooks,
  isLoading,
  loadError,
  onReload,
  onRun,
  onOpen,
  canRun,
}: {
  playbooks: PlaybookSummary[]
  isLoading: boolean
  loadError?: string
  onReload: () => void
  onRun?: (playbookId: string) => void
  onOpen: (playbookId: string) => void
  canRun: boolean
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex shrink-0 items-center gap-2 px-4 pt-4 pb-3">
        <h2 className="text-[15px] font-medium text-[var(--cv-text)]">Playbooks</h2>
        {playbooks.length > 0 ? (
          <span className="rounded-md bg-[var(--cv-bg-sunk)] px-1.5 text-xs text-[var(--cv-text-soft)] tabular-nums">
            {playbooks.length}
          </span>
        ) : null}
      </div>

      {!canRun && playbooks.length > 0 ? (
        <p className="mx-4 mb-2 rounded-lg bg-[var(--cv-bg-sunk)] px-3 py-2 text-xs text-[var(--cv-text-soft)]">
          Open this pane inside Word to run a playbook on your document. You can still read each playbook here.
        </p>
      ) : null}

      {isLoading ? (
        <div aria-busy aria-label="Loading playbooks" className="flex flex-col gap-3 px-4 pt-2">
          {[0, 1, 2, 3].map((index) => (
            <div className="flex items-center gap-3" key={index}>
              <Skeleton className="h-7 w-[22px]" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
              </div>
              <Skeleton className="h-7 w-14" />
            </div>
          ))}
        </div>
      ) : loadError ? (
        <Placeholder
          action={{ label: 'Try again', press: onReload }}
          description={loadError}
          title="Playbooks could not be loaded"
          tone="error"
        />
      ) : playbooks.length === 0 ? (
        <Placeholder
          description="No playbook is published on this workspace yet. Publish one from Playbooks, then come back."
          title="No playbooks yet"
        />
      ) : (
        <PlaybookPicker onOpen={onOpen} onRun={onRun} playbooks={playbooks} />
      )}
    </div>
  )
}
