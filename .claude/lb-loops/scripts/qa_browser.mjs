#!/usr/bin/env node
// qa_browser.mjs: a browser the QA run workers drive from Bash, one isolated session each.
//
//   node qa_browser.mjs --session <name> <command> [args...]
//
// The first command of a session starts a daemon (a headless Chromium context of its own: its own cookies,
// its own tabs, its own console and network log). Every later command talks to it over a unix socket in
// ~/.lb-qa/sessions/<name>.sock, so each call is short and each worker's browser is separate from the others.
//
// Commands (every one prints JSON on one line; `ok:false` with `error` on a failure):
//   open <url>                      go to an address; prints the final url, the title and the load time in ms
//   reload | back | forward
//   url | title
//   snapshot [--interactive] [--max N]   the page as an accessibility tree with [ref=eN] handles (what to click)
//   find <words>                    the snapshot lines holding these words (case-insensitive)
//   text [css]                      innerText of the page (or of the first element the css names), trimmed
//   count <css>                     how many elements match
//   style <css> <prop> [index]      the computed style value of one property
//   box <css> [index]               the bounding box {x,y,width,height}
//   click <ref|css> | dblclick <ref|css> | hover <ref|css>
//   drag <ref|css> <ref|css>          a real pointer drag from the first to the second (works with dnd libraries)
//   clipboard                       what the page put on the clipboard (the context grants clipboard read)
//   select-all                      Meta+a / Control+a in whatever has focus
//   fill <ref|css> <text>           clear and type into a field
//   type <text>                     type into whatever has focus
//   press <key>                     Enter, Escape, Tab, ArrowDown, Control+a, ...
//   select <ref|css> <value>        pick an option
//   upload <ref|css> <file>         set a file input
//   wait <ms>
//   wait-text <words> [timeout-ms]  until the page text holds the words (default 15000)
//   wait-gone <words> [timeout-ms]  until the page text no longer holds the words
//   wait-url <words> [timeout-ms]   until the url holds the words
//   wait-idle [timeout-ms]          until the network is idle
//   eval <js>                       run an expression in the page (REPL style; the value is printed as JSON)
//   screenshot <path> [--full]      save a png
//   console [--errors]              the console lines since the last clear (level, text, url)
//   network [--failed] [--detail]   the requests since the last clear (method, url, status, ms); --detail adds,
//                                   for the app's own /api and /auth calls, the request headers (cookies and
//                                   tokens shown as <redacted>) and the request body (first 4000 characters)
//   api <METHOD> <path> [--body <json or @file>] [--header k:v] [--no-app-headers]
//                                   fetch inside the signed-in page (same cookies, plus the x-ua-* headers the
//                                   app itself sent on its last /api call, and content-type json when a body
//                                   is given); prints {status, ok, json|text, ms}. `ok` is the HTTP ok.
//                                   --no-app-headers leaves the x-ua-* headers off (for the calls the app sends without them)
//   clear-logs
//   viewport <w> <h>
//   throttle slow3g|fast3g|none     network speed (CDP)
//   offline on|off
//   login-state <base-url>          with --state <file> on the session's FIRST command: start from a session saved by
//                                   pw-login.mjs (no password here); opens <base-url>/ and fails when it lands on /login
//   login <base-url> --env-file <path> [--user-key K] [--pass-key K] [--new-pass-key K]  (a first sign-in page gets the --new-pass-key value)
//                                   sign in on <base-url>/login with the credentials in the env file.
//                                   The password is read from the file and typed; it is never printed.
//   tab new | tab list | tab use <n> | tab close
//   close                           stop the daemon
//
// A ref is `e12` (from snapshot). Anything else is a css selector, or `text=<words>` for a text match,
// or `role=button[name="Save"]` for a role match.
//
// Needs playwright-core and a Chromium headless shell on this machine. Set PW_CORE to the playwright-core
// folder and PW_CHROME to the chrome-headless-shell binary to override the defaults below.

import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const HOME = os.homedir();
// in an AI Factory sandbox, . .loop/env.sh sets NODE_PATH (.loop/pw/node_modules) and CHROME_PATH (.loop/chrome)
const PW_CORE = process.env.PW_CORE || (process.env.NODE_PATH && path.join(process.env.NODE_PATH.split(':')[0], 'playwright-core')) || path.join(HOME, '.claude/skills/figma-match/engine/node_modules/playwright-core');
const PW_CHROME = process.env.PW_CHROME || process.env.CHROME_PATH || findChrome();
const DIR = path.join(HOME, '.lb-qa/sessions');
fs.mkdirSync(DIR, { recursive: true });

