// The comments on one playbook (LB-267), as ChargePoint UAT's artifact comments behave
// (dec.2026-11-02.playbook-comments-follow-chargepoint): anyone who can see the playbook
// comments, anyone resolves and reopens (LB-498), only the author edits or deletes, threads
// carry to later versions, no mentions.
//
// A thread is a `legal_comment` row with `playbookId` (and `playbookClauseId` when it is on
// one clause) — dec.2026-11-02.playbook-comments-are-legal-comments. Every read and write
// goes through ONE automation, Legal Playbook | Comments, which reads the playbook as the
// signed-in person first and answers "not found" to anyone who is not its owner and not in
// its live audience. The browser sends no filter and no version: the server sets both.
import { useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  getExecuteWorkflowNodeQueryKey,
  useExecuteWorkflowNode,
  useExecuteWorkflowNodeMutation,
} from '@unifyapps/app-builder-sdk/hooks/workflow'

import { extractPage } from './bindings'
import { failureMessage, internals, unwrap, WORKFLOW_FAILED, type CallableBinding } from './callable'
import { LEGAL_PLAYBOOK_COMMENTS } from './callables'
import { adaptComment, type CommentRow, type LegalCommentRow } from './intakeRecords'

/**
 * Legal Playbook | Comments (6ae85901f6f76639f80ab5ec), through its data source on the app's
 * global page. Set to `null` to switch comments off: the panel then says they are not
 * available and no query is made.
 */
export const PLAYBOOK_COMMENTS: CallableBinding | null = LEGAL_PLAYBOOK_COMMENTS

/** How often an open panel reads the list again, as the chat's comments do. */
export const PLAYBOOK_COMMENTS_POLL_MS = 30_000

export type PlaybookCommentOp = 'list' | 'add' | 'reply' | 'edit' | 'edit_reply' | 'delete' | 'delete_reply' | 'resolve' | 'reopen'

export interface PlaybookCommentParams {
  op: PlaybookCommentOp
  playbook_id: string
  comment_id?: string
  reply_id?: string
  clause_id?: string
  quote?: string
  text?: string
}

/** A thread as the panel draws it: the intake card's shape, plus the clause it is pinned to. */
export interface PlaybookComment extends CommentRow {
  /** the OBJ_lb_playbook_clause record id, when the thread is on one clause */
  clause_id?: string
}

export interface PlaybookComments {
  threads: PlaybookComment[]
  /** the playbook's version now, as the server read it: a thread left on another says so */
  currentVersion?: number
  isOwner: boolean
}

const call = (binding: CallableBinding, parameters: PlaybookCommentParams) => ({
  context: binding.context,
  id: binding.id,
  inputs: { ...binding.storedInputs, parameters: { __internals__: internals(), ...parameters } },
  options: {},
})

const listRequest = (binding: CallableBinding, playbookId: string) => call(binding, { op: 'list', playbook_id: playbookId })

/** A stored record comes back either flat or as `{ id, properties }`; read both. */
function flatten(raw: unknown): (LegalCommentRow & { playbookClauseId?: string }) | null {
  const r = raw as { id?: unknown; properties?: Record<string, unknown> } & Record<string, unknown>
  if (!r || typeof r.id !== 'string') return null
  return (r.properties ? { ...r.properties, id: r.id } : r) as LegalCommentRow & { playbookClauseId?: string }
}

/** The answer to `list`, newest first as the server sorts it. */
export function playbookCommentsOf(answer: unknown): PlaybookComments {
  const out = (answer as { response?: { rows?: unknown; current_version?: unknown; is_owner?: unknown } } | undefined)?.response
  const raw = Array.isArray(out?.rows) ? extractPage<unknown>(out.rows).records : []
  const threads = raw.flatMap((r) => {
    const row = flatten(r)
    if (!row || row.removed === true) return []
    return [{ ...adaptComment(row), clause_id: row.playbookClauseId?.trim() || undefined }]
  })
  return {
    threads,
    currentVersion: typeof out?.current_version === 'number' ? out.current_version : undefined,
    isOwner: out?.is_owner === true,
  }
}

export interface PlaybookCommentsRead extends PlaybookComments {
  /** false until the data source exists */
  available: boolean
  loading: boolean
  error: unknown
}

const UNAVAILABLE: PlaybookCommentsRead = { available: false, threads: [], isOwner: false, loading: false, error: undefined }

const NO_THREADS: PlaybookComments = { threads: [], isOwner: false }

/** The panel's words for a read that answered without `success: true` and gave no reason. */
export const COMMENTS_NOT_READ = 'These comments could not be read.'

/**
 * What the panel may show after the newest read (LB-341,
 * obj-lb-playbook.r.the-comments-panel-says-a-read-failed). Threads are shown only while the
 * newest read answered `success: true`. The query keeps its last data when a later read fails,
 * so that data is dropped here: a failed read leaves the error, never old threads with live
 * buttons. An answer with no status is not taken as success.
 */
export function playbookCommentsRead(data: unknown, error: unknown): PlaybookComments & { error: unknown } {
  if (error) return { ...NO_THREADS, error }
  if (data === undefined) return { ...NO_THREADS, error: undefined }
  const out = (data as { response?: { success?: unknown; message?: unknown } } | null)?.response
  if (out?.success !== true) {
    const reason = out?.success === false && typeof out.message === 'string' && out.message.trim() ? out.message : COMMENTS_NOT_READ
    return { ...NO_THREADS, error: new Error(reason) }
  }
  return { ...playbookCommentsOf(data), error: undefined }
}

