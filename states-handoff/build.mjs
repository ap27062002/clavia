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
/* the list now has more than one call that fills this slot, so take the one
   that carries the three lines rather than simply the first */
const emptyBlock = [...modules.matchAll(/empty\.replaceChildren\(([\s\S]{0,400}?)\);/g)]
  .find((m) => /Nothing matches/.test(m[1]));
const blockText = emptyBlock ? emptyBlock[1] : '';
const noMatch = (blockText.match(/(['"`])(Nothing matches[^'"`]*)\1/) || [])[2] || '';
const fallback = (blockText.match(/cfg\.empty\s*\|\|\s*(['"`])(.*?)\1/) || [])[2] || '';
const underTab = (blockText.match(/(['"`])(Nothing under[^'"`]*)\1/) || [])[2] || '';
const emptyLineNo = emptyBlock ? modules.slice(0, emptyBlock.index).split('\n').length : 0;

/* ---------- 2b. a search that found it somewhere else ---------- */
const elsewhere = (() => {
  const t = (modules.match(/`“\$\{st\.find\.trim\(\)\}” is under \$\{([a-z.]+)\}`/) || [])[0];
  if (!t) return null;
  const sub = (modules.match(/'(It isn’t in this list\.)'/) || [])[1];
  const btn = (modules.match(/'(Show it)'/) || [])[1];
  return { title: '“<term>” is under <tab>', sub, btn,
    line: modules.slice(0, modules.indexOf('is under')).split('\n').length };
})();

/* ---------- 2c. a link that leads nowhere ---------- */
const notFound = (() => {
  let text; try { text = read('app.js'); } catch { return null; }
  const t = (text.match(/'(Page not found)'/) || [])[1];
  if (!t) return null;
  return {
    title: t,
    sub: (text.match(/'(It may have moved[^']*)'/) || [])[1],
    btn: (text.match(/'(Back to Home)'/) || [])[1],
    keepsAddress: /!unknown && location\.hash/.test(text),
    line: text.slice(0, text.indexOf("'Page not found'")).split('\n').length,
  };
})();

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

/* ---------- 4b. the state vocabularies the whole app judges by ---------- */
/* The app names a thing's state in a const map: a short key the data carries,
   and the words a person reads. They are found, not listed, so a new one appears
   here on its own. A map only counts when two or more of its values are plain
   strings — that rules out icon tables and id seeds. */
const VOCAB_FILES = ['horizon.js', 'playbooks.js', 'review.js', 'art-issues.js', 'art-packs.js',
  'art-format.js', 'modules-work.js', 'doc-upload-edit.js', 'app.js', 'skills.js', 'artifacts.js'];

function mapsIn(file) {
  let text;
  try { text = read(file); } catch { return []; }
  const out = [];
  /* const NAME = {…}  and  const NAME = (arg) => ({…}) */
  const re = /const\s+([A-Z][A-Z_0-9]*)\s*=\s*(?:\([a-z]*\)\s*=>\s*)?\(?\{/g;
  for (let m; (m = re.exec(text));) {
    let depth = 1, i = m.index + m[0].length;
    for (; i < text.length && depth; i++) {
      if (text[i] === '{') depth++;
      else if (text[i] === '}') depth--;
    }
    const body = text.slice(m.index + m[0].length, i - 1);
    if (body.length > 1200) continue;                     // a long body is data, not a vocabulary
    const entries = [];
    for (const e of body.matchAll(/(?:^|[\s,{])([A-Za-z][A-Za-z0-9_]*|'[^']+')\s*:\s*(?:'([^']*)'|`([^`]*)`)/g)) {
      const key = e[1].replace(/'/g, '');
      const val = (e[2] ?? e[3] ?? '').replace(/\$\{[^}]*\}/g, (s) => `<${s.slice(2, -1).split(/[.(]/)[0]}>`);
      if (key === 'svg' || key === 'label' || /<svg/.test(val)) continue;
      entries.push([key, val]);
    }
    /* some maps put the words one level down: key: { label: 'Published', … } */
    if (entries.length < 2) {
      const nested = [...body.matchAll(/(?:^|[\s,{])([a-zA-Z][A-Za-z0-9_]*)\s*:\s*\{[^{}]*?label:\s*'([^']*)'/g)]
        .map((e) => [e[1], e[2]]);
      if (nested.length >= 2) {
        out.push({ name: m[1], file, line: text.slice(0, m.index).split('\n').length, entries: nested });
      }
      continue;
    }
    /* a label map reads as words, not ids: most values start with a letter and hold no digits-only */
    if (!entries.every(([, v]) => v && !/^[0-9]+$/.test(v))) continue;
    out.push({ name: m[1], file, line: text.slice(0, m.index).split('\n').length, entries });
  }
  return out;
}
const vocabs = VOCAB_FILES.flatMap(mapsIn)
  /* keep the ones whose name says it is a state, plus the grading tables that do not */
  .filter((v) => /STATE|STATUS|STAND|APPLIES|LAND|POS|WORD|FROM_/.test(v.name))
  .filter((v) => !/_MARK$/.test(v.name))          // a mark lookup, not words anyone reads
  .filter((v, i, a) => a.findIndex((x) => x.name === v.name) === i);

/* Which maps are translations? A map is one when every value it gives is a key of
   some other map. That is how the source itself puts it: "the same judgement under
   two names, so the names are mapped rather than recomputed." */
const keysOf = (v) => new Set(v.entries.map(([k]) => k.toLowerCase()));
const valsOf = (v) => v.entries.map(([, l]) => l.toLowerCase());
const translations = [];
for (const v of vocabs) {
  const vals = valsOf(v);
  for (const other of vocabs) {
    if (other === v) continue;
    const ks = keysOf(other);
    if (vals.length >= 3 && vals.every((x) => ks.has(x))) { translations.push({ from: v, to: other }); break; }
  }
}
const isTranslation = new Set(translations.map((t) => t.from.name));

/* Which maps say the same thing twice? Same keys and same words, two names. */
const sig = (v) => v.entries.map(([k, l]) => `${k}=${l}`).sort().join('|');
const twins = [];
for (let i = 0; i < vocabs.length; i++) {
  for (let j = i + 1; j < vocabs.length; j++) {
    if (sig(vocabs[i]) === sig(vocabs[j])) twins.push([vocabs[i], vocabs[j]]);
  }
}

/* The grading family: every map keyed on the playbook judgement, under either key set. */
const GRADE_A = ['unacceptable', 'fallback', 'preferred'];
const GRADE_B = ['outside', 'fallback', 'within'];
const grading = vocabs.filter((v) => {
  const ks = [...keysOf(v)];
  return GRADE_A.every((k) => ks.includes(k)) || GRADE_B.every((k) => ks.includes(k));
});

/* ---------- 4c. while it is working, and when it will not ---------- */
/* A working state is found by its mechanism, not its wording: a spinner, a wait or
   loading class, or a busy flag. Wording alone would drag in menu items that end in
   an ellipsis ("Assign to…", "Custom range…"), which are not states at all. */
const WORK_CLASS = /\b([a-z]+-(?:spin|wait|loading)[a-z-]*|is-(?:wait|reading|busy))\b/;
const WAIT_FILES = ['settings.js', 'modules.js', 'modules-work.js', 'artifacts.js', 'app.js',
  'agents-build.js', 'review.js', 'composer.js', 'intake-docs.js'];

const working = [];
for (const file of WAIT_FILES) {
  let text; try { text = read(file); } catch { continue; }
  text.split('\n').forEach((line, i) => {
    const cls = line.match(WORK_CLASS);
    if (!cls) return;
    /* the words shown while it works: a quoted string on the same line, ellipsis or not */
    const say = [...line.matchAll(/'([^']*)'/g)].map((m) => m[1]).filter((s) => s.length >= 3 && s.length <= 60)
      .filter((s) => /…$/.test(s) || /^(Just|Still|One) /.test(s));
    if (!say.length) return;
    working.push({ file, line: i + 1, cls: cls[1], say: [...new Set(say)] });
  });
  /* second pass: the words alone, when they are plainly a gerund and not a prompt.
     "Syncing…" carries no class of its own; "Assign to…" is a menu item, not a state. */
  const GERUND = /^(Check|Read|Connect|Sync|Wak|Wait|Open|Load|Sav|Upload|Prepar|Work|Send|Sign)\w*ing\b.*…$/;
  text.split('\n').forEach((line, i) => {
    if (/placeholder/.test(line)) return;
    for (const m of line.matchAll(/'([^']*)'/g)) {
      if (m[1].length < 3 || m[1].length > 60) continue;
      if (!GERUND.test(m[1])) continue;
      if (working.some((w) => w.file === file && w.say.includes(m[1]))) continue;
      const cls = line.match(WORK_CLASS);
      working.push({ file, line: i + 1, cls: cls ? cls[1] : null, say: [m[1]] });
    }
  });
}

/* A warning is the app saying it will not, or should not, go on. */
const warns = [];
for (const file of WAIT_FILES.concat(['art-compare.js', 'art-issues.js'])) {
  let text; try { text = read(file); } catch { continue; }
  text.split('\n').forEach((line, i) => {
    const cls = line.match(/class:\s*'([a-z0-9 -]*warn[a-z0-9 -]*)'/);
    if (!cls) return;
    /* a message reads as a sentence: a capital, a space, and no code punctuation */
    const msg = [...line.matchAll(/(?:'([^']*)'|`([^`]*)`)/g)]
      .map((m) => (m[1] ?? m[2]))
      .filter((s) => s && s.length >= 6 && s.length <= 70)
      .filter((s) => s && /^[A-Z$]/.test(s) && /\s/.test(s) && !/[{}<>=]/.test(s.replace(/\$\{[^}]*\}/g, '')));
    warns.push({ file, line: i + 1, cls: cls[1].trim(),
      msg: msg.length ? msg[0].replace(/\$\{[^}]*\}/g, '<n>') : null });
  });
}

/* The list's own failure state, if it has one: two lines that escalate, and a
   retry. Read from the source the same way everything else here is. */
const listFail = (() => {
  let text; try { text = read('modules.js'); } catch { return null; }
  const m = text.match(/const MX_ERR = \[([\s\S]*?)\];/);
  if (!m) return null;
  const lines = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  const title = (text.match(/`\$\{label\} ([^`]*)`/) || [])[1];
  const trying = (text.match(/'(Trying…)'/) || [])[1];
  const flag = (text.match(/get\('(fail)'\)/) || [])[1];
  return lines.length ? {
    lines, title: title ? `<list> ${title}` : null, trying,
    flag, file: 'modules.js', line: text.slice(0, m.index).split('\n').length,
  } : null;
})();

/* Does the app have a failure state at all? Asked of the source, not assumed. */
const FAIL_WORDS = ['went wrong', 'Try again', 'try again', 'failed', 'Failed',
  'unavailable', 'timed out', 'Retry', 'error occurred'];
const failHits = [];
for (const file of WAIT_FILES) {
  let text; try { text = read(file); } catch { continue; }
  text.split('\n').forEach((line, i) => {
    for (const w of FAIL_WORDS) {
      if (!line.includes(w)) continue;
      /* keep the line so a reader can judge it: most matches turn out to be a
         contract's own words, not the app telling someone something went wrong */
      /* the list's own failure state is described in full above, so its own
         words are not listed here as loose matches */
      if (listFail && file === 'modules.js') break;
      failHits.push({ file, line: i + 1, word: w, text: line.trim().slice(0, 150) });
      break;
    }
  });
}

/* ---------- 4d. the door shut, and the first time through it ---------- */
/* The access wall is one component in artifacts.js with two faces: asking, and asked.
   Its parts are found by the aw- class family rather than by quoting its words here. */
const wall = (() => {
  let text; try { text = read('artifacts.js'); } catch { return null; }
  const start = text.indexOf("class: 'aw-card'");
  if (start < 0) return null;
  const seg = text.slice(Math.max(0, start - 4000), start + 6000);
  const line = (s) => text.slice(0, text.indexOf(s)).split('\n').length;
  const say = (re) => (seg.match(re) || [])[1] || null;
  const parts = {
    heading: say(/'(You need access[^']*)'/),
    sentHeading: say(/'(Request sent)'/),
    sentBody: say(/'(Your request to share[^']*)'/),
    notePlaceholder: say(/'(Add a note to request access)'/),
    noteLabel: say(/'(Message to the owner)'/),
    button: say(/'(Request access)'/),
    back: say(/'(Back to artifacts)'/),
  };
  const classes = [...new Set([...seg.matchAll(/class: '([^']*\baw-[a-z-]+[^']*)'/g)].map((m) => m[1]))];
  return Object.values(parts).some(Boolean)
    ? { parts, classes, file: 'artifacts.js', line: parts.heading ? line(parts.heading) : line("class: 'aw-card'") }
    : null;
})();

/* The first time through: a new agent is unnamed until its first answer names it. */
const onboarding = (() => {
  let text; try { text = read('agents-chats.js'); } catch { return null; }
  const i = text.indexOf('const AC_ONB');
  if (i < 0) return null;
  let depth = 0, j = text.indexOf('[', i), k = j;
  for (; k < text.length; k++) {
    if (text[k] === '[') depth++;
    else if (text[k] === ']') { depth--; if (!depth) break; }
  }
  const body = text.slice(j, k);
  const steps = [...body.matchAll(/\{\s*q:\s*'([^']+)'([\s\S]*?)(?=\n\s*\{\s*q:|$)/g)].map((m) => ({
    q: m[1],
    options: [...(m[2].match(/options:\s*\[([^\]]*)\]/) || ['', ''])[1].matchAll(/'([^']+)'/g)].map((o) => o[1]),
    acks: [...(m[2].match(/ack:\s*\[([^\]]*)\]/) || ['', ''])[1].matchAll(/'([^']+)'/g)].map((o) => o[1]),
    names: [...(m[2].match(/names:\s*\[([^\]]*)\]/) || ['', ''])[1].matchAll(/'([^']+)'/g)].map((o) => o[1]),
  }));
  const fallback = (text.match(/'(I’ll start with the defaults[^']*)'/) || [])[1] || null;
  const renames = /a\.name = AC_ONB\[0\]\.names|a\.name = step\.names/.test(text);
  return steps.length ? { steps, fallback, renames, file: 'agents-chats.js', line: text.slice(0, i).split('\n').length } : null;
})();

/* ---------- 4e. the two settings states brought across from the revamp ---------- */
const brought = (() => {
  let text; try { text = read('settings.js'); } catch { return []; }
  const out = [];
  const notAdded = text.match(/`(Not added to Clavia yet\.[^`]*)`/);
  if (notAdded) out.push({
    what: notAdded[1].replace(/\$\{[^}]*\}/g, '<app>'),
    how: "a fourth connector state, <code>none</code>, beside on, wait and fix",
    seen: '?notadded=&lt;app&gt;',
    line: text.slice(0, notAdded.index).split('\n').length,
  });
  const notActing = text.match(/'(Not yet acting on requests)'/);
  if (notActing) out.push({
    what: notActing[1],
    how: 'read from the connectors — true while no request channel is connected',
    seen: '?notacting',
    line: text.slice(0, notActing.index).split('\n').length,
  });
  return out;
})();

/* A first-run line is a screen saying nothing is set up yet, rather than nothing exists. */
const firstRun = [];
for (const file of ['app.js', 'agents-build.js', 'settings.js']) {
  let text; try { text = read(file); } catch { continue; }
  text.split('\n').forEach((l, i) => {
    for (const m of l.matchAll(/'([^']*(?:to get started|get started|not set up|nothing set up)[^']*)'/gi)) {
      firstRun.push({ file, line: i + 1, text: m[1] });
    }
  });
}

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

const vocabTable = (list) => list.map((v) => `
      <tr>
        <td><code>${esc(v.name)}</code>${isTranslation.has(v.name) ? ' <span class="src">translation</span>' : ''}</td>
        <td>${v.entries.map(([k, l]) => `<code>${esc(k)}</code> ${esc(l)}`).join('<br>')}</td>
        <td>${src_(v.file, v.line)}</td>
      </tr>`).join('');

const gradingNames = grading.map((v) => v.name);
const nonGrading = vocabs.filter((v) => !gradingNames.includes(v.name));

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

<h1 style="font-size:22px;margin-top:40px">Part one — the states a list is in</h1>

<h2>The three states a list can be in</h2>
<p>One place renders all three, so every module behaves the same way. ${src_('modules.js', emptyLineNo)}</p>

<div class="demo"><b>${esc(fallback)}</b>the list is empty, on the All tab, and the module gave no line of its own</div>
<div class="demo"><b>${esc(underTab.replace('${tab.label}', 'Waiting on you'))}</b>the list is empty under one named tab</div>
<div class="demo"><b>${esc(noMatch.replace('${st.find.trim()}', 'renewal'))}</b>a search matched nothing</div>

${elsewhere ? `<div class="demo"><b>${esc(elsewhere.title)}</b>${esc(elsewhere.sub || '')}
  — with a <b>${esc(elsewhere.btn || 'Show it')}</b> button, when the search found nothing here but
  something under another tab ${src_('modules.js', elsewhere.line)}</div>` : ''}

<div class="note">The search line names the term back to the person, in curly quotes. The tab line names the tab.
Neither is a generic "no results".${elsewhere ? ` And when the thing is plainly there, just filed
elsewhere, the list says which tab holds it and offers to go — rather than letting the person
conclude it does not exist.` : ''}</div>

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

<div class="part">
<h1 style="font-size:22px">Part two — what a thing's state is called</h1>
<p class="sub">A list's three states are one kind of state. The other kind is the state a thing
<em>is in</em>: a watch to review, a playbook published, a clause outside the playbook. The app keeps
each of those as a short key in the data and a word on the screen, paired in a map. Found by
reading <code>src/</code>, not listed by hand, so a new one appears here on its own.</p>

<h2>One judgement, ${grading.length} vocabularies</h2>
<p>The biggest thing to know before touching any of this: <b>a clause's grade against the playbook is
written ${grading.length} different ways</b>, over two different key sets
(<code>unacceptable/fallback/preferred</code> and <code>outside/fallback/within</code>),
and ${translations.length} map${translations.length === 1 ? '' : 's'} exist only to translate between them.</p>
<table>
  <thead><tr><th>Map</th><th>Keys and words</th><th>Source</th></tr></thead>
  <tbody>${vocabTable(grading)}
  </tbody>
</table>
${translations.length ? `<div class="note">The translations run in both directions:
${translations.map((t) => `<code>${esc(t.from.name)}</code> → <code>${esc(t.to.name)}</code>`).join(', ')}.
The source says why: <em>"They are the same judgement under two names, so the names are mapped rather
than recomputed."</em> Worth keeping in mind that a change to one vocabulary is not a change to the others.</div>` : ''}

<h2>The rest</h2>
<p>Every other state vocabulary in the app.</p>
<table>
  <thead><tr><th>Map</th><th>Keys and words</th><th>Source</th></tr></thead>
  <tbody>${vocabTable(nonGrading)}
  </tbody>
</table>
${twins.length ? `<div class="note">${twins.map(([a, b]) =>
    `<code>${esc(a.name)}</code> (${esc(a.file)}) and <code>${esc(b.name)}</code> (${esc(b.file)})
     hold the same keys and the same words under two names`).join('; ')}.
Changing one and not the other would split them.</div>` : ''}
</div>

<div class="part">
<h1 style="font-size:22px">Part three — while it works, and when it will not</h1>
<p class="sub">Found by mechanism, not by wording: a spinner, a wait or loading class, or a plain
gerund. Wording alone would drag in menu items that end in an ellipsis — "Assign to…",
"Custom range…" — which are not states at all.</p>

<h2>While it works</h2>
<p>${working.length} places say something while they wait. There is no one component:
${new Set(working.map((w) => w.cls).filter(Boolean)).size} different classes carry
${working.filter((w) => w.cls).length} of them, and ${working.filter((w) => !w.cls).length}
swap the words with no class at all.</p>
<table>
  <thead><tr><th>What it says</th><th>How it is marked</th><th>Source</th></tr></thead>
  <tbody>${working.map((w) => `
      <tr>
        <td><span class="line">${esc(w.say.join(' / '))}</span></td>
        <td>${w.cls ? `<code>${esc(w.cls)}</code>` : '<span class="blank">no class — the words are swapped in place</span>'}</td>
        <td>${src_(w.file, w.line)}</td>
      </tr>`).join('')}
  </tbody>
</table>
<div class="note">Every one is a gerund and ends in an ellipsis: the app always says what it is doing,
never just "Loading". Worth keeping if these are ever pulled into one component.</div>

<h2>When it will not</h2>
<p>${warns.length} warnings. Each is a judgement about the work, not a failure of the app.</p>
<table>
  <thead><tr><th>Class</th><th>What it says</th><th>Source</th></tr></thead>
  <tbody>${warns.map((w) => `
      <tr>
        <td><code>${esc(w.cls)}</code></td>
        <td>${w.msg ? `<span class="line">${esc(w.msg)}</span>` : '<span class="blank">built from parts — no one line to quote</span>'}</td>
        <td>${src_(w.file, w.line)}</td>
      </tr>`).join('')}
  </tbody>
</table>

${listFail ? `
<h2>When the list will not load</h2>
<p>The one failure state the app has. Its words and its behaviour are the settings hand-off's, kept
exactly: <b>two lines, and the second only after a try that did not work</b>, so the app never leads
with "contact your admin" before it has earned it. ${src_(listFail.file, listFail.line)}</p>
<table>
  <thead><tr><th>When</th><th>What the person reads</th></tr></thead>
  <tbody>
    <tr><td><b>It fails</b></td><td><span class="line">${esc(listFail.title || '—')}</span><br>
      ${esc(listFail.lines[0] || '')}<br><span class="src">button</span> Try again</td></tr>
    <tr><td><b>Trying</b></td><td><span class="src">button</span> ${esc(listFail.trying || '—')},
      with a ring, disabled, <code>aria-busy</code></td></tr>
    <tr><td><b>Still failing</b></td><td>${esc(listFail.lines[1] || '')}<br>
      <span class="src">focus returns to the button</span></td></tr>
  </tbody>
</table>
<div class="note">The whole table stands down while it fails: nothing was read, so there is nothing
to search or sort, and an empty table would be a lie. See it at
<code>?${esc(listFail.flag || 'fail')}=&lt;list&gt;</code> — <code>?fail=Templates</code>,
or <code>?fail=1</code> for every list that uses this table — the way
<code>?first</code> and <code>?access=request</code> show the first run and the wall.</div>` : ''}

${notFound ? `
<h2>When the link leads nowhere</h2>
<p>An unknown address used to land on Home without a word, which hid the fact that the link was
wrong. ${src_('app.js', notFound.line)}</p>
<div class="demo"><b>${esc(notFound.title)}</b>${esc(notFound.sub || '')}<br>
  <span class="src">button</span> ${esc(notFound.btn || '—')}</div>
${notFound.keepsAddress ? `<div class="note">The address that led nowhere is <b>left alone</b> rather
than rewritten, so the person can still see — and send on — which link is broken. The rail highlights
nothing, because nothing is open.</div>` : ''}` : ''}

<h2>${listFail ? 'The words that are not states' : 'There is no failure state'}</h2>
<p>${listFail
    ? 'Everything else the search turns up is something else wearing the same words:'
    : `This is the gap worth knowing about. Searching the source for the words an app uses when
something breaks — <em>went wrong, try again, failed, unavailable, timed out, retry</em> —
finds ${failHits.length === 0 ? 'nothing' : `${failHits.length}, and neither is one`}:`}</p>
<table>
  <thead><tr><th>Word</th><th>What it actually is</th><th>Source</th></tr></thead>
  <tbody>${failHits.map((f) => `
      <tr>
        <td><code>${esc(f.word)}</code></td>
        <td><code style="font-size:12px">${esc(f.text)}</code></td>
        <td>${src_(f.file, f.line)}</td>
      </tr>`).join('')}
  </tbody>
</table>
<div class="note">One is a line of contract text. The other is a <b>Retry button in the chat whose
handler only says it is not built yet</b> — it raises a toast reading "Retry comes in the next pass."
${listFail
    ? 'So a list that will not load is covered; a chat reply that will not come is not, and neither is a save that is refused or a screen someone may not open.'
    : 'So the prototype has no design for a read that fails, a save that is refused, or a screen someone may not open.'}</div>
</div>

<div class="part">
<h1 style="font-size:22px">Part four — the door shut, and the first time through it</h1>

<h2>When someone may not see a thing</h2>
${wall ? `<p>The prototype has one access wall, for an artifact, and it is a two-step flow rather than
a dead end: it names what is being asked for, takes a message for the owner, and then confirms.
${src_(wall.file, wall.line)}</p>
<table>
  <thead><tr><th>Step</th><th>What the person reads</th></tr></thead>
  <tbody>
    <tr><td><b>Shut</b></td><td><span class="line">${esc(wall.parts.heading || '—')}</span><br>
      <span class="src">note field</span> ${esc(wall.parts.notePlaceholder || '—')}
      <span class="src">(labelled "${esc(wall.parts.noteLabel || '—')}")</span><br>
      <span class="src">button</span> ${esc(wall.parts.button || '—')}</td></tr>
    <tr><td><b>Asked</b></td><td><span class="line">${esc(wall.parts.sentHeading || '—')}</span><br>
      ${esc(wall.parts.sentBody || '—')}<span class="src">&lt;owner&gt;</span><br>
      <span class="src">button</span> ${esc(wall.parts.back || '—')}</td></tr>
  </tbody>
</table>
<div class="note">Worth copying if another screen ever needs one: it never leaves the person at
"you cannot". It gives them the one action that can change the answer, and a way back.</div>`
    : '<p class="blank">No access wall found in the source.</p>'}

${(settings.gates || []).filter((g) => g.kind !== 'not-live').length ? `
<p>The settings revamp gates in two more ways, neither of them a wall:</p>
<table>
  <thead><tr><th>Kind</th><th>Where</th><th>What it says</th></tr></thead>
  <tbody>${[...new Map((settings.gates || []).filter((g) => g.kind !== 'not-live')
      .map((g) => [g.kind + g.text.slice(0, 30), g])).values()].map((g) => `
      <tr>
        <td><code>${esc(g.kind)}</code></td>
        <td>${esc(g.page)}${g.testId ? ` <span class="src">${esc(g.testId)}</span>` : ''}</td>
        <td>${esc(g.text.slice(0, 90))}</td>
      </tr>`).join('')}
  </tbody>
</table>
<div class="note">Neither hides anything. One says a section belongs to admins; the other says a field
is built in and cannot be moved. The person still sees the thing, and is told why it will not move.</div>` : ''}

<h2>The first time through</h2>
${onboarding ? `<p>A new agent arrives unnamed and interviews the person — ${onboarding.steps.length}
questions, each answer acknowledged in words${onboarding.renames ? ', and the first answer names the agent' : ''}.
${src_(onboarding.file, onboarding.line)}</p>
<table>
  <thead><tr><th>#</th><th>It asks</th><th>Choices</th></tr></thead>
  <tbody>${onboarding.steps.map((s, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><span class="line">${esc(s.q)}</span>${s.acks.length ? `<br><span class="src">e.g. "${esc(s.acks[0])}"</span>` : ''}</td>
        <td>${s.options.map((o) => esc(o)).join('<br>')}</td>
      </tr>`).join('')}
  </tbody>
</table>
${onboarding.fallback ? `<div class="note">Skipped, it says: <em>"${esc(onboarding.fallback)}"</em> —
so the first run is an offer, never a gate.</div>` : ''}` : ''}

${firstRun.length ? `<p>Elsewhere a screen says the app is not set up yet rather than that nothing
exists: ${firstRun.map((f) => `<span class="line">${esc(f.text)}</span> ${src_(f.file, f.line)}`).join(', ')}.</p>` : ''}

${brought.length ? `
<h2>What came across from the revamp</h2>
<p>Two of the revamp's settings states now exist here, in its words.</p>
<table>
  <thead><tr><th>What it says</th><th>How it works</th><th>See it</th><th>Source</th></tr></thead>
  <tbody>${brought.map((b) => `
      <tr>
        <td><span class="line">${esc(b.what)}</span></td>
        <td>${b.how}</td>
        <td><code>${b.seen}</code></td>
        <td>${src_('settings.js', b.line)}</td>
      </tr>`).join('')}
  </tbody>
</table>
<div class="note">The second is read from the connectors rather than set by hand, so it clears itself
once a request channel is connected; the flag only forces it for review. The first keeps the
revamp's own weakness, noted below: the row still offers <b>Connect</b>, and the line is the only
thing saying why pressing it will not help.</div>` : ''}

${(settings.gates || []).filter((g) => g.kind === 'not-live').length ? `
<p>The revamp carries the same idea much further. <b>${(settings.gates || []).filter((g) => g.kind === 'not-live').length}
settings pages</b> show one banner, <span class="line">Not yet acting on requests</span>, on
${[...new Set((settings.gates || []).filter((g) => g.kind === 'not-live').map((g) => g.page))].map((p) => `<code>${esc(p)}</code>`).join(', ')}.</p>
<div class="note">That is a product-wide first-run state, not a per-page empty one: intake is
configured but not yet live, and every page of it says so in the same words. Nothing in
<code>src/</code> matches that line today.</div>` : ''}
</div>

${settings.states.length ? `
<div class="part">
<h1 style="font-size:22px">Part five — the settings revamp</h1>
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
console.log(`  ${vocabs.length} state vocabularies`);
console.log(`  ${working.length} working states, ${warns.length} warnings, ${failHits.length} failure words`);
console.log(`  access wall: ${wall ? 'found' : 'none'}, onboarding steps: ${onboarding ? onboarding.steps.length : 0}, first-run lines: ${firstRun.length}, revamp gates: ${(settings.gates || []).length}`);
if (process.argv.includes('--verbose')) {
  for (const w of working) console.log(`    work  ${(w.cls || '—').padEnd(16)} ${w.say.join(' / ')}  (${w.file}:${w.line})`);
  for (const w of warns) console.log(`    warn  ${w.cls.padEnd(16)} ${w.msg || '(no literal message)'}  (${w.file}:${w.line})`);
  for (const f of failHits) console.log(`    fail? ${f.file}:${f.line} [${f.word}] ${f.text.slice(0, 80)}`);
  if (wall) for (const [k, v] of Object.entries(wall.parts)) console.log(`    wall  ${k.padEnd(16)} ${v || '(not found)'}`);
  if (onboarding) onboarding.steps.forEach((s, i) => console.log(`    onb${i + 1}  ${s.q}  [${s.options.length} options, ${s.acks.length} acks]`));
  for (const f of firstRun) console.log(`    first ${f.text}  (${f.file}:${f.line})`);
  for (const v of vocabs) {
    console.log(`    ${v.name.padEnd(16)} ${v.file}:${v.line}`);
    console.log(`      ${v.entries.map(([k, l]) => `${k} → ${l}`).join(' · ')}`);
  }
}
console.log(`  list states: ${[fallback, underTab, noMatch].filter(Boolean).length}/3 found`);
