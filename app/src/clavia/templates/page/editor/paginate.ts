// Area C — the wording page by page, as its Word file lays it out (feat.template-page.scope.layout "the wording in the
// middle, page by page", feat.template-page.scope.wording "shown as its Word file lays it out"). Drawn as the prototype
// draws it (prototype/src/modules.js mxPaginate): Letter sheets, 8.5in wide with 1in margins, scaled by --pz (the
// sheet's width / 816px), with the canvas between them. The sheet stays one element, so typing is untouched: a break is
// a spacer between two blocks that fills the rest of its page, shows the gap and starts the next page at its top
// margin. A paragraph that would not fit moves to the next page whole. Repaints on a resize and on any change to the text.
//
// The spacers are not React's: they sit between the paragraphs React keeps, carry no data-block-id and are not
// typed into, and they are taken away and put back on each pass.

/** The canvas between two pages, in px. */
export const PAGE_GAP = 20
/** A Letter page at 96 dpi: 8.5in. */
const PAGE_W = 816

/** Starts paginating `body` inside `sheet`; returns the stop. */
export function paginate(sheet: HTMLElement, body: HTMLElement, scroller: HTMLElement | null): () => void {
  let busy = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let w0 = 0
  let last = ''
  let stopped = false
  const blocksOf = () => [...body.children].filter((x) => !x.classList.contains('mx-pg')) as HTMLElement[]
  const sigOf = (blocks: HTMLElement[]) => `${sheet.offsetWidth}:${blocks.map((x) => x.offsetHeight).join(',')}`
  const run = () => {
    if (stopped || !sheet.isConnected || busy) return
    // typing that leaves every block the same height moves no page; only a new line, block or width does
    const blocks = blocksOf()
    if (sigOf(blocks) === last) return
    busy = true
    const y = scroller?.scrollTop
    for (const x of body.querySelectorAll(':scope > .mx-pg')) x.remove()
    body.style.paddingBottom = ''
    const w = sheet.offsetWidth
    // type and margins at Word's size for this page's width; the strip above the sheet reads it too
    ;(sheet.parentElement ?? sheet).style.setProperty('--pz', (w / PAGE_W).toFixed(4))
    const cs = getComputedStyle(sheet)
    // a page's top margin is its side margin
    const padT = parseFloat(cs.paddingLeft) || 0
    const padB = parseFloat(cs.paddingBottom) || 0
    const pageH = Math.round((w * 11) / 8.5)
    const step = pageH + PAGE_GAP
    const origin = () => sheet.getBoundingClientRect().top
    const top = (el: Element) => el.getBoundingClientRect().top - origin()
    const bot = (el: Element) => el.getBoundingClientRect().bottom - origin()
    let k = 0
    for (const el of blocks) {
      const limit = k * step + pageH - padB
      // fits, or is already first on its page
      if (bot(el) <= limit || top(el) <= k * step + padT + 1) continue
      const br = document.createElement('div')
      br.className = 'mx-pg'
      br.contentEditable = 'false'
      br.setAttribute('aria-hidden', 'true')
      const gap = document.createElement('span')
      gap.className = 'mx-pg-gap'
      br.append(gap)
      el.before(br)
      br.style.height = `${(k + 1) * step + padT - top(br)}px`
      gap.style.top = `${k * step + pageH - sheet.clientTop}px`
      k++
      // a block taller than a page runs on; the next page starts after it
      while (bot(el) > k * step + pageH - padB) k++
    }
    // the last page is a whole page
    const short = (k + 1) * step - PAGE_GAP - sheet.offsetHeight
    if (short > 0) body.style.paddingBottom = `${short}px`
    if (scroller && y != null && scroller.scrollTop !== y) scroller.scrollTop = y
    last = sigOf(blocks)
    mo?.takeRecords()
    busy = false
  }
  const later = () => {
    clearTimeout(timer)
    timer = setTimeout(run, 140)
  }
  const mo = typeof MutationObserver === 'function' ? new MutationObserver(later) : null
  mo?.observe(body, { childList: true, subtree: true, characterData: true })
  const ro =
    typeof ResizeObserver === 'function'
      ? new ResizeObserver(() => {
          if (sheet.offsetWidth && sheet.offsetWidth !== w0) {
            w0 = sheet.offsetWidth
            later()
          }
        })
      : null
  ro?.observe(sheet)
  void document.fonts?.ready.then(later)
  run()
  return () => {
    stopped = true
    clearTimeout(timer)
    mo?.disconnect()
    ro?.disconnect()
  }
}
