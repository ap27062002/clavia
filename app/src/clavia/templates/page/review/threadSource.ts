// Area D — where the Comments pane and button get their threads and send their changes: the in-memory store for a
// template only the store holds (api/review.ts, as before), or Legal Template | Comments for one the server read
// (LB-1548, api/reviewServer.ts). The pane draws both the same way; only who may and the calls differ.
import { useEffect, useMemo, useRef } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { personName, useTemplateStore } from '@/clavia/data/templateStore'
import type { TemplateCommentThread } from '@/clavia/data/templates'
import { isTemplateError } from '@/clavia/templates/api/_shared'
import { pageIdOfDoc } from '@/clavia/templates/api/editorDoc'
import {
  addComment,
  deleteCommentThread,
  mayDeleteThread,
  mayReadThreads,
  mayResolveThread,
  reopenComment,
  replyToComment,
  resolveComment,
  undoDeleteThread,
  undoStateChange,
} from '@/clavia/templates/api/review'
import {
  addThread,
  deleteThread,
  listThreads,
  replyToThread,
  setThreadState,
  threadsOfAnswer,
  undoDeleteThread as undoServerDelete,
  undoThreadState,
  type CommentsListAnswer,
} from '@/clavia/templates/api/reviewServer'
import { usePage } from '@/clavia/templates/page/context'
import { serverMayOnThread } from '@/clavia/templates/page/pageRead'
import { useSignedInUser } from '@/data/signedInUser'
import { TEMPLATE_READS, templateRetry } from '@/data/templateCall'

type Quote = TemplateCommentThread['quote']

/** What a resolve or a reopen did, and its Undo when it changed the thread. */
export interface StateDone {
  changed: boolean
  undo?: () => Promise<void>
}

export interface ThreadSource {
  /** the person sees the threads (who sees the draft) */
  reads: boolean
  /** the threads, in no order yet */
  threads: TemplateCommentThread[]
  /** the server's threads are being read for the first time */
  loading: boolean
  /** the read failed: its words, and Try again */
  failed?: { why: string; retry: () => void }
  /** who is signed in (their threads say "You") */
  me: string
  nameOf: (id: string) => string
  mayResolve: (c: TemplateCommentThread) => boolean
  mayDelete: (c: TemplateCommentThread) => boolean
  /** answers the new thread's id */
  add: (text: string, quote: Quote, clientId: string) => Promise<string>
  /** answers whether the thread had changed a moment before (it was resolved, and the reply still joined it) */
  reply: (c: TemplateCommentThread, text: string, clientId: string) => Promise<{ changed: boolean }>
  setStatus: (c: TemplateCommentThread, to: 'open' | 'resolved') => Promise<StateDone>
  /** answers its Undo */
  remove: (c: TemplateCommentThread) => Promise<() => Promise<void>>
}

/** The in-memory store's threads, as before LB-1548. */
export function useStoreThreads(): ThreadSource {
  const { t, viewer } = usePage()
  const all = useTemplateStore((s) => s.comments)
  const people = useTemplateStore((s) => s.people)
  const me = useTemplateStore((s) => s.me)
  const reads = mayReadThreads(t, viewer)
  const threads = useMemo(() => (reads ? all.filter((c) => c.templateId === t.id) : []), [all, t.id, reads])
  return {
    reads,
    threads,
    loading: false,
    me,
    nameOf: (id) => personName({ people }, id),
    mayResolve: (c) => mayResolveThread(t, c.authorId, viewer),
    mayDelete: (c) => mayDeleteThread(t, c.authorId, viewer),
    add: async (text, quote, clientId) => (await addComment(t.id, text, quote, clientId)).id,
    reply: (c, text, clientId) => replyToComment(c.id, text, clientId),
    setStatus: async (c, to) => {
      const ch = to === 'resolved' ? await resolveComment(c.id) : await reopenComment(c.id)
      return { changed: ch.changed, ...(ch.changed ? { undo: () => undoStateChange(c.id, c.status, ch) } : {}) }
    },
    remove: async (c) => {
      await deleteCommentThread(c.id)
      return () => undoDeleteThread(c.id)
    },
  }
}

/** The query key of a template's threads on the server (every Templates write reads it again). */
export const threadsKey = (templateId: string) => [TEMPLATE_READS, 'comments', templateId] as const

/**
 * A server template's threads: Legal Template | Comments list, read only by who sees the draft. Who may resolve,
 * reopen and delete is the server's rights and the thread's author; who may comment is the page's `can('comment')`.
 * The pane (`readOnOpen`) re-reads them each time it opens (legal-template-comment.reply.r.what-the-open-pane-shows-of-others).
 */
export function useServerThreads({ readOnOpen = false }: { readOnOpen?: boolean } = {}): ThreadSource {
  const { t, serverRead, can, commentsOpen } = usePage()
  const rights = serverRead?.rights
  const reads = !!rights?.seeDraft
  const signedIn = useSignedInUser()
  const me = signedIn.userId ?? ''
  const queryClient = useQueryClient()
  const key = threadsKey(t.id)
  const q = useQuery({
    queryKey: key,
    queryFn: ({ signal, meta }) => listThreads(t.id, { signal, meta }),
    enabled: reads,
    retry: templateRetry,
  })
  const { refetch } = q
  // each time the pane opens, not on the page's first read
  const wasOpen = useRef(commentsOpen)
  useEffect(() => {
    if (readOnOpen && commentsOpen && !wasOpen.current && reads) void refetch()
    wasOpen.current = commentsOpen
  }, [readOnOpen, commentsOpen, reads, refetch])
  // the doc's block ids are turned into the page's, which the wording's read sets (t.blocks)
  const blocks = t.blocks
  const { threads, names } = useMemo(() => {
    void blocks
    return threadsOfAnswer(reads ? q.data : undefined, t.id, (d) => pageIdOfDoc(t.id, d))
  }, [q.data, t.id, blocks, reads])
  /** a write the server took, shown at once in the cached list; the re-read that follows brings the server's own */
  const patch = (fn: (threads: NonNullable<CommentsListAnswer['threads']>) => NonNullable<CommentsListAnswer['threads']>) =>
    queryClient.setQueryData<CommentsListAnswer>(key, (a) => (a ? { ...a, threads: fn(a.threads ?? []) } : a))
  return {
    reads,
    threads,
    loading: reads && q.isPending,
    ...(reads && q.isError && !q.data
      ? { failed: { why: isTemplateError(q.error) ? q.error.message : 'The comments did not load. Try again.', retry: () => void refetch() } }
      : {}),
    me,
    nameOf: (id) => names[id] ?? (id && id === me && signedIn.name ? signedIn.name : 'Someone'),
    mayResolve: (c) => serverMayOnThread(can('comment-resolve'), rights, c.authorId, me),
    mayDelete: (c) => serverMayOnThread(can('comment-delete'), rights, c.authorId, me),
    add: (text, quote, clientId) => addThread(t.id, text, quote, clientId),
    reply: async (c, text, clientId) => {
      await replyToThread(t.id, c.id, text, clientId)
      return { changed: false }
    },
    setStatus: async (c, to) => {
      const ch = await setThreadState(t.id, c.id, to)
      if (!ch.changed) return { changed: false }
      patch((all) => all.map((x) => (x.id === c.id ? { ...x, status: to } : x)))
      const undo = ch.undo!
      return { changed: true, undo: () => undoThreadState(t.id, c.id, undo) }
    },
    remove: async (c) => {
      const undo = await deleteThread(t.id, c.id)
      patch((all) => all.filter((x) => x.id !== c.id))
      return () => undoServerDelete(t.id, c.id, undo)
    },
  }
}
