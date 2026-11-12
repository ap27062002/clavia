// ONE DOCUMENTS READ PER UPLOAD (LB-580). The open editor's sync, every 2 s, reports each round
// that took someone else's change, so the request page reads its documents again (the row's
// clashes, its Word line). An upload's or a comparison's own words land in the live doc over
// several rounds, each reporting: with the page's own read after the work, one upload read the
// documents three times, each read running the whole `Legal Intake | List Documents` automation.
//
// The reports are gathered here into one read, held while the page's own document work runs.
// A report is dropped only as the echo of that work: it came while the work ran or within the
// wait after it ended, and the page read the documents itself since the work started (its
// closing read, however long that read took), so that read already answers it. Every other
// report is read, whatever else the page read meanwhile.

export interface RemoteDocs {
  /** the editor took someone else's change */
  report(): void
  /** the page read the documents itself */
  asked(): void
  /** the page's own document work started */
  workStarted(): void
  /** the page's own document work ended (its own read comes with it) */
  workEnded(): void
  /** the page closed */
  stop(): void
}

export function remoteDocs(o: {
  /** how long reports are gathered into one read, and how long after the page's own work its echoes come */
  wait: number
  /** the page's own document work is running */
  busy: () => boolean
  /** read the documents */
  read: () => void
  now?: () => number
}): RemoteDocs {
  const now = o.now ?? Date.now
  let askedAt = -Infinity
  let startedAt = -Infinity
  let endedAt = -Infinity
  let lastReport = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const clear = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = undefined
  }
  // the reports are the page's own work landing, and the page read the documents since it started
  const echo = () => lastReport <= endedAt + o.wait && askedAt >= startedAt
  const fire = () => {
    timer = undefined
    if (o.busy()) {
      timer = setTimeout(fire, o.wait)
      return
    }
    if (echo()) return
    o.read()
  }
  return {
    report() {
      lastReport = now()
      clear()
      timer = setTimeout(fire, o.wait)
    },
    asked() {
      askedAt = now()
    },
    workStarted() {
      startedAt = now()
    },
    workEnded() {
      endedAt = now()
    },
    stop: clear,
  }
}