function findChrome() {
  const cache = path.join(HOME, 'Library/Caches/ms-playwright');
  if (!fs.existsSync(cache)) return null;
  const builds = fs.readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort();
  for (const b of builds.reverse()) {
    const bin = path.join(cache, b, 'chrome-headless-shell-mac-arm64/chrome-headless-shell');
    if (fs.existsSync(bin)) return bin;
  }
  return null;
}

const argv = process.argv.slice(2);
function takeFlag(name) {
  const i = argv.indexOf(name);
  if (i < 0) return undefined;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
}
function hasFlag(name) {
  const i = argv.indexOf(name);
  if (i < 0) return false;
  argv.splice(i, 1);
  return true;
}

const session = takeFlag('--session') || 'default';
const stateFlag = takeFlag('--state');
if (stateFlag) process.env.QA_STATE = path.resolve(stateFlag); // read by the daemon this command starts
const isDaemon = hasFlag('--daemon');
const sock = path.join(DIR, `${session}.sock`);
const logFile = path.join(DIR, `${session}.log`);

if (isDaemon) {
  await runDaemon();
} else {
  await runClient();
}

// ---------------------------------------------------------------- client

async function runClient() {
  const cmd = argv[0];
  if (!cmd) {
    console.log(JSON.stringify({ ok: false, error: 'no command; see the header of qa_browser.mjs' }));
    process.exit(2);
  }
  const interactive = hasFlag('--interactive');
  const full = hasFlag('--full');
  const errors = hasFlag('--errors');
  const failed = hasFlag('--failed');
  const max = takeFlag('--max');
  const envFile = takeFlag('--env-file');
  const userKey = takeFlag('--user-key') || 'CLAVIA_TEST_USER';
  const passKey = takeFlag('--pass-key') || 'CLAVIA_TEST_PASSWORD';
  const newPassKey = takeFlag('--new-pass-key');
  const detail = hasFlag('--detail');
  const noAppHeaders = hasFlag('--no-app-headers');
  let body = takeFlag('--body');
  if (body && body.startsWith('@')) body = fs.readFileSync(body.slice(1), 'utf8');
  const headers = [];
  for (let h = takeFlag('--header'); h !== undefined; h = takeFlag('--header')) headers.push(h);
  const args = argv.slice(1);
  const req = { cmd, args, flags: { interactive, full, errors, failed, max, envFile, userKey, passKey, newPassKey, detail, body, headers, noAppHeaders } };

  let reply = await send(req).catch(() => null);
  if (reply === null) {
    if (cmd === 'close') {
      console.log(JSON.stringify({ ok: true, note: 'no daemon was running' }));
      return;
    }
    await startDaemon();
    reply = await send(req);
  }
  console.log(JSON.stringify(reply));
  // an `api` answer that is not HTTP ok is still an answer, not a driver failure
  if (reply && reply.ok === false && !(cmd === 'api' && typeof reply.status === 'number')) process.exit(1);
}

function send(req) {
  return new Promise((resolve, reject) => {
    const c = net.createConnection(sock);
    let buf = '';
    c.on('connect', () => c.write(JSON.stringify(req) + '\n'));
    c.on('data', (d) => {
      buf += d;
      if (buf.endsWith('\n')) {
        c.end();
        resolve(JSON.parse(buf));
      }
    });
    c.on('error', reject);
    c.setTimeout(120000, () => {
      c.destroy();
      reject(new Error('timeout'));
    });
  });
}

async function startDaemon() {
  try { fs.unlinkSync(sock); } catch {}
  const out = fs.openSync(logFile, 'a');
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), '--daemon', '--session', session], {
    detached: true,
    stdio: ['ignore', out, out],
    env: process.env,
  });
  child.unref();
  for (let i = 0; i < 100; i++) {
    await new Promise((r) => setTimeout(r, 100));
    if (fs.existsSync(sock)) {
      try { await send({ cmd: 'ping', args: [], flags: {} }); return; } catch {}
    }
  }
  throw new Error(`daemon for session ${session} did not start; see ${logFile}`);
}

// ---------------------------------------------------------------- daemon

