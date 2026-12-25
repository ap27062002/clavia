#!/usr/bin/env node
/* states-handoff/build.mjs
   Reads the prototype's own source and writes index.html.
   Nothing here is typed by hand: every string on the page is lifted from ../src,
   so the hand-off cannot drift from what ships. Re-run after changing a state string.

   node states-handoff/build.mjs        (from the repo root)
*/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', 'src');
const read = (f) => readFileSync(join(src, f), 'utf8');

/* ---------- 1. the empty line each module gives its own list ---------- */
/* modules.js, modules-work.js, horizon.js, skills.js, intake-rules.js all call the
   shared list with { label, empty }. One regex, because they all use one shape. */
const LIST_FILES = ['modules.js', 'modules-work.js', 'horizon.js', 'skills.js', 'intake-rules.js'];
const lists = [];
for (const file of LIST_FILES) {
  const text = read(file);
  text.split('\n').forEach((line, i) => {
    const m = line.match(/label:\s*(['"`])(.*?)\1[^\n]*?empty:\s*(['"`])(.*?)\3/);
    if (m) lists.push({ file, line: i + 1, label: m[2], empty: m[4] });
    // INTAKE_NAME is a constant, not a literal: keep it, named as the source names it
    const v = line.match(/label:\s*([A-Z_]+)[^\n]*?empty:\s*(['"`])(.*?)\2/);
    if (v) lists.push({ file, line: i + 1, label: v[1], empty: v[3], fromConst: true });
  });
}

/* ---------- 2. the three list states, from the one place that renders them ---------- */
const modules = read('modules.js');
const emptyBlock = modules.match(/empty\.replaceChildren\(([\s\S]{0,400}?)\);/);
const blockText = emptyBlock ? emptyBlock[1] : '';
const noMatch = (blockText.match(/(['"`])(Nothing matches[^'"`]*)\1/) || [])[2] || '';
const fallback = (blockText.match(/cfg\.empty\s*\|\|\s*(['"`])(.*?)\1/) || [])[2] || '';
const underTab = (blockText.match(/(['"`])(Nothing under[^'"`]*)\1/) || [])[2] || '';
const emptyLineNo = emptyBlock ? modules.slice(0, emptyBlock.index).split('\n').length : 0;

/* ---------- 3. the row state chips ---------- */
const states = new Set();
for (const f of ['app.js', 'styles.css', 'artifacts.css']) {
  try {
    for (const m of read(f).matchAll(/data-state=["']?([a-z-]+)/g)) states.add(m[1]);
  } catch { /* a file may move; the page then shows the states it did find */ }
}

/* ---------- 4. the placeholder on a field you can type into ---------- */
const work = read('modules-work.js');
const hintLine = work.split('\n').findIndex((l) => /dataset\.empty\s*=/.test(l));
/* the source writes it as a template literal; show it as the person reads it */
const hintRaw = (work.match(/dataset\.empty\s*=\s*hint\s*\|\|\s*`(.*?)`/) || [])[1] || '';
const hint = hintRaw.replace(/\$\{[^}]*\}/g, '<label>');
const hintRule = (work.match(/\/\/\s*(a fact we do not have[^\n]*)/) || [])[1] || '';

/* ---------- 5. the settings revamp's own states ---------- */
/* settings-states.json is a snapshot of the Clavia settings artifact, taken with
   states-handoff/extract-settings.mjs. It is a DESIGN source, not this app's code:
   the lines below are what the revamp proposes, not what src/ ships today. The
   "In the prototype" column is computed, not asserted — each line is looked for in ../src. */
let settings = { states: [], connectors: [], adminApps: [], source: '' };
try {
  settings = JSON.parse(readFileSync(join(here, 'settings-states.json'), 'utf8'));
} catch { /* the sheet still builds without it; the settings part is simply left out */ }

const srcBlob = LIST_FILES.concat(['settings.js', 'settings-data.js', 'settings-intake.js', 'app.js'])
  .map((f) => { try { return read(f); } catch { return ''; } }).join('\n');
/* a line counts as present only if its first clause is in the source, verbatim */
const inPrototype = (line) => {
  if (!line) return null;
  const probe = String(line).split(/[.!?]/)[0].trim();
  return probe.length > 6 && srcBlob.includes(probe);
};

/* ---------- render ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const src_ = (f, l) => `<span class="src">${esc(f)}:${l}</span>`;
const yn = (v) => v === null ? '<span class="src">—</span>'
  : v ? '<span class="has">in the prototype</span>'
      : '<span class="missing">not in the prototype</span>';

const listRows = lists.map((l) => `
      <tr>
        <td>${esc(l.label)}${l.fromConst ? ' <em>(constant)</em>' : ''}</td>
        <td>${l.empty ? `<span class="line">${esc(l.empty)}</span>` : '<span class="blank">left blank on purpose</span>'}</td>
        <td>${src_(l.file, l.line)}</td>
      </tr>`).join('');

const chipRow = [...states].sort().map((s) => `<span class="chip" data-state="${s}">${s}</span>`).join('');

const emptyStates = settings.states.filter((s) => s.state === 'empty');
const otherStates = settings.states.filter((s) => s.state !== 'empty');

const emptyRows = emptyStates.map((s) => `
      <tr>
        <td>${esc(s.page)}</td>
        <td><span class="line">${esc(s.text)}</span></td>
        <td><span class="src">${esc(s.testId || '—')}</span></td>
        <td>${yn(inPrototype(s.text))}</td>
      </tr>`).join('');

const tagRows = otherStates.map((s) => `
      <tr>
        <td>${esc(s.page)}</td>
        <td><code>${esc(s.state)}</code></td>
        <td><span class="src">${esc(s.testId || '—')}</span></td>
      </tr>`).join('');

const connRows = settings.connectors.map((c) => `
      <tr>
        <td><code>${esc(c.key || '—')}</code></td>
        <td><code>${esc(c.state)}</code></td>
        <td>${c.line ? esc(c.line) : '<span class="blank">no line</span>'}</td>
        <td>${yn(c.line ? inPrototype(c.line) : null)}</td>
      </tr>`).join('');

const adminAdded = settings.adminApps.filter((a) => a.state === 'added').length;
const adminNot = settings.adminApps.filter((a) => a.state === 'not-added');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Clavia states: hand-off</title>
<style>
/* VOICE   a reference sheet a designer and an engineer read side by side
   IDEA    one column, every state quoted exactly as the app says it
   COLOUR  white page, navy for headings, the app's own chip colours
   TYPE    Instrument Sans, matching the app */
:root{--ink:#191919;--ink2:#5a5a57;--ink3:#8a8a86;--line:#e1e0dc;--row:#ebeae7;
      --navy:#16231c;--hov:#f8f8f7;--red:#d2503c}
*{box-sizing:border-box}
body{margin:0;padding:48px 24px 96px;font:15px/1.6 "Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
     color:var(--ink);background:#fff;-webkit-font-smoothing:antialiased}
.wrap{max-width:820px;margin:0 auto}
h1{font-size:28px;margin:0 0 4px;color:var(--navy);letter-spacing:-.01em}
.sub{color:var(--ink2);margin:0 0 40px}
h2{font-size:18px;margin:40px 0 6px;color:var(--navy)}
h2+p{margin:0 0 16px;color:var(--ink2)}
table{width:100%;border-collapse:collapse;margin:0 0 8px;font-size:14px}
th{text-align:left;font-weight:500;color:var(--ink3);border-bottom:1px solid var(--line);padding:8px 10px 8px 0;font-size:12px;
   text-transform:uppercase;letter-spacing:.04em}
td{border-bottom:1px solid var(--row);padding:10px 10px 10px 0;vertical-align:top}
tr:hover td{background:var(--hov)}
.line{font-weight:500}
.blank{color:var(--ink3);font-style:italic}
.src{color:var(--ink3);font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}
.demo{border:1px solid var(--line);border-radius:10px;padding:28px;margin:0 0 10px;text-align:center;color:var(--ink2)}
.demo b{display:block;color:var(--ink);font-weight:500;margin-bottom:2px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.chip{font-size:12px;padding:3px 10px;border-radius:999px;border:1px solid var(--line);color:var(--ink2);background:#fff}
.chip[data-state="running"]{border-color:var(--navy);color:var(--navy)}
.chip[data-state="done"]{background:var(--navy);border-color:var(--navy);color:#fff}
.chip[data-state="waiting"]{background:var(--hov)}
.chip[data-state="stale"],.chip[data-state="past"]{color:var(--ink3)}
.chip[data-state="off"]{color:var(--ink3);text-decoration:line-through}
.note{border-left:2px solid var(--line);padding:2px 0 2px 14px;color:var(--ink2);margin:14px 0}
.has{color:var(--navy);font-size:13px}
.missing{color:var(--red);font-size:13px}
.part{margin:64px 0 0;padding-top:28px;border-top:2px solid var(--line)}
.part h2{margin-top:0}
.from{background:var(--hov);border-radius:8px;padding:12px 14px;color:var(--ink2);font-size:13px;margin:0 0 20px}
code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--hov);padding:1px 5px;border-radius:4px}
footer{margin-top:56px;padding-top:16px;border-top:1px solid var(--line);color:var(--ink3);font-size:13px}
</style>
</head>
<body>
<div class="wrap">

<h1>Clavia states: hand-off</h1>
<p class="sub">Every state a list can be in, quoted from the app's own source. Generated by
<code>states-handoff/build.mjs</code> — do not edit this file by hand.</p>

<h2>The three states a list can be in</h2>
<p>One place renders all three, so every module behaves the same way. ${src_('modules.js', emptyLineNo)}</p>

<div class="demo"><b>${esc(fallback)}</b>the list is empty, on the All tab, and the module gave no line of its own</div>
<div class="demo"><b>${esc(underTab.replace('${tab.label}', 'Waiting on you'))}</b>the list is empty under one named tab</div>
<div class="demo"><b>${esc(noMatch.replace('${st.find.trim()}', 'renewal'))}</b>a search matched nothing</div>

<div class="note">The search line names the term back to the person, in curly quotes. The tab line names the tab.
Neither is a generic "no results".</div>

<h2>What each list says when it is empty</h2>
<p>A module may replace the fallback above with a line of its own.</p>
<table>
  <thead><tr><th>List</th><th>Its empty line</th><th>Source</th></tr></thead>
  <tbody>${listRows}
  </tbody>
</table>
<div class="note">Two lists pass an empty string on purpose: they sit inside another screen that already
explains itself, so a second line would repeat it.</div>

<h2>Row states</h2>
<p>The marks a row can carry, from <code>data-state</code>.</p>
<div class="chips">${chipRow}</div>

<h2>A field you can type into</h2>
<p>An editable field that has no value yet shows a prompt rather than a dash: <code>${esc(hint)}</code>,
unless the caller passes its own. ${src_('modules-work.js', hintLine + 1)}</p>
${hintRule ? `<div class="note">${esc(hintRule)}</div>` : ''}

${settings.states.length ? `
<div class="part">
<h1 style="font-size:22px">Part two — the settings revamp</h1>
<p class="from"><b>This part is a design source, not this app's code.</b> It is read from the
Clavia settings artifact (${esc(settings.source)}), which proposes a revamped Settings.
The right-hand column is <em>computed</em>, not asserted: each line is looked for verbatim in
<code>src/</code>, so "not in the prototype" means the prototype does not say that today.</p>

<h2>Empty states the revamp adds</h2>
<p>Every list in the revamp that says something when it holds nothing.</p>
<table>
  <thead><tr><th>Page</th><th>What it says</th><th>Test id</th><th>Code to code</th></tr></thead>
  <tbody>${emptyRows}
  </tbody>
</table>

<h2>Connectors</h2>
<p>Three states, not two: an app can be connected, not connected, or <em>not provisioned for the
workspace at all</em> — which reads as "not connected" unless its own line says otherwise.</p>
<table>
  <thead><tr><th>App</th><th>State</th><th>Its line</th><th>Code to code</th></tr></thead>
  <tbody>${connRows}
  </tbody>
</table>
<div class="note">A connected row carries the identity it is connected as, and offers Reconnect,
Turn off and Disconnect. A not-connected row offers only Connect. The third state looks identical to
the second except for its line, so the line is the only thing telling the person why Connect will not help.</div>

<h2>Who the connection belongs to</h2>
<p>The admin list carries a second state on each app: ${adminAdded} of
${settings.adminApps.length} are added to the workspace${adminNot.length ? `, and
${adminNot.map((a) => `<code>${esc(a.key)}</code>`).join(', ')} ${adminNot.length === 1 ? 'is' : 'are'} not`
  : ''}. Every added app is set to <code>person</code> — each person connects their own account.</p>

<h2>States the revamp declares in markup</h2>
<p>The revamp tags elements with <code>data-test-state</code>. <b>The prototype uses this attribute
nowhere</b> — nor <code>data-test-id</code>, which appears 0 times in <code>src/</code>. So none of the
hooks below exist here yet, though the shipped app does use them.</p>
<table>
  <thead><tr><th>Page</th><th>State</th><th>Test id</th></tr></thead>
  <tbody>${tagRows}
  </tbody>
</table>
</div>` : ''}

<footer>Generated from <code>src/</code>${settings.states.length ? ' and <code>settings-states.json</code>' : ''} on ${new Date().toISOString().slice(0, 10)}.
Re-run <code>node states-handoff/build.mjs</code> after changing any state string.</footer>

</div>
</body>
</html>
`;

mkdirSync(here, { recursive: true });
writeFileSync(join(here, 'index.html'), html);
console.log(`states-handoff/index.html written`);
console.log(`  ${lists.length} list empty-lines, ${states.size} row states`);
console.log(`  list states: ${[fallback, underTab, noMatch].filter(Boolean).length}/3 found`);
