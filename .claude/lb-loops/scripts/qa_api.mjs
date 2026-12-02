#!/usr/bin/env node
// qa_api.mjs: run the QA store's `api` cases with no browser clicks and no model in the loop.
//
//   node qa_api.mjs --cases <case files | shard json | run folder> --out <run>/results
//                   [--app http://localhost:5333] [--actors ~/.lb-qa/actors.json] [--tenant qa]
//   an actors entry is {env_file, user_key, pass_key} on a laptop, or {state: <pw-login.mjs session file>} in an AI Factory sandbox
//                   [--callmap prd-work/qa/callmap.json] [--only id,id] [--concurrency 4]
//
// For each case with category "api" and api_steps:
//   - signs each actor in once (one qa_browser.mjs session per actor, reused across cases),
//   - resolves each step's `call` / `read` key through callmap.json and builds the exact request the app sends,
//   - fills ${run} ${now} and names earlier steps saved, sends it from inside the signed-in page (`api`),
//   - applies `save` (JSON paths) and `expect` (ok, status, equals, contains, matches, length, absent),
//   - runs `{"parallel": [step, step]}` groups at the same moment, and always runs `cleanup`.
// It writes <out>/<case id>.json in the result schema qa_report.py reads, the request and answer of every step to
// <run>/evidence/<case id>.api.json (no secrets: cookies and tokens never leave the page), and <run>/shard-api.json
// (the cases it ran) so qa_report.py has a plan to join against.
//
// The answer a JSON path reads (`$`) is normalised per kind of call:
//   automation / gated read  -> the automation's own output (`response` of the envelope): {success, message, rows, ...}
//   object-read list         -> {rows: [flat records], total, hasMore}   (a flat record has its properties lifted to the top)
//   object-read get          -> {found, row: <flat record>}
//   object-write create      -> the flat record made (its `id`)       update -> the flat record + success   delete -> {success}
//   platform automation      -> the automation's output
//   http                     -> the JSON body
// `ok` is true when the HTTP call was ok AND the answer carries no `success: false` (a refused automation still answers 200).

import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../..');
const DRIVER = path.join(HERE, 'qa_browser.mjs');
const SOCK_DIR = path.join(os.homedir(), '.lb-qa/sessions');

// ------------------------------------------------------------------ args
const argv = process.argv.slice(2);
function flag(name, dflt) {
  const i = argv.indexOf(name);
  if (i < 0) return dflt;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
}
function many(name) {
  const i = argv.indexOf(name);
  if (i < 0) return [];
  const out = [];
  let j = i + 1;
  while (j < argv.length && !argv[j].startsWith('--')) out.push(argv[j++]);
  argv.splice(i, j - i);
  return out;
}
const casesArgs = many('--cases');
const OUT = flag('--out');
const APP = (flag('--app', 'http://localhost:5333') || '').replace(/\/$/, '');
const ACTORS = (flag('--actors', path.join(os.homedir(), '.lb-qa/actors.json')) || '').replace(/^~/, os.homedir());
const TENANT = flag('--tenant', 'qa');
const CALLMAP = flag('--callmap', path.join(ROOT, 'prd-work/qa/callmap.json'));
const ONLY = (flag('--only', '') || '').split(',').filter(Boolean);
const CONC = Math.max(1, Math.min(8, Number(flag('--concurrency', '4')) || 4));
if (!casesArgs.length || !OUT) {
  console.error('usage: node qa_api.mjs --cases <files|run dir> --out <run>/results [--app URL] [--actors FILE] [--only ids] [--concurrency N]');
  process.exit(2);
}
const RUN_DIR = path.dirname(path.resolve(OUT));
const EVID = path.join(RUN_DIR, 'evidence');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(EVID, { recursive: true });
const RUN_TAG = Date.now().toString(36).slice(-6);

// ------------------------------------------------------------------ inputs
function readJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }
function loadCases() {
  const files = [];
  for (const a of casesArgs) {
    const p = path.resolve(a);
    if (fs.statSync(p).isDirectory()) {
      for (const f of fs.readdirSync(p)) if (/^shard-.*\.json$/.test(f) && f !== 'shard-api.json') files.push(path.join(p, f));
    } else files.push(p);
  }
  const out = [];
  const seen = new Set();
  for (const f of files) {
    const d = readJson(f);
    for (const c of d.cases || []) {
      if (c.category !== 'api' || seen.has(c.id)) continue;
      if (ONLY.length && !ONLY.includes(c.id)) continue;
      if (c.status && c.status !== 'active') continue;
      seen.add(c.id);
      out.push(c);
    }
  }
  return out;
}
const callmap = readJson(CALLMAP);
const ENTRIES = callmap.entries || {};
let actorsAll = {};
try { actorsAll = readJson(ACTORS); } catch { actorsAll = {}; }
const ACTOR_MAP = actorsAll[TENANT] || {};

