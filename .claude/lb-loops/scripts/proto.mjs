#!/usr/bin/env node
// The prototype (prototype/ in this repo) is the design for every screen. This script finds the
// prototype screen for our screen, takes a picture of it, and compares it with our screen.
//
//   node .claude/lb-loops/scripts/proto.mjs find "<route or words>"
//       Lists the prototype screens that match (from references/proto-map.json) and the prototype source
//       lines that hold the words. Prints one JSON line: {"ok","screens":[...],"hits":[...]}
//   node .claude/lb-loops/scripts/proto.mjs shot "<#hash or https link>" <name> [--steps <file.mjs>] [--root "<css>"] [--wait "<text>"]
//       Starts the prototype on http://127.0.0.1:4325 when it is down (node prototype/dev-server.mjs, no
//       install), opens the hash in a fresh browser (signed in, sample data as shipped), runs the clicks in
//       --steps, then saves .loop/proof/<name>.png, <name>.txt (the words) and <name>.json (the boxes).
//   node .claude/lb-loops/scripts/proto.mjs compare <proto name> <app name> [--out <name>]
//       Compares two saved pictures: <proto name> from `shot`, <app name> from `pw-check.mjs ... --dump`.
//       Writes .loop/proof/<out>.md (a table, one line per difference) and prints one JSON line:
//       {"ok","score","controls":{"proto","app","matched"},"missing":[],"extra":[],"order":[],"style":[],"icons":[],"pixelDiff","table"}
//       ok is true only when nothing is missing, extra, out of order or styled differently.
//
// Needs `. .loop/env.sh` in the sandbox (CHROME_PATH, NODE_PATH). On a laptop set CHROME_PATH and NODE_PATH
// to a Chromium and a node_modules that holds playwright-core.
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execSync, spawn } from 'node:child_process'

const [cmd, ...args] = process.argv.slice(2)
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined }
const root = execSync('git rev-parse --show-toplevel').toString().trim()
const PORT = Number(process.env.LB_PROTO_PORT ?? 4325)
const BASE = `http://127.0.0.1:${PORT}`
const proof = (n, ext) => join(root, '.loop/proof', `${n}${ext}`)
const out = (o) => { console.log(JSON.stringify(o)); process.exit(o.ok ? 0 : 1) }
const norm = (s) => String(s ?? '').toLowerCase().replace(/[……]/g, '...').replace(/\s+/g, ' ').trim()

