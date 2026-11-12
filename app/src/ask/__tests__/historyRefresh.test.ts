// LB-415: opening the Word pane's chat history must read the list again, so the chat just had
// shows. The SDK's history keeps its list in a react-query query that nothing refetches, so the
// pane invalidates it on open. These tests hold the query to the key shape the SDK builds.
import { QueryClient, QueryObserver } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'

import { isCopilotHistoryQuery, refreshCopilotHistory } from '@/ask/historyRefresh'

const AGENT = 'agent-1'
const SOURCE = 'EXTENSION'

/** The key the SDK's case-list query uses: the workflow-execute key with the call's payload.
 * Copied from @unifyapps/app-builder-sdk (CopilotHistory chunk), checked against 0.10.3; re-check on an SDK upgrade. */
const caseListKey = (aiAgentId: string, chatSource: string, isBookmarked = false) => [
  '/api/workflow/execute/node',
  {
    context: { appName: 'callables', resourceName: 'callables_call_automation' },
    inputs: {
      automationId: 'fetch-case-list',
      parameters: {
        copilotType: 'AI_AGENT',
        page: { offset: 0, limit: 30 },
        isArchived: false,
        isBookmarked,
        aiAgentId,
        chatSource,
      },
      synchronous: true,
    },
  },
]

describe('isCopilotHistoryQuery', () => {
  it('matches the case list and the starred list of this agent and source', () => {
    expect(isCopilotHistoryQuery(caseListKey(AGENT, SOURCE), AGENT, SOURCE)).toBe(true)
    expect(isCopilotHistoryQuery(caseListKey(AGENT, SOURCE, true), AGENT, SOURCE)).toBe(true)
  })

  it('leaves another agent, another source and unrelated queries alone', () => {
    expect(isCopilotHistoryQuery(caseListKey('agent-2', SOURCE), AGENT, SOURCE)).toBe(false)
    expect(isCopilotHistoryQuery(caseListKey(AGENT, 'WEB'), AGENT, SOURCE)).toBe(false)
    expect(isCopilotHistoryQuery(['chatCase', AGENT], AGENT, SOURCE)).toBe(false)
    expect(isCopilotHistoryQuery(['x', null, 3, { inputs: null }], AGENT, SOURCE)).toBe(false)
  })
})

describe('refreshCopilotHistory', () => {
  it('reads the history again even while the old list is still fresh', async () => {
    // the SDK client's own default: a list read 30 seconds ago is not read again on its own
    const client = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: false } } })
    let reads = 0
    const history = caseListKey(AGENT, SOURCE)
    const other = caseListKey('agent-2', SOURCE)
    await client.fetchQuery({ queryKey: history, queryFn: () => ++reads })
    await client.fetchQuery({ queryKey: other, queryFn: () => 'other' })

    // what the stale bug looked like: asking again returns the old list, nothing is read
    await client.fetchQuery({ queryKey: history, queryFn: () => ++reads })
    expect(reads).toBe(1)

    // marks only this agent's list, and starts no read of its own: the remount on open does that
    expect(refreshCopilotHistory(client, AGENT, SOURCE)).toBe(1)
    expect(reads).toBe(1)
    expect(client.getQueryState(history)?.isInvalidated).toBe(true)
    expect(client.getQueryState(other)?.isInvalidated).toBe(false)

    // the drawer's list mounts again on open and, now that it is stale, is read again
    await client.fetchQuery({ queryKey: history, queryFn: () => ++reads })
    expect(reads).toBe(2)
  })

  it('starts no read while the list is on screen, so the remount is the one read', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: false } } })
    let reads = 0
    const history = caseListKey(AGENT, SOURCE)
    // the observer stands for the drawer's mounted list
    const observer = new QueryObserver(client, { queryKey: history, queryFn: () => ++reads })
    const unsubscribe = observer.subscribe(() => {})
    await vi.waitFor(() => expect(reads).toBe(1))

    refreshCopilotHistory(client, AGENT, SOURCE)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(reads).toBe(1)
    unsubscribe()
  })

  it('marks nothing for a key it does not know', () => {
    const client = new QueryClient()
    client.setQueryData(['chatCase', AGENT], 'x')
    expect(refreshCopilotHistory(client, AGENT, SOURCE)).toBe(0)
  })
})