// ------------------------------------------------------------------ driver
function sockOf(session) { return path.join(SOCK_DIR, `${session}.sock`); }
function sendSock(session, req, timeoutMs = 180000) {
  return new Promise((resolve, reject) => {
    const c = net.createConnection(sockOf(session));
    let buf = '';
    c.on('connect', () => c.write(JSON.stringify(req) + '\n'));
    c.on('data', (d) => {
      buf += d;
      if (buf.endsWith('\n')) { c.end(); try { resolve(JSON.parse(buf)); } catch (e) { reject(e); } }
    });
    c.on('error', reject);
    c.setTimeout(timeoutMs, () => { c.destroy(); reject(new Error('driver timeout')); });
  });
}
function runDriver(args) {
  return new Promise((resolve) => {
    const ch = spawn(process.execPath, [DRIVER, ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    ch.stdout.on('data', (d) => (out += d));
    ch.stderr.on('data', (d) => (err += d));
    ch.on('close', () => {
      const line = out.trim().split('\n').pop() || '';
      try { resolve(JSON.parse(line)); } catch { resolve({ ok: false, error: (err || out).trim().slice(0, 300) }); }
    });
  });
}
const sessions = new Map(); // actor -> Promise<{session, user} | {error}>
function actorShort(a) { return a.replace(/^actor\./, ''); }
function signIn(actor) {
  if (sessions.has(actor)) return sessions.get(actor);
  const p = (async () => {
    const a = ACTOR_MAP[actor];
    if (!a) return { error: `actor missing: ${actor} has no entry under "${TENANT}" in ${ACTORS}` };
    const session = `api-${RUN_TAG}-${actorShort(actor)}`;
    let r;
    // an AI Factory sandbox has no password file: pw-login.mjs saved the session, and the entry names it as state
    if (a.state) r = await runDriver(['--session', session, '--state', a.state, 'login-state', APP]);
    else {
      if (!a.env_file || !a.user_key || !a.pass_key) return { error: `actor ${actor} entry lacks state, or env_file, user_key and pass_key` };
      r = await runDriver(['--session', session, 'login', APP, '--env-file', a.env_file, '--user-key', a.user_key, '--pass-key', a.pass_key, ...(a.new_pass_key ? ['--new-pass-key', a.new_pass_key] : [])]);
    }
    if (!r.ok) return { error: `sign-in failed for ${actor}: ${r.error || 'no answer'}` };
    // the app's own first calls taught the driver its x-ua-* headers; give them a moment to land
    await sendSock(session, { cmd: 'wait-idle', args: ['8000'], flags: {} }).catch(() => {});
    return { session, user: r.user || a.user || '' };
  })();
  sessions.set(actor, p);
  return p;
}
async function closeAll() {
  for (const [, p] of sessions) {
    const s = await p;
    if (s.session) await sendSock(s.session, { cmd: 'close', args: [], flags: {} }).catch(() => {});
  }
}

// ------------------------------------------------------------------ values and paths
function fill(v, vars) {
  if (typeof v === 'string') {
    const whole = v.match(/^\$\{([A-Za-z0-9_.-]+)\}$/);
    if (whole && whole[1] in vars) return vars[whole[1]];
    return v.replace(/\$\{([A-Za-z0-9_.-]+)\}/g, (m, k) => (k in vars ? (typeof vars[k] === 'string' ? vars[k] : JSON.stringify(vars[k])) : m));
  }
  if (Array.isArray(v)) return v.map((x) => fill(x, vars));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k.includes('${') ? String(fill(k, vars)) : k, fill(x, vars)]));
  return v;
}
// 3 base-36 letters from the case id, the same on every run
function caseTag(id) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (h % 46656).toString(36).padStart(3, '0');
}
// the first ${name} in v whose saved value is missing or empty
function unsaved(v, vars) {
  for (const m of JSON.stringify(v ?? null).matchAll(/\$\{([A-Za-z0-9_.-]+)\}/g)) {
    const x = vars[m[1]];
    if (x === undefined || x === null || x === '') return m[1];
  }
  return null;
}
function unfilled(v) {
  const s = JSON.stringify(v ?? null);
  const m = s.match(/\$\{([A-Za-z0-9_.-]+)\}/);
  return m ? m[1] : null;
}
// $.a.b[0].c   $.rows.length   $.rows[name=QA test only - x].id   $.rows[-1]
function getPath(root, p) {
  if (p === '$' || p === '') return root;
  if (!p.startsWith('$')) p = '$.' + p;
  const toks = [];
  const re = /\.([A-Za-z0-9_\-]+)|\[(-?\d+)\]|\[([A-Za-z0-9_.\-]+)=([^\]]*)\]|\["([^"]+)"\]/g;
  let m;
  let rest = p.slice(1);
  let consumed = 0;
  while ((m = re.exec(rest))) {
    if (m.index !== consumed) return undefined;
    consumed = m.index + m[0].length;
    if (m[1] !== undefined) toks.push({ k: m[1] });
    else if (m[2] !== undefined) toks.push({ i: Number(m[2]) });
    else if (m[3] !== undefined) toks.push({ f: m[3], v: m[4] });
    else toks.push({ k: m[5] });
  }
  if (consumed !== rest.length) return undefined;
  let cur = root;
  for (const t of toks) {
    if (cur === undefined || cur === null) return undefined;
    if (t.k !== undefined) {
      if (t.k === 'length' && (Array.isArray(cur) || typeof cur === 'string')) cur = cur.length;
      else cur = cur[t.k];
    } else if (t.i !== undefined) {
      if (!Array.isArray(cur)) return undefined;
      cur = cur[t.i < 0 ? cur.length + t.i : t.i];
    } else {
      if (!Array.isArray(cur)) return undefined;
      cur = cur.find((x) => x && String(getPath(x, '$.' + t.f)) === t.v);
    }
  }
  return cur;
}
function deepEq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function short(v, n = 160) {
  const s = typeof v === 'string' ? v : JSON.stringify(v);
  return s === undefined ? 'undefined' : s.length > n ? s.slice(0, n) + '…' : s;
}
function lengthOk(actual, want) {
  if (typeof want === 'number') return actual === want;
  const m = String(want).trim().match(/^(>=|<=|>|<|==|=)?\s*(\d+)$/);
  if (!m) return false;
  const n = Number(m[2]);
  switch (m[1] || '==') {
    case '>=': return actual >= n;
    case '<=': return actual <= n;
    case '>': return actual > n;
    case '<': return actual < n;
    default: return actual === n;
  }
}
const KNOWN_OPS = ['ok', 'status', 'equals', 'contains', 'matches', 'length', 'absent'];
function check(expect, ans, vars) {
  const out = [];
  if (!expect) return out;
  const e = fill(expect, vars);
  for (const op of Object.keys(e)) {
    if (!KNOWN_OPS.includes(op)) { out.push({ op, pass: false, why: `unknown expect op ${op}` }); continue; }
    const want = e[op];
    if (op === 'ok') out.push({ op, expected: want, actual: ans.ok, pass: ans.ok === want, why: ans.ok === want ? '' : (ans.ok ? 'the call was accepted' : `the call was refused: ${short(ans.reason, 200)}`) });
    else if (op === 'status') out.push({ op, expected: want, actual: ans.status, pass: ans.status === want });
    else if (op === 'absent') {
      for (const p of [].concat(want)) { const v = getPath(ans.root, p); out.push({ op, path: p, actual: v, pass: v === undefined || v === null || v === '' }); }
    } else {
      for (const [p, w] of Object.entries(want || {})) {
        const v = getPath(ans.root, p);
        let pass = false;
        if (op === 'equals') pass = deepEq(v, w) || (typeof w !== 'object' && v !== undefined && v !== null && String(v) === String(w) && typeof v !== 'object');
        else if (op === 'contains') {
          if (typeof v === 'string') pass = v.includes(String(w));
          else if (Array.isArray(v)) pass = v.some((x) => deepEq(x, w) || (typeof w === 'string' && JSON.stringify(x).includes(w)));
          else if (v && typeof v === 'object') pass = typeof w === 'string' ? JSON.stringify(v).includes(w) : Object.entries(w).every(([k, x]) => deepEq(v[k], x));
        } else if (op === 'matches') pass = v !== undefined && v !== null && new RegExp(w).test(typeof v === 'string' ? v : JSON.stringify(v));
        else if (op === 'length') pass = (Array.isArray(v) || typeof v === 'string') && lengthOk(v.length, w);
        out.push({ op, path: p, expected: w, actual: op === 'length' ? (v && v.length) : v, pass });
      }
    }
  }
  return out;
}

