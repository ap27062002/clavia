// Runs the live sync (loop.ts) for as long as the Word pane is open (LB-535, LB-433). Mounted once
// by WordPane, so it keeps running while the person switches between Ask and Playbook; the Word
// test page (src/word/dev) mounts it with its fake Clavia instead of the real automation.
import { useEffect, useRef, useState } from 'react'
import { useWordAddinSync, type WordAddinCall } from '@/data/wordAddinSync'
import { openDocument, whenOfficeReady } from '@/word/office'
import { createLiveSync, type LiveSync, type LiveSyncState, type WordPort } from './loop'
import { canLiveSync, officePort } from './officePort'

export function useWordLiveSync(options: { call?: WordAddinCall; port?: WordPort } = {}): LiveSyncState {
  const real = useWordAddinSync()
  const call = useRef<WordAddinCall>(options.call ?? real)
  call.current = options.call ?? real
  const port = options.port ?? officePort
  const [state, setState] = useState<LiveSyncState>({ k: 'starting' })

  useEffect(() => {
    let loop: LiveSync | undefined
    let gone = false
    void whenOfficeReady().then((host) => {
      if (gone) return
      if (host !== 'Word' || !canLiveSync()) {
        setState({ k: 'off', why: 'This Word cannot hand its file to Clavia.' })
        return
      }
      loop = createLiveSync({
        port,
        call: (input) => call.current(input),
        url: openDocument().url ?? '',
        onState: setState,
      })
      void loop.start()
    })
    // a pane shown again catches up at once rather than at the next poll
    const onView = () => {
      if (document.visibilityState === 'visible') loop?.wake()
    }
    document.addEventListener('visibilitychange', onView)
    return () => {
      gone = true
      loop?.stop()
      document.removeEventListener('visibilitychange', onView)
    }
  }, [port])

  // for a person checking it from Word's developer tools
  useEffect(() => {
    ;(window as { __claviaLiveSync?: LiveSyncState }).__claviaLiveSync = state
  }, [state])

  return state
}
