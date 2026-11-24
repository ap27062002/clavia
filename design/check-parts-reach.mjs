#!/usr/bin/env node
/**
 * Proves a theme reaches every part: opens each story under components/ui and components/blocks
 * in headless Chrome, notes every element's colours, sets every --cv- colour token to a loud
 * test colour, and checks each colour changed.
 *
 *   (in app/) node_modules/.bin/storybook dev -p 6006 --no-open     start Storybook first
 *   node design/check-parts-reach.mjs [--url http://localhost:6006] [--mode root|scoped|both]
 *
 * root:   the tokens change on :root, as a theme for the whole app does.
 * scoped: they change only inside .cv-app.word-review and .word-review-portal, as the review
 *         theme does (design/themes/word-review.json). Dialog dimmers draw outside that part of
 *         the page, so they are expected to stay; they are listed but do not fail the run.
 * Exits 1 if any other colour did not change. Needs Google Chrome and Node 22 or later.
 */
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const arg = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback)
const base = arg('--url', 'http://localhost:6006')
const mode = arg('--mode', 'both')
if (!['root', 'scoped', 'both'].includes(mode)) {
  console.error(`parts reach: --mode must be root, scoped or both, not "${mode}"`)
  process.exit(2)
}
const modes = mode === 'both' ? ['root', 'scoped'] : [mode]
const chromePath = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// Runs inside the story page. Returns { hit, misses }.
const measure = (mode) => `(async () => {
  const pal = ['#FF2FB3','#00D5FF','#001A80','#0055FF','#7A00FF','#00B341','#FF6A00','#FFF700','#FF0000','#00FFAA','#AA00FF','#0000FF','#FF00FF','#808000','#00FFFF','#FF8800','#4400FF','#88FF00','#FF0088','#008888','#880000','#000088','#AAAA00','#00AA00','#AA0000','#0088FF','#FF4400','#44FF00','#8800FF','#00FF44','#123456','#654321','#ABCDEF','#FEDCBA','#13579B','#2468AC','#97531F','#ACE024','#BDF135','#C0FFEE','#5A5A00','#005A5A','#5A005A','#A0A0FF','#FFA0A0','#A0FFA0','#FA0FA0','#0FA0FA','#F0A0F0','#0AF0AF'];
  const clear = (x) => x === 'transparent' || /^rgba\\([^)]*,\\s*0\\)$/.test(x) || /\\/\\s*0\\)$/.test(x);
  const read = () => { const out = new Map(); for (const el of document.body.querySelectorAll('*')) { if (el.closest('svg') || ['IFRAME','STYLE','SCRIPT'].includes(el.tagName)) continue; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue; const c = {}; if (!clear(cs.backgroundColor)) c.bg = cs.backgroundColor; if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) c.text = cs.color; for (const s of ['Top','Right','Bottom','Left']) if (parseFloat(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] !== 'none' && !clear(cs['border' + s + 'Color'])) { c.border = cs['border' + s + 'Color']; break; } if (c.bg || c.text || c.border) out.set(el, c); } return out; };
  await new Promise(r => setTimeout(r, 600));
  const calm = document.createElement('style'); calm.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.appendChild(calm);
  const rootCs = getComputedStyle(document.documentElement);
  const names = [...new Set([...document.styleSheets].flatMap(s => { try { return [...s.cssRules] } catch { return [] } }).flatMap(r => r.style ? [...r.style].filter(p => p.startsWith('--cv-')) : []))].filter(n => /^(#|rgb|var\\(--cv-)/.test(rootCs.getPropertyValue(n).trim()));
  let sel = ':root';
  if ('${mode}' === 'scoped') { document.querySelector('.cv-app')?.classList.add('word-review'); document.querySelectorAll('[data-radix-popper-content-wrapper], [role=dialog], [role=alertdialog]').forEach(n => n.classList.add('word-review-portal')); sel = '.cv-app.word-review, .word-review-portal'; }
  await new Promise(r => setTimeout(r, 120));
  const before = read();
  const loud = document.createElement('style'); loud.textContent = sel + '{' + names.map((n, i) => n + ':' + pal[i % pal.length] + '!important;').join('') + '}'; document.head.appendChild(loud);
  await new Promise(r => setTimeout(r, 150));
  const after = read();
  let hit = 0; const misses = [];
  for (const [el, c] of before) { const a = after.get(el); for (const k of ['bg', 'text', 'border']) { if (!c[k]) continue; if (a && a[k] && a[k] !== c[k]) hit++; else misses.push({ k, colour: c[k], dimmer: /cv-scrim/.test(String(el.className)), el: String(el.className || el.tagName).slice(0, 50) }); } }
  return { hit, misses };
})()`

async function main() {
  const ids = Object.values((await (await fetch(`${base}/index.json`)).json()).entries)
    .filter((e) => e.type === 'story' && /^(ui|blocks)-/.test(e.id))
    .map((e) => e.id)
  if (ids.length === 0) throw new Error(`no ui or blocks stories at ${base}`)

  const profile = mkdtempSync(join(tmpdir(), 'parts-reach-'))
  const port = 9300 + Math.floor(Math.random() * 500)
  const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' })
  try {
    let target
    for (let i = 0; i < 50 && !target; i++) {
      await new Promise((r) => setTimeout(r, 200))
      target = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((list) => list.find((t) => t.type === 'page')).catch(() => undefined)
    }
    if (!target) throw new Error('Chrome did not start')
    const ws = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j })
    let next = 0
    const waiting = new Map()
    const loads = []
    ws.onmessage = ({ data }) => {
      const msg = JSON.parse(data)
      if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id) }
      if (msg.method === 'Page.loadEventFired') loads.splice(0).forEach((r) => r())
    }
    const send = (method, params = {}) => new Promise((r) => { const id = ++next; waiting.set(id, r); ws.send(JSON.stringify({ id, method, params })) })
    await send('Page.enable')

    let failed = false
    for (const mode of modes) {
      let hit = 0, missed = 0, dimmers = 0, full = 0
      const bad = []
      for (const id of ids) {
        const loaded = new Promise((r) => { loads.push(r); setTimeout(r, 8000) })
        await send('Page.navigate', { url: `${base}/iframe.html?id=${id}&viewMode=story` })
        await loaded
        const res = await send('Runtime.evaluate', { expression: measure(mode), awaitPromise: true, returnByValue: true })
        const value = res.result?.result?.value
        if (!value) { bad.push(`${id}: could not measure`); continue }
        if (value.hit + value.misses.length === 0) { bad.push(`${id}: drew nothing coloured to measure`); continue }
        hit += value.hit
        const real = value.misses.filter((m) => !(mode === 'scoped' && m.dimmer))
        dimmers += value.misses.length - real.length
        missed += real.length
        if (real.length === 0) full++
        for (const m of real) bad.push(`${id}: ${m.k} ${m.colour} on ${m.el}`)
      }
      const total = hit + missed + dimmers
      console.log(`${mode}: ${ids.length} stories, ${full} fully reached; ${hit} of ${total} coloured elements changed (${(Math.floor((1000 * hit) / total) / 10).toFixed(1)}%)${dimmers ? `; ${dimmers} dialog dimmers outside the themed part, as expected` : ''}`)
      for (const b of bad.slice(0, 30)) console.log(`  missed: ${b}`)
      if (bad.length) failed = true
    }
    ws.close()
    process.exitCode = failed ? 1 : 0
  } finally {
    chrome.kill()
    rmSync(profile, { recursive: true, force: true })
  }
}

main().catch((e) => {
  console.error(`parts reach: ${e.message}`)
  process.exit(1)
})
