// Clavia's first read of a request (LB-559): the working card in the AI summary's place while
// `Legal Intake | Request Summary` gives its first answer, as the prototype's startReadingCard
// draws it. The read answers once, so its steps are paced. A failed read turns the step it
// reached red, with Try again (the same read again) and no Close (PM, LB-571 question 3, answer C);
// a refusal shows nothing, as before.
import { useEffect, useState } from 'react'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT, type Work } from '@/clavia/shared/waitCards'
import { failRun, retryRun, startRun } from '@/clavia/shared/workingSteps'

export function ReadingCard({ work, fetching, failed, onRetry }: { work: Work; fetching: boolean; failed: string | undefined; onRetry: () => void }) {
  const [run, setRun] = useState(() => startRun(Date.now()))
  const count = work.steps.length
  useEffect(() => {
    // the read failed: red where it had got to; a new read (Try again) runs on from there
    if (failed && !fetching) setRun((x) => (x.failed == null ? failRun(x, Date.now(), count, WAIT.read.beatMs, failed) : x))
    else if (fetching) setRun((x) => (x.failed != null ? retryRun(x, Date.now()) : x))
  }, [failed, fetching, count])
  return (
    <RunCard work={work} run={run} beatMs={WAIT.read.beatMs} slow={WAIT.read.slow} onRetry={onRetry} />
  )
}