// ---------- find ----------
function find(words) {
  const map = JSON.parse(readFileSync(join(root, '.claude/lb-loops/references/proto-map.json'), 'utf8'))
  const w = norm(words)
  const terms = w.split(/[^a-z0-9#/-]+/).filter((t) => t.length > 2)
  const screens = map.screens
    .map((s) => {
      const hay = norm([s.app.join(' '), s.proto, s.name, s.words.join(' ')].join(' '))
      const routeHit = s.app.some((a) => w.includes(a.replace(/:\w+.*/, '').replace(/\/$/, '')) && a !== '/')
      const score = (routeHit ? 10 : 0) + terms.filter((t) => hay.includes(t)).length
      return { ...s, score }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
  const hits = []
  const quoted = [...String(words).matchAll(/"([^"]{3,80})"/g)].map((m) => m[1])
  const needles = quoted.length ? quoted : terms.filter((t) => t.length > 4).slice(0, 4)
  const src = join(root, 'prototype/src')
  for (const f of readdirSync(src).filter((f) => /\.(js|css|html)$/.test(f))) {
    const lines = readFileSync(join(src, f), 'utf8').split('\n')
    lines.forEach((line, i) => {
      if (hits.length < 40 && needles.some((n) => line.toLowerCase().includes(n.toLowerCase())))
        hits.push(`prototype/src/${f}:${i + 1}: ${line.trim().slice(0, 160)}`)
    })
  }
  out({ ok: screens.length > 0, screens, hits, reason: screens.length ? '' : 'no prototype screen matches: try the route, or words from the screen' })
}

// ---------- shot ----------
async function up() {
  try { const r = await fetch(BASE + '/'); return r.ok } catch { return false }
}
async function serve() {
  if (await up()) return true
  mkdirSync(join(root, '.loop'), { recursive: true })
  const p = spawn(process.execPath, [join(root, 'prototype/dev-server.mjs'), String(PORT)], { detached: true, stdio: 'ignore' })
  p.unref()
  for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 250)); if (await up()) return true }
  return false
}
async function browser() {
  const { chromium } = await import(join(process.env.NODE_PATH ?? join(root, '.loop/pw/node_modules'), 'playwright-core/index.mjs'))
  return chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(root, '.loop/chrome'), args: ['--no-zygote'] })
}
// The frame that holds the screen: a same-origin iframe filling --root (or <main>), else the page itself.
async function screenFrame(page) {
  const h = await page.$(`${opt('--root') || 'main'} iframe`).catch(() => null)
  const f = h && (await h.contentFrame().catch(() => null))
  if (!f) return page
  await f.waitForLoadState('domcontentloaded').catch(() => {})
  return f
}
async function shot(hash, name) {
  if (!hash || !name) out({ ok: false, reason: 'usage: proto.mjs shot "<#hash>" <name>' })
  // a full link (a Vercel share link of a newer prototype branch) is opened as it is; a hash opens the repo's prototype
  const link = /^https?:\/\//.test(hash)
  if (!link && !(await serve())) out({ ok: false, reason: `the prototype did not start on ${BASE} (node prototype/dev-server.mjs)` })
  const b = await browser()
  let result
  try {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
    // the same fonts rule as pw-check.mjs, so both pages draw with the same fonts
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort())
    // signed in, so the screen opens and not the prototype's own sign-in page (hash "login" shows it)
    if (!link && hash.replace(/^#/, '') !== 'login') await ctx.addInitScript(() => { try { sessionStorage.setItem('clavia-signed-in', '1') } catch {} })
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 200)))
    await page.goto(link ? hash : `${BASE}/#${hash.replace(/^#/, '')}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {})
    await page.waitForTimeout(600)
    let reason = ''
    if (link && /\/(login|signin|sign-in|auth)\b|vercel\.com\/login|accounts\.google|login\.microsoftonline/i.test(page.url()))
      reason = `the design link asks for a sign-in (${page.url().slice(0, 100)}): use the repo prototype hash instead`
    // The app opens with its icon rail (56px); the prototype with its full sidebar (250px). Collapse it so both screens
    // get the same content width and the compare's positions mean something. --keep-sidebar keeps it open.
    if (!link && !args.includes('--keep-sidebar')) {
      const col = page.getByRole('button', { name: 'Collapse sidebar' }).first()
      if (await col.isVisible().catch(() => false)) { await col.click().catch(() => {}); await page.waitForTimeout(400) }
    }
    const wait = opt('--wait')
    if (wait) await page.getByText(wait).first().waitFor({ timeout: 20000 }).catch(() => { reason = `"${wait}" never showed on the prototype` })
    const steps = opt('--steps')
    if (!reason && steps) {
      // steps get the page and, when the screen is drawn in an iframe, that frame too: (page, frame) => { ... }
      try { await (await import(pathToFileURL(resolve(steps)).href)).default(page, await screenFrame(page)); await page.waitForTimeout(400) }
      catch (e) { reason = `steps failed: ${String(e.message).split('\n')[0].slice(0, 200)}` }
    }
    mkdirSync(dirname(proof(name, '.png')), { recursive: true })
    await page.screenshot({ path: proof(name, '.png'), fullPage: true })
    writeFileSync(proof(name, '.txt'), (await page.evaluate(() => document.body?.innerText ?? '')).slice(0, 20000))
    const { saveBoxes } = await import('./pw-dump.mjs')
    const rootSel = opt('--root')
    // A screen drawn in an iframe (Review Tables) is read inside the frame: the outer page holds only the frame.
    const frame = await screenFrame(page)
    let d = await saveBoxes(frame, rootSel, proof(name, '.json'))
    if (frame !== page && rootSel && !d.found) d = await saveBoxes(frame, '', proof(name, '.json'))
    if (rootSel) await page.locator(rootSel).first().screenshot({ path: proof(name, '.root.png') }).catch(() => {})
    if (rootSel && !d.found) reason = reason || `--root "${rootSel}" is not on the prototype page`
    if (!d.boxes.length) reason = reason || 'the prototype screen shows nothing the compare can read (0 boxes)'
    result = { ok: !reason, url: page.url(), frame: frame !== page, screenshot: `.loop/proof/${name}.png`, text: `.loop/proof/${name}.txt`, boxes: `.loop/proof/${name}.json`, count: d.boxes.length, errors, reason }
  } catch (e) {
    result = { ok: false, reason: String(e.message).split('\n')[0].slice(0, 200) }
  } finally {
    await b.close().catch(() => {})
  }
  out(result)
}

// ---------- compare ----------
const rgb = (c) => (String(c).match(/[\d.]+/g) || []).map(Number)
const colorFar = (a, b) => {
  const x = rgb(a), y = rgb(b)
  if ((x[3] ?? 1) === 0 && (y[3] ?? 1) === 0) return false
  if (x.length < 3 || y.length < 3) return a !== b
  return Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]) > 30 || Math.abs((x[3] ?? 1) - (y[3] ?? 1)) > 0.3
}
const px = (s) => parseFloat(s) || 0
const STRICT = new Set(['button', 'link', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'checkbox', 'radio', 'switch', 'option', 'combobox', 'textbox', 'searchbox', 'select', 'summary', 'label', 'heading', 'dialog', 'alert', 'status', 'submit'])
const group = (k) => (k === 'link' || k === 'button' || k === 'submit' || k === 'menuitem' || k === 'summary' ? 'press' : k === 'textbox' || k === 'searchbox' || k === 'combobox' || k === 'select' ? 'field' : k)

function styleDiffs(p, a) {
  const d = []
  if (Math.abs(p.fs - a.fs) >= 0.5) d.push(`font size ${p.fs}px vs ${a.fs}px`)
  if (p.lh && a.lh && Math.abs(px(p.lh) - px(a.lh)) >= 1) d.push(`line height ${p.lh} vs ${a.lh}`)
  if (Math.abs(p.x - a.x) > 2 || Math.abs(p.y - a.y) > 2) d.push(`position ${Math.round(p.x)},${Math.round(p.y)} vs ${Math.round(a.x)},${Math.round(a.y)}`)
  if (Math.abs(p.w - a.w) > Math.max(2, p.w * 0.03) && p.kind !== 'text') d.push(`width ${p.w}px vs ${a.w}px`)
  if (Math.abs(p.fw - a.fw) >= 100) d.push(`font weight ${p.fw} vs ${a.fw}`)
  if (p.ff && a.ff && norm(p.ff) !== norm(a.ff)) d.push(`font ${p.ff} vs ${a.ff}`)
  if (colorFar(p.color, a.color)) d.push(`text colour ${p.color} vs ${a.color}`)
  if (colorFar(p.bg, a.bg)) d.push(`background ${p.bg} vs ${a.bg}`)
  if (Math.abs(px(p.radius) - px(a.radius)) > 2) d.push(`corner radius ${p.radius} vs ${a.radius}`)
  if (Math.abs(p.h - a.h) > 2) d.push(`height ${p.h}px vs ${a.h}px`)
  const pb = p.border.split(' '), ab = a.border.split(' ')
  if (Math.abs(px(pb[0]) - px(ab[0])) > 0.5 || (px(pb[0]) > 0 && colorFar(pb.slice(1).join(' '), ab.slice(1).join(' ')))) d.push(`border ${p.border} vs ${a.border}`)
  const pp = p.pad.split(' ').map(px), ap = a.pad.split(' ').map(px)
  if (pp.some((v, i) => Math.abs(v - ap[i]) > 2)) d.push(`padding ${p.pad} vs ${a.pad}`)
  return d
}

async function pixelDiff(fa, fb) {
  if (!existsSync(fa) || !existsSync(fb)) return null
  const b = await browser()
  try {
    const page = await (await b.newContext()).newPage()
    const A = 'data:image/png;base64,' + readFileSync(fa).toString('base64')
    const B = 'data:image/png;base64,' + readFileSync(fb).toString('base64')
    return await page.evaluate(async ([A, B]) => {
      const load = (s) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s })
      const [ia, ib] = await Promise.all([load(A), load(B)])
      const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height)
      const get = (img) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, w, h).data }
      const da = get(ia), db = get(ib)
      let diff = 0
      for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 60) diff++
      return { percent: Math.round((diff / (w * h)) * 1000) / 10, size: `${ia.width}x${ia.height} vs ${ib.width}x${ib.height}` }
    }, [A, B])
  } catch { return null } finally { await b.close().catch(() => {}) }
}

async function compare(pn, an) {
  const outName = opt('--out') ?? `match/${an.replace(/\//g, '-')}`
  for (const n of [pn, an]) if (!existsSync(proof(n, '.json'))) out({ ok: false, reason: `no ${'.loop/proof/' + n + '.json'}: run proto.mjs shot (prototype) or pw-check.mjs --dump (app) first` })
  const P = JSON.parse(readFileSync(proof(pn, '.json'), 'utf8'))
  const A = JSON.parse(readFileSync(proof(an, '.json'), 'utf8'))
  // controls (strict) must all be there; plain words are paired too, so a cell's size, colour and place are checked,
  // but a word missing on one side is reported (it may be sample data), never counted as a missing control.
  const strict = (b) => STRICT.has(b.kind) && b.text
  const paired = (b) => strict(b) || (b.kind === 'text' && b.text)
  const pc = P.boxes.filter(paired), ac = A.boxes.filter(paired)
  // Pair each prototype control with one of ours, in three passes:
  // 1. the same words; 2. the same words without numbers ("All 5" = "All 12");
  // 3. the same first two words ("Actions for Mutual NDA" = "Actions for Acme MSA"): a row of sample data.
  const used = new Set(), pairs = [], missing = [], sample = []
  const noNum = (s) => norm(s).replace(/\d+([.,]\d+)?/g, '#')
  const head2 = (s) => { const w = norm(s).split(' '); return w.length >= 3 ? w.slice(0, 2).join(' ') : null }
  const passes = [(a, p) => norm(a.text) === norm(p.text), (a, p) => noNum(a.text) === noNum(p.text), (a, p) => head2(p.text) && head2(a.text) === head2(p.text)]
  const left = new Set(pc.map((_, i) => i))
  passes.forEach((same, pass) => {
    for (const pi of [...left]) {
      const p = pc[pi]
      // the same words often show on many rows ("Active", "4"): take the nearest one, not the first
      let i = -1, best = Infinity
      ac.forEach((a, j) => {
        if (used.has(j) || group(a.kind) !== group(p.kind) || !same(a, p)) return
        const dist = Math.abs(a.x - p.x) + Math.abs(a.y - p.y)
        if (dist < best) { best = dist; i = j }
      })
      if (i < 0) continue
      used.add(i); left.delete(pi); pairs.push([p, ac[i], i])
      if (pass === 2) sample.push(`${p.kind} "${p.text}" = ours "${ac[i].text}"`)
    }
  })
  for (const pi of [...left].sort((a, b) => a - b)) if (strict(pc[pi])) missing.push(`${pc[pi].kind} "${pc[pi].text}"`)
  const extra = ac.filter((a, j) => !used.has(j) && strict(a)).map((a) => `${a.kind} "${a.text}"`)
  // order: prototype reading order vs ours. Any pair that sits before one it followed is out of order.
  const order = []
  let maxIdx = -1
  const byRead = (b) => Math.round(b.y / 8) * 100000 + b.x
  const appRank = new Map([...pairs].sort((x, y) => byRead(x[1]) - byRead(y[1])).map((pr, k) => [pr[2], k]))
  for (const pr of [...pairs].sort((x, y) => byRead(x[0]) - byRead(y[0]))) {
    const k = appRank.get(pr[2])
    if (k < maxIdx) order.push(`${pr[0].kind} "${pr[0].text}" comes earlier on ours than on the prototype`)
    maxIdx = Math.max(maxIdx, k)
  }
  const style = [], icons = []
  for (const [p, a] of pairs) {
    const d = styleDiffs(p, a)
    if (d.length) style.push(`${p.kind} "${p.text}": ${d.join('; ')}`)
    if (!!p.icon !== !!a.icon) icons.push(`${p.kind} "${p.text}": icon ${p.icon ? 'on the prototype only' : 'on ours only'}`)
  }
  // plain words (not controls): reported, never failing, because the prototype's words may be sample data
  const pt = new Set(P.boxes.filter((b) => b.kind === 'text').map((b) => norm(b.text)))
  const at = new Set(A.boxes.filter((b) => b.kind === 'text').map((b) => norm(b.text)))
  const wordsMissing = [...pt].filter((t) => t && !at.has(t)).slice(0, 40)
  const pix = await pixelDiff(
    existsSync(proof(pn, '.root.png')) ? proof(pn, '.root.png') : proof(pn, '.png'),
    existsSync(proof(an, '.root.png')) ? proof(an, '.root.png') : proof(an, '.png'))
  const score = pc.length ? Math.max(0, Math.round(100 * (pairs.length - style.length * 0.5 - order.length * 0.5) / Math.max(pc.length, ac.length))) : 0
  const ok = !missing.length && !extra.length && !order.length && !style.length && !icons.length
  const rows = [
    ...missing.map((m) => `| missing | ${m} | on the prototype, not on ours |`),
    ...extra.map((m) => `| extra | ${m} | on ours, not on the prototype |`),
    ...order.map((m) => `| order | ${m} | |`),
    ...style.map((m) => `| style | ${m.split(': ')[0]} | ${m.split(': ').slice(1).join(': ')} |`),
    ...icons.map((m) => `| icon | ${m.split(': ')[0]} | ${m.split(': ').slice(1).join(': ')} |`),
  ]
  const md = [`# Prototype ${pn} vs ours ${an}`, '', `score ${score} / 100, controls matched ${pairs.length} of ${pc.length} (ours has ${ac.length}), pixels different ${pix ? pix.percent + '%' : 'n/a'}`, '',
    '| kind | what | difference |', '|---|---|---|', ...(rows.length ? rows : ['| none | | the controls, their order and their styles match |']), '',
    '## Paired as rows of sample data (same first words, different names)', '', ...(sample.length ? sample.map((t) => `- ${t}`) : ['- none']), '',
    '## Words on the prototype that ours does not show (may be sample data: check each)', '', ...wordsMissing.map((t) => `- ${t}`)].join('\n')
  mkdirSync(dirname(proof(outName, '.md')), { recursive: true })
  writeFileSync(proof(outName, '.md'), md + '\n')
  out({ ok, score, controls: { proto: pc.length, app: ac.length, matched: pairs.length }, missing, extra, order, style, icons, sampleRows: sample.length, wordsMissing: wordsMissing.length, pixelDiff: pix, table: `.loop/proof/${outName}.md`, reason: ok ? '' : `${rows.length} differences: see the table` })
}

if (cmd === 'find') find(args.join(' '))
else if (cmd === 'shot') await shot(args[0], args[1])
else if (cmd === 'compare') await compare(args[0], args[1])
else out({ ok: false, reason: 'usage: proto.mjs find "<words>" | shot "<#hash>" <name> | compare <proto name> <app name>' })
