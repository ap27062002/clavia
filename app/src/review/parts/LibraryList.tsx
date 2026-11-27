import { useMemo, useState } from 'react'

import { Skeleton } from '@/components/ui/skeleton'
import { useHostKind } from '@/documentHost/context'

import { filterPlaybooks } from '../logic/filterPlaybooks'
import { inHost } from '../logic/hostWords'
import type { PlaybookSummary } from '../types'
import Placeholder from './Placeholder'
import PlaybookRow from './PlaybookRow'
import SearchBox from './SearchBox'

/** No playbook matched the search (www PlaybooksEmptyState). */
function NoMatch({ onClear }: { onClear: () => void }) {
  return (
    <Placeholder
      action={{ label: 'Clear search', press: onClear }}
      description="Try other words. Search covers playbook names and descriptions."
      title="No playbooks match your search"
    />
  )
}

/** The searchable list of playbooks in the "Run a playbook" sheet (www PlaybookSheet's body). */
export function PlaybookPicker({
  playbooks,
  currentPlaybookId,
  onRun,
  onOpen,
  onRerun,
  runOffWhy,
}: {
  playbooks: PlaybookSummary[]
  currentPlaybookId?: string
  onRun?: (playbookId: string) => void
  onOpen?: (playbookId: string) => void
  onRerun?: () => void
  /** Why Run and Re-run are off: a run is going in this pane (B4.1). */
  runOffWhy?: string
}) {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => filterPlaybooks(playbooks, query), [playbooks, query])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="word-rv-sheet-search">
        <SearchBox label="Search playbook" onChange={setQuery} placeholder="Search" value={query} />
      </div>
      <div className="word-rv-sheet-list">
        {visible.length === 0 ? (
          <NoMatch onClear={() => { setQuery('') }} />
        ) : (
          visible.map((playbook) => (
            <PlaybookRow
              isCurrent={playbook.id === currentPlaybookId}
              key={playbook.id}
              onOpen={onOpen}
              onRerun={onRerun}
              onRun={onRun}
              playbook={playbook}
              runOffWhy={runOffWhy}
            />
          ))
        )}
      </div>
    </div>
  )
}

/**
 * The first screen: every published playbook, with loading, error and empty states — www's
 * PlaybooksPane, its head (PlaybooksPanelHead) holding the title, the count and the search.
 */
export default function LibraryList({
  playbooks,
  isLoading,
  loadError,
  onReload,
  onRun,
  onOpen,
  canRun,
  cannotRunWhy,
}: {
  playbooks: PlaybookSummary[]
  isLoading: boolean
  loadError?: string
  onReload: () => void
  onRun?: (playbookId: string) => void
  onOpen: (playbookId: string) => void
  canRun: boolean
  /** the line shown when a run cannot start; Word's own line when absent */
  cannotRunWhy?: string
}) {
  const kind = useHostKind()
  const [query, setQuery] = useState('')
  const visible = useMemo(() => filterPlaybooks(playbooks, query), [playbooks, query])
  const hasPlaybooks = !isLoading && !loadError && playbooks.length > 0

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="word-rv-library-head">
        <div className="word-rv-library-title">
          <h2>Playbooks</h2>
          {playbooks.length > 0 ? <span className="word-rv-count-pill">{playbooks.length}</span> : null}
        </div>
        {hasPlaybooks ? (
          <SearchBox clearable label="Search playbook" onChange={setQuery} placeholder="Search" value={query} />
        ) : null}
      </div>

      {!canRun && playbooks.length > 0 ? (
        <p className="word-rv-note">
          {cannotRunWhy ?? inHost('Open this pane inside Word to run a playbook on your document.', kind)} You can still read each playbook here.
        </p>
      ) : null}

      {isLoading ? (
        <div aria-busy aria-label="Loading playbooks" className="flex flex-col gap-3 px-4 pt-2">
          {[0, 1, 2, 3].map((index) => (
            <div className="flex items-center gap-3" key={index}>
              <Skeleton className="h-8 w-[26px]" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3.5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
              </div>
              <Skeleton className="h-[30px] w-[88px]" />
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
          description="Published playbooks will appear here. Ask an admin to add one."
          title="No playbooks yet"
        />
      ) : (
        <div className="word-rv-library-list">
          {visible.length === 0 ? (
            <NoMatch onClear={() => { setQuery('') }} />
          ) : (
            visible.map((playbook) => (
              <PlaybookRow
                key={playbook.id}
                onOpen={onOpen}
                onRun={onRun}
                playbook={playbook}
                runOffWhy={canRun ? undefined : cannotRunWhy}
                variant="library"
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}
