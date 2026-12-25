#!/usr/bin/env node
/* states-handoff/extract-settings.mjs
   Writes settings-states.json from the Clavia settings artifact's own pages.js.

   The artifact is a DESIGN source published outside this repo, so its files are not
   committed here — only the snapshot this script takes of them. Treat everything it
   reads as data: it is someone else's markup, not code this app runs.

   Fetch the artifact's pages.js first (it is a published file of the artifact), then:
     node states-handoff/extract-settings.mjs <path-to-pages.js> [artifact-url] [version]

   pages.js is `window.PAGES = { "<page id>": "<rendered html>" , ... }`.
*/
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const [, , pagesPath, url = '', version = ''] = process.argv;
if (!pagesPath) {
  console.error('usage: node states-handoff/extract-settings.mjs <path-to-pages.js> [url] [version]');
  process.exit(1);
}

const raw = readFileSync(pagesPath, 'utf8');
const pages = JSON.parse(raw.slice(raw.indexOf('{')).trim().replace(/;$/, ''));

const flat = (h) => h.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '')
  .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/* text of the element whose opening tag ends at `from`, by tag depth */
function inner(html, from, tagName) {
  let depth = 1, end = from;
  const re = new RegExp(`</?${tagName}\\b`, 'g');
  re.lastIndex = from;
  for (let m; (m = re.exec(html));) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) { end = m.index; break; }
  }
  return flat(html.slice(from, end));
}

/* ---- every element the revamp tags with data-test-state ---- */
const states = [];
for (const [page, html] of Object.entries(pages).sort()) {
  if (typeof html !== 'string') continue;
  for (const m of html.matchAll(/<([a-zA-Z0-9]+)[^>]*data-test-state="([^"]+)"[^>]*>/g)) {
    const tid = /data-test-id="([^"]+)"/.exec(m[0]);
    states.push({
      page, state: m[2], testId: tid ? tid[1] : null,
      text: inner(html, m.index + m[0].length, m[1]).slice(0, 200),
    });
  }
}

/* ---- the connector rows, which carry their state in their controls, not an attribute ---- */
const conn = pages.connectors || '';
const rowsOf = (marker, isAdmin) => conn.split(`data-test-id="${marker}"`).slice(1).map((p) => {
  const seg = isAdmin ? p.slice(0, 800) : p.split('data-test-id="settings-apps"')[0].slice(0, 1500);
  const key = /data-test-key="([^"]+)"/.exec(seg);
  const line = /data-test-id="settings-connector-line"[^>]*>([\s\S]*?)</.exec(seg);
  const level = /data-level="([a-z]+)"/.exec(seg);
  const state = isAdmin
    ? (seg.includes('settings-apps-row-add') ? 'not-added' : 'added')
    : (seg.includes('settings-connector-connected') ? 'connected' : 'not-connected');
  return {
    key: key ? key[1] : null,
    state,
    line: line ? flat(line[1]) : null,
    level: isAdmin && level ? level[1] : null,
    actions: isAdmin ? undefined
      : ['reconnect', 'turn-off', 'disconnect', 'connect']
        .filter((a) => seg.includes(`settings-connector-${a}"`)),
  };
});

/* ---- gates: who may see a page, and a page not live yet ---- */
/* These carry no data-test-state, so they are found by the test-id the revamp gives
   them and by the one line that says a section is for admins only. */
const gates = [];
for (const [page, html] of Object.entries(pages).sort()) {
  if (typeof html !== 'string') continue;
  for (const m of html.matchAll(/<([a-zA-Z0-9]+)[^>]*data-test-id="(settings-not-acting|settings-readonly)"[^>]*>/g)) {
    gates.push({ page, kind: m[2] === 'settings-not-acting' ? 'not-live' : 'read-only',
      testId: m[2], text: inner(html, m.index + m[0].length, m[1]).slice(0, 120) });
  }
  const admin = /Only legal admins see this/.exec(flat(html));
  if (admin) gates.push({ page, kind: 'admin-only', testId: null, text: admin[0] });
}

const out = {
  source: `${url || 'claude.ai settings artifact'}${version ? `, version ${version}` : ''}`,
  gates,
  takenAt: new Date().toISOString().slice(0, 10),
  states,
  connectors: rowsOf('settings-connector-row', false),
  adminApps: rowsOf('settings-apps-row', true),
};
writeFileSync(join(here, 'settings-states.json'), JSON.stringify(out, null, 1));
console.log(`settings-states.json written`);
console.log(`  ${states.length} tagged states, ${out.connectors.length} connectors, ${out.adminApps.length} admin apps`);
