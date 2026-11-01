import { useEffect, useState } from 'react'

/**
 * True while `on` is, and for `ms` after it turns false: how long a closing fold keeps what it
 * is folding away on the page, so the motion has something to move. Turning `on` back before
 * the time is up cancels the wait.
 */
export function useTrailing(on: boolean, ms: number): boolean {
  const [trailing, setTrailing] = useState(on)
  useEffect(() => {
    if (on) {
      setTrailing(true)
      return
    }
    const timer = setTimeout(() => setTrailing(false), ms)
    return () => clearTimeout(timer)
  }, [on, ms])
  return on || trailing
}