async function runDaemon() {
  const { chromium } = await import(pathToFileURL(path.join(PW_CORE, 'index.mjs')).href);
  if (!PW_CHROME) throw new Error('no Chromium headless shell found; set PW_CHROME');
  // linux sandboxes have user namespaces off: Chromium needs --no-zygote there (as pw-login.mjs)
  const browser = await chromium.launch({ headless: true, executablePath: PW_CHROME, args: process.platform === 'linux' ? ['--no-zygote'] : [] });
  // QA_STATE: a session saved by pw-login.mjs (.loop/auth/<secret>.json), so this session starts signed in
  const storageState = process.env.QA_STATE && fs.existsSync(process.env.QA_STATE) ? process.env.QA_STATE : undefined;
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, permissions: ['clipboard-read', 'clipboard-write'], storageState });
  const state = { context, pages: [], page: null, consoleLog: [], netLog: [], cdp: null, appHeaders: {} };

  const track = (page) => {
    page.on('console', (m) => state.consoleLog.push({ level: m.type(), text: m.text().slice(0, 500), url: m.location()?.url, t: Date.now() }));
    page.on('pageerror', (e) => state.consoleLog.push({ level: 'pageerror', text: String(e.message).slice(0, 500), t: Date.now() }));
    page.on('request', (r) => {
      // the x-ua-* headers the app adds to its own calls, kept so `api` can send the same
      try {
        const u = new URL(r.url());
        if (u.pathname.startsWith('/api/') && u.origin === new URL(page.url()).origin) {
          for (const [k, v] of Object.entries(r.headers())) if (/^x-ua-/i.test(k) && !/^x-ua-(timestamp|trace-id)$/i.test(k)) state.appHeaders[k.toLowerCase()] = v;
        }
      } catch {}
    });
    page.on('requestfinished', async (r) => {
      const res = await r.response().catch(() => null);
      const row = { method: r.method(), url: r.url().slice(0, 300), status: res ? res.status() : null, ms: r.timing()?.responseEnd ?? null, t: Date.now() };
      try {
        const u = new URL(r.url());
        if (/^\/(api|auth)\//.test(u.pathname)) {
          row.headers = redactHeaders(await r.allHeaders().catch(() => r.headers()));
          let pd = null;
          try { pd = r.postData(); } catch {}
          if (!pd) { try { const b = r.postDataBuffer(); if (b) pd = b.toString('utf8'); } catch {} }
          if (pd) row.body = pd.slice(0, 4000);
        }
      } catch {}
      state.netLog.push(row);
    });
    page.on('requestfailed', (r) => state.netLog.push({ method: r.method(), url: r.url().slice(0, 300), status: 'failed', error: r.failure()?.errorText, t: Date.now() }));
    state.pages.push(page);
    page.on('close', () => { state.pages = state.pages.filter((p) => p !== page); if (state.page === page) state.page = state.pages[0] || null; });
  };
  context.on('page', (p) => { if (!state.pages.includes(p)) track(p); });
  state.page = await context.newPage();
  // the context's 'page' event may already have tracked it; tracking twice logs every request twice
  if (!state.pages.includes(state.page)) track(state.page);

  try { fs.unlinkSync(sock); } catch {}
  const server = net.createServer((c) => {
    let buf = '';
    c.on('data', async (d) => {
      buf += d;
      if (!buf.endsWith('\n')) return;
      let req;
      try { req = JSON.parse(buf); } catch (e) { c.end(JSON.stringify({ ok: false, error: 'bad request' }) + '\n'); return; }
      let reply;
      try {
        reply = { ok: true, ...(await handle(req, state)) };
      } catch (e) {
        reply = { ok: false, error: String(e.message || e).split('\n')[0].slice(0, 400) };
      }
      c.end(JSON.stringify(reply) + '\n');
      if (req.cmd === 'close') {
        server.close();
        await browser.close().catch(() => {});
        try { fs.unlinkSync(sock); } catch {}
        process.exit(0);
      }
    });
  });
  server.listen(sock);
  // Die with nobody talking for 2 hours.
  let last = Date.now();
  server.on('connection', () => { last = Date.now(); });
  setInterval(async () => {
    if (Date.now() - last > 2 * 3600 * 1000) { await browser.close().catch(() => {}); try { fs.unlinkSync(sock); } catch {} process.exit(0); }
  }, 60000);
}

