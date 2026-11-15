// Adding files to the Repository (feat.repository-add): the uploader, the Import calls and one
// progress card per batch (legal-repository-import.r.progress-is-one-card-per-batch).
//
// WHERE IT LIVES. The uploads are kept by a provider around the Shell's pages, not by the list
// screen: the checks run in the background for minutes, and a person opens a document or another
// page meanwhile. A card closed while its files are checked comes back with its result once every
// file is checked, also when every file was added (screen.repository-upload-progress.close), and
// each File sent is kept until its card
// closes, so a Retry can send it again (legal-repository-import.r.where-a-not-added-line-is-held:
// the page's memory only, never the browser's storage). The uploader itself is mounted only
// once the Repository screen asks for it (`want`), so no other page boots it.
//
// IN PARTS. A choice is sent one file at a time (SEND_PART), and each file is imported (add-files)
// as soon as it is sent: the first add-files answers the batch, every later file's call joins it
// with `batch`, so one choice is one batch and one card, and a person who leaves part way loses
// only the files not yet sent (legal-repository-import.add-from-device.r.leaving-while-files-are-sent).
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
  CHECK_STEPS,
  NO_SOURCES,
  READY_LINE,
  REPOSITORY_FILE_SCOPE,
  REPOSITORY_FILE_TYPES,
  REPOSITORY_IMPORT,
  SEND_FAILED,
  STATUS_POLL_MS,
  cardSub,
  cardTitle,
  filesFor,
  freshCopies,
  localLine,
  mergeLines,
  nothingToUpload,
  afterStatus,
  partsOf,
  sendInParts,
  progressOf,
  resultText,
  retryMessage,
  retryNames,
  skippedNote,
  splitAccepted,
  startMessage,
  statesChanged,
  stepStates,
  summaryGroups,
  toImportFile,
  useImportCalls,
  type ImportLine,
  type ImportSources,
  type PartSent,
  type SummaryGroup,
} from '@/data/repositoryImport'
import { pickedFor } from '@/clavia/shared/waitCards'
import { MARK } from '@/clavia/shared/WorkingCard'
import { ClaviaQuill } from '@/clavia/Quill'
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

