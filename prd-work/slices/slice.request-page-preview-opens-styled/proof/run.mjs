// Records the pane while a version opens, in headless Chromium (Playwright's bundled build):
//  - every animation frame, from inside the page: is the plain text there, is a drawn frame visible,
//    at what scale, and what the pane says;
//  - a screenshot of the pane every ~50 ms, compared byte for byte with the settled page and with the
//    loading note, so any other picture on screen (plain text, unstyled fonts, a page at the wrong size)
//    shows up as "other".
// Usage: node run.mjs <port> <label>   (PLAYWRIGHT=<path to the playwright package> if not resolvable)
import { createRequire } from 'module'
import fs from 'fs'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright')
const port = process.argv[2] || '5261'
const label = (process.argv[3] || 'branch') + (process.env.BUILD_MS ? `-build${process.env.BUILD_MS}ms` : '') + (process.env.THROTTLE ? `-cpu${process.env.THROTTLE}x` : '')
const cases = (process.env.CASES || 'stored,build').split(',')
const browser = await chromium.launch()
const out = {}

function logger() {
  const log = []
  window.__frames = log
  const t0 = performance.now()
  const tick = () => {
    const plain = document.querySelector('#plain')
    const frame = document.querySelector('iframe.docx-view-frame')
    const fs = frame && getComputedStyle(frame)
    const notes = [...document.querySelectorAll('.docx-preview-note, .rqp-live-bar span')].filter((n) => n.offsetParent && n.textContent && getComputedStyle(n).visibility === 'visible').map((n) => n.textContent)
    log.push({
      t: Math.round(performance.now() - t0),
      plain: !!plain,
      frame: frame ? (fs.visibility === 'visible' ? 'visible' : 'hidden') : 'none',
      transform: frame ? fs.transform : null,
      notes,
    })
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

for (const c of cases) {
  const page = await browser.newPage({ viewport: { width: 760, height: 960 } })
  await page.addInitScript(logger)
  // THROTTLE=<n>: a CPU n times slower (Chrome DevTools' throttling), so a slow laptop's in-between pictures show
  if (process.env.THROTTLE) {
    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.THROTTLE) })
  }
  // the stored file arrives after 300 ms, as over a real network
  await page.route('**/sample.docx*', async (route) => {
    await new Promise((r) => setTimeout(r, 300))
    await route.continue()
  })
  const shots = []
  const t0 = Date.now()
  await page.goto(`http://localhost:${port}/?case=${c}&buildMs=${process.env.BUILD_MS || 2500}`)
  let settledAt = null
  const fontWhileVisible = []
  while (Date.now() - t0 < 25000) {
    const buf = await page.screenshot({ clip: { x: 0, y: 0, width: 700, height: 900 } })
    shots.push({ t: Date.now() - t0, buf, at: await page.evaluate(() => (window.__frames ?? []).at(-1) ?? null) })
    const shown = await page.evaluate(() => !!document.querySelector('.docx-view[data-state="drawn"]') && !!document.querySelector('iframe.docx-view-frame') && getComputedStyle(document.querySelector('iframe.docx-view-frame')).visibility === 'visible')
    // while the drawn page is visible: are the frame's fonts still loading? (any 'loading' here is a font flash)
    if (shown) {
      const f = page.frames().find((fr) => fr !== page.mainFrame())
      const st = f ? await f.evaluate(() => document.fonts.status).catch(() => 'unreadable') : 'no frame'
      fontWhileVisible.push(st)
    }
    if (shown && settledAt === null) settledAt = Date.now() - t0
    if (settledAt !== null && Date.now() - t0 > settledAt + 1500) break
    await page.waitForTimeout(50)
  }
  await page.waitForTimeout(500)
  const final = await page.screenshot({ clip: { x: 0, y: 0, width: 700, height: 900 } })
  const frames = await page.evaluate(() => window.__frames)
  // inside the frame: are the stand-in fonts loaded (Playwright reaches the sandboxed frame through the browser)?
  let fonts = null
  try {
    const f = page.frames().find((fr) => fr !== page.mainFrame())
    fonts = f ? await f.evaluate(() => ({ status: document.fonts.status, calibri: document.fonts.check('11pt Calibri'), faces: [...document.fonts].map((x) => `${x.family} ${x.weight} ${x.style} ${x.status}`) })) : null
  } catch (e) {
    fonts = { error: String(e).split('\n')[0] }
  }
  // each screenshot, byte for byte: the settled page, or another picture. Each distinct picture is saved
  // once (pictures/<label>-<case>-<n>-<first seen>ms.png), with what the page held then as a hint.
  const pics = []
  const kinds = []
  fs.mkdirSync('pictures', { recursive: true })
  for (const s of shots) {
    let n = pics.findIndex((p) => Buffer.compare(p, s.buf) === 0)
    if (n < 0) {
      n = pics.push(s.buf) - 1
      fs.writeFileSync(`pictures/${label}-${c}-${n}-${s.t}ms.png`, s.buf)
    }
    const fr = s.at
    const hint = fr?.plain ? 'plain text' : fr?.frame === 'visible' ? 'drawn page' : fr?.notes.length ? fr.notes.join(' | ') : 'nothing yet'
    kinds.push({ t: s.t, kind: Buffer.compare(s.buf, final) === 0 ? 'styled page (as settled)' : `picture ${n} (${hint})` })
  }
  fs.writeFileSync(`pictures/${label}-${c}-final.png`, final)
  // the run of what was on screen, merged
  const runs = []
  for (const k of kinds) if (runs.at(-1)?.kind !== k.kind) runs.push({ from: k.t, kind: k.kind })
  const plainFrames = frames.filter((f) => f.plain).length
  const visibleFrames = frames.filter((f) => f.frame === 'visible')
  const firstVisible = visibleFrames[0] ?? null
  const transforms = [...new Set(visibleFrames.map((f) => f.transform))]
  const noteRuns = []
  for (const f of frames) {
    const k = f.plain ? 'PLAIN TEXT' : f.frame === 'visible' ? 'drawn page' : (f.notes.join(' | ') || '(blank)')
    if (noteRuns.at(-1)?.k !== k) noteRuns.push({ at: f.t, k })
  }
  out[c] = { screenshots: shots.length, distinctPictures: pics.length, screens: runs, animationFrames: frames.length, framesWithPlainText: plainFrames, firstVisibleFrameAt: firstVisible?.t ?? null, scalesWhileVisible: transforms, whatShowedPerFrame: noteRuns, fontsInFrame: fonts, frameFontStatusWhileVisible: [...new Set(fontWhileVisible)], builds: await page.evaluate(() => window.__builds ?? 0) }
  await page.close()
}
await browser.close()
fs.writeFileSync(`result-${label}.json`, JSON.stringify(out, null, 2))
console.log(JSON.stringify(out, null, 2))
