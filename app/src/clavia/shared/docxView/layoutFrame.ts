// Ours (loop3, 2026-11-17): a hidden frame to lay drawn pages out in, for a pass that needs to know
// where things land (line numbers, column breaks). Same shape as the page cut's (paginate.ts
// measuringFrame): the viewer's CSP and styles, no script, laid out once the stand-in fonts are in.

const FONT_WAIT_MS = 1500
const delay = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

export interface LayoutFrame {
  doc: Document
  close: () => void
}

/** `html` laid out in a hidden frame `width` px wide; undefined when there is no DOM to do it in. */
export async function openLayoutFrame(html: string, css: string, csp: string, width: number): Promise<LayoutFrame | undefined> {
  if (typeof document === 'undefined' || !document.body) return undefined
  const frame = document.createElement('iframe')
  // allow-same-origin only, so this page can measure it; no allow-scripts: nothing in it runs
  frame.setAttribute('sandbox', 'allow-same-origin')
  frame.setAttribute('aria-hidden', 'true')
  frame.tabIndex = -1
  frame.style.cssText = `position:fixed;left:-100000px;top:0;width:${Math.ceil(width)}px;height:600px;border:0;visibility:hidden;pointer-events:none`
  const close = () => frame.remove()
  try {
    const loaded = new Promise<void>((done) => frame.addEventListener('load', () => done(), { once: true }))
    frame.srcdoc = `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${csp}"><style>${css.replace(/</g, '\\3c ')}</style></head><body>${html}</body></html>`
    document.body.appendChild(frame)
    await loaded
    const doc = frame.contentDocument
    if (!doc) {
      close()
      return undefined
    }
    await Promise.race([Promise.all([...(doc.fonts ?? [])].map((face) => face.load().catch(() => undefined))), delay(FONT_WAIT_MS)])
    return { doc, close }
  } catch (failure) {
    close()
    throw failure
  }
}

/** The widest page under `root`, in px, plus room: the frame's width. */
export function frameWidth(root: ParentNode, className: string): number {
  const widths = [...root.querySelectorAll<HTMLElement>(`section.${className}`)].map((p) => Number.parseFloat(p.style.width) * (96 / 72)).filter(Number.isFinite)
  return Math.max(800, ...widths) + 80
}