/** The uploader, the batches and their polling. Draws nothing: it publishes the api. */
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
  /** sends go one batch after another: the uploader pairs its answers with the files added since its last call */
  const queue = useRef<Promise<unknown>>(Promise.resolve())
  const seq = useRef(0)
  const polling = useRef(new Set<string>())

  const patch = useCallback((key: string, change: (b: UploadBatch) => UploadBatch) => {
    setBatches((bs) => bs.map((b) => (b.key === key ? change(b) : b)))
  }, [])

  /** The card goes for good: its kept Files with it, and the server told (Close, Skip, after a retry). */
  const finish = useCallback(
    (key: string, batch: string) => {
      setBatches((bs) => bs.filter((b) => b.key !== key))
      kept.current.delete(key)
      if (batch) void calls.ack(batch)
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
        // the uploader takes no file it still holds: let it go, so a Retry can send it again
        if (!r.id.startsWith('rejected_')) up.removeFile(r.id)
      })
      const paired = new Set(picks)
      for (const f of picked) if (!paired.has(f)) out.failed.push(f)
      return out
    })
    queue.current = run.catch(() => undefined)
    return run
  }, [])

  const choose = useCallback(
    (picked: File[]) => {
      const { take, skipped } = splitAccepted(picked)
      if (!take.length) {
        if (skipped) toast(nothingToUpload(skipped))
        return
      }
      // a second upload while one runs is a batch of its own (add-from-device.r.a-second-upload-while-one-runs)
      const key = `up-${++seq.current}`
      const parts = partsOf(take)
      // each part's lines, in the order chosen; the card's local lines are all of them
      const lines = parts.map((part) => part.map((f) => localLine(f.name, 'sending')))
      const setPart = (i: number, next: ImportLine[]) => {
        lines[i] = next
        patch(key, (b) => ({ ...b, local: lines.flat() }))
      }
      const card: UploadBatch = {
        key,
        source: 'device-upload',
        n: take.length,
        skipped,
        batch: '',
        phase: 'sending',
        sending: true,
        local: lines.flat(),
        hidden: false,
      }
      setBatches((bs) => [card, ...bs])
      // the start message, once, as soon as the files are chosen (add-from-device.r.the-start-message)
      toast(startMessage(take.length))
      const byName = new Map<string, File[]>()
      kept.current.set(key, byName)
      void (async () => {
        // each part is imported as soon as it is sent, the first answering the batch the later
        // ones join (add-from-device.r.leaving-while-files-are-sent)
        const batch = await sendInParts<File>({
          parts,
          send,
          addFiles: (files, batch) => calls.addFiles(files, 'device-upload', batch),
          onSent: (i, { sent, failed }) => {
            // each File sent is kept, by the name it went under, until its card closes (for a Retry)
            for (const s of sent) byName.set(s.legal.name, [...(byName.get(s.legal.name) ?? []), s.file])
            setPart(i, [...sent.map((s) => localLine(s.legal.name, 'in-process')), ...failed.map((f) => localLine(f.name, 'not-added', SEND_FAILED))])
          },
          onBatch: (batch) => patch(key, (b) => ({ ...b, batch })),
          onAdded: (i, next, answer) => {
            setPart(i, next)
            if (!answer) return
            if (answer.ok) calls.rereadList()
            else {
              toast.error(answer.error)
              patch(key, (b) => ({ ...b, error: answer.error }))
            }
          },
        })
        // every part is sent and added: the batch is checked to its end, or, when nothing reached
        // the server, the card is done and shows again if it was closed
        patch(key, (b) => ({ ...b, sending: false, phase: batch ? 'checking' : 'done', hidden: batch ? b.hidden : false }))
      })()
    },
    [calls, patch, send],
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
        if (!at) return
        if (!answer.ok) {
          // a failed read stops nothing: the card says why and reads again on the next tick
          patch(key, (x) => ({ ...x, readError: answer.error }))
          return
        }
        if (at.readError) patch(key, (x) => ({ ...x, readError: undefined }))
        if (answer.sources) setSources(answer.sources)
        // a new In process row, an Added one, a refusal: the list reads again (In process comes from List)
        if (statesChanged(at.status?.lines ?? [], answer.lines) || answer.done !== !!at.status?.done) calls.rereadList()
        if (at.phase === 'retrying') {
          if (answer.retry?.done) {
            const retried = answer.lines.filter((l) => l.retried)
            toast(answer.retry.message || retryMessage(retried.filter((l) => l.state === 'added').length, retried.filter((l) => l.state === 'not-added').length))
            finish(key, at.batch)
          } else patch(key, (x) => ({ ...x, status: answer }))
          return
        }
        // while parts of the choice are still sent or added, done speaks only for the files so far
        if (afterStatus({ adding: at.phase === 'sending', hidden: at.hidden }, answer.done) === 'update') {
          patch(key, (x) => ({ ...x, status: answer }))
          return
        }
        // the card and its result come back once every file is checked, also when every file was
        // added: Close on the finished card then acks it for good (screen.repository-upload-progress.close)
        patch(key, (x) => ({ ...x, status: answer, phase: 'done', hidden: false }))
      } finally {
        polling.current.delete(key)
      }
    },
    [calls, finish, patch],
  )

  // every 3 s, each batch still being sent in parts, checked or retried is read: the files
  // already sent are checked while the rest are still on their way
  const watched = batches
    .filter((b) => b.batch && (b.phase === 'sending' || b.phase === 'checking' || (b.phase === 'retrying' && !b.sending)))
    .map((b) => b.key)
    .join(' ')
  useEffect(() => {
    if (!watched) return
    const keys = watched.split(' ')
    const t = setInterval(() => keys.forEach((k) => void poll(k)), STATUS_POLL_MS)
    return () => clearInterval(t)
  }, [watched, poll])

  // which drives are connected: status answers `sources` (with no batch, only them)
  useEffect(() => {
    let live = true
    void calls.status().then((a) => {
      if (live && a.ok && a.sources) setSources(a.sources)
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

  const close = useCallback(
    (key: string) => {
      const b = now.current.find((x) => x.key === key)
      if (!b) return
      // while files are checked, Close only hides: the imports go on, and the card comes back when done
      if (b.phase === 'sending' || b.phase === 'checking') patch(key, (x) => ({ ...x, hidden: true }))
      // once done, closing drops the failed files, as Skip does
      else if (b.phase === 'done') finish(key, b.batch)
    },
    [finish, patch],
  )

  const retry = useCallback(
    (key: string, groupLabel?: string) => {
      const b = now.current.find((x) => x.key === key)
      if (!b || b.phase !== 'done' || !b.batch) return
      const groups = summaryGroups(b.status?.summary ?? [], b.local)
      const names = retryNames(groups, groupLabel === undefined ? undefined : groups.find((g) => g.label === groupLabel))
      // fresh copies: the uploader skips a File it has already seen (freshCopies)
      const files = freshCopies(filesFor(kept.current.get(key) ?? new Map<string, File[]>(), names))
      // the first press closes the card for good: no second press can happen (retry.r.a-second-press-starts-nothing)
      patch(key, (x) => ({ ...x, phase: 'retrying', hidden: true, sending: files.length > 0 }))
      void (async () => {
        if (!files.length) {
          toast.error('These files can no longer be sent again. Upload them once more.')
          finish(key, b.batch)
          return
        }
        const { sent, failed } = await send(files)
        patch(key, (x) => ({ ...x, sending: false }))
        if (failed.length) toast.error(`${failed.length === 1 ? '1 file' : `${failed.length} files`} could not be sent again.`)
        if (!sent.length) {
          finish(key, b.batch)
          return
        }
        const answer = await calls.retry(
          b.batch,
          sent.map((s) => s.legal),
        )
        if (!answer.ok) {
          // a refused retry drops nothing on the server; the card is closed for good, so the batch is let go
          toast.error(answer.error)
          finish(key, b.batch)
          return
        }
        // the retried files show as In process rows at the top of the list
        calls.rereadList()
      })()
    },
    [calls, finish, patch, send],
  )

  const cards = useMemo(() => batches.filter((b) => !b.hidden && b.phase !== 'retrying'), [batches])
  const ready = uppy.isReady && !uppy.error
  const api = useMemo<UploadsApi>(
    () => ({ ready, cards, sources, choose, close, skip: close, retry }),
    [ready, cards, sources, choose, close, retry],
  )
  useEffect(() => publish(api), [api, publish])
  useEffect(() => () => publish(null), [publish])
  return null
}

// ─── The cards ───────────────────────────────────────────────────────────────

/** The progress cards, newest on top, above the table where the rows arrive (the prototype's rp-cards). */
export function UploadCards({ api, onGone }: { api: UploadsApi; onGone: () => void }) {
  if (!api.cards.length) return null
  return (
    <div className="rp-cards">
      {api.cards.map((b) => (
        <UploadCard key={b.key} b={b} api={api} onGone={onGone} />
      ))}
    </div>
  )
}

const X = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
)
const Chev = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

const bare = (name: string) => name.replace(/\.(pdf|docx?)$/i, '')

function lineMeta(l: ImportLine): string {
  switch (l.state) {
    case 'added':
      return l.documentName && l.documentName !== bare(l.fileName) ? `Added as ${l.documentName}` : 'Added'
    case 'not-added':
      return 'Not added'
    case 'in-process':
      return l.stepLabel ? `In process · ${l.stepLabel}` : 'In process'
    default:
      return 'Sending'
  }
}

function FileLine({ l }: { l: ImportLine }) {
  const st = l.state === 'added' ? 'done' : l.state === 'not-added' ? 'failed' : l.state === 'in-process' ? 'active' : 'pending'
  const note = l.state === 'not-added' ? l.reasonLabel : l.warning
  return (
    <li className={`wc-step is-${st}`}>
      <span className="wc-ic-slot">{MARK[st]}</span>
      <span className="wc-lbl">
        {l.fileName}
        <span className="wc-m"> · {lineMeta(l)}</span>
      </span>
      {note && <span className={`wc-note${l.state === 'not-added' ? ' is-bad' : ' rp-wc-warn-note'}`}>{note}</span>}
    </li>
  )
}

function UploadCard({ b, api, onGone }: { b: UploadBatch; api: UploadsApi; onGone: () => void }) {
  const lines = mergeLines(b.status?.lines ?? [], b.local)
  const done = b.phase === 'done'
  const groups = done ? summaryGroups(b.status?.summary ?? [], b.local) : []
  const canRetry = !!b.batch && groups.some((g) => g.retry)
  const retryAll = canRetry && b.status?.retryAll === true
  const steps = stepStates(lines)
  const added = lines.filter((l) => l.state === 'added').length
  // the card's buttons give focus back to the list once it goes (retry.r.focus-after-a-retry)
  const gone = (run: () => void) => () => {
    run()
    onGone()
  }
  const title = cardTitle(b.n)
  return (
    <section className="wc-card rp-wc" aria-label={title}>
      <div className="wc-head">
        <ClaviaQuill tone="paper" state={done ? 'done' : 'work'} then={done ? 'static' : undefined} className="wc-mark" />
        <div className="wc-title">{title}</div>
        <div className="wc-sub">{cardSub(b.source)}</div>
      </div>
      {/* Close: while files are checked it only hides the card; once done it drops the failed files */}
      <button className="pbv-icon rp-wc-x" type="button" aria-label="Close" title="Close" onClick={gone(() => api.close(b.key))}>
        <X />
      </button>
      <span
        className="rp-wc-bar"
        role="progressbar"
        aria-label="Checked"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressOf(lines) * 100)}
      >
        <span className="rp-wc-fill" style={{ width: `${progressOf(lines) * 100}%` }} />
      </span>
      <ol className="wc-steps" aria-label="Steps">
        {CHECK_STEPS.map((s, i) => (
          <li key={s} className={`wc-step is-${steps[i]}`}>
            <span className="wc-ic-slot">{MARK[steps[i]!]}</span>
            <span className="wc-lbl">{s}</span>
          </li>
        ))}
      </ol>
      <ol className={`wc-steps rp-wc-files${lines.length > 8 ? ' is-long' : ''}`} aria-label="Files" aria-live="polite">
        {lines.map((l, i) => (
          <FileLine key={`${l.fileName}:${i}`} l={l} />
        ))}
      </ol>
      <div className="rp-wc-foot">
        {b.skipped > 0 && <p className="rp-wc-warn">{skippedNote(b.skipped)}</p>}
        {b.error && (
          <p className="rp-wc-err" role="alert">
            {b.error}
          </p>
        )}
        {b.readError && (
          <p className="rp-wc-err" role="alert">
            {b.readError}
          </p>
        )}
        {done && (
          <p className="rp-wc-res" role="status">
            {resultText(lines)}
          </p>
        )}
        {done && added > 0 && <p className="rp-wc-warn">{READY_LINE}</p>}
      </div>
      {groups.length > 0 && (
        <div className="rp-wc-sum">
          {groups.map((g) => (
            <Group key={g.label} g={g} canRetry={!!b.batch} onRetry={gone(() => api.retry(b.key, g.label))} />
          ))}
          <div className="wc-actions wc-actions--end">
            {retryAll && (
              <button type="button" className="pb-btn wc-btn" onClick={gone(() => api.retry(b.key))}>
                Retry all
              </button>
            )}
            <button type="button" className="pb-btn pb-btn--primary wc-btn" onClick={gone(() => api.skip(b.key))}>
              Skip
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

/** One reason: "X files couldn't be uploaded: <reason>", its files in a dropdown, and Retry when it may. */
function Group({ g, canRetry, onRetry }: { g: SummaryGroup; canRetry: boolean; onRetry: () => void }) {
  const [open, setOpen] = useState(false)
  const id = `rp-wc-g-${g.label.replace(/\W+/g, '-')}`
  return (
    <div
      className="rp-wc-grp"
      onKeyDown={(e) => {
        // Escape closes an open dropdown (retry.r.focus-after-a-retry)
        if (e.key === 'Escape' && open) {
          e.stopPropagation()
          setOpen(false)
        }
      }}
    >
      <div className="rp-wc-grp-h">
        <button className={`rp-wc-grp-t${open ? ' is-open' : ''}`} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span className="rp-wc-grp-chev">
            <Chev />
          </span>
          {g.title}
        </button>
        {/* only the Could not be read group, while it holds a file not yet retried (retry.r.no-retry-for-a-file-not-signed) */}
        {g.retry && canRetry && (
          <button type="button" className="pb-btn wc-btn rp-wc-retry" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
      {open && (
        <ul className="rp-wc-grp-files" id={id}>
          {g.files.map((f, i) => (
            <li key={`${f}:${i}`}>{f}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
