// Adding files to the Repository (feat.repository-add): the uploader, the Import calls and the
// one upload in the corner (legal-repository-import.r.progress-is-one-card-per-batch). The card
// and Upload details draw it: UploadCornerCard.tsx and UploadDetailsDialog.tsx.
//
// WHERE IT LIVES. The upload is kept by a provider around the Shell's pages, not by the list
// screen: the checks run in the background for minutes, and a person opens a document or another
// page meanwhile. The card shows on the Repository list only, and shows again, as it now stands,
// when the person comes back (legal-repository-import.r.the-card-shows-on-the-list-only). Each
// File sent is kept until its card closes, so a retry can send it again
// (legal-repository-import.r.where-a-not-added-line-is-held: the page's memory only, never the
// browser's storage). The uploader itself is mounted only once the Repository screen asks for it
// (`want`), so no other page boots it.
//
// IN PARTS. A choice is sent one file at a time (SEND_PART), and each file is imported (add-files)
// as soon as it is sent: the first add-files answers the batch, every later file's call joins it
// with `batch`, so one choice is one batch and one card, and a person who leaves part way loses
// only the files not yet sent (legal-repository-import.add-from-device.r.leaving-while-files-are-sent).
// The files are added together when the batch ends (r.files-are-added-when-the-batch-ends), so
// Cancel adds nothing (r.cancel-adds-nothing).
//
// ONE AT A TIME. Upload is off while a batch is processing
// (add-from-device.r.a-second-upload-while-one-runs); a new upload once the last one ended takes
// the corner, and the finished card it replaces is closed.
//
// NOT IN THIS SLICE: the SharePoint and Google Drive pickers (feat.repository-add.step.sharepoint,
// .google-drive). The Upload menu offers them only while `status` says the company connection is
// there; today neither is connected on QA or UAT, so the menu shows Upload Files alone
// (legal-repository-import.r.files-come-through-the-one-company-connection).
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useUppy, type UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { failureMessage } from '@/data/callable'
import {
  CANCELLED,
  NO_SOURCES,
  REPOSITORY_FILE_SCOPE,
  REPOSITORY_FILE_TYPES,
  REPOSITORY_IMPORT,
  SEND_FAILED,
  STATUS_POLL_MS,
  afterStatus,
  filesFor,
  freshCopies,
  localLine,
  nothingToUpload,
  partsOf,
  sendInParts,
  splitAccepted,
  statesChanged,
  toImportFile,
  useImportCalls,
  type ImportLine,
  type ImportSources,
  type PartSent,
  type RepositoryImportSource,
} from '@/data/repositoryImport'
import { pickedFor } from '@/clavia/shared/waitCards'
import { UploadsContext, type UploadBatch, type UploadsApi, type UploadsHub } from './uploadsContext'

export function RepositoryUploadsProvider({ children }: { children: ReactNode }) {
  const [wanted, setWanted] = useState(false)
  const [api, setApi] = useState<UploadsApi | null>(null)
  const want = useCallback(() => setWanted(true), [])
  const hub = useMemo<UploadsHub>(() => ({ api, want }), [api, want])
  return (
    <UploadsContext.Provider value={hub}>
      {children}
      {wanted && REPOSITORY_IMPORT && <UploadEngine publish={setApi} />}
    </UploadsContext.Provider>
  )
}

/** What one send through the uploader gave: each File with its LegalFile, and the Files it could not send. */
type Sent = PartSent<File>

/** A card's polling goes on while its batch is checked, or files retried in Upload details are not yet answered. */
export function wantsStatus(b: UploadBatch): boolean {
  if (!b.batch) return false
  if (b.phase === 'sending' || b.phase === 'checking') return true
  return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0 || b.pending.length > 0)
}

