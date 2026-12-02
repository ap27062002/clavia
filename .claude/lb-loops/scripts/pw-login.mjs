#!/usr/bin/env node
// Sign one QA test user in on the local dev server and save the session for later steps.
//
//   node .claude/lb-loops/scripts/pw-login.mjs <secret> [base]
//   e.g. node .claude/lb-loops/scripts/pw-login.mjs lb-qa-legal-admin
//
// Run it as the FIRST Bash command of the step, ONE command "with secrets [\"<secret>\"]", after
// `. .loop/env.sh;` (CHROME_PATH, NODE_PATH=.loop/pw/node_modules). The platform gives a step's secret
// only to commands before the first one that runs past 120 s or in the background, so this starts the
// dev server itself (bash .loop/dev.sh /login), printing a line every 30 s. AI Factory puts the secret's
// fields in env as SECRET_<SECRET NAME, upper case, - as _>_<FIELD>. The field names are not known in
// advance, so this picks them by NAME only: one ending in USERNAME, USER, EMAIL or LOGIN, and one
// ending in PASSWORD or PASS. It never prints a value, only names.
// Signs in through the app's own /login page on the dev origin (vite proxies /auth to QA), so the
// session cookie lands on 127.0.0.1. Saves .loop/auth/<secret>.json (mode 600) for pw-check.mjs.
// Prints one JSON line: {"ok":bool,"secret":"...","state":"...","reason":"..."}; exit 0 on ok, 2 blocked.
//
// Faster and steadier since 2026-12-02 (the time analysis of 125 runs found sign-in in about 40% of verify and
// regression steps took several 90 s timeouts and hand-written login scripts):
// - the login name comes from qa-users.json ("user" of this secret); the secret gives only the password,
//   and its username field is used only when qa-users.json has no row for the secret;
// - a session saved by an earlier step in the last 60 minutes is used again (pass --fresh to sign in anew);
// - "temporarily locked" and "Invalid username or password" end at once with LOCKED / BAD_LOGIN, so a step
//   never retries and makes a lock worse;
// - /api/user-context answering 401 is only noted: app users get 401 there while their session works.
import { mkdirSync, chmodSync, existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { execSync, spawn } from 'node:child_process'

const args = process.argv.slice(2)
const fresh = args.includes('--fresh')
const [secret, baseArg] = args.filter((a) => a !== '--fresh')
const base = (baseArg ?? process.env.LB_DEV_URL ?? 'http://127.0.0.1:5173').replace(/\/$/, '')
const root = execSync('git rev-parse --show-toplevel').toString().trim()
const say = (o) => { console.log(JSON.stringify({ secret, ...o })); process.exit(o.ok ? 0 : 2) }
if (!secret) say({ ok: false, reason: 'usage: pw-login.mjs <secret> [base]' })

const prefix = `SECRET_${secret.toUpperCase().replace(/[^A-Z0-9]/g, '_')}_`
const names = Object.keys(process.env).filter((k) => k.startsWith(prefix))
const pick = (ends) => names.find((k) => ends.some((e) => k.slice(prefix.length).endsWith(e)))
const userVar = pick(['USERNAME', 'USER', 'EMAIL', 'LOGIN'])
const passVar = pick(['PASSWORD', 'PASS'])
// a session an earlier step saved in the last hour is used again: no second sign-in, no secret needed
const statePath = join(root, '.loop/auth', `${secret}.json`)
const reuse = !fresh && existsSync(statePath) && Date.now() - statSync(statePath).mtimeMs < 60 * 60 * 1000
if (!reuse && (!userVar || !passVar)) {
  say({ ok: false, reason: `BLOCKED: secret fields unknown; env names seen: ${names.join(', ') || 'none (run with secrets [\"' + secret + '\"])'}` })
}
// read the secret once, then drop every SECRET_* from env so no child process or page code sees it
let row
try { row = JSON.parse(readFileSync(join(root, '.claude/lb-loops/qa-users.json'), 'utf8')).users.find((u) => u.secret === secret) } catch {}
// marked locked in qa-users.json: one more try only makes QA's lock last longer
if (row?.locked && !reuse) say({ ok: false, reason: `LOCKED: ${row.user} is marked locked in qa-users.json (${row.locked}). Use ${row.fallback ?? 'no fallback: notRun'}.` })
const login = { user: row?.user ?? process.env[userVar], pass: process.env[passVar] }
for (const k of Object.keys(process.env)) if (k.startsWith('SECRET_')) delete process.env[k]

// the dev server, started here so this can be the step's first command
// (a server that already answers, as on a laptop with LB_DEV_URL, is used as it is)
const answers = await fetch(base + '/login').then((r) => r.ok, () => false)
if (!answers) {
  const started = Date.now()
  const beat = setInterval(() => console.log(`[pw-login] waiting for the dev server, ${Math.round((Date.now() - started) / 1000)}s`), 30000)
  const code = await new Promise((done) => {
    spawn('bash', [join(root, '.loop/dev.sh'), '/login'], { stdio: ['ignore', 'ignore', 'inherit'] }).on('exit', done)
  })
  clearInterval(beat)
  if (code !== 0) say({ ok: false, reason: 'the dev server did not start: see .loop/dev.log' })
}

if (reuse) say({ ok: true, state: `.loop/auth/${secret}.json`, reused: true })

let chromium
try { ({ chromium } = await import(join(process.env.NODE_PATH ?? join(root, '.loop/pw/node_modules'), 'playwright-core/index.mjs'))) }
catch { say({ ok: false, reason: 'playwright-core missing: run bash .claude/lb-loops/scripts/sandbox-setup.sh' }) }
const exe = process.env.CHROME_PATH ?? join(root, '.loop/chrome')
// no Chromium yet: get it here, in this same first command (chrome-ensure prints a line every 30 s)
if (!existsSync(exe)) {
  await new Promise((done) => spawn('bash', [join(root, '.claude/lb-loops/scripts/chrome-ensure.sh'), '1200'], { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', done))
  if (!existsSync(exe)) say({ ok: false, reason: 'no Chromium: chrome-ensure.sh ended chrome: false (see .loop/chrome-smoke.log)' })
}

const browser = await chromium.launch({ executablePath: exe, args: ['--no-zygote'] })
// the sandbox kills a command silent for 5 minutes; page load plus the card wait can pass that
const signingIn = Date.now()
const beat = setInterval(() => console.log(`[pw-login] signing in, ${Math.round((Date.now() - signingIn) / 1000)}s`), 30000)
let result
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  // outside font hosts can hang in the sandbox and hold the app's first script; the system fallback is fine
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort())
  const page = await ctx.newPage()
  await page.goto(`${base}/login`, { waitUntil: 'domcontentloaded', timeout: 120000 })
  const userBox = page.locator('input[autocomplete="username"]').first()
  const viaUsername = page.getByRole('button', { name: /login via username/i })
  // a cold dev server can take minutes to draw the card: wait for whichever view comes first
  await userBox.or(viaUsername).first().waitFor({ state: 'visible', timeout: 180000 })
  if (!(await userBox.isVisible())) await viaUsername.click({ timeout: 30000 })
  await userBox.fill(login.user, { timeout: 30000 })
  await page.locator('input[autocomplete="current-password"]').first().fill(login.pass)
  // Enter submits the form; the last button in the form can be a show-password toggle
  await page.locator('input[autocomplete="current-password"]').first().press('Enter')
  // whichever comes first: left /login (signed in), or the card names why not
  const refused = page.getByText(/temporarily locked|invalid username or password/i).first()
  const outcome = await Promise.race([
    page.waitForURL((u) => !/\/login\b/.test(u.pathname), { timeout: 90000 }).then(() => 'in'),
    refused.waitFor({ state: 'visible', timeout: 90000 }).then(() => 'refused'),
  ])
  if (outcome === 'refused') {
    const words = (await refused.textContent().catch(() => '')) ?? ''
    const locked = /locked/i.test(words)
    result = { ok: false, user: login.user, reason: locked
      ? `LOCKED: ${login.user} is temporarily locked on QA. Never try it again in this run; use its "fallback" in qa-users.json.`
      : `BAD_LOGIN: QA refused ${login.user} (invalid username or password). The secret's password is wrong or old; never retry it.` }
  } else {
    // app users get 401 here while their session works (2026-11-29): note it, never fail on it
    const ctxStatus = await page.request.get(`${base}/api/user-context`).then((r) => r.status(), () => 0)
    mkdirSync(join(root, '.loop/auth'), { recursive: true })
    await ctx.storageState({ path: statePath })
    chmodSync(statePath, 0o600)
    result = { ok: true, user: login.user, state: `.loop/auth/${secret}.json`, ...(ctxStatus === 200 ? {} : { userContext: ctxStatus }) }
  }
} catch (e) {
  // the message can hold a selector or url, never a field value
  result = { ok: false, reason: `sign-in failed: ${String(e.message).split('\n')[0].slice(0, 200)}` }
} finally {
  clearInterval(beat)
  await browser.close().catch(() => {})
}
say(result)
