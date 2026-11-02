// The copilot's `onGeneratingResponseChange`, made safe to pass.
//
// `<CopilotChat>` does not call it when answering starts or stops. It calls it from an effect
// whose dependencies are the flag AND the callback itself (`useEffect(() => cb(flag), [flag,
// cb])`), so a callback written inline, a new function on every render, is called again with
// the same `false` after every render of the screen that holds it. A callback that reads the
// case lists again on `false` made each render read them, and each read render again: the
// playbook chat read the person's two conversation lists ten times a second while idle.
//
// `useGeneratingChange` hands the copilot one function for the life of the screen, and calls
// the handler only when the flag really changes: once when a reply starts, once when it ends.
// The flag starts as `false`, so mounting a chat is not a reply that ended.
import { useCallback, useRef } from 'react'

/** Lets a value through only when it differs from the last one let through. */
export function changeGate(initial = false) {
  let last = initial
  return (next: boolean) => {
    if (next === last) return false
    last = next
    return true
  }
}

/** A stable `onGeneratingResponseChange` that runs `handler` only when answering starts or stops. */
export function useGeneratingChange(handler: (generating: boolean) => void) {
  const latest = useRef(handler)
  latest.current = handler
  const gate = useRef<ReturnType<typeof changeGate>>(undefined)
  return useCallback((generating: boolean) => {
    gate.current ??= changeGate()
    if (gate.current(generating)) latest.current(generating)
  }, [])
}