/** The uploader, the batch and its polling. Draws nothing: it publishes the api. */
function UploadEngine({ publish }: { publish: (api: UploadsApi | null) => void }) {
  // no count or size limit (legal-repository-import.r.no-limit-on-files-or-size); PDF, DOC, DOCX only
  const uppy = useUppy({ referenceId: 'repository-upload', accessScope: REPOSITORY_FILE_SCOPE, allowedFileTypes: [...REPOSITORY_FILE_TYPES] })
  const uppyNow = useRef(uppy)
  uppyNow.current = uppy
  const calls = useImportCalls()
  const [batches, setBatches] = useState<UploadBatch[]>([])
  const now = useRef(batches)
  now.current = batches
  const [sources, setSources] = useState<ImportSources>(NO_SOURCES)
  /** each card's Files, by the name they were sent under, until the card closes */
  const kept = useRef(new Map<string, Map<string, File[]>>())
  /** each card's sending, so Cancel waits for an add-files already on its way */
  const sending = useRef(new Map<string, Promise<string>>())
  /** cards whose Cancel was pressed: no later part is added */
  const stopped = useRef(new Set<string>())
  /** sends go one batch after another: the uploader pairs its answers with the files added since its last call */
  const queue = useRef<Promise<unknown>>(Promise.resolve())
  const seq = useRef(0)
  const polling = useRef(new Set<string>())

  const patch = useCallback((key: string, change: (b: UploadBatch) => UploadBatch) => {
    setBatches((bs) => bs.map((b) => (b.key === key ? change(b) : b)))
  }, [])

  /** The card goes for good, its kept Files with it. `ack`: the server forgets its failed files (Close). */
  const drop = useCallback(
    (key: string, ack?: string) => {
      setBatches((bs) => bs.filter((b) => b.key !== key))
      kept.current.delete(key)
      sending.current.delete(key)
      stopped.current.delete(key)
      if (ack) void calls.ack(ack)
    },
    [calls],
  )

  /** Sends Files through the app's uploader, in turn with any other send. */
  const send = useCallback((picked: File[]): Promise<Sent> => {
    const run = queue.current.then(async (): Promise<Sent> => {
      const up = uppyNow.current
      let results: UploadedFile[]
      try {
        results = await up.addFiles(picked)
      } catch (failure) {
        toast.error(failureMessage(failure, 'The files could not be uploaded.'))
        return { sent: [], failed: picked }
      }
      const picks = pickedFor(picked, results)
      const out: Sent = { sent: [], failed: [] }
      results.forEach((r, i) => {
        const file = picks[i]
        if (file && r.status === 'success' && r.url) out.sent.push({ file, legal: toImportFile(r, file.name) })
        else if (file) out.failed.push(file)
        // the uploader takes no file it still holds: let it go, so a retry can send it again
        if (!r.id.startsWith('rejected_')) up.removeFile(r.id)
      })
      const paired = new Set(picks)
      for (const f of picked) if (!paired.has(f)) out.failed.push(f)
      return out
    })
    queue.current = run.catch(() => undefined)
    return run
  }, [])

  /**
   * One choice, from a device pick (`choose`) or an already-downloaded SharePoint or Google
   * Drive pick (`importFrom`): `take` goes through the uploader as a device pick does; `preFailed`
   * are names that passed the type filter at the source but could not be copied in, shown as
   * Not added · Could not be read from the start, with no part of their own
   * (add-from-connection.r.a-file-that-cannot-be-copied). `skipped` is never sent, only shown.
   */
  const start = useCallback(
    (source: RepositoryImportSource, take: File[], skipped: number, preFailed: string[]): boolean => {
      if (!take.length && !preFailed.length) {
        if (skipped) toast(nothingToUpload(skipped))
        return false
      }
      // one upload at a time: Upload is off while a batch is processing
      if (now.current.some((b) => b.phase !== 'done')) return false
      // the corner holds one card: a finished one is closed as Close would
      for (const b of now.current) drop(b.key, b.batch)
      const key = `up-${++seq.current}`
      const parts = partsOf(take)
      const preLines = preFailed.map((n) => localLine(n, 'not-added', SEND_FAILED))
      // each part's lines, in the order chosen; the card's local lines are all of them
      const lines = parts.map((part) => part.map((f) => localLine(f.name, 'sending')))
      const setPart = (i: number, next: ImportLine[]) => {
        lines[i] = next
        patch(key, (b) => ({ ...b, local: [...preLines, ...lines.flat()] }))
      }
      const card: UploadBatch = {
        key,
        source,
        n: take.length + preFailed.length,
        skipped,
        batch: '',
        phase: 'sending',
        sending: true,
        local: [...preLines, ...lines.flat()],
        pending: [],
      }
      // the card at once, and no message (r.choosing-files-shows-the-card-at-once)
      setBatches([card])
      const byName = new Map<string, File[]>()
      kept.current.set(key, byName)
      if (!take.length) {
        // every file that passed the type filter still failed before it reached the uploader
        // (e.g. none of the pick could be copied in): nothing to send, so the card is already
        // finished, its lines all Not added
        sending.current.set(key, Promise.resolve(''))
        patch(key, (b) => ({ ...b, sending: false, phase: 'done' }))
        return true
      }
      const run = sendInParts<File>({
        parts,
        send,
        stopped: () => stopped.current.has(key),
        addFiles: (files, batch) => calls.addFiles(files, source, batch),
        onSent: (i, { sent, failed }) => {
          // each File sent is kept, by the name it went under, until its card closes (for a retry)
          for (const s of sent) byName.set(s.legal.name, [...(byName.get(s.legal.name) ?? []), s.file])
          setPart(i, [...sent.map((s) => localLine(s.legal.name, 'in-process')), ...failed.map((f) => localLine(f.name, 'not-added', SEND_FAILED))])
        },
        onBatch: (batch) => patch(key, (b) => ({ ...b, batch })),
        onAdded: (i, next, answer) => {
          if (stopped.current.has(key)) return
          setPart(i, next)
          if (!answer) return
          if (answer.ok) {
            calls.rereadList()
            return
          }
          patch(key, (b) => {
            if (!answer.busyBatch) return { ...b, error: answer.error }
            // add-files refused while another upload of this person's already runs: show the
            // refusal, and switch this card to that upload so Cancel is one press away
            // (Atlas LB-864, Pranshu's `busyBatch`)
            return { ...b, error: answer.error, batch: answer.busyBatch, phase: 'checking', local: [], status: undefined }
          })
        },
      })
      sending.current.set(key, run)
      void run.then((batch) => {
        if (stopped.current.has(key)) return
        // every part is sent and added: the batch is checked to its end (its own, or the other
        // upload's a busyBatch refusal switched it to), or, when nothing reached the server at
        // all, the card is finished
        patch(key, (b) => ({ ...b, sending: false, phase: b.batch || batch ? 'checking' : 'done' }))
      })
      return true
    },
    [calls, drop, patch, send],
  )

  const choose = useCallback(
    (picked: File[]): boolean => {
      const { take, skipped } = splitAccepted(picked)
      return start('device-upload', take, skipped, [])
    },
    [start],
  )

  /** A SharePoint or Google Drive pick, already downloaded and filtered by its own source
   *  (repositorySharePoint.ts): the files go through the same uploader a device pick does. */
  const importFrom = useCallback(
    (source: RepositoryImportSource, files: File[], skipped: number, failed: string[]): boolean => start(source, files, skipped, failed),
    [start],
  )

  /** One read of a batch's progress, and what follows from it. */
  const poll = useCallback(
    async (key: string) => {
      const b = now.current.find((x) => x.key === key)
      if (!b?.batch || polling.current.has(key)) return
      polling.current.add(key)
      try {
        const answer = await calls.status(b.batch)
        const at = now.current.find((x) => x.key === key)
        if (!at || at.batch !== b.batch || at.phase === 'cancelling') return
        if (!answer.ok) {
          // a failed read stops nothing: the card says why and reads again on the next tick
          patch(key, (x) => ({ ...x, readError: answer.error }))
          return
        }
        if (answer.sources) setSources(answer.sources)
        // a new In process row, an Added one, a refusal: the list reads again (In process comes from List)
        if (statesChanged(at.status?.lines ?? [], answer.lines) || answer.done !== !!at.status?.done) calls.rereadList()
        // a pressed retry spins until the server gives its file a result (retry.r.one-file-in-the-window)
        const answered = new Set(answer.summary.flatMap((g) => g.files.filter((f) => f.result === 'added' || f.result === 'failed-again').map((f) => f.fileName)))
        const pending = at.pending.filter((n) => !answered.has(n))
        const finished = at.phase === 'done' || afterStatus({ adding: at.phase === 'sending' }, answer.done) === 'result'
        patch(key, (x) => ({ ...x, status: answer, readError: undefined, pending, phase: finished ? 'done' : x.phase }))
      } finally {
        polling.current.delete(key)
      }
    },
    [calls, patch],
  )

  // every 3 s, each batch still being sent in parts or checked, or with files retried in Upload
  // details not yet answered (status `retrying`), is read
  const watched = batches
    .filter(wantsStatus)
    .map((b) => b.key)
    .join(' ')
  useEffect(() => {
    if (!watched) return
    const keys = watched.split(' ')
    const t = setInterval(() => keys.forEach((k) => void poll(k)), STATUS_POLL_MS)
    return () => clearInterval(t)
  }, [watched, poll])

  // on open, and again after a reload: status with no batch says which drives are connected
  // (`sources`), and also answers the caller's own upload still running elsewhere, so its card
  // comes back instead of the corner staying empty (Atlas LB-864, Pranshu's `batch`)
  useEffect(() => {
    let live = true
    void calls.status().then((a) => {
      if (!live || !a.ok) return
      if (a.sources) setSources(a.sources)
      if (a.batch && !now.current.length) {
        const key = `up-${++seq.current}`
        setBatches([
          {
            key,
            source: 'device-upload',
            n: a.total,
            skipped: 0,
            batch: a.batch,
            phase: a.done ? 'done' : 'checking',
            sending: false,
            local: [],
            status: a,
            pending: [],
          },
        ])
      }
    })
    return () => {
      live = false
    }
  }, [calls])

  // leaving while files are still being sent (or a sent part's add-files is on its way): the
  // browser's own warning (add-from-device.r.leaving-while-files-are-sent)
  const anySending = batches.some((b) => b.sending)
  useEffect(() => {
    if (!anySending) return
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [anySending])

  /** Cancel: no later part is added, the batch stops, and nothing of it is kept (r.cancel-adds-nothing). */
  const cancel = useCallback(
    (key: string) => {
      const b = now.current.find((x) => x.key === key)
      if (!b || b.phase === 'done' || b.phase === 'cancelling') return
      const was = b.phase
      stopped.current.add(key)
      patch(key, (x) => ({ ...x, phase: 'cancelling' }))
      void (async () => {
        // an add-files already on its way lands first, so Cancel takes its files back too
        const batch = (await sending.current.get(key)) || now.current.find((x) => x.key === key)?.batch || ''
        if (!batch) {
          // nothing reached the server: nothing was added
          drop(key)
          toast(CANCELLED)
          return
        }
        const answer = await calls.cancel(batch)
        if (answer.ok) {
          drop(key)
          toast(answer.message)
          calls.rereadList()
          return
        }
        // a press that reached the server after the batch ended changes nothing: the card reads on
        // and shows its finished summary
        stopped.current.delete(key)
        toast.error(answer.error)
        patch(key, (x) => ({ ...x, phase: was === 'sending' ? 'checking' : was, sending: false, batch }))
      })()
    },
    [calls, drop, patch],
  )

  const close = useCallback(
    (key: string) => {
      const b = now.current.find((x) => x.key === key)
      // Close is on the finished card only; it drops the files that failed
      if (b?.phase === 'done') drop(key, b.batch)
    },
    [drop],
  )

  /** The kept Files for these names, as fresh copies, sent through the uploader again. */
  const resend = useCallback(
    async (key: string, names: string[]) => {
      // fresh copies: the uploader skips a File it has already seen (freshCopies)
      const files = freshCopies(filesFor(kept.current.get(key) ?? new Map<string, File[]>(), names))
      if (!files.length) return { sent: [], failed: [] } as Sent
      return send(files)
    },
    [send],
  )

  /** A file's retry icon or a reason's Retry: in the same batch, the result on each row (retry.r.one-file-in-the-window, a-reason-retry). */
  const retry = useCallback(
    (key: string, names: string[]) => {
      const b = now.current.find((x) => x.key === key)
      if (!b || b.phase !== 'done' || !b.batch) return
      const fresh = names.filter((n) => !b.pending.includes(n))
      if (!fresh.length) return
      patch(key, (x) => ({ ...x, pending: [...x.pending, ...fresh] }))
      const unpress = (gone: readonly string[]) => patch(key, (x) => ({ ...x, pending: x.pending.filter((n) => !gone.includes(n)) }))
      void (async () => {
        const { sent } = await resend(key, fresh)
        const lost = fresh.filter((n) => !sent.some((s) => s.legal.name === n))
        if (lost.length) {
          toast.error(`${lost.length === 1 ? '1 file' : `${lost.length} files`} could not be sent again.`)
          unpress(lost)
        }
        if (!sent.length) return
        const answer = await calls.retry(
          b.batch,
          sent.map((s) => s.legal),
        )
        if (!answer.ok) {
          toast.error(answer.error)
          unpress(sent.map((s) => s.legal.name))
        }
      })()
    },
    [calls, patch, resend],
  )

  /** Retry all: the files run again through the corner card from step 1, as a new batch (retry.r.retry-all). */
  const retryAll = useCallback(
    (key: string, names: string[]) => {
      const b = now.current.find((x) => x.key === key)
      if (!b || b.phase !== 'done' || !b.batch || !names.length) return
      const before = b
      patch(key, (x) => ({ ...x, n: names.length, skipped: 0, phase: 'sending', sending: true, status: undefined, pending: [], error: undefined, readError: undefined, local: names.map((n) => localLine(n, 'sending')) }))
      void (async () => {
        const { sent, failed } = await resend(key, names)
        const back = (why: string) => {
          toast.error(why)
          patch(key, () => before)
        }
        if (!sent.length) return back(`${names.length === 1 ? 'The file' : 'These files'} could not be sent again.`)
        const answer = await calls.retry(
          before.batch,
          sent.map((s) => s.legal),
          true,
        )
        if (!answer.ok || !answer.batch) return back(answer.ok ? 'The files could not be sent again.' : answer.error)
        // the card moves to the new batch; the old one's failed lines are gone on the server
        patch(key, (x) => ({
          ...x,
          batch: answer.batch,
          n: sent.length + failed.length,
          phase: 'checking',
          sending: false,
          local: [...sent.map((s) => localLine(s.legal.name, 'in-process')), ...failed.map((f) => localLine(f.name, 'not-added', SEND_FAILED))],
        }))
        calls.rereadList()
      })()
    },
    [calls, patch, resend],
  )

  const card = batches[0] ?? null
  const ready = uppy.isReady && !uppy.error
  const api = useMemo<UploadsApi>(
    () => ({ ready, card, sources, choose, importFrom, cancel, close, retry, retryAll }),
    [ready, card, sources, choose, importFrom, cancel, close, retry, retryAll],
  )
  useEffect(() => publish(api), [api, publish])
  useEffect(() => () => publish(null), [publish])
  return null
}
