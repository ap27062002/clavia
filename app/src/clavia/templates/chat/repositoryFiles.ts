// Area F, LB-1678 — the Repository in the template flows' Add From (screen.extract-contracts-dialog.add-from-item,
// screen.upload-templates-dialog.add-from-item, screen.create-template-page.source). The picker is the composer's own
// (RepositoryPicker over `Legal Repository | Groups`): a picked document is copied into chat storage on the server
// (`Legal Repository | Copy To Chat`, as the composer's Repository add does), so it goes with the first message as one
// of the chat's own attachments, and keeps its Repository id. The first message's runtime context names each by that
// id (serverChat.ts runtimeContextOf), so Clavia passes `{file, repositoryId}` to the server's tools, which read a
// Repository document the person may open (CONTRACT.md "How files reach the agent").
//
// A picked document deleted from the Repository before Continue is left out there, with why
// (legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked): Continue asks
// `Legal Repository | Resolve Link` for each id again first.
import { useCallback } from 'react'
import { toast } from 'sonner'
import type { ChatFile } from '@/clavia/templates/api/chat'
import { failureMessage, failureResult, useCallable, type AutomationOutcome } from '@/data/callable'
import { toAttachment, type MessageAttachment } from '@/data/composerAttachments'
import { REPOSITORY_RESOLVE_LINK, copyFailedNote, docOf, useRepositoryCopyToChat, type CopyAnswer, type CopyFailure } from '@/data/repositoryPicker'

/** A file in a template flow's dialog or box: from the computer (`file`), or a Repository document already copied up. */
export type PickedFile = ChatFile & {
  /** a Repository document's copy in chat storage: it goes with the first message as it is */
  attachment?: MessageAttachment
}

/** The Repository documents Copy To Chat copied, as the dialog lists them: named as the copy is, with their ids. */
export function repositoryFilesOf(answer: Pick<CopyAnswer, 'files' | 'docIds'>): PickedFile[] {
  return answer.files.flatMap((f, i) => {
    const attachment = toAttachment(f)
    const repositoryId = answer.docIds[i]
    return attachment && repositoryId ? [{ name: f.name, source: 'repository' as const, repositoryId, attachment }] : []
  })
}

/** The words Resolve Link answers for a document nobody may add any more (NOT_FOUND, NOT_ALLOWED); any other is kept. */
const GONE = new Set(['NOT_FOUND', 'NOT_ALLOWED'])

/**
 * The picked files that may go, and the Repository ones that may not (deleted, or no longer shared), from Resolve
 * Link's answer for each id: `undefined` is a document still there, a reason one that is gone. A check that could not
 * run keeps its file: the server checks the id again when Clavia reads it.
 */
export function keptAfterCheck(files: readonly PickedFile[], gone: ReadonlyMap<string, string>): { kept: PickedFile[]; failed: CopyFailure[] } {
  const kept: PickedFile[] = []
  const failed: CopyFailure[] = []
  for (const f of files) {
    const reason = f.repositoryId ? gone.get(f.repositoryId) : undefined
    if (reason) failed.push({ docId: f.repositoryId!, reason, message: '' })
    else kept.push(f)
  }
  return { kept, failed }
}

type ResolveAnswer = AutomationOutcome & { reason?: string; doc?: unknown }

/** Add From's Repository: copy what was picked, and check it again at Continue. */
export function useRepositoryFiles() {
  const copy = useRepositoryCopyToChat()
  const { call } = useCallable<ResolveAnswer, { url: string }>(REPOSITORY_RESOLVE_LINK ?? { id: '', context: {}, storedInputs: {} }, 'The Repository could not be read.')

  /** The picked documents, copied: the ones that could not be are named in one toast, as the composer says them. */
  const pick = useCallback(
    async (docIds: string[]): Promise<PickedFile[]> => {
      if (!docIds.length) return []
      try {
        const answer = await copy(docIds)
        if (answer.failed.length) toast.error(copyFailedNote(answer.failed))
        return repositoryFilesOf(answer)
      } catch (failure) {
        toast.error(failureMessage(failure, 'The Repository documents could not be added.'))
        return []
      }
    },
    [copy],
  )

  /** Continue's check: the Repository files still there go on; the rest are left out, with why, in one toast. */
  const stillThere = useCallback(
    async (files: readonly PickedFile[]): Promise<PickedFile[]> => {
      const ids = [...new Set(files.map((f) => f.repositoryId).filter((id): id is string => !!id))]
      if (!ids.length || !REPOSITORY_RESOLVE_LINK) return [...files]
      const gone = new Map<string, string>()
      await Promise.all(
        ids.map(async (id) => {
          try {
            const got = await call({ url: id })
            // an answer naming no document is one that is not there (Resolve Link's own reading, data/repositoryPicker.ts)
            if (!docOf(got.doc).id) gone.set(id, 'NOT_FOUND')
          } catch (failure) {
            const reason = String(failureResult<ResolveAnswer>(failure)?.reason ?? '')
            if (GONE.has(reason)) gone.set(id, reason)
          }
        }),
      )
      const { kept, failed } = keptAfterCheck(files, gone)
      if (failed.length) toast.error(copyFailedNote(failed))
      return kept
    },
    [call],
  )

  return { pick, stillThere }
}