/**
 * The reason the panel gives after "The comments could not be loaded:"
 * (obj-lb-playbook.r.the-comments-panel-says-a-read-failed). An automation that stops reaches
 * the browser as the platform's own wrapper sentence, "Workflow execution failed", which says
 * nothing to a lawyer; the panel says to try again instead (found on QA, 17 Nov, LB-913).
 */
export function commentsReadReason(error: unknown): string {
  const reason = failureMessage(error, 'try again in a moment.')
  return reason === WORKFLOW_FAILED ? 'try again in a moment.' : reason
}

/**
 * The outcome of one write. `unwrap`, which every call of the app shares, throws only on
 * `success === false`; here an answer with no `success: true` is not taken as success either
 * (LB-341), so a draft keeps its words and Delete never says Thread deleted.
 */
export function playbookCommentAnswer(answer: unknown, fallback: string): void {
  const result = unwrap(answer, fallback)
  if (result.success !== true) throw new Error(fallback)
}

/** One playbook's threads, read while the canvas is open and every 30s after. */
function useLivePlaybookComments(playbookId: string | undefined): PlaybookCommentsRead {
  const binding = PLAYBOOK_COMMENTS!
  // ONE object per playbook: a request built fresh each render is a new query key each render
  const request = useMemo(() => listRequest(binding, playbookId ?? ''), [binding, playbookId])
  const { data, isLoading, error } = useExecuteWorkflowNode(request, {
    query: { enabled: !!playbookId, refetchInterval: PLAYBOOK_COMMENTS_POLL_MS },
  })
  const read = useMemo(() => playbookCommentsRead(data, error), [data, error])
  return { available: true, ...read, loading: isLoading }
}

/** Until the data source exists there is nothing to read, and no query is made at all. */
const useNoPlaybookComments = (_playbookId: string | undefined): PlaybookCommentsRead => UNAVAILABLE

/** Chosen once, when the module loads, so every render calls the same hooks. */
export const usePlaybookComments: (playbookId: string | undefined) => PlaybookCommentsRead = PLAYBOOK_COMMENTS ? useLivePlaybookComments : useNoPlaybookComments

/** Every write; each reads the list again once the server has it. */
export function usePlaybookCommentActions(playbookId: string | undefined) {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useMemo(() => {
    const binding = PLAYBOOK_COMMENTS
    const run = async (p: Omit<PlaybookCommentParams, 'playbook_id'>, fallback: string) => {
      if (!binding || !playbookId) throw new Error('Comments are not available yet.')
      const answer = await mutateAsync({ data: call(binding, { ...p, playbook_id: playbookId }) })
      playbookCommentAnswer(answer, fallback)
      await queryClient.invalidateQueries({ queryKey: getExecuteWorkflowNodeQueryKey(listRequest(binding, playbookId)) })
    }
    return {
      add: (text: string, clause?: { id: string; quote?: string }) =>
        run({ op: 'add', text, clause_id: clause?.id, quote: clause?.quote }, 'The comment was not saved.'),
      reply: (commentId: string, text: string) => run({ op: 'reply', comment_id: commentId, text }, 'The reply was not saved.'),
      edit: (commentId: string, text: string) => run({ op: 'edit', comment_id: commentId, text }, 'The comment was not changed.'),
      editReply: (commentId: string, replyId: string, text: string) =>
        run({ op: 'edit_reply', comment_id: commentId, reply_id: replyId, text }, 'The reply was not changed.'),
      remove: (commentId: string) => run({ op: 'delete', comment_id: commentId }, 'The comment was not deleted.'),
      removeReply: (commentId: string, replyId: string) =>
        run({ op: 'delete_reply', comment_id: commentId, reply_id: replyId }, 'The reply was not deleted.'),
      resolve: (commentId: string) => run({ op: 'resolve', comment_id: commentId }, 'The thread was not resolved.'),
      reopen: (commentId: string) => run({ op: 'reopen', comment_id: commentId }, 'The thread was not reopened.'),
    }
  }, [playbookId, mutateAsync, queryClient])
}

/** The Open / Resolved / Mine filters ChargePoint's panel has, Open first. */
export type PlaybookCommentFilter = 'open' | 'resolved' | 'mine'

export function filterThreads(threads: PlaybookComment[], filter: PlaybookCommentFilter, me: string | undefined): PlaybookComment[] {
  if (filter === 'mine') return threads.filter((t) => !!me && t.who_user_id === me)
  if (filter === 'resolved') return threads.filter((t) => t.status === 'resolved')
  return threads.filter((t) => t.status !== 'resolved')
}

/**
 * Has the spot this thread was left on changed? ChargePoint keeps such a thread and marks it.
 * A thread on a clause that is no longer on the playbook, or whose quoted words its clause no
 * longer holds, has moved.
 */
export function spotChanged(thread: PlaybookComment, clauseText: Map<string, string>): boolean {
  if (!thread.clause_id) return false
  const now = clauseText.get(thread.clause_id)
  if (now == null) return true
  return !!thread.quote && !now.includes(thread.quote)
}