// ------------------------------------------------------------------ request building
function flatten(row) {
  if (!row || typeof row !== 'object' || !row.properties || typeof row.properties !== 'object') return row;
  const meta = {};
  for (const k of ['createdTime', 'modifiedTime']) if (row[k] !== undefined) meta[k] = row[k];
  for (const k of ['ownerUserId', 'lastModifiedBy']) if (row[k] != null) meta[k] = String(row[k]);
  return { ...meta, ...row.properties, id: row.id };
}
function whereToFilter(where) {
  if (!where) return {};
  if (where.operator && where.filters) return where;
  let leaves = [];
  if (Array.isArray(where)) leaves = where;
  else for (const [k, v] of Object.entries(where)) {
    const prop = k === 'id' || k.startsWith('properties.') ? k : `properties.${k}`;
    leaves.push({ property: prop, filter: { operator: Array.isArray(v) ? 'IN' : 'EQUAL', value: v } });
  }
  return leaves.length ? { operator: 'AND', filters: leaves } : {};
}
const platformIds = new Map(); // `${session}|${type}` -> automationId
async function buildRequest(entry, params, session) {
  const send = entry.send || {};
  const method = send.method || 'POST';
  const p = send.path || callmap.transport?.path || '/api/workflow/execute/node';
  const body = JSON.parse(JSON.stringify(send.body || {}));
  const fixed = entry.fixed || {};
  const mode = send.mode;
  let p2 = p;
  if (mode === 'parameters') {
    body.inputs = body.inputs || {};
    body.inputs.parameters = send.internals === false ? { ...fixed, ...params } : { __internals__: callmap.transport?.internals, ...fixed, ...params };
  } else if (mode === 'inputs') {
    body.inputs = { ...(body.inputs || {}), ...fixed, ...params };
  } else if (mode === 'platform') {
    const type = entry.platform_automation;
    const k = `${session}|${type}`;
    if (!platformIds.has(k)) {
      const r = await sendSock(session, { cmd: 'api', args: ['POST', '/api/entity/platform_automation/find-by-ids'], flags: { body: JSON.stringify({ ids: [type] }) } });
      const id = r?.json?.objects?.[0]?.properties?.automationId;
      if (!id) throw new Error(`platform automation ${type} could not be resolved`);
      platformIds.set(k, id);
    }
    body.inputs = { automationId: platformIds.get(k), synchronous: true, parameters: { ...fixed, ...params } };
  } else if (mode === 'fetch' || mode === 'fetch-one') {
    const { where, sort, limit, offset, search, ...rest } = params;
    body.inputs = { ...body.inputs, ...rest };
    if (where !== undefined) body.inputs.triggerInputCondition = whereToFilter(where);
    if (mode === 'fetch') {
      if (sort !== undefined) body.inputs.sortBy = sort;
      if (limit !== undefined || offset !== undefined) body.inputs.page = { paginateBy: 'OFFSET', limit: limit ?? 200, offset: offset ?? 0 };
      if (search !== undefined) body.inputs.searchField = search;
    }
  } else if (mode === 'create') {
    body.inputs = { ...body.inputs, rawPayload: { ...fixed, ...params } };
  } else if (mode === 'update') {
    const { recordId, ...payload } = params;
    body.inputs = { ...body.inputs, recordId, rawPayload: { ...fixed, ...payload } };
  } else if (mode === 'delete') {
    body.inputs = { ...body.inputs, entityId: params.entityId ?? params.recordId ?? params.id };
  } else if (mode === 'raw') {
    // {name} in the address is filled from params and leaves the body
    const rest = { ...fixed, ...params };
    p2 = p.replace(/\{([A-Za-z0-9_]+)\}/g, (m, k) => {
      if (!(k in rest)) throw new Error(`the address needs ${k}`);
      const v = rest[k];
      delete rest[k];
      return encodeURIComponent(String(v));
    });
    Object.assign(body, rest);
  }
  return { method, path: p2, body: method === 'GET' ? undefined : body, appHeaders: send.app_headers !== false };
}
function normalise(entry, r) {
  const json = r.json;
  const mode = entry.send?.mode;
  let root = json ?? (r.text !== undefined ? { text: r.text } : {});
  const resp = json && typeof json === 'object' && json.response !== undefined ? json.response : undefined;
  if (mode === 'fetch') {
    const objs = resp && Array.isArray(resp.objects) ? resp.objects : undefined;
    root = objs ? { rows: objs.map(flatten), total: resp.total, hasMore: resp.hasMore === true } : (resp ?? root);
  } else if (mode === 'fetch-one') {
    const one = resp && Array.isArray(resp.objects) ? resp.objects[0] : resp && resp.id ? resp : undefined;
    root = { found: !!one, row: one ? flatten(one) : undefined };
  } else if (mode === 'create') root = resp && resp.id ? flatten(resp) : (resp ?? root);
  else if (mode === 'update') root = resp && resp.object ? { success: resp.success, ...flatten(resp.object) } : (resp ?? root);
  else if (mode === 'raw') root = json ?? root;
  else root = resp !== undefined ? resp : root;
  let refused = false;
  let reason = '';
  // a refused automation still answers 200; the app's own wrappers read any of these as a refusal
  const said = (o) => {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    if (o.success === false) return o.message || o.error || 'success: false';
    if (o.ok === false) return o.error || (Array.isArray(o.errors) && o.errors.join('; ')) || o.message || (o.forbidden ? 'forbidden' : 'ok: false');
    if (o.success !== true && o.ok !== true) {
      if (typeof o.error === 'string' && o.error.trim()) return o.error;
      if (Array.isArray(o.errors) && o.errors.length) return o.errors.join('; ');
    }
    return null;
  };
  if (!r.ok) { refused = true; reason = `HTTP ${r.status}: ${short(json?.rootCauseMessage && /^Refused:/.test(json.rootCauseMessage) ? json.rootCauseMessage : (json?.message || json?.errorMessage || json?.rootCauseMessage || r.text || ''), 300)}`; }
  else if (mode !== 'fetch' && mode !== 'fetch-one' && said(root)) { refused = true; reason = said(root); }
  else if (json && typeof json === 'object' && json.success === false) { refused = true; reason = json.message || 'success: false'; }
  return { status: r.status, ok: !refused, root, reason, ms: r.ms };
}

