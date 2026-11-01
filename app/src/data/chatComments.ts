// The comments on one chat: the enterprise chat's Comments panel (`www` blocks `ChatComments`).
// Comments live in the platform's own comments app, on the chat's `service_hub_case`; this app
// keeps nothing of its own. A code app may not call that app directly ("forbidden datasource"),
// so every call goes through the automation `LB | chat.comments` (6ae5f8112d67f044db3938c9),
// which reads the chat as the signed-in person first: no VIEW, no comments; no COMMENT, no add;
// and only a comment's writer may delete it.
//
// Book: prd/decisions/dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.md (a Commenter
// reads the chat and comments on it; they do not write to the assistant).
import { useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  getExecuteWorkflowNodeQueryKey,
  useExecuteWorkflowNode,
  useExecuteWorkflowNodeMutation,
} from '@unifyapps/app-builder-sdk/hooks/workflow'

import { CHAT_COMMENTS } from './callables'
import { internals } from './callable'

/** How often an open panel reads the list again: the enterprise chat's poll behind its socket. */
export const COMMENTS_POLL_MS = 30_000

export interface ChatComment {
  id: string
  content: string
  ownerUserId?: string
  createdTime?: number
  replyCount: number
}

type CommentsParams = { op: 'find' | 'add' | 'delete'; case_id: string; content?: string; user_id?: number; comment_id?: string }

const commentsCall = (parameters: CommentsParams) => ({
  context: CHAT_COMMENTS.context,
  id: CHAT_COMMENTS.id,
  inputs: { ...CHAT_COMMENTS.storedInputs, parameters: { __internals__: internals(), ...parameters } },
  options: {},
})

/** The read of one chat's comments (the automation reads the whole root list in one page). */
export const findCommentsRequest = (caseId: string) => commentsCall({ op: 'find', case_id: caseId })

/** One new comment, written as the signed-in person. */
export const addCommentRequest = (caseId: string, userId: string, content: string) =>
  commentsCall({ op: 'add', case_id: caseId, content, user_id: Number(userId) })

/** Deleting one comment of the reader's own. */
export const deleteCommentRequest = (caseId: string, commentId: string) =>
  commentsCall({ op: 'delete', case_id: caseId, comment_id: commentId })

/** The comments in the answer, oldest first, as the panel shows them. */
export function commentsOf(answer: unknown): ChatComment[] {
  const rows = (answer as { response?: { comments?: unknown } } | undefined)?.response?.comments
  if (!Array.isArray(rows)) return []
  return rows
    .flatMap((r) => {
      const c = r as { id?: unknown; content?: unknown; ownerUserId?: unknown; createdTime?: unknown; replyCount?: unknown }
      if (typeof c.id !== 'string') return []
      return [
        {
          id: c.id,
          content: typeof c.content === 'string' ? c.content : '',
          ownerUserId: typeof c.ownerUserId === 'number' || typeof c.ownerUserId === 'string' ? String(c.ownerUserId) : undefined,
          createdTime: typeof c.createdTime === 'number' ? c.createdTime : undefined,
          replyCount: typeof c.replyCount === 'number' ? c.replyCount : 0,
        },
      ]
    })
    .sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
}

/** One chat's comments, read while the panel is open and every 30 seconds after. */
export function useChatComments(caseId: string | undefined, open: boolean) {
  const request = useMemo(() => findCommentsRequest(caseId ?? ''), [caseId])
  const { data, isLoading, error } = useExecuteWorkflowNode(request, {
    query: { enabled: !!caseId && open, refetchInterval: COMMENTS_POLL_MS },
  })
  return { comments: useMemo(() => commentsOf(data), [data]), loading: isLoading, error }
}

/** Add and delete; each reads the list again once the platform has it. */
export function useChatCommentActions(caseId: string | undefined) {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useMemo(() => {
    const reread = () => queryClient.invalidateQueries({ queryKey: getExecuteWorkflowNodeQueryKey(findCommentsRequest(caseId ?? '')) })
    return {
      add: async (userId: string, content: string) => {
        if (!caseId) return
        await mutateAsync({ data: addCommentRequest(caseId, userId, content) })
        await reread()
      },
      remove: async (commentId: string) => {
        if (!caseId) return
        await mutateAsync({ data: deleteCommentRequest(caseId, commentId) })
        await reread()
      },
    }
  }, [caseId, mutateAsync, queryClient])
}
