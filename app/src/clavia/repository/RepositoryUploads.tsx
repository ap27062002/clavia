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
// browser's storage). The uploader itself is mounted once the Repository screen asks for it
// (`want`), or by the provider itself while this browser tab watches a batch that has not ended
// (readWatch: the batch's id and a hide flag, nothing else), so the batch's end is seen on any Shell
// page (hp.notice-needs-a-watcher-on-every-shell-page). A tab watching nothing boots nothing.
//
// HIDDEN AND THE NOTICE. The running card's × hides it until the batch ends and sends no call
// (legal-repository-import.r.hiding-the-card, hp.x-must-not-ack). When this page watches a batch end
// while the card is out of sight (hidden, or the uploader not on the Repository list), it raises the
// upload notice once for that batch (legal-repository-import.r.the-upload-notice); an end it did not
// watch (a card rebuilt as finished after a reload) and a Cancel raise none. A refused part brings a
// hidden card back with its words, and so do status reads that have failed for a minute in a row
// (dec.2026-11-19.an-error-while-the-card-is-hidden).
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
import { useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import { useUppy, type UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import { failureMessage } from '@/data/callable'
import {
  CANCELLED,
  HIDDEN_READ_FAILS_MS,
  NO_SOURCES,
  REPOSITORY_FILE_SCOPE,
  REPOSITORY_FILE_TYPES,
  REPOSITORY_IMPORT,
  SEND_FAILED,
  STATUS_POLL_MS,
  UPLOAD_BUSY,
  afterStatus,
  filesFor,
  freshCopies,
  keepForward,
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
  type StatusAnswer,
} from '@/data/repositoryImport'
import { pickedFor } from '@/clavia/shared/waitCards'
import { UploadNoticeBar } from './UploadNotice'
import { UploadsContext, clearWatch, readClosed, readWatch, writeClosed, writeWatch, type UploadBatch, type UploadNotice, type UploadsApi, type UploadsHub } from './uploadsContext'

export function RepositoryUploadsProvider({ children }: { children: ReactNode }) {
  // a tab watching a batch that has not ended boots the uploads on any Shell page, so its end is
  // seen there (hp.notice-needs-a-watcher-on-every-shell-page); any other tab waits for the Repository
  const [wanted, setWanted] = useState(() => !!readWatch())
  const [api, setApi] = useState<UploadsApi | null>(null)
  const want = useCallback(() => setWanted(true), [])
  // whether the Repository list is on screen (useUploadsListInSight): read when a batch ends
  const listOn = useRef(false)
  const onList = useCallback((on: boolean) => {
    listOn.current = on
  }, [])
  const isOnList = useCallback(() => listOn.current, [])
  const hub = useMemo<UploadsHub>(() => ({ api, want, onList }), [api, want, onList])
  return (
    <UploadsContext.Provider value={hub}>
      {children}
      {wanted && REPOSITORY_IMPORT && <UploadEngine publish={setApi} onList={isOnList} />}
      {/* the notice is its own surface in the top-right corner of any Shell page; the live region
          is always mounted, so the notice's words are announced when they appear */}
      <div role="status" aria-live="polite" className="rp-note-live">
        {api?.notice && <UploadNoticeBar api={api} />}
      </div>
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

/** Whether a read counts the whole choice: it was asked for after every part was sent (`asked`
 *  is the card when the read went out) and the card is still that batch, not sending again. */
export const readCountsAll = (asked: UploadBatch, now: UploadBatch) => asked.phase !== 'sending' && now.phase !== 'sending' && asked.batch === now.batch

/** The uploader, the batch and its polling. Draws nothing: it publishes the api. */
function UploadEngine({ publish, onList }: { publish: (api: UploadsApi | null) => void; onList: () => boolean }) {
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
  /** cards a busyBatch refusal switched to another running upload: no later part of the choice
   *  is sent or added, and its lines are no longer drawn */
  const switched = useRef(new Set<string>())
  /** cards dropped because the browser is now signed in as someone else: no later part of the
   *  choice is sent or added, and no later answer says anything (r.another-sign-in-sees-no-card).
   *  Kept past the drop, which clears the marks above */
  const notMine = useRef(new Set<string>())
  /** sends go one batch after another: the uploader pairs its answers with the files added since its last call */
  const queue = useRef<Promise<unknown>>(Promise.resolve())
  const seq = useRef(0)
  const polling = useRef(new Set<string>())
  /** what this tab held before this mount wrote anything: a reload's hide flag (read once) */
  const [held] = useState(readWatch)
  /** the engine mounted on the Repository list: a reload there ends a hide made with the card's ×
   *  (legal-repository-import.r.hiding-the-card, dec.2026-11-25.a-reload-of-the-repository-list-shows-a-hidden-card).
   *  A tab holding a watch mounts the engine at load, so this is where it loaded; a later mount holds
   *  no watch (`held` is null) and the flag changes nothing. The router matches paths in any case. */
  const { pathname } = useLocation()
  const [loadedOnList] = useState(() => pathname.replace(/\/+$/, '').toLowerCase() === '/repository')
  /** each server batch's first failed status read in a row (a read that works clears it) */
  const failSince = useRef(new Map<string, number>())
  /** the server batches a notice was raised for: once per batch */
  const noticed = useRef(new Set<string>())
  const [notice, setNotice] = useState<UploadNotice | null>(null)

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
      switched.current.delete(key)
      // Cancel, Close or a new upload over a finished card: this tab watches it no more
      clearWatch()
      if (ack) void calls.ack(ack)
    },
    [calls],
  )

  /** Sends Files through the app's uploader, in turn with any other send. */
  const send = useCallback((picked: File[], skip?: () => boolean): Promise<Sent> => {
    const run = queue.current.then(async (): Promise<Sent> => {
      // a choice that stopped before its turn (a busyBatch refusal) sends nothing more
      if (skip?.()) return { sent: [], failed: [] }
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
      // one upload at a time: Upload is off while a batch is processing; a pick that still gets
      // here (a SharePoint pick that finished downloading meanwhile) is refused out loud, with
      // nothing sent (Atlas LB-996)
      if (now.current.some((b) => b.phase !== 'done')) {
        toast(UPLOAD_BUSY)
        return false
      }
      // the corner holds one card: a finished one is closed as Close would, its notice with it
      // (hp.new-upload-over-a-waiting-finished-card)
      for (const b of now.current) drop(b.key, b.batch)
      setNotice(null)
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
      const over = () => stopped.current.has(key) || switched.current.has(key) || notMine.current.has(key)
      const run = sendInParts<File>({
        parts,
        send: (part) => send(part, over),
        stopped: over,
        addFiles: (files, batch) => calls.addFiles(files, source, batch),
        onSent: (i, { sent, failed }) => {
          if (switched.current.has(key) || notMine.current.has(key)) return
          // each File sent is kept, by the name it went under, until its card closes (for a retry)
          for (const s of sent) byName.set(s.legal.name, [...(byName.get(s.legal.name) ?? []), s.file])
          setPart(i, [...sent.map((s) => localLine(s.legal.name, 'in-process')), ...failed.map((f) => localLine(f.name, 'not-added', SEND_FAILED))])
        },
        onBatch: (batch) => patch(key, (b) => ({ ...b, batch })),
        onAdded: (i, next, answer) => {
          if (over()) return
          setPart(i, next)
          // the last part has answered: onAdded runs on sendInParts' add-files chain, in the order
          // of the parts, so every part is sent and every add-files has answered; leaving no longer
          // warns (add-from-device.r.leaving-while-files-are-sent)
          if (i === parts.length - 1) patch(key, (b) => ({ ...b, sending: false }))
          if (!answer) return
          if (answer.ok) {
            calls.rereadList()
            return
          }
          // a refused part, the first or a later one, brings a hidden card back with its words;
          // a busyBatch switch below shows that upload's card, not hidden
          // (dec.2026-11-19.an-error-while-the-card-is-hidden)
          patch(key, (b) => ({ ...b, hidden: false }))
          // a refusal naming another running upload ends this choice: no later part is sent or
          // added, so none of its files makes an import, and its own lines are dropped; the card
          // is that upload's alone (legal-repository-import.r.hiding-the-card), and with nothing of
          // the choice left to keep, leaving no longer warns
          if (answer.busyBatch) {
            switched.current.add(key)
            // the refusal says so in the message area, in words that fit an upload started in
            // another tab or on another device (Atlas LB-996); the card shows that upload, not
            // the server's words a second time
            toast(UPLOAD_BUSY)
          }
          patch(key, (b) => {
            if (!answer.busyBatch) return { ...b, error: answer.error }
            // add-files refused while another upload of this person's already runs: switch this
            // card to that upload, so this tab catches up (Upload goes off) and Cancel is one
            // press away (Atlas LB-864, Pranshu's `busyBatch`)
            // its count: the card keeps its title until that upload's first read lands (never
            // "Uploading 0 files"), then that read's total names it (counted, batchN)
            return { ...b, error: undefined, batch: answer.busyBatch, phase: 'checking', local: [], status: undefined, sending: false, skipped: 0, counted: false }
          })
        },
      })
      sending.current.set(key, run)
      void run.then((batch) => {
        // a switched card already shows the other upload, which its own reads carry to its end
        if (over()) return
        // every part is sent and added: the batch is checked to its end, or, when nothing reached
        // the server at all, the card is finished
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
          // a failed read stops nothing: the card says why and reads again on the next tick. A
          // hidden card stays hidden until reads have failed for a minute in a row, timed from
          // the first of them (dec.2026-11-19.an-error-while-the-card-is-hidden, rv1.03)
          const since = failSince.current.get(b.batch) ?? Date.now()
          failSince.current.set(b.batch, since)
          const long = Date.now() - since >= HIDDEN_READ_FAILS_MS
          // the clock is per batch, not per hide: a card hidden again while reads still fail
          // comes back on the next failed read, since reads have then failed for over a minute in
          // a row (dec.2026-11-19.an-error-while-the-card-is-hidden: "a minute in a row")
          patch(key, (x) => ({ ...x, readError: answer.error, hidden: !!x.hidden && !long }))
          return
        }
        failSince.current.delete(b.batch)
        // the browser is now signed in as someone else: none of the batch's files are theirs. The
        // card is the uploader's only, so it goes quietly, with no message and no notice, and
        // nothing is cancelled (legal-repository-import.r.another-sign-in-sees-no-card). A card
        // still sending stops there: its later parts would be added under the new sign-in
        if (answer.notYours) {
          notMine.current.add(key)
          drop(key)
          return
        }
        // the batch is gone: a read answers no file at all for a batch this card had counted files
        // for, past sending and after its first read, so it was cancelled elsewhere (another tab's
        // Cancel). It ends here as Cancel does: nothing was added (r.cancel-adds-nothing), no notice,
        // no leave warning. A card still sending, or whose first read has not landed, may read 0 for
        // a moment and is left alone
        const gone = answer.total === 0 && !answer.lines.some((l) => l.state === 'in-process') && !answer.done
        if (gone && at.phase === 'checking' && (at.status?.total ?? 0) > 0) {
          drop(key)
          toast(CANCELLED)
          calls.rereadList()
          return
        }
        if (answer.sources) setSources(answer.sources)
        // a new In process row, an Added one, a refusal: the list reads again (In process comes from List)
        if (statesChanged(at.status?.lines ?? [], answer.lines) || answer.done !== !!at.status?.done) calls.rereadList()
        // a pressed retry spins until the server gives its file a result (retry.r.one-file-in-the-window)
        const answered = new Set(answer.summary.flatMap((g) => g.files.filter((f) => f.result === 'added' || f.result === 'failed-again').map((f) => f.fileName)))
        const pending = at.pending.filter((n) => !answered.has(n))
        const finished = at.phase === 'done' || afterStatus({ adding: at.phase === 'sending' }, answer.done) === 'result'
        // this page watched the batch end, after its last part was sent: never on `done` alone
        // (hp.notice-fires-on-a-real-end-only). Out of the card's sight, the notice shows once
        // for the batch; in sight, the card itself turns to Processing completed
        const ended = finished && at.phase !== 'done'
        let raised = false
        if (ended) {
          clearWatch()
          const inSight = onList() && !at.hidden
          if (!inSight && !noticed.current.has(at.batch)) {
            noticed.current.add(at.batch)
            setNotice({ key, batch: at.batch })
            raised = true
          }
        }
        // a hidden card waits for its notice to close; with no notice to wait for, it shows
        // a read asked for once every part was sent counts the whole choice (batchN); one asked
        // for while parts were still sent may land after the move to checking with a short total
        const counted = readCountsAll(b, at)
        // the bar never shrinks and the step never goes back for the batch the card shows
        // (proof.repository-upload-card-shows-at-once-in-the-corner); a new batch starts with no status
        patch(key, (x) => ({ ...x, status: keepForward(x.batch === at.batch ? x.status : undefined, answer), readError: undefined, pending, phase: finished ? 'done' : x.phase, hidden: ended && !raised ? false : x.hidden, counted: x.counted || counted }))
      } finally {
        polling.current.delete(key)
      }
    },
    [calls, drop, patch, onList],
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
    let again: ReturnType<typeof setTimeout> | undefined
    const read = () =>
      void calls.status().then((a) => {
        if (!live) return
        if (!a.ok) {
          // a failed (or timed-out) open read keeps what this tab holds; while the tab watches a
          // batch it reads again on the next tick, so a slow first read does not lose a hidden
          // batch's card and notice (dec.2026-11-19.an-error-while-the-card-is-hidden)
          if (held && !now.current.length) again = setTimeout(read, STATUS_POLL_MS)
          return
        }
        rebuild(a)
      })
    const rebuild = (a: StatusAnswer) => {
      if (a.sources) setSources(a.sources)
      if (now.current.length) return
      // closed in this tab, its ack cut off by a reload: it stays closed here
      // the ack is sent again (closing twice is safe), so no other tab or session rebuilds it either
      if (a.batch && a.done && a.batch === readClosed()) {
        void calls.ack(a.batch)
        return
      }
      if (a.batch) {
        const key = `up-${++seq.current}`
        setBatches([
          {
            key,
            // the batch's own source, so a SharePoint or Google Drive batch keeps its title (hp.rebuilt-card-title)
            source: a.source ?? 'device-upload',
            // the files chosen are not known here: the title counts the server's total (n 0)
            n: 0,
            skipped: 0,
            batch: a.batch,
            phase: a.done ? 'done' : 'checking',
            sending: false,
            local: [],
            status: a,
            pending: [],
            // hidden with its × before the reload: hidden until the batch ends (o.01), unless the
            // reload was of the Repository list, which shows the card again (r.hiding-the-card)
            hidden: !a.done && held?.batch === a.batch && held.hidden && !loadedOnList,
          },
        ])
        // an end this page did not watch raises no notice (check.k.end-after-a-reload)
        if (a.done) clearWatch()
      } else if (held) clearWatch()
    }
    read()
    return () => {
      live = false
      clearTimeout(again)
    }
  }, [calls, held, loadedOnList])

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

  // this tab keeps the running batch's id and hide flag, so a reload of any other page keeps a hidden
  // card hidden and any Shell page watches the end; the end, Cancel and Close take it away
  const card = batches[0] ?? null
  const watchBatch = card && card.phase !== 'done' ? card.batch : ''
  const watchHidden = !!card?.hidden
  // only a watch this mount wrote is taken away here, so a reload's watch survives until its open read
  const wrote = useRef(false)
  useEffect(() => {
    if (watchBatch) {
      writeWatch({ batch: watchBatch, hidden: watchHidden })
      wrote.current = true
    } else if (wrote.current) {
      // the card ended, closed, or went back to finished (a Retry all that could not send)
      clearWatch()
      wrote.current = false
    }
  }, [watchBatch, watchHidden])

  /** The ×: the card hides until the batch ends; no call, so nothing is cancelled or acked (hp.x-must-not-ack). */
  const hide = useCallback(
    (key: string) => {
      patch(key, (x) => (x.phase === 'done' ? x : { ...x, hidden: true }))
    },
    [patch],
  )

  /** The notice's × or its status: it closes, and its finished card shows on the Repository list. */
  const noticeNow = useRef(notice)
  noticeNow.current = notice
  const closeNotice = useCallback(() => {
    const n = noticeNow.current
    setNotice(null)
    if (n) patch(n.key, (x) => ({ ...x, hidden: false }))
  }, [patch])

  /** Cancel: no later part is added, the batch stops, and nothing of it is kept (r.cancel-adds-nothing). */
  const cancel = useCallback(
    (key: string) => {
      const b = now.current.find((x) => x.key === key)
      if (!b || b.phase === 'done' || b.phase === 'cancelling') return
      const was = b.phase
      stopped.current.add(key)
      patch(key, (x) => ({ ...x, phase: 'cancelling' }))
      void (async () => {
        // an add-files already on its way lands first, so Cancel takes its files back too; a card a
        // busyBatch refusal switched shows another upload, and Cancel stops that one, the card's batch
        const shown = now.current.find((x) => x.key === key)?.batch || ''
        const batch = switched.current.has(key) ? shown : (await sending.current.get(key)) || shown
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
      // Close is on the finished card only; it drops the files that failed. This tab notes the
      // batch closed, so a reload that beats the ack does not rebuild it
      if (b?.phase === 'done') {
        drop(key, b.batch)
        if (b.batch) writeClosed(b.batch)
      }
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
      // a new run, a new batch: it starts shown, with its own × and its own notice (hp.hide-and-notice-keyed-by-batch)
      patch(key, (x) => ({ ...x, n: names.length, skipped: 0, phase: 'sending', sending: true, status: undefined, pending: [], error: undefined, readError: undefined, hidden: false, counted: false, local: names.map((n) => localLine(n, 'sending')) }))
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

  const ready = uppy.isReady && !uppy.error
  const api = useMemo<UploadsApi>(
    () => ({ ready, card, sources, choose, importFrom, cancel, close, retry, retryAll, hide, notice, closeNotice, openStatus: closeNotice }),
    [ready, card, sources, choose, importFrom, cancel, close, retry, retryAll, hide, notice, closeNotice],
  )
  useEffect(() => publish(api), [api, publish])
  useEffect(() => () => publish(null), [publish])
  return null
}