// ------------------------------------------------------------------ one case
function iso() { return new Date().toISOString(); }
function safeId(id) { return id.replace(/[^A-Za-z0-9_.-]/g, '_'); }
function collectNames(v, acc) {
  if (typeof v === 'string' && v.startsWith('QA test only - ')) acc.add(v);
  else if (Array.isArray(v)) v.forEach((x) => collectNames(x, acc));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => collectNames(x, acc));
}

async function runCase(c) {
  const started = iso();
  // ${run} is this run's tag plus a tag of the case id: two cases that make the same key
  // (playbook-qa${run}ar in playbooks-build and playbooks-list) never collide in one run (LB-1383)
  const run = RUN_TAG + caseTag(c.id);
  const vars = { run, now: new Date().toISOString() };
  const evid = { case: c.id, run, app: APP, steps: [] };
  const seen = [];
  const reads = {};
  const made = new Set();
  let firstFail = null;
  let notRun = null;
  let n = 0;
  const actorUser = {};

  const missingKeys = [];
  const actorsNeeded = new Set();
  const walk = (steps) => { for (const s of steps || []) { if (s.parallel) walk(s.parallel); else { const k = s.call || s.read; if (!ENTRIES[k]) missingKeys.push(k); if (s.as) actorsNeeded.add(s.as); } } };
  walk(c.api_steps); walk(c.cleanup);
  if (missingKeys.length) notRun = `callmap has no key: ${[...new Set(missingKeys)].join(', ')}`;
  else {
    for (const a of actorsNeeded) {
      const s = await signIn(a);
      if (s.error) { notRun = s.error; break; }
      actorUser[a] = s.user;
    }
  }
  if (notRun) return finish({ status: 'not-run', class: 'n/a', notes: notRun });

  async function doStep(s, phase) {
    const idx = ++n;
    const key = s.call || s.read;
    const entry = ENTRIES[key];
    const sess = (await signIn(s.as)).session;
    const params = fill(s.params || {}, vars);
    const rec = { n: idx, phase, as: s.as, key, kind: entry.kind, rw: s.call ? 'call' : 'read' };
    const gap = unfilled(params);
    if (gap) { rec.error = `\${${gap}} was never saved by an earlier step`; evid.steps.push(rec); return { rec, failed: true, why: rec.error, transport: true }; }
    collectNames(params, made);
    let req;
    try { req = await buildRequest(entry, params, sess); } catch (e) { rec.error = String(e.message || e); evid.steps.push(rec); return { rec, failed: true, why: rec.error, transport: true }; }
    rec.request = { method: req.method, path: req.path, app_headers: req.appHeaders, body: req.body };
    let r;
    try {
      r = await sendSock(sess, { cmd: 'api', args: [req.method, req.path], flags: { body: req.body === undefined ? undefined : JSON.stringify(req.body), headers: [], noAppHeaders: !req.appHeaders } });
    } catch (e) { rec.error = `driver: ${e.message || e}`; evid.steps.push(rec); return { rec, failed: true, why: rec.error, transport: true }; }
    if (r && r.error && typeof r.status !== 'number') { rec.error = `driver: ${r.error}`; evid.steps.push(rec); return { rec, failed: true, why: rec.error, transport: true }; }
    const ans = normalise(entry, r);
    rec.answer = { status: r.status, http_ok: r.ok, ok: ans.ok, ms: r.ms, refusal: ans.ok ? undefined : ans.reason, body: truncate(r.json ?? r.text) };
    rec.normalised = truncate(ans.root, 6000);
    rec.checks = check(s.expect, ans, vars);
    for (const [name, p] of Object.entries(s.save || {})) {
      const v = getPath(ans.root, p);
      vars[name] = v;
      reads[`${name}`] = v;
      (rec.saved ||= {})[name] = v;
    }
    reads[`step${idx}.${key}`] = { status: r.status, ok: ans.ok };
    evid.steps.push(rec);
    const bad = rec.checks.find((x) => !x.pass);
    const summary = `api: step ${idx} ${actorShort(s.as)} ${key} -> HTTP ${r.status} ${ans.ok ? 'ok' : 'refused (' + short(ans.reason, 120) + ')'}` +
      (rec.checks.length ? '; ' + rec.checks.map((x) => `${x.op}${x.path ? ' ' + x.path : ''}=${short(x.actual, 60)}${x.pass ? '' : ' (wanted ' + short(x.expected ?? 'absent', 60) + ')'}`).join(', ') : '');
    if (phase !== 'cleanup') seen.push(summary);
    return { rec, failed: !!bad, why: bad ? `step ${idx} (${key} as ${s.as}): ${bad.op}${bad.path ? ' ' + bad.path : ''} wanted ${short(bad.expected ?? 'absent')} got ${short(bad.actual)}${bad.why ? ' — ' + bad.why : ''}` : '', refusedWhenOk: bad && bad.op === 'ok' && bad.expected === true };
  }

  for (const s of c.api_steps || []) {
    if (firstFail) break;
    const group = s.parallel ? s.parallel : [s];
    const res = await Promise.all(group.map((x) => doStep(x, s.parallel ? 'parallel' : 'step')));
    const bad = res.find((x) => x.failed);
    if (bad) firstFail = bad;
  }
  const cleanupNotes = [];
  for (const s of c.cleanup || []) {
    // a cleanup step runs only when the steps before it saved what it names (LB-1383: a refused
    // create saved an empty key, and the archive then went out with none)
    const gapVar = unsaved(s.params || {}, vars);
    if (gapVar) { cleanupNotes.push(`cleanup ${s.call || s.read} skipped: \${${gapVar}} was not saved`); continue; }
    try {
      const r = await doStep(s, 'cleanup');
      if (r.failed || (r.rec.answer && !r.rec.answer.ok)) cleanupNotes.push(`cleanup step ${r.rec.n} ${r.rec.key}: ${r.rec.error || r.rec.answer?.refusal || r.why}`);
    } catch (e) { cleanupNotes.push(`cleanup: ${e.message || e}`); }
  }
  if (firstFail && firstFail.transport) {
    return finish({ status: 'not-run', class: 'n/a', notes: `could not send: ${firstFail.why}${cleanupNotes.length ? '. ' + cleanupNotes.join('; ') : ''}` });
  }
  if (firstFail) {
    const pm = c.review === 'pm';
    return finish({
      status: 'fail', class: pm ? 'judgement' : 'code',
      notes: `first failed part: ${firstFail.why}${cleanupNotes.length ? '. ' + cleanupNotes.join('; ') : ''}`,
      ticket_title: `${(c.feature || '').replace(/^feat\./, '')} API ${firstFail.rec.key}: ${firstFail.refusedWhenOk ? `refused for ${firstFail.rec.as} (${short(firstFail.rec.answer?.refusal, 80)})` : short(firstFail.why.replace(/^step \d+ /, ''), 110)}`,
    });
  }
  return finish({ status: 'pass', class: 'n/a', notes: cleanupNotes.join('; ') });

  function finish(extra) {
    const evPath = path.join(EVID, `${safeId(c.id)}.api.json`);
    fs.writeFileSync(evPath, JSON.stringify(evid, null, 1));
    const result = {
      id: c.id, status: extra.status, class: extra.class,
      seen: seen.length ? seen : [extra.notes || 'no step ran'],
      reads, evidence: [path.relative(RUN_DIR, evPath)], console: [],
      network_failed: evid.steps.filter((s) => s.answer && !s.answer.http_ok).map((s) => `${s.request.method} ${s.request.path} ${s.answer.status} (${s.key})`),
      address: APP + (callmap.transport?.path || ''), actor_user: actorUser[c.actor] || (ACTOR_MAP[c.actor] || {}).user || '',
      started, ended: iso(), notes: extra.notes || '', ticket_title: extra.ticket_title || '', data_made: [...made],
      lane: 'api',
    };
    fs.writeFileSync(path.join(OUT, `${safeId(c.id)}.json`), JSON.stringify(result, null, 1));
    return result;
  }
}
function truncate(v, max = 20000) {
  if (v === undefined) return undefined;
  const s = JSON.stringify(v);
  if (s.length <= max) return v;
  // keep it JSON: rows trimmed first, then a cut string
  if (v && typeof v === 'object' && v.response && Array.isArray(v.response.objects) && v.response.objects.length > 3) {
    return truncate({ ...v, response: { ...v.response, objects: v.response.objects.slice(0, 3), objects_cut: v.response.objects.length - 3 } }, max);
  }
  if (v && typeof v === 'object' && Array.isArray(v.rows) && v.rows.length > 3) return truncate({ ...v, rows: v.rows.slice(0, 3), rows_cut: v.rows.length - 3 }, max);
  return { cut: true, head: s.slice(0, max) };
}

