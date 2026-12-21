/* ==================================================================
   Clavia for Word · the chat's umbrella flows, in the add-in.

   The same ten headings the chat groups its flows under, each running
   inside the pane against the open document. This is the whole list the
   Actions tab shows. Loaded after word-flows.js.
   ================================================================== */

/* the filters on the Actions list */
WT_CATS.splice(0, WT_CATS.length, ['redline', 'Redlining'], ['draft', 'Drafting'], ['convert', 'Convert']);
WT_TOOLS.splice(0, WT_TOOLS.length, { g: 'Flows', items: [
  { id: 'u_pb', ui: 'u_pb', c: 'redline', name: 'Redline against a playbook', d: 'Mark this document up against one of our playbooks' },
  { id: 'u_doc', ui: 'u_doc', c: 'redline', name: 'Redline against a document', d: 'Upload a document and redline this one against it' },
  { id: 'u_rip', ui: 'u_rip', c: 'redline', name: 'Ripple check', d: 'See what your changes break or leave open in other clauses' },
  { id: 'u_os', ui: 'u_os', c: 'redline', name: 'Read as the other side', d: 'The loopholes they could use against you, each with a fix' },
  { id: 'u_tpl', ui: 'u_tpl', c: 'draft', name: 'Draft a template', d: 'Answer a few questions and draft your choices into this document' },
  { id: 'u_val', ui: 'u_val', c: 'draft', name: 'Fill a template', d: 'Upload reference documents and fill this one from them' },
  { id: 'u_proof', ui: 'u_proof', c: 'draft', name: 'Proofread', d: 'Spelling, grammar, punctuation and incomplete terms, before it goes out' },
  { id: 'u_red', ui: 'u_red', c: 'convert', name: 'Redact', d: 'Remove names, figures and dates from this document' },
  { id: 'u_tr', ui: 'u_tr', c: 'convert', name: 'Translate', d: 'This document in French, German or Spanish' },
  { id: 'u_out', ui: 'u_out', c: 'convert', name: 'Create artifacts', d: 'Issues list, memo, email, negotiation map or deck outline' },
] });

/* ---- shared ---- */
const wuTable = (rows, onRow) => h('div', { class: 'wt-tw wf-wrap' }, h('table', { class: 'wt-tbl' }, h('thead', {}, h('tr', {}, ...rows[0].map(x => h('th', {}, x)))),
  h('tbody', {}, ...rows.slice(1).map(r => h('tr', { onclick: () => onRow && onRow(r) }, ...r.map(x => h('td', {}, x)))))));
/* headings and the paragraphs under them, from plain text */
function wuSections(text) {
  const out = []; let cur = null;
  for (const raw of String(text).split(/\n+/)) {
    const l = raw.replace(/^[#>\s]+/, '').trim(); if (!l) continue;
    if (/^##\s/.test(raw) || (/^\d+[.)]?\s+\D{2,60}$/.test(l) && !/[.;:]$/.test(l))) { cur = { head: l, paras: [] }; out.push(cur); }
    else if (cur) cur.paras.push(l);
  }
  return out;
}
const wuWords = s => String(s).toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3 && !['clause', 'with'].includes(w)).map(w => w.slice(0, 6));
const wuSame = (a, b) => wuWords(a).some(w => wuWords(b).includes(w));

const wuTemplates = () => tpTemplates().map(x => [x.id, x.name + (x.status === 'live' ? '' : ' · not approved')]);
const wuTpl = id => tpTemplates().find(x => x.id === id);

/* ---- actions people make ---- kept in this browser. Running one puts its words in the
   Ask Clavia box, for the person to send */
const WT_MINE = 'clavia-wt-actions';
const wtMine = () => { try { return JSON.parse(localStorage.getItem(WT_MINE)) || []; } catch (e) { return []; } };
const wtItem = (a, i) => ({ id: 'u_mine' + i, ui: 'u_mine', c: a.c, name: a.name, d: a.d });
/* a group someone typed in joins the filter */
const wtGroup = c => { if (c && !WT_CATS.some(x => x[0] === c)) WT_CATS.push([c, c]); };
function wtAddAction(a) {
  const all = [...wtMine(), a];
  try { localStorage.setItem(WT_MINE, JSON.stringify(all)); } catch (e) { console.warn(e); }
  wtGroup(a.c);
  WT_TOOLS[0].items.push(wtItem(a, all.length - 1));
}
wtMine().forEach(a => wtGroup(a.c));
WT_TOOLS[0].items.push(...wtMine().map(wtItem));
WT_UI.u_mine = (t, c) => { c.close(); c.onAsk && c.onAsk(t.d); };
