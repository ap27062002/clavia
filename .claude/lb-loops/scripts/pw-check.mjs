#!/usr/bin/env node
// Open one route of the local dev server as a signed-in QA test user, take a screenshot, and list
// what went wrong on the page.
//
//   node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> <name> [--wait "<text>"] [--steps <file.mjs>] [--dump [--root "<css>"]]
//   e.g. node .claude/lb-loops/scripts/pw-check.mjs lb-qa-legal-admin /requests verify-1 --wait "Requests"
//
// Needs `. .loop/env.sh`, `bash .loop/dev.sh <route>`, and .loop/auth/<secret>.json from pw-login.mjs.
// --steps names a module whose default export is async (page) => {...}: the clicks and typing of one
// check, written by the step; a screenshot is taken after it runs.
// <name> may hold a folder (regression/area-1). Writes .loop/proof/<name>.png and prints one JSON line:
// {"ok":bool,"url":"...","screenshot":"...","console":[errors],"failed":[requests >= 400 or failed],"reason":"..."}
// ok is false when the page did not load, the session was gone (sent to /login) or --wait text never showed.
import { existsSync, mkdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execSync } from 'node:child_process'

const [secret, route = '/', name = 'check', ...rest] = process.argv.slice(2)
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : undefined }
const root = execSync('git rev-parse --show-toplevel').toString().trim()
const base = (process.env.LB_DEV_URL ?? 'http://127.0.0.1:5173').replace(/\/$/, '')
const out = (o) => { console.log(JSON.stringify(o)); process.exit(o.ok ? 0 : 1) }
const state = join(root, '.loop/auth', `${secret}.json`)
if (!existsSync(state)) out({ ok: false, reason: `no saved session: run pw-login.mjs ${secret} with secrets ["${secret}"]` })

const { chromium } = await import(join(process.env.NODE_PATH ?? join(root, '.loop/pw/node_modules'), 'playwright-core/index.mjs'))
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(root, '.loop/chrome'), args: ['--no-zygote'] })
const consoleErrors = [], failed = []
let result
try {
  const ctx = await browser.newContext({ storageState: state, viewport: { width: 1440, height: 900 } })
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort())
  const page = await ctx.newPage()
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text().slice(0, 300)))
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${String(e.message).slice(0, 300)}`))
  page.on('requestfailed', (r) => !/fonts\.(googleapis|gstatic)/.test(r.url()) && failed.push(`${r.method()} ${r.url().slice(0, 200)} ${r.failure()?.errorText ?? ''}`))
  page.on('response', (r) => r.status() >= 400 && failed.push(`${r.request().method()} ${r.url().slice(0, 200)} ${r.status()}`))
  await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {})
  let reason = ''
  if (/\/login\b/.test(new URL(page.url()).pathname)) reason = 'sent to /login: the saved session is gone, run pw-login.mjs again'
  const wait = opt('--wait')
  if (!reason && wait) await page.getByText(wait).first().waitFor({ timeout: 60000 }).catch(() => { reason = `"${wait}" never showed` })
  const steps = opt('--steps')
  if (!reason && steps) {
    try { await (await import(pathToFileURL(resolve(steps)).href)).default(page) }
    catch (e) { reason = `steps failed: ${String(e.message).split('\n')[0].slice(0, 200)}` }
  }
  const shot = `.loop/proof/${name}.png`
  mkdirSync(dirname(join(root, shot)), { recursive: true })
  await page.screenshot({ path: join(root, shot), fullPage: true })
  // --dump also saves what the page shows (.loop/proof/<name>.json) for proto.mjs compare;
  // --root "<css>" limits it, and a second screenshot (<name>.root.png), to one part of the page.
  let boxes
  if (rest.includes('--dump')) {
    const { saveBoxes } = await import('./pw-dump.mjs')
    const rootSel = opt('--root')
    const d = await saveBoxes(page, rootSel, join(root, `.loop/proof/${name}.json`))
    if (rootSel && d.found) await page.locator(rootSel).first().screenshot({ path: join(root, `.loop/proof/${name}.root.png`) }).catch(() => {})
    boxes = `.loop/proof/${name}.json`
    if (rootSel && !d.found) reason = reason || `--root "${rootSel}" is not on the page`
  }
  result = { ok: !reason, url: page.url(), screenshot: shot, boxes, console: consoleErrors, failed, reason }
} catch (e) {
  result = ({ ok: false, reason: String(e.message).split('\n')[0].slice(0, 200), console: consoleErrors, failed })
} finally {
  await browser.close().catch(() => {})
}
out(result)