function target(page, ref) {
  if (/^e\d+$/.test(ref)) return page.locator(`aria-ref=${ref}`);
  if (ref.startsWith('text=')) return page.getByText(ref.slice(5), { exact: false }).first();
  const m = ref.match(/^role=(\w+)\[name="(.+)"\]$/);
  if (m) return page.getByRole(m[1], { name: m[2] }).first();
  return page.locator(ref).first();
}

async function snapshot(page, { interactive, max }) {
  const s = await page._snapshotForAI();
  let text = typeof s === 'string' ? s : (s.full ?? JSON.stringify(s));
  if (interactive) {
    text = text.split('\n').filter((l) => /\[ref=e\d+\]/.test(l) && /(button|link|textbox|combobox|checkbox|radio|menuitem|tab|option|switch|slider|searchbox|listbox|cell\b.*\[ref)/.test(l)).join('\n');
  }
  const lines = text.split('\n');
  const limit = Number(max) || 400;
  if (lines.length > limit) text = lines.slice(0, limit).join('\n') + `\n... (${lines.length - limit} more lines; use --max or find)`;
  return text;
}

async function handle(req, state) {
  const { cmd, args, flags } = req;
  const page = state.page;
  const a = (i) => args[i];
  switch (cmd) {
    case 'ping': return { pong: true };
    case 'open': {
      const t0 = Date.now();
      const res = await page.goto(a(0), { waitUntil: 'load', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      return { url: page.url(), title: await page.title(), status: res ? res.status() : null, ms: Date.now() - t0 };
    }
    case 'reload': { const t0 = Date.now(); await page.reload({ waitUntil: 'load' }); await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {}); return { url: page.url(), ms: Date.now() - t0 }; }
    case 'back': await page.goBack({ waitUntil: 'load' }); return { url: page.url() };
    case 'forward': await page.goForward({ waitUntil: 'load' }); return { url: page.url() };
    case 'url': return { url: page.url() };
    case 'title': return { title: await page.title() };
    case 'snapshot': return { snapshot: await snapshot(page, flags) };
    case 'find': {
      const words = args.join(' ').toLowerCase();
      const s = await snapshot(page, { max: 100000 });
      return { lines: s.split('\n').filter((l) => l.toLowerCase().includes(words)).slice(0, 60) };
    }
    case 'text': {
      const css = a(0);
      const t = css ? await target(page, css).innerText({ timeout: 10000 }) : await page.locator('body').innerText();
      return { text: t.trim().slice(0, 20000) };
    }
    case 'count': return { count: await page.locator(a(0)).count() };
    case 'style': {
      const loc = page.locator(a(0)).nth(Number(a(2)) || 0);
      const v = await loc.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), a(1));
      return { value: v };
    }
    case 'box': return { box: await page.locator(a(0)).nth(Number(a(1)) || 0).boundingBox() };
    case 'click': await target(page, a(0)).click({ timeout: 10000 }); await settle(page); return { url: page.url() };
    case 'dblclick': await target(page, a(0)).dblclick({ timeout: 10000 }); await settle(page); return { url: page.url() };
    case 'hover': await target(page, a(0)).hover({ timeout: 10000 }); return {};
    case 'drag': {
      // drag <from> <to>: a real pointer drag in steps, so dnd libraries see pointermove events
      const from = await target(page, a(0)).boundingBox();
      const to = await target(page, a(1)).boundingBox();
      if (!from || !to) throw new Error('drag: source or target has no box');
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
      await page.mouse.down();
      await page.mouse.move(from.x + from.width / 2 + 5, from.y + from.height / 2 + 5, { steps: 3 });
      await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 });
      await page.mouse.up();
      await settle(page);
      return {};
    }
    case 'clipboard': return { text: await page.evaluate(() => navigator.clipboard.readText()) };
    case 'select-all': await page.keyboard.press(process.platform === 'darwin' ? 'Meta+a' : 'Control+a'); return {};
    case 'fill': await target(page, a(0)).fill(args.slice(1).join(' '), { timeout: 10000 }); return {};
    case 'type': await page.keyboard.type(args.join(' ')); return {};
    case 'press': await page.keyboard.press(a(0)); await settle(page); return { url: page.url() };
    case 'select': await target(page, a(0)).selectOption(a(1), { timeout: 10000 }); return {};
    case 'upload': await target(page, a(0)).setInputFiles(a(1), { timeout: 10000 }); return {};
    case 'wait': await page.waitForTimeout(Number(a(0)) || 500); return {};
    case 'wait-text': {
      const words = args.slice(0, -1).length && /^\d+$/.test(args[args.length - 1]) ? args.slice(0, -1).join(' ') : args.join(' ');
      const timeout = /^\d+$/.test(args[args.length - 1]) ? Number(args[args.length - 1]) : 15000;
      const t0 = Date.now();
      await page.getByText(words, { exact: false }).first().waitFor({ state: 'visible', timeout });
      return { ms: Date.now() - t0 };
    }
    case 'wait-gone': {
      const words = /^\d+$/.test(args[args.length - 1]) ? args.slice(0, -1).join(' ') : args.join(' ');
      const timeout = /^\d+$/.test(args[args.length - 1]) ? Number(args[args.length - 1]) : 15000;
      const t0 = Date.now();
      await page.getByText(words, { exact: false }).first().waitFor({ state: 'hidden', timeout });
      return { ms: Date.now() - t0 };
    }
    case 'wait-url': {
      const words = /^\d+$/.test(args[args.length - 1]) ? args.slice(0, -1).join(' ') : args.join(' ');
      const timeout = /^\d+$/.test(args[args.length - 1]) ? Number(args[args.length - 1]) : 15000;
      await page.waitForURL((u) => u.toString().includes(words), { timeout });
      return { url: page.url() };
    }
    case 'wait-idle': await page.waitForLoadState('networkidle', { timeout: Number(a(0)) || 15000 }); return {};
    case 'eval': {
      const v = await page.evaluate(`(async () => { return (${args.join(' ')}); })()`);
      return { value: v };
    }
    case 'screenshot': {
      const p = a(0);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      await page.screenshot({ path: p, fullPage: !!flags.full });
      return { path: p };
    }
    case 'console': {
      const rows = flags.errors ? state.consoleLog.filter((r) => r.level === 'error' || r.level === 'pageerror') : state.consoleLog;
      return { count: rows.length, lines: rows.slice(-80) };
    }
    case 'network': {
      let rows = flags.failed ? state.netLog.filter((r) => r.status === 'failed' || (typeof r.status === 'number' && r.status >= 400)) : state.netLog;
      if (!flags.detail) rows = rows.map(({ headers, body, ...rest }) => rest);
      return { count: rows.length, requests: rows.slice(flags.detail ? -40 : -80) };
    }
    case 'api': {
      const method = String(a(0) || 'GET').toUpperCase();
      const p = a(1);
      if (!p) throw new Error('api <METHOD> <path> [--body <json or @file>]');
      if (!/^https?:/.test(p) && !page.url().startsWith('http')) throw new Error('api: the page is not open on the app yet; login or open first');
      const headers = flags.noAppHeaders ? {} : { ...state.appHeaders, 'x-ua-timestamp': new Date().toISOString() };
      for (const h of flags.headers || []) { const i = h.indexOf(':'); if (i > 0) headers[h.slice(0, i).trim().toLowerCase()] = h.slice(i + 1).trim(); }
      if (flags.body !== undefined && flags.body !== null && !headers['content-type']) headers['content-type'] = 'application/json';
      const out = await page.evaluate(async ({ method, p, headers, body }) => {
        const t0 = performance.now();
        try {
          const res = await fetch(p, { method, headers, body: body ?? undefined, credentials: 'include' });
          const text = await res.text();
          let json; try { json = JSON.parse(text); } catch {}
          return { status: res.status, ok: res.ok, ...(json !== undefined ? { json } : { text: text.slice(0, 20000) }), ms: Math.round(performance.now() - t0) };
        } catch (e) {
          return { status: 0, ok: false, text: 'fetch failed: ' + String(e && e.message || e), ms: Math.round(performance.now() - t0) };
        }
      }, { method, p, headers, body: flags.body ?? null });
      return { ...out, sent_headers: Object.keys(headers) };
    }
    case 'clear-logs': state.consoleLog = []; state.netLog = []; return {};
    case 'viewport': await page.setViewportSize({ width: Number(a(0)), height: Number(a(1)) }); return {};
    case 'throttle': {
      const cdp = state.cdp || (state.cdp = await state.context.newCDPSession(page));
      const presets = {
        slow3g: { offline: false, latency: 400, downloadThroughput: 50 * 1024, uploadThroughput: 20 * 1024 },
        fast3g: { offline: false, latency: 150, downloadThroughput: 180 * 1024, uploadThroughput: 84 * 1024 },
        none: { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 },
      };
      await cdp.send('Network.emulateNetworkConditions', presets[a(0)] || presets.none);
      return { throttle: a(0) };
    }
    case 'offline': await state.context.setOffline(a(0) === 'on'); return { offline: a(0) === 'on' };
    case 'login-state': {
      const base = a(0).replace(/\/$/, '');
      if (!process.env.QA_STATE) throw new Error('login-state: start the session with --state <file>');
      await page.goto(base + '/', { waitUntil: 'load', timeout: 45000 });
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      if (new URL(page.url()).pathname.startsWith('/login')) throw new Error('login-state: the saved session landed on /login (expired or for another origin)');
      return { ok: true, url: page.url() };
    }
    case 'login': {
      const base = a(0).replace(/\/$/, '');
      const env = readEnv(flags.envFile);
      const user = env[flags.userKey];
      const pass = env[flags.passKey];
      if (!user || !pass) throw new Error(`login: ${flags.userKey} or ${flags.passKey} missing in ${flags.envFile}`);
      await page.goto(base + '/login', { waitUntil: 'load', timeout: 45000 });
      const u = page.locator('input[autocomplete="username"], input[name="username"], input[type="email"], input[name="email"], input[placeholder*="email" i]').first();
      // the platform's own login page first offers SSO buttons; pick the credentials path when it is there
      const cred = page.getByRole('button', { name: /Login with credentials/i }).first();
      await Promise.race([u.waitFor({ state: 'visible', timeout: 20000 }), cred.waitFor({ state: 'visible', timeout: 20000 })]).catch(() => {});
      if (!(await u.isVisible().catch(() => false)) && (await cred.isVisible().catch(() => false))) await cred.click();
      await u.waitFor({ state: 'visible', timeout: 20000 });
      await u.fill(user);
      const p = page.locator('input[autocomplete="current-password"], input[type="password"]').first();
      if (!(await p.isVisible().catch(() => false))) {
        await page.locator('button[type="submit"]').first().click();
        await p.waitFor({ state: 'visible', timeout: 15000 });
      }
      await p.fill(pass);
      await page.locator('button[type="submit"]').first().click();
      await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 30000 });
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      // a new user lands on the app's first sign-in page; set the same password again so the run can go on
      if (new URL(page.url()).pathname.startsWith('/update-password')) {
        const pw = page.locator('input[type="password"]');
        const next = (flags.newPassKey && env[flags.newPassKey]) || pass;
        await pw.nth(0).fill(next);
        await pw.nth(1).fill(next);
        await page.getByRole('button', { name: /submit/i }).click();
        await page.waitForURL((url) => !url.pathname.startsWith('/update-password'), { timeout: 30000 }).catch(() => {});
        await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
        if (new URL(page.url()).pathname.startsWith('/update-password')) {
          const why = (await page.locator('body').innerText()).split('\n').filter((l) => /password|error|must|same/i.test(l)).slice(0, 4).join(' | ');
          throw new Error(`login: first sign-in password page did not accept the password: ${why}`);
        }
      }
      return { url: page.url(), user };
    }
    case 'tab': {
      const sub = a(0);
      if (sub === 'new') { const p = await state.context.newPage(); state.page = p; return { tab: state.pages.indexOf(p) }; }
      if (sub === 'list') return { tabs: state.pages.map((p, i) => ({ i, url: p.url(), active: p === state.page })) };
      if (sub === 'use') { state.page = state.pages[Number(a(1))]; return { url: state.page.url() }; }
      if (sub === 'close') { await page.close(); return { tabs: state.pages.length }; }
      throw new Error('tab new|list|use <n>|close');
    }
    case 'close': return { closed: true };
    default: throw new Error(`unknown command ${cmd}`);
  }
}

function redactHeaders(h) {
  const out = {};
  for (const [k, v] of Object.entries(h || {})) {
    out[k] = /cookie|authorization|token|secret|password|session/i.test(k) ? '<redacted>' : String(v).slice(0, 200);
  }
  return out;
}

async function settle(page) {
  await page.waitForLoadState('domcontentloaded', { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(150);
}

function readEnv(file) {
  if (!file) throw new Error('login needs --env-file <path>');
  const out = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    out[m[1]] = v;
  }
  return out;
}
