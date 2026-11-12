// Keeping the Word pane's chat history fresh (LB-415).
//
// The SDK's `<CopilotHistory>` reads the chat list once, with a react-query query, when it
// mounts. The pane mounts it once, when the pane opens, and the drawer is only slid in and
// out. That query is never refetched after that: the SDK's client turns off
// `refetchOnWindowFocus`, and the copilot does not ask the history to refetch when a chat is
// created (its `refetchCases` block method is only reached from a page's events, never from
// the chat). So a chat had in this pane never showed in the drawer until the pane was opened
// again.
//
// The SDK does not export the query's key. It is the platform's workflow-execute key, whose
// payload carries the case-list call's parameters, among them the agent and the chat source
// the pane passes to `<CopilotProvider>`. So the history's two queries (the list and the
// starred list) are the ones whose key holds a part with both of those parameters. The shape
// was read from @unifyapps/app-builder-sdk 0.9.0 and checked against 0.10.3 (CopilotHistory chunk, the case-list and
// starred-cases queries). The SDK has no public refetch for the history; if it adds one, use it
// and drop this match.

import type { QueryClient, QueryKey } from '@tanstack/react-query'

type CaseListPart = { inputs?: { parameters?: { aiAgentId?: unknown; chatSource?: unknown } } }

/** True for a copilot history query (case list or starred cases) of this agent and source. */
export function isCopilotHistoryQuery(queryKey: QueryKey, agentId: string, chatSource: string): boolean {
  return queryKey.some((part) => {
    if (!part || typeof part !== 'object') return false
    const parameters = (part as CaseListPart).inputs?.parameters
    return parameters?.aiAgentId === agentId && parameters?.chatSource === chatSource
  })
}

/** Marks the history's queries stale without fetching them, so the drawer's list, which mounts
 * again on open, reads them anew. Fetching here as well would start a read that the remount
 * cancels, and a second one after it. Returns how many queries it marked. */
export function refreshCopilotHistory(queryClient: QueryClient, agentId: string, chatSource: string) {
  const predicate = (query: { queryKey: QueryKey }) => isCopilotHistoryQuery(query.queryKey, agentId, chatSource)
  const marked = queryClient.getQueryCache().findAll({ predicate }).length
  if (marked === 0 && import.meta.env.DEV) {
    // the SDK's key no longer has the shape above: the drawer then reads the list again only
    // once it is older than the SDK's 30 seconds
    console.warn('[word history] no copilot history query matched; check the SDK key shape (LB-415)')
  }
  void queryClient.invalidateQueries({ predicate, refetchType: 'none' })
  return marked
}
