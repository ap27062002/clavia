// Dictate, as the enterprise chat's composer does it (www carbon Dictation, the browser's
// speech engine): the browser hears continuously and its whole transcript so far comes back
// with every result; a long recording that the browser ends is started again; a recording
// that cannot start says why in a popover (blocked, no microphone, unavailable, cannot
// connect). Where the browser has no speech engine, there is no mic.
import { useCallback, useEffect, useRef, useState } from 'react'

type RecognitionResultList = ArrayLike<ArrayLike<{ transcript: string }>>
type Recognition = {
  continuous: boolean
  interimResults: boolean
  lang: string
  onstart: (() => void) | null
  onresult: ((e: { results: RecognitionResultList }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error?: string }) => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

const Ctor = (): (new () => Recognition) | undefined => {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

/** What a recording that could not go on tells the person (MicrophoneProblemPopover). */
export type MicrophoneProblem = 'blocked' | 'no-microphone' | 'unavailable' | 'connection-trouble'

export const MICROPHONE_PROBLEM_TEXT: Record<MicrophoneProblem, { title: string; description: string }> = {
  blocked: {
    title: 'Microphone access is blocked',
    description: "To use dictation, select the site settings icon in your browser's address bar and allow the microphone.",
  },
  'no-microphone': { title: 'No microphone found', description: 'Connect a microphone, then try again.' },
  unavailable: {
    title: "Your microphone isn't available",
    description: 'Another app or a system setting may be blocking it. Close other apps that use the microphone, then try again in a few seconds.',
  },
  'connection-trouble': {
    title: 'Dictation is having trouble connecting',
    description: 'There may be a problem with your connection or with the service. Try again in a moment.',
  },
}

const SOUNDS = 'https://assets.unifyapps.com/images/platform/enterprise-chat/audio'
const soundEls = new Map<string, HTMLAudioElement>()
/** The enterprise chat's dictation sounds, at its volume; a page not yet clicked plays nothing. */
export function playDictationSound(sound: 'dictation-start' | 'dictation-stop' | 'dictation-disconnected') {
  if (typeof window === 'undefined' || typeof window.Audio === 'undefined') return
  let el = soundEls.get(sound)
  if (!el) {
    el = new Audio(`${SOUNDS}/${sound}.mp3`)
    el.volume = 0.3
    soundEls.set(sound, el)
  }
  el.currentTime = 0
  el.play().catch(() => undefined)
}

const hasNoMicrophone = async () => {
  if (!navigator.mediaDevices?.enumerateDevices) return false
  const devices = await navigator.mediaDevices.enumerateDevices().catch((): MediaDeviceInfo[] => [])
  return !devices.some((d) => d.kind === 'audioinput')
}

/** The popover a recording that never began should open, or null when it simply fails. */
async function problemOnStart(error?: string): Promise<MicrophoneProblem | null> {
  if (await hasNoMicrophone()) return 'no-microphone'
  if (error === 'audio-capture') return 'unavailable'
  return error === undefined || error === 'network' ? 'connection-trouble' : null
}

// Firefox and Android end a continuous session at once, so they hear one phrase at a time
const continuousOk = () => !/firefox|android/i.test(navigator.userAgent)

export interface DictationEvents {
  /** The session's whole transcript so far, interim words included. */
  onResult: (transcript: string) => void
  /** The browser ended the session and a new one began: its transcript starts empty. */
  onRestart: () => void
  /** The recording ended on its own, with nothing to say about why. */
  onFailure: () => void
}

export function useDictation(events: DictationEvents) {
  const [listening, setListening] = useState(false)
  const [problem, setProblem] = useState<MicrophoneProblem | null>(null)
  const rec = useRef<Recognition | null>(null)
  const want = useRef(false)
  const heard = useRef(false)
  const on = useRef(events)
  useEffect(() => {
    on.current = events
  }, [events])
  const supported = !!Ctor()

  const end = useCallback(() => {
    want.current = false
    const r = rec.current
    rec.current = null
    if (r) {
      r.onend = r.onerror = r.onresult = r.onstart = null
      try {
        r.stop()
      } catch {
        // already ended
      }
    }
    setListening(false)
  }, [])

  const fail = useCallback(
    (error?: string) => {
      const began = heard.current
      end()
      if (error === 'not-allowed' || error === 'service-not-allowed') return setProblem('blocked')
      if (!began) {
        void problemOnStart(error).then((p) => (p ? setProblem(p) : on.current.onFailure()))
        return
      }
      on.current.onFailure()
    },
    [end],
  )

  const open = useCallback(
    () => {
      const C = Ctor()
      if (!C) return
      const r = new C()
      r.continuous = continuousOk()
      r.interimResults = true
      r.lang = 'en-US'
      r.onstart = () => {
        heard.current = true
      }
      r.onresult = (e) => {
        const parts: string[] = []
        for (let i = 0; i < e.results.length; i++) parts.push(e.results[i]![0]!.transcript)
        on.current.onResult(parts.join(' '))
      }
      r.onerror = (e) => {
        if (e.error === 'aborted' || e.error === 'no-speech') return
        fail(e.error)
      }
      // the browser ends long or quiet sessions; while the person still records, start again
      r.onend = () => {
        if (!want.current || rec.current !== r) return
        on.current.onRestart()
        open()
      }
      rec.current = r
      try {
        r.start()
      } catch {
        // a restart that cannot begin ends the recording, keeping what was heard
        if (rec.current === r) fail()
      }
    },
    [fail],
  )

  const start = useCallback(() => {
    if (want.current) return
    setProblem(null)
    want.current = true
    heard.current = false
    setListening(true)
    open()
  }, [open])

  useEffect(() => () => end(), [end])

  return { supported, listening, problem, dismissProblem: () => setProblem(null), start, stop: end }
}
