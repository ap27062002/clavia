// The recording row of the enterprise chat's composer (www carbon DictationRecordingControls,
// DictationLevelMeter, MicrophoneProblemPopover): a waveform of the microphone's loudness,
// then outlined ✕ (Cancel) and ✓ (Done), in place of the mic and send while it records.
import { useEffect, useRef } from 'react'
import { MICROPHONE_PROBLEM_TEXT, playDictationSound, type MicrophoneProblem } from '@/clavia/chat/useDictation'
import '@/clavia/chat/dictation.css'

// one reading of the microphone becomes one bar; 16 bars, 7px apart, 2px wide
const MS_PER_BAR = 89
const BAR_WIDTH = 2
const BAR_PITCH = 7
const VISIBLE_BARS = 16
const MIN_BAR_HEIGHT = 2
const RIGHT_INSET = 5
// bars this close to either end shrink, so the waveform fades out instead of being cut off
const EDGE_FADE = 21
// below this the room is silent; above it a bar follows the square root of the loudness
const NOISE_FLOOR = 0.015
const LIFT = 2.2

const rmsOf = (samples: Uint8Array) => {
  let sum = 0
  for (const s of samples) {
    const c = (s - 128) / 128
    sum += c * c
  }
  return Math.sqrt(sum / samples.length)
}
export const barLevel = (samples: Uint8Array) => {
  const above = Math.max(0, rmsOf(samples) - NOISE_FLOOR) / (1 - NOISE_FLOOR)
  return Math.min(1, Math.sqrt(above) * LIFT)
}

function drawBars(svg: SVGSVGElement, levels: number[], slide: number) {
  const width = svg.clientWidth
  const height = svg.clientHeight
  const newestX = width - RIGHT_INSET - BAR_WIDTH - slide
  while (svg.childNodes.length < levels.length) {
    const bar = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    bar.setAttribute('width', String(BAR_WIDTH))
    bar.setAttribute('rx', String(BAR_WIDTH / 2))
    bar.setAttribute('fill', 'currentColor')
    svg.appendChild(bar)
  }
  while (svg.childNodes.length > levels.length && svg.lastChild) svg.removeChild(svg.lastChild)
  levels.forEach((level, i) => {
    const x = newestX - (levels.length - 1 - i) * BAR_PITCH
    const toEdge = Math.min(x, width - (x + BAR_WIDTH))
    const fade = toEdge >= EDGE_FADE ? 0 : 1 - Math.max(0, toEdge) / EDGE_FADE
    const edgeScale = Math.sqrt(Math.max(0, 1 - fade * fade))
    const h = Math.max(MIN_BAR_HEIGHT, (MIN_BAR_HEIGHT + (height - MIN_BAR_HEIGHT) * level) * edgeScale)
    const bar = svg.childNodes[i] as SVGRectElement
    bar.setAttribute('x', x.toFixed(2))
    bar.setAttribute('y', (height / 2 - h / 2).toFixed(2))
    bar.setAttribute('height', h.toFixed(2))
  })
}

/** The waveform: a new bar on the right every 89ms, sliding left. Drawn straight to the svg. */
function LevelMeter() {
  const svgRef = useRef<SVGSVGElement>(null)
  useEffect(() => {
    let analyser: AnalyserNode | null = null
    let samples: Uint8Array<ArrayBuffer> | null = null
    let release = () => {}
    let disposed = false
    if (navigator.mediaDevices?.getUserMedia && typeof AudioContext !== 'undefined') {
      navigator.mediaDevices
        .getUserMedia({ audio: true, video: false })
        .then(async (stream) => {
          const ctx = new AudioContext()
          const stop = () => {
            stream.getTracks().forEach((t) => t.stop())
            void ctx.close().catch(() => undefined)
          }
          if (disposed) return stop()
          release = stop
          if (ctx.state === 'suspended') await ctx.resume().catch(() => undefined)
          if (disposed) return
          const node = ctx.createAnalyser()
          node.fftSize = 1024
          node.smoothingTimeConstant = 0.2
          ctx.createMediaStreamSource(stream).connect(node)
          analyser = node
          samples = new Uint8Array(1024)
        })
        // no microphone for the meter: it stays empty while dictation carries on
        .catch(() => undefined)
    }
    const levels: number[] = []
    let last = 0
    let frame = requestAnimationFrame(function draw(now) {
      const svg = svgRef.current
      if (svg && analyser && samples) {
        if (now - last >= MS_PER_BAR) {
          last = now - ((now - last) % MS_PER_BAR)
          analyser.getByteTimeDomainData(samples)
          levels.push(barLevel(samples))
          const max = Math.max(1, Math.floor(svg.clientWidth / BAR_PITCH))
          if (levels.length > max) levels.splice(0, levels.length - max)
        }
        drawBars(svg, levels, ((now - last) / MS_PER_BAR) * BAR_PITCH)
      }
      frame = requestAnimationFrame(draw)
    })
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      release()
    }
  }, [])
  return (
    <span className="dict-meter" aria-hidden="true" style={{ width: VISIBLE_BARS * BAR_PITCH }}>
      <svg ref={svgRef} />
    </span>
  )
}

const X = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
)
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

/**
 * Mounted only while recording: mounting plays the start sound, and the stop sound plays when
 * it goes, unless the recording failed (the disconnected sound plays then instead).
 */
export function DictationRecordingControls({ onCancel, onAccept, failed }: { onCancel: () => void; onAccept: () => void; failed: { current: boolean } }) {
  useEffect(() => {
    playDictationSound('dictation-start')
    return () => {
      if (!failed.current) playDictationSound('dictation-stop')
    }
  }, [failed])
  return (
    <span className="dict-row">
      <LevelMeter />
      <button type="button" className="dict-btn" aria-label="Cancel dictation" title="Cancel" onMouseDown={(e) => e.preventDefault()} onClick={onCancel}>
        <X />
      </button>
      <button type="button" className="dict-btn" aria-label="Finish dictation" title="Done" onMouseDown={(e) => e.preventDefault()} onClick={onAccept}>
        <Check />
      </button>
    </span>
  )
}

/** Why the mic could not record, above it, until Got it. */
export function MicrophoneProblemPopover({ problem, onDismiss }: { problem: MicrophoneProblem; onDismiss: () => void }) {
  const copy = MICROPHONE_PROBLEM_TEXT[problem]
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onDismiss()
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [onDismiss])
  return (
    <div className="dict-pop" role="dialog" aria-label={copy.title} onClick={(e) => e.stopPropagation()}>
      <div className="dict-pop-t">{copy.title}</div>
      <div className="dict-pop-d">{copy.description}</div>
      <div className="dict-pop-a">
        <button type="button" onClick={onDismiss}>
          Got it
        </button>
      </div>
    </div>
  )
}
