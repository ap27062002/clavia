// Dictate, beside send, as the enterprise chat's composer has it: speak and the words land in
// the box. Uses the browser's own speech recognition; where the browser has none, the button
// is not shown.
import { useCallback, useEffect, useRef, useState } from 'react'

type Recognition = {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null
  onend: (() => void) | null
  onerror: (() => void) | null
  start: () => void
  stop: () => void
}

const Ctor = (): (new () => Recognition) | undefined => {
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

/** `onText`: each finished phrase, to add to what is already in the box. */
export function useDictation(onText: (phrase: string) => void) {
  const [listening, setListening] = useState(false)
  const rec = useRef<Recognition | null>(null)
  const sink = useRef(onText)
  useEffect(() => {
    sink.current = onText
  }, [onText])
  const supported = typeof window !== 'undefined' && !!Ctor()

  const stop = useCallback(() => rec.current?.stop(), [])
  const start = useCallback(() => {
    const C = Ctor()
    if (!C) return
    const r = new C()
    r.continuous = true
    r.interimResults = false
    r.lang = navigator.language || 'en-US'
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]
        if (res?.isFinal) sink.current(res[0].transcript.trim())
      }
    }
    r.onend = () => setListening(false)
    r.onerror = () => setListening(false)
    rec.current = r
    r.start()
    setListening(true)
  }, [])

  useEffect(() => () => rec.current?.stop(), [])

  return { supported, listening, toggle: listening ? stop : start }
}
