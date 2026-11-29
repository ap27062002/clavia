#!/usr/bin/env node
// Open a design page (the prototype on Vercel, or a design file in this repo), take a screenshot and
// save the text it shows, so a step can compare our screen with it.
//
//   node .claude/lb-loops/scripts/pw-design.mjs <url or repo path> <name> [--wait "<text>"] [--steps <file.mjs>]
//   e.g. node .claude/lb-loops/scripts/pw-design.mjs "https://clavia-ten.vercel.app/?_vercel_share=..." design/composer-1
//
// No sign-in: a design page is public or carries its own share token. A repo path (prototype/..., *.html)
// is opened as a file. --steps names a module whose default export is async (page) => {...}: the clicks that
// bring the design to the state being compared. Writes .loop/proof/<name>.png and .loop/proof/<name>.txt
// (the visible text) and prints one JSON line:
// {"ok":bool,"url":"...","screenshot":"...","text":"...","reason":"..."}
// ok is false when the page did not load, asked for a sign-in, or --wait text never showed.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execSync } from 'node:child_process'

const [target, name = 'design/1', ...rest] = process.argv.slice(2)
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : undefined }
const root = execSync('git rev-parse --show-toplevel').toString().trim()
const out = (o) => { console.log(JSON.stringify(o)); process.exit(o.ok ? 0 : 1) }
if (!target) out({ ok: false, reason: 'no design url or path given' })
const url = /^https?:\/\//.test(target) ? target
  : existsSync(resolve(root, target)) ? pathToFileURL(resolve(root, target)).href : ''
if (!url) out({ ok: false, reason: `no such design file: ${target}` })

const { chromium } = await import(join(process.env.NODE_PATH ?? join(root, '.loop/pw/node_modules'), 'playwright-core/index.mjs'))
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? join(root, '.loop/chrome'), args: ['--no-zygote'] })
let result
try {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {})
  let reason = ''
  const here = page.url()
  if (/\/(login|signin|sign-in|auth)\b|accounts\.google|login\.microsoftonline|vercel\.com\/login|claude\.ai\/login/i.test(here))
    reason = `the design asks for a sign-in (${here.slice(0, 120)}): it cannot be read from the sandbox`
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
  const text = (await page.evaluate(() => document.body?.innerText ?? '')).slice(0, 20000)
  writeFileSync(join(root, `.loop/proof/${name}.txt`), text)
  result = { ok: !reason, url: here, screenshot: shot, text: `.loop/proof/${name}.txt`, reason }
} catch (e) {
  result = { ok: false, reason: String(e.message).split('\n')[0].slice(0, 200) }
} finally {
  await browser.close().catch(() => {})
}
out(result)
