// One call at a time per control (LB-127, dec.2026-10-29.one-call-at-a-time-per-control).
//
// Every Intake control that writes keeps its own busy state, and its handler tests a flag that is
// set SYNCHRONOUSLY before the call starts. A react-query `isPending` alone is not enough: it only
// changes on the next render, so two presses inside one frame (a double click, Enter held down, a
// dropdown item picked twice) both read `false` and both send. A second press while the first call
// runs is dropped, not queued.
import { useCallback, useRef, useState } from 'react'

/** A gate that lets one piece of work run at a time and drops whatever arrives meanwhile. */
export function oneAtATime() {
  let running = false
  return {
    get running() {
      return running
    },
    /** Runs `work`, or answers `undefined` at once without running it when work is already running. */
    async run<T>(work: () => Promise<T>): Promise<T | undefined> {
      if (running) return undefined
      running = true
      try {
        return await work()
      } finally {
        running = false
      }
    },
  }
}

/** `oneAtATime` for a component: `run` drops a second press, `busy` drives the control's own disabled state. */
export function useOneAtATime() {
  const gate = useRef(oneAtATime())
  const [busy, setBusy] = useState(false)
  const run = useCallback(async <T,>(work: () => Promise<T>): Promise<T | undefined> => {
    if (gate.current.running) return undefined
    setBusy(true)
    try {
      return await gate.current.run(work)
    } finally {
      setBusy(false)
    }
  }, [])
  return { run, busy }
}
