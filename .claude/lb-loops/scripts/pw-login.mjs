#!/usr/bin/env node
// Sign one QA test user in on the local dev server and save the session for later steps.
//
//   node .claude/lb-loops/scripts/pw-login.mjs <secret> [base]
//   e.g. node .claude/lb-loops/scripts/pw-login.mjs lb-qa-legal-admin
//
// Run it as ONE Bash command "with secrets [\"<secret>\"]", after `. .loop/env.sh` (CHROME_PATH,
// NODE_PATH=.loop/pw/node_modules) and `bash .loop/dev.sh /login`. AI Factory then puts the secret's
// fields in env as SECRET_<SECRET NAME, upper case, - as _>_<FIELD>. The field names are not known in
// advance, so this picks them by NAME only: one ending in USERNAME, USER, EMAIL or LOGIN, and one
// ending in PASSWORD or PASS. It never prints a value, only names.
// Signs in through the app's own /login page on the dev origin (vite proxies /auth to QA), so the
// session cookie lands on 127.0.0.1. Saves .loop/auth/<secret>.json (mode 600) for pw-check.mjs.
// Prints one JSON line: {"ok":bool,"secret":"...","state":"...","reason":"..."}; exit 0 on ok, 2 blocked.
import { mkdirSync, chmodSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execSync } from 'node:child_process'

const secret = process.argv[2]
const base = (process.argv[3] ?? process.env.LB_DEV_URL ?? 'http://127.0.0.1:5173').replace(/\/$/, '')
const root = execSync('git rev-parse --show-toplevel').toString().trim()
const say = (o) => { console.log(JSON.stringify({ secret, ...o })); process.exit(o.ok ? 0 : 2) }
if (!secret) say({ ok: false, reason: 'usage: pw-login.mjs <secret> [base]' })

const prefix = `SECRET_${secret.toUpperCase().replace(/[^A-Z0-9]/g, '_')}_`
const names = Object.keys(process.env).filter((k) => k.startsWith(prefix))
const pick = (ends) => names.find((k) => ends.some((e) => k.slice(prefix.length).endsWith(e)))
const userVar = pick(['USERNAME', 'USER', 'EMAIL', 'LOGIN'])
const passVar = pick(['PASSWORD', 'PASS'])
if (!userVar || !passVar) {
  say({ ok: false, reason: `BLOCKED: secret fields unknown; env names seen: ${names.join(', ') || 'none (run with secrets [\"' + secret + '\"])'}` })
}

let chromium
try { ({ chromium } = await import(join(process.env.NODE_PATH ?? join(root, '.loop/pw/node_modules'), 'playwright-core/index.mjs'))) }
catch { say({ ok: false, reason: 'playwright-core missing: run bash .claude/lb-loops/scripts/sandbox-setup.sh' }) }
const exe = process.env.CHROME_PATH ?? join(root, '.loop/chrome')
if (!existsSync(exe)) say({ ok: false, reason: 'no .loop/chrome: setup.json chrome is false' })

const browser = await chromium.launch({ executablePath: exe, args: ['--no-zygote'] })
let result
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  // outside font hosts can hang in the sandbox and hold the app's first script; the system fallback is fine
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort())
  const page = await ctx.newPage()
  await page.goto(`${base}/login`, { waitUntil: 'domcontentloaded', timeout: 120000 })
  const userBox = page.locator('input[autocomplete="username"]').first()
  if (!(await userBox.isVisible({ timeout: 30000 }).catch(() => false))) {
    await page.getByRole('button', { name: /login via username/i }).click({ timeout: 30000 })
  }
  await userBox.fill(process.env[userVar], { timeout: 30000 })
  await page.locator('input[autocomplete="current-password"]').first().fill(process.env[passVar])
  // Enter submits the form; the last button in the form can be a show-password toggle
  await page.locator('input[autocomplete="current-password"]').first().press('Enter')
  await page.waitForURL((u) => !/\/login\b/.test(u.pathname), { timeout: 90000 })
  const ctxCheck = await page.request.get(`${base}/api/user-context`)
  if (ctxCheck.status() !== 200) throw new Error(`signed in but /api/user-context answered ${ctxCheck.status()}`)
  mkdirSync(join(root, '.loop/auth'), { recursive: true })
  const state = join(root, '.loop/auth', `${secret}.json`)
  await ctx.storageState({ path: state })
  chmodSync(state, 0o600)
  result = { ok: true, state: `.loop/auth/${secret}.json` }
} catch (e) {
  // the message can hold a selector or url, never a field value
  result = { ok: false, reason: `sign-in failed: ${String(e.message).split('\n')[0].slice(0, 200)}` }
} finally {
  await browser.close().catch(() => {})
}
say(result)