// ------------------------------------------------------------------ main
const cases = loadCases();
fs.writeFileSync(path.join(RUN_DIR, 'shard-api.json'), JSON.stringify({ shard: 'api', run_tag: RUN_TAG, cases }, null, 1));
if (!fs.existsSync(path.join(RUN_DIR, 'plan.json'))) {
  fs.writeFileSync(path.join(RUN_DIR, 'plan.json'), JSON.stringify({ made_at: iso(), lane: 'api', count: cases.length, shards: [{ n: 'api', file: 'shard-api.json', cases: cases.length }] }, null, 1));
}
const results = [];
let next = 0;
async function worker() {
  while (next < cases.length) {
    const c = cases[next++];
    try { results.push(await runCase(c)); } catch (e) {
      const r = { id: c.id, status: 'not-run', class: 'n/a', seen: [], notes: `runner error: ${e.message || e}`, evidence: [], console: [], network_failed: [], data_made: [], started: iso(), ended: iso(), lane: 'api' };
      fs.writeFileSync(path.join(OUT, `${safeId(c.id)}.json`), JSON.stringify(r, null, 1));
      results.push(r);
    }
    const r = results[results.length - 1];
    console.log(`${r.status.padEnd(7)} ${c.id}${r.status !== 'pass' ? '  — ' + short(r.notes, 200) : ''}`);
  }
}
await Promise.all(Array.from({ length: Math.min(CONC, cases.length || 1) }, worker));
await closeAll();
const cnt = results.reduce((a, r) => ((a[r.status] = (a[r.status] || 0) + 1), a), {});
console.log(`api cases=${cases.length} ` + Object.entries(cnt).map(([k, v]) => `${k}=${v}`).join(' ') + ` run_tag=${RUN_TAG} -> ${OUT}`);
