/* ------------------------------------------------------------------
   The in-house editor — first cut.

   A document you can read, change and review in one place, so a
   redline no longer has to leave for Word. Four tabs, the way people
   already know them:

     Home    undo/redo, zoom, font and size, B I U S, colour, lists,
             alignment, indent, clear formatting
     Insert  break (page, section next page, section continuous), table
     Layout  margins, columns
     Review  track changes, show justifications, n of m, accept, reject,
             accept all, reject all

   The document is plain HTML in one contenteditable page. A tracked
   change is an <ins> or a <del> carrying data-c (the change it belongs
   to, so a replacement is one card) and data-a (who made it). Accepting
   or rejecting is only ever "unwrap it" or "remove it". The cards down
   the right are drawn from the page, never stored beside it, so the two
   cannot disagree.

   Undo is our own snapshot stack, not the browser's: tracked typing and
   accept/reject change the page by hand, which a native undo cannot see.

   Open it with edOpen() or by going to #editor. Hand it
   { title, html, changes } to open a real document; with nothing it
   opens the sample.
------------------------------------------------------------------ */

let ED = null;   // the open editor, if any

const ED_FONTS = ['Times New Roman', 'Arial', 'Georgia', 'Calibri', 'Courier New', 'Spectral'];
const ED_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 24, 36];
const ED_ZOOMS = [50, 75, 90, 100, 125, 150, 200];
const ED_COLOURS = [['Ink', '--text'], ['Grey', '--text-soft'], ['Red', '--danger'], ['Amber', '--warning'],
  ['Green', '--success'], ['Blue', '--info'], ['Brand', '--brand']];
const ED_MARGINS = [['Normal', '1" all sides', 1, 1], ['Narrow', '0.5" all sides', .5, .5],
  ['Moderate', '0.75" all sides', .75, .75], ['Wide', '2" left/right', 1, 2]];
const ED_HI = [['Yellow', '#FFF1A8'], ['Green', '#D3F2D9'], ['Blue', '#D6E6FF'], ['Pink', '#FFDCE5'], ['Orange', '#FFE3C2'], ['None', 'transparent']];
const ED_COLS = [['One', 1], ['Two', 2], ['Three', 3]];
const ED_BREAKS = [
  ['page', 'Page break', 'End page and start on new page'],
  ['next', 'Section break (Next page)', 'Insert section break and start on next page'],
  ['cont', 'Section break (Continuous)', 'Insert section break and continue on the same page'],
];

const ED_IC = {
  file: '<path d="M4 1.75h5l3 3v8.5a1 1 0 01-1 1H4a1 1 0 01-1-1v-10.5a1 1 0 011-1z"/><path d="M9 1.75v3h3"/>',
  info: '<circle cx="8" cy="8" r="6.25"/><path d="M8 7.25v3.5M8 5.2v.05"/>',
  export: '<path d="M8 10V2.5M5.25 5.25L8 2.5l2.75 2.75M2.75 9.5v3a1 1 0 001 1h8.5a1 1 0 001-1v-3"/>',
  dots: '<circle cx="3.5" cy="8" r=".6"/><circle cx="8" cy="8" r=".6"/><circle cx="12.5" cy="8" r=".6"/>',
  expand: '<path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9"/>',
  shrink: '<path d="M13 6.5H9.5V3M9.5 6.5L14 2M3 9.5h3.5V13M6.5 9.5L2 14"/>',
  close: '<path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/>',
  chev: '<path d="M4.5 6.5L8 10l3.5-3.5"/>',
  left: '<path d="M10 3.5L5.5 8 10 12.5"/>',
  right: '<path d="M6 3.5L10.5 8 6 12.5"/>',
  undo: '<path d="M5.5 3.5l-3 3 3 3"/><path d="M2.75 6.5h6a3.5 3.5 0 010 7H6"/>',
  redo: '<path d="M10.5 3.5l3 3-3 3"/><path d="M13.25 6.5h-6a3.5 3.5 0 000 7H10"/>',
  bullets: '<circle cx="3" cy="4" r=".8"/><circle cx="3" cy="8" r=".8"/><circle cx="3" cy="12" r=".8"/><path d="M6.5 4h7M6.5 8h7M6.5 12h7"/>',
  numbers: '<path d="M6.5 4h7M6.5 8h7M6.5 12h7M2.5 3l1-.6v3M2.2 9.4c.3-.7 1.8-.6 1.8.3 0 .7-1.8 1.2-1.8 2h1.9"/>',
  alignL: '<path d="M2.5 3.5h11M2.5 6.5h7M2.5 9.5h11M2.5 12.5h7"/>',
  alignC: '<path d="M2.5 3.5h11M4.5 6.5h7M2.5 9.5h11M4.5 12.5h7"/>',
  alignR: '<path d="M2.5 3.5h11M6.5 6.5h7M2.5 9.5h11M6.5 12.5h7"/>',
  alignJ: '<path d="M2.5 3.5h11M2.5 6.5h11M2.5 9.5h11M2.5 12.5h11"/>',
  indent: '<path d="M2.5 3.5h11M7 6.5h6.5M7 9.5h6.5M2.5 12.5h11M2.5 6l2.5 2-2.5 2"/>',
  outdent: '<path d="M2.5 3.5h11M7 6.5h6.5M7 9.5h6.5M2.5 12.5h11M5 6L2.5 8 5 10"/>',
  clear: '<path d="M3 3.5h8M7 3.5l-2 9M9.5 12.5l3-3M12.5 12.5l-3-3"/>',
  track: '<rect x="2.5" y="3.5" width="8.5" height="8.5" rx="1.5" stroke-dasharray="2 1.6"/><path d="M9.5 9.5l4 1.2-1.7.8-.8 1.7z"/>',
  just: '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5 6h6M5 8.5h6M5 11h3.5"/>',
  accept: '<path d="M3.5 8.5l3 3 6-6.5"/>',
  acceptAll: '<path d="M4.5 2.5h5l3 3v8h-8z"/><path d="M6.2 8.8l1.6 1.6 3-3.2"/>',
  rejectAll: '<path d="M4.5 2.5h5l3 3v8h-8z"/><path d="M6.7 7.2l3.6 3.6M10.3 7.2l-3.6 3.6"/>',
  brk: '<path d="M3.5 2.5h6l3 3v8h-9z"/><path d="M9.5 2.5v3h3M6 9.5h4M8 7.5v4"/>',
  table: '<rect x="2.5" y="3" width="11" height="10" rx="1.5"/><path d="M2.5 6.5h11M2.5 9.8h11M6.2 3v10M9.8 3v10"/>',
  margins: '<path d="M2.5 11.5l9-9 2 2-9 9zM5.5 5.5l1.5 1.5M7.5 3.5L9 5"/>',
  columns: '<rect x="2.5" y="3" width="11" height="10" rx="1.5"/><path d="M8 3v10"/>',
  pencil: '<path d="M10.5 2.5l3 3-7.5 7.5H3v-3z"/>',
  check: '<path d="M3.5 8.5l3 3 6-6.5"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  up: '<path d="M8 13V3M4 7l4-4 4 4"/>',
  header: '<rect x="2.500" y="2.500" width="11" height="11" rx="1.500"/><path d="M2.500 6h11"/>',
  footer: '<rect x="2.500" y="2.500" width="11" height="11" rx="1.500"/><path d="M2.500 10h11"/>',
  pagenum: '<path d="M6.500 4.500l-1 7M10.500 4.500l-1 7M4.500 6.700h7.500M4 9.300h7.500"/>',
  toc: '<path d="M3 4h10M5 7h8M5 10h8M3 13h10"/>',
  arrowL: '<path d="M13 8H3M7 4L3 8l4 4"/>',
  chevUp: '<path d="M4.500 9.500L8 6l3.500 3.500"/>',
  search: '<circle cx="7" cy="7" r="4"/><path d="M10 10l3.500 3.500"/>',
  like: '<path d="M5 7.500V14H2.500V7.500zM5 7.500l2.500-5c1 0 1.800.8 1.800 1.800V6h3.300c.9 0 1.600.8 1.400 1.700l-.8 4.500c-.1.9-.8 1.500-1.700 1.500H5"/>',
  filter: '<path d="M2.500 4h11M4.500 8h7M6.500 12h3"/>',
  reviewing: '<circle cx="5" cy="9" r="1.9"/><path d="M1.8 14c.3-2.1 1.6-3.1 3.2-3.1S7.9 11.900 8.200 14"/><path d="M8.500 2.500h5v4H10.500L9 8V6.500H8.500z"/>',
  viewing: '<path d="M1.800 8s2.200-4 6.200-4 6.200 4 6.200 4-2.200 4-6.200 4S1.800 8 1.800 8z"/><circle cx="8" cy="8" r="1.800"/>',
  comment: '<path d="M2.500 3.500h11v7.500H7.500l-3 2.500V11h-2z"/>',
  playbook: '<rect x="2.670" y="2.670" width="10.670" height="10.670" rx="2"/><path d="M6 2.670v10.670"/><path d="M8.330 5.670h2.670M8.330 8h2.670M8.330 10.330h1.670"/>',
  library: '<path d="M3 2.5h3.250v11H3zM6.250 2.500h3.250v11H6.250z"/><path d="M10.100 3.300l2.900 -.7 .9 10.700 -2.900 .7z"/>',
};
const ED_MODES = [
  ['editing', 'pencil', 'Editing', 'Changes go straight in'],
  ['reviewing', 'reviewing', 'Suggesting', 'Your edits are tracked for review'],
  ['viewing', 'viewing', 'Viewing', 'Read only'],
];
const ED_DL = '<svg class="ed-i" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5V15M7.5 11l4.5 4.5L16.5 11M5.5 19.5h13"/></svg>';
const edI = (n, s = 16) => `<svg class="ed-i" width="${s}" height="${s}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ED_IC[n]}</svg>`;

/* the sample: a services agreement taken from a template, the customer
   named, and a few changes proposed by Clavia with the reason for each */
function edSample() {
  const at = Date.now();
  const m = (summary, why) => ({ by: 'Clavia', at, summary, why });
  return {
    title: 'Service Agreement - Template.docx',
    changes: {
      c1: m('Insert effective date 1 January 2027', 'Date confirmed by the signing calendar on the ticket.'),
      c2: m('Insert customer name UnifyApps Inc.', 'Customer name confirmed as UnifyApps.'),
      c3: m('Insert governing state Delaware', 'Customer is incorporated in Delaware, per the order form.'),
      c4: m('Insert principal place of business', 'Taken from the order form signature block.'),
      c5: m('Insert short-form party name UnifyApps USA', 'Short-form names follow the customer name throughout.'),
      c6: m('Insert customer name UnifyApps Technologies Private Limited', 'Indian affiliate named in the order form.'),
      c7: m('Replace a 30 day notice period with 60 days', 'Playbook: termination for convenience needs 60 days or more.'),
      c8: m('Insert a cap on service credits', 'Playbook: service credits are the sole remedy, capped at 10% of monthly fees.'),
    },
    html: `
<p class="ed-c"><b>SUPPORT SERVICE AGREEMENT</b><sup>1</sup></p>
<p>THIS AGREEMENT FOR SERVICES (“<b>Agreement</b>”) is effective as of <del data-c="c1" data-a="clavia">[•]</del><ins data-c="c1" data-a="clavia">1 January 2027</ins> (the “<b>Effective Date</b>”) by and between:</p>
<p><b><del data-c="c2" data-a="clavia">[•]</del><ins data-c="c2" data-a="clavia">UnifyApps Inc.</ins></b>, a company incorporated and subsisting under the laws of <del data-c="c3" data-a="clavia">[•]</del><ins data-c="c3" data-a="clavia">Delaware</ins> and having its principal place of business at <del data-c="c4" data-a="clavia">[•]</del><ins data-c="c4" data-a="clavia">548 Market Street, San Francisco, CA 94104</ins> (hereinafter referred to as “<del data-c="c5" data-a="clavia">[•]</del><ins data-c="c5" data-a="clavia">UnifyApps</ins> <b>USA</b>”), which expression shall mean and include its successors, permitted assigns and representatives.</p>
<p class="ed-c"><b>AND</b></p>
<p><b><del data-c="c6" data-a="clavia">[•]</del><ins data-c="c6" data-a="clavia">UnifyApps Technologies Private Limited</ins></b> (CIN: [•]), a private limited company incorporated under the Companies Act, 2013, and having its Registered Office at [•] (hereinafter referred to as “<b>UnifyApps India</b>”), which expression shall mean and include its successors, permitted assigns and representatives.</p>
<p>UnifyApps USA and UnifyApps India shall, for the purpose of this Agreement, together be referred to as “<b>Parties</b>” and individually as a “<b>Party</b>”.</p>
<p><b>WHEREAS:</b></p>
<p class="ed-rec">I.&#9;UnifyApps USA is an entity engaged in the business of providing software services under the brand name of UnifyApps.</p>
<p class="ed-rec">II.&#9;UnifyApps India is the subsidiary of UnifyApps USA and is engaged to support services to UnifyApps USA in order for UnifyApps USA to provide services to its clients.</p>
<p>NOW, THEREFORE, in consideration of the premises, and the mutual undertakings granted herein, and for other good and valuable consideration, the receipt and sufficiency of which is hereby acknowledged, the Parties agree as follows:</p>
<p class="ed-l1"><b>DEFINITIONS</b></p>
<p>In addition to the defined terms elsewhere in this Agreement, the following terms have the meanings set out below:</p>
<p class="ed-l2">“<b>Services</b>” means the support services described in each Statement of Work signed by the Parties under this Agreement.</p>
<p class="ed-l2">“<b>Service Credit</b>” means a credit against the fees for a month in which a service level is missed.</p>
<p class="ed-l1"><b>TERM AND TERMINATION</b></p>
<p class="ed-l2">This Agreement starts on the Effective Date and continues for three years unless ended earlier under this clause.</p>
<p class="ed-l2">Either Party may end this Agreement for convenience by giving the other not less than <del data-c="c7" data-a="clavia">30</del><ins data-c="c7" data-a="clavia">60</ins> days’ written notice.</p>
<p class="ed-l1"><b>SERVICE LEVELS</b></p>
<p class="ed-l2">If a service level is missed, the Customer is entitled to a Service Credit, which is its sole remedy for that miss<ins data-c="c8" data-a="clavia">, and the Service Credits for any month shall not exceed ten percent (10%) of the fees for that month</ins>.</p>
<p class="ed-l3">Service Credits are calculated as follows:</p>
<p class="ed-l4">for availability below 99.5% in a month, five percent (5%) of that month’s fees; and</p>
<p class="ed-l4">for availability below 99.0% in a month, ten percent (10%) of that month’s fees.</p>
<p><br></p>`,
  };
}

/* a redline artifact (its blocks and our marks) as a document for the editor:
   their changes and ours both stay tracked, each with who made it */
function edFromBlocks(blocks, { title = 'Document', meta = false } = {}) {
  const at = Date.now(), changes = {}, out = [];
  let n = 0;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const b of (blocks || [])) {
    if (b.t === 'meta' && !meta) continue;
    const box = document.createElement('div');
    box.innerHTML = Array.isArray(b.v) ? b.v.join(' ') : String(b.v || '');
    let prev = null, id = null;
    box.querySelectorAll('ins,del').forEach(el => {
      const ours = el.classList.contains('ours');
      const joins = prev && prev.tagName === 'DEL' && el.tagName === 'INS' && prev.dataset.a === (ours ? 'clavia' : 'them')
        && prev.nextElementSibling === el;
      if (!joins) { id = 'r' + (++n); changes[id] = { by: ours ? 'Clavia' : 'Counterparty', at }; }
      el.dataset.c = id; el.dataset.a = ours ? 'clavia' : 'them';
      const cite = el.nextElementSibling?.classList?.contains('doc-cite') ? el.nextElementSibling : null;
      if (ours && cite && !changes[id].why) changes[id].why = 'Playbook position: ' + cite.dataset.rung;
      prev = el;
    });
    box.querySelectorAll('.doc-cite').forEach(c => c.remove());
    const html = box.innerHTML, k = b.c ? ` ${b.c}` : '';
    out.push(b.t === 'meta' ? `<p class="ed-meta" data-t="meta">${html}</p>`
      : b.t === 'h1' ? `<p class="ed-c${k}" data-t="h1"><b>${html}</b></p>`
      : b.t === 'h2' ? `<p class="${k.trim()}" data-t="h2" data-h2="${esc(box.textContent.trim().toLowerCase())}"><b>${html}</b></p>`
      : b.t === 'ul' ? `<ul><li>${html}</li></ul>` : b.t === 'quote' ? `<p class="ed-rec${k}" data-t="quote">${html}</p>`
      : `<p class="${k.trim()}" data-t="p">${html || esc('')}</p>`);
  }
  return { title: title + '.docx', html: out.join('\n'), changes };
}
const edFromRdoc = a => edFromBlocks(a.versions?.[0]?.blocks || [], { title: a.title || 'Redline' });

/* the page back into blocks, for a store that keeps blocks: who made a mark becomes
   class "ours" or nothing, as it was; numbering classes ride along */
function edBlocksOf(page) {
  const out = [];
  for (const el of page.children) {
    if (el.matches('.ed-hf,.ed-toc,.ed-pb,.ed-sb,.ed-colb,table,ul,ol')) continue;
    const c = el.cloneNode(true);
    c.querySelectorAll('.ed-cm').forEach(e => e.replaceWith(...e.childNodes));
    c.querySelectorAll('.ed-pg').forEach(e => e.remove());
    c.querySelectorAll('ins,del').forEach(e => {
      const ours = e.dataset.a === 'clavia' || e.dataset.a === 'you';
      e.removeAttribute('data-c'); e.removeAttribute('data-a'); e.removeAttribute('class');
      if (ours && e.tagName === 'INS') e.className = 'ours';
    });
    const t = el.dataset.t || 'p';
    let v = c.innerHTML;
    if ((t === 'h1' || t === 'h2') && c.children.length === 1 && c.firstElementChild.tagName === 'B') v = c.firstElementChild.innerHTML;
    const cls = [...el.classList].filter(x => /^ed-(l[1-5]|title|c|rec)$/.test(x) && !(t === 'h1' && x === 'ed-c') && !(t === 'quote' && x === 'ed-rec')).join(' ');
    const b = { t, v }; if (cls) b.c = cls;
    out.push(b);
  }
  return out;
}
/* a document in an editor of its own, for a page that keeps its versions as blocks */
function edMount({ title, blocks, mode, ask, onChange, panes, agreement, comments, locked }) {
  const el = document.createElement('div');
  el.className = 'rqp-ed ed-host';
  const api = edOpen({ ...edFromBlocks(blocks, { title, meta: true }), host: true, mode, ask, onChange, agreement, comments, locked });
  const main = document.createElement('div'); main.className = 'ed-main';
  main.append(api.scroll, api.rail);
  /* each add-in is a pane of its own, opened from its own icon on the rail */
  for (const { name, icon, build } of panes || []) {
    const p = build(() => { p.hidden = true; api.syncRail(); });
    p.hidden = true; api.rail.querySelector('.ed-pbody').append(p);
    api.addin({ name, icon, isOpen: () => !p.hidden, set: open => { p.hidden = !open; } });
  }
  el.append(api.head, main);
  return { el, api };
}


/* ── export: what the page becomes as a file ─────────────────────
   Four formats, each with the changes either kept as changes or settled.
   The Word file is a real .docx, and its tracked changes are Word's own, so
   they open in Word as changes to accept or reject. */
function edLabels(page) {
  const c = [0, 0, 0, 0, 0], out = new Map();
  const roman = n => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n - 1] || String(n);
  for (const p of page.querySelectorAll('p')) {
    const m = /\bed-l([1-5])\b/.exec(p.className); if (!m) continue;
    const l = +m[1]; c[l - 1]++; for (let i = l; i < 5; i++) c[i] = 0;
    out.set(p, l === 1 ? c[0] + '.' : l === 2 ? `${c[0]}.${c[1]}` : l === 3 ? `${c[0]}.${c[1]}.${c[2]}`
      : l === 4 ? `(${String.fromCharCode(96 + c[3])})` : `(${roman(c[4])})`);
  }
  return out;
}
function edSettled(page, clean) {
  const c = page.cloneNode(true);
  if (clean) {
    c.querySelectorAll('del[data-c]').forEach(e => e.remove());
    c.querySelectorAll('ins[data-c]').forEach(e => e.replaceWith(...e.childNodes));
  }
  c.querySelectorAll('.ed-cm').forEach(e => e.replaceWith(...e.childNodes));
  c.removeAttribute('contenteditable'); c.removeAttribute('style');
  return c;
}
function edHtmlFile(page, clean, title, st = ED_STYLES_X[0]) {
  const c = edSettled(page, clean), lab = edLabels(page), src = [...page.querySelectorAll('p')], dst = [...c.querySelectorAll('p')];
  dst.forEach((p, i) => { const l = lab.get(src[i]); if (l) p.insertAdjacentHTML('afterbegin', `<span class="n">${l}</span> `); });
  const pg = st.page || ED_PAGES[0];
  const css = `@page{size:${pg[0] === 'a4' ? 'A4' : 'Letter'};margin:1in}body{font:${st.size}pt/1.4 "${st.font}",serif;max-width:${pg[0] === 'a4' ? '210mm' : '8.5in'};margin:1in auto;text-align:justify}`+ 'ins{color:navy}del{color:firebrick}.n{display:inline-block;min-width:.5in}p.ed-c,p.ed-title,.ed-meta{text-align:center}p.ed-l1{font-weight:700}p.ed-title{font-weight:700;font-size:14pt}.ed-hf{font:9pt sans-serif;color:#555;text-align:center}table{border-collapse:collapse;width:100%}td{border:.5px solid #999;padding:4px 6px}@media print{body{margin:0}}';
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<!doctype html><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style>${c.innerHTML}`;
}
function edText(page, clean) {
  const c = edSettled(page, clean), lab = edLabels(page), src = [...page.querySelectorAll('p')];
  if (!clean) {
    c.querySelectorAll('ins[data-c]').forEach(e => e.replaceWith('[+' + e.textContent + '+]'));
    c.querySelectorAll('del[data-c]').forEach(e => e.replaceWith('[-' + e.textContent + '-]'));
  }
  const dst = [...c.querySelectorAll('p')];
  return dst.map((p, i) => ((lab.get(src[i]) ? lab.get(src[i]) + '  ' : '') + p.textContent.trim())).filter(Boolean).join('\n\n') + '\n';
}
function edZip(files) {
  const enc = new TextEncoder(), chunks = [], central = [];
  const T = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc = d => { let c = 0xFFFFFFFF; for (const b of d) c = T[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  let off = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = enc.encode(f.data), c = crc(data);
    const lh = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)];
    chunks.push(new Uint8Array(lh), name, data);
    central.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(data.length), ...u32(data.length),
      ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), name);
    off += lh.length + name.length + data.length;
  }
  const cdSize = central.reduce((a, b) => a + b.length, 0);
  return new Blob([...chunks, ...central, new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(off), ...u16(0)])],
    { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
function edDocx(page, clean, st = ED_STYLES_X[0]) {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const when = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const me = (typeof USER !== 'undefined' && USER.name) || 'You';
  const author = n => ({ clavia: 'Clavia', them: 'Counterparty', you: me }[n.dataset.a] || 'Reviewer');
  let rid = 0;
  const run = (t, p, del) => t.split('\t').map((part, i) => {
    const rpr = `${p.c ? `<w:color w:val="${p.c}"/>` : ''}${p.hl ? `<w:shd w:val="clear" w:color="auto" w:fill="${p.hl}"/>` : ''}${p.b ? '<w:b/>' : ''}${p.i ? '<w:i/>' : ''}${p.u ? '<w:u w:val="single"/>' : ''}${p.s ? '<w:strike/>' : ''}${p.sz ? `<w:sz w:val="${p.sz}"/>` : ''}${p.sup ? '<w:vertAlign w:val="superscript"/>' : ''}`;
    const tx = part ? `<${del ? 'w:delText' : 'w:t'} xml:space="preserve">${esc(part)}</${del ? 'w:delText' : 'w:t'}>` : '';
    return `<w:r>${rpr ? `<w:rPr>${rpr}</w:rPr>` : ''}${i ? '<w:tab/>' : ''}${tx}</w:r>`;
  }).join('');
  const runs = (node, props, del) => {
    let out = '';
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { if (n.data) out += run(n.data, props, del); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.tagName;
      if (tag === 'DEL' && n.dataset.c) { if (!clean) out += `<w:del w:id="${++rid}" w:author="${esc(author(n))}" w:date="${when}">${runs(n, props, true)}</w:del>`; continue; }
      if (tag === 'INS' && n.dataset.c) { out += clean ? runs(n, props, del) : `<w:ins w:id="${++rid}" w:author="${esc(author(n))}" w:date="${when}">${runs(n, props, del)}</w:ins>`; continue; }
      if (tag === 'BR') { out += '<w:r><w:br/></w:r>'; continue; }
      const q = { ...props }, st = n.style || {};
      if (tag === 'B' || tag === 'STRONG' || st.fontWeight === 'bold' || +st.fontWeight >= 600) q.b = true;
      if (tag === 'I' || tag === 'EM' || st.fontStyle === 'italic') q.i = true;
      if (tag === 'U' || /underline/.test(st.textDecoration || '')) q.u = true;
      if (tag === 'S' || tag === 'STRIKE') q.s = true;
      if (tag === 'SUP') q.sup = true;
      const hex = v => { const m = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/.exec(v || ''); return m && m[4] !== '0' ? m.slice(1, 4).map(x => (+x).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
      if (hex(st.color)) q.c = hex(st.color);
      if (st.backgroundColor) q.hl = hex(st.backgroundColor);
      out += runs(n, q, del);
    }
    return out;
  };
  const IND = { 1: [720, 720], 2: [720, 720], 3: [1584, 864], 4: [2304, 720], 5: [3024, 720] };
  const lab = edLabels(page);
  const para = (el, label) => {
    const m = /\bed-l([1-5])\b/.exec(el.className);
    const center = el.matches('.ed-c,.ed-title,.ed-meta,.ed-hf');
    const props = { ...(el.matches('.ed-title') ? { b: true, sz: 28 } : {}), ...(m && m[1] === '1' ? { b: true } : {}), ...(el.matches('.ed-meta') ? { i: true, sz: 19 } : {}), ...(el.matches('.ed-hf') ? { sz: 18 } : {}) };
    const ind = m ? `<w:ind w:left="${IND[m[1]][0] + IND[m[1]][1] - (m[1] === '3' ? 0 : 0)}" w:hanging="${IND[m[1]][1]}"/>` : el.matches('.ed-rec') ? '<w:ind w:left="720" w:hanging="720"/>' : '';
    const ppr = `<w:pPr>${ind}${center ? '<w:jc w:val="center"/>' : '<w:jc w:val="both"/>'}</w:pPr>`;
    return `<w:p>${ppr}${label ? run(label + '\t', props) : ''}${runs(el, props)}</w:p>`;
  };
  const body = [];
  for (const el of page.children) {
    if (el.matches('.ed-pb')) { body.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>'); continue; }
    if (el.matches('.ed-sb')) continue;
    if (el.matches('.ed-colb')) { body.push('<w:p><w:r><w:br w:type="column"/></w:r></w:p>'); continue; }
    if (el.matches('.ed-toc')) { for (const p of el.querySelectorAll('p')) body.push(para(p)); continue; }
    if (el.matches('ul,ol')) { el.querySelectorAll('li').forEach((li, i) => body.push(para(li, el.tagName === 'UL' ? '•' : (i + 1) + '.'))); continue; }
    if (el.tagName === 'TABLE') {
      body.push('<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(k => `<w:${k} w:val="single" w:sz="4" w:color="999999"/>`).join('') + '</w:tblBorders></w:tblPr>'
        + [...el.querySelectorAll('tr')].map(tr => '<w:tr>' + [...tr.children].map(td => `<w:tc><w:tcPr/>${para(td)}</w:tc>`).join('') + '</w:tr>').join('') + '</w:tbl><w:p/>');
      continue;
    }
    body.push(para(el, lab.get(el)));
  }
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return edZip([
    { name: '[Content_Types].xml', data: XML + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>' },
    { name: '_rels/.rels', data: XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>' },
    { name: 'word/_rels/document.xml.rels', data: XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
    { name: 'word/styles.xml', data: XML + `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${st.font}" w:hAnsi="${st.font}" w:cs="${st.font}"/><w:sz w:val="${st.size * 2}"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>` },
    { name: 'word/document.xml', data: XML + `<w:document ${NS}><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="${(st.page || ED_PAGES[0])[3]}" w:h="${(st.page || ED_PAGES[0])[4]}"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>` },
  ]);
}
const ED_FORMATS = [
  ['docx', 'Word document', '.docx'], ['pdf', 'PDF', '.pdf'], ['html', 'Web page', '.html'], ['txt', 'Plain text', '.txt'],
];
function edSaveBlob(name, blob) {
  const a = document.createElement('a'); a.download = name; a.href = URL.createObjectURL(blob);
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/* the modal: the type of copy, the file format, the document style and page, and the name */
const ED_STYLES_X = [
  { k: 'standard', name: 'Standard', sub: 'Times New Roman · 11 pt', font: 'Times New Roman', size: 11 },
  { k: 'modern', name: 'Modern', sub: 'Calibri · 11 pt', font: 'Calibri', size: 11 },
  { k: 'plain', name: 'Plain', sub: 'Arial · 10 pt', font: 'Arial', size: 10 },
];
const ED_PAGES = [['letter', 'US Letter', '8.5 × 11 in', 12240, 15840], ['a4', 'A4', '210 × 297 mm', 11906, 16838]];
/* read the fonts and page of a .docx the person uploads, so an export can match it */
async function edReadDocxFormat(file) {
  const buf = new Uint8Array(await file.arrayBuffer()), dv = new DataView(buf.buffer);
  let eocd = -1; for (let i = buf.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('not a .docx');
  let p = dv.getUint32(eocd + 16, true); const n = dv.getUint16(eocd + 10, true), files = {};
  for (let k = 0; k < n; k++) {
    const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const nm = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + nl)); p += 46 + nl + el + cl;
    if (!/^word\/(styles|document)\.xml$/.test(nm)) continue;
    const start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true), raw = buf.subarray(start, start + csz);
    files[nm] = meth === 0 ? new TextDecoder().decode(raw)
      : await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  }
  const st = files['word/styles.xml'] || '', doc = files['word/document.xml'] || '';
  const font = (/<w:rFonts[^>]*w:ascii="([^"]+)"/.exec(st.slice(st.indexOf('docDefaults'))) || [])[1] || 'Times New Roman';
  const sz = +((/<w:sz w:val="(\d+)"/.exec(st.slice(st.indexOf('docDefaults'))) || [])[1] || 22) / 2;
  const w = +((/<w:pgSz[^>]*w:w="(\d+)"/.exec(doc) || [])[1] || 12240);
  return { font, size: sz, page: w < 12000 ? 'a4' : 'letter' };
}
const edUploads = [];
function edExportDialog({ page, title }) {
  document.querySelector('.ed-xm')?.remove();
  const base = String(title || 'Document').replace(/\.[^.]+$/, '');
  const S = { clean: false, fmt: 'docx', tpl: null, page: 'letter' };
  const h = (t, c, html) => { const e = document.createElement(t); if (c) e.className = c; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const scrim = h('div', 'ed-xm'), card = h('div', 'ed-xc'); card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Export document');
  const chev = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5L8 10l3.5-3.5"/></svg>';
  const badge = (t, c) => `<span class="ed-xbadge ${c}">${t}</span>`;
  const FMT_IC = { docx: badge('W', 'w'), pdf: badge('PDF', 'p'), html: badge('&lt;/&gt;', 'h'), txt: badge('Aa', 't') };
  let pop = null;
  const shut = () => { if (pop) { pop.remove(); pop = null; } };
  /* a list that opens under its button, aligned to the right edge */
  const openPop = (row, cls, fill) => { shut(); pop = h('div', 'ed-xpop ' + cls); fill(pop); row.append(pop); };
  const mkRow = (label, hint) => { const r = h('div', 'ed-xrow'); r.append(h('span', 'ed-xlab', esc(label) + (hint ? `<span class="ed-xinfo" title="${esc(hint)}">i</span>` : ''))); return r; };
  const ctrl = html => { const b = h('button', 'ed-xp', html + chev); b.type = 'button'; b.setAttribute('aria-haspopup', 'listbox'); return b; };

  const typeRow = mkRow('Type'), typeB = ctrl('');
  const TYPES = [[false, 'With tracked changes', 'Every change stays marked, with who made it'], [true, 'Clean copy', 'All changes accepted, nothing marked']];
  const paintType = () => { typeB.innerHTML = `<b>${TYPES.find(t => t[0] === S.clean)[1]}</b>${chev}`; };
  typeB.addEventListener('click', e => { e.stopPropagation(); if (pop && pop.parentNode === typeRow) return shut(); openPop(typeRow, 'ed-xpop-s', p => TYPES.forEach(([v, n, s]) => {
    const it = h('button', 'ed-xdi' + (S.clean === v ? ' on' : ''), `<span><b>${n}</b><small>${s}</small></span>`); it.type = 'button';
    it.addEventListener('click', ev => { ev.stopPropagation(); S.clean = v; shut(); paintType(); upd(); }); p.append(it);
  })); });
  typeRow.append(typeB); paintType();

  const fmtRow = mkRow('Export to'), fmtB = ctrl(''); fmtB.classList.add('bare');
  const paintFmt = () => { const f = ED_FORMATS.find(x => x[0] === S.fmt); fmtB.innerHTML = `${FMT_IC[f[0]]}<b>${f[1]} (${f[2]})</b>${chev}`; };
  fmtB.addEventListener('click', e => { e.stopPropagation(); if (pop && pop.parentNode === fmtRow) return shut(); openPop(fmtRow, 'ed-xpop-s', p => ED_FORMATS.forEach(([k, n, x]) => {
    const it = h('button', 'ed-xdi ed-xdi-i' + (S.fmt === k ? ' on' : ''), `${FMT_IC[k]}<span><b>${n} (${x})</b></span>`); it.type = 'button';
    it.addEventListener('click', ev => { ev.stopPropagation(); S.fmt = k; shut(); paintFmt(); upd(); }); p.append(it);
  })); });
  fmtRow.append(fmtB); paintFmt();

  /* match formatting of: a template, or one of your own .docx files */
  const tplRow = mkRow('Match formatting of', 'Uses the font, size and page of the template you choose. Without one, the Standard style is used.'), tplB = ctrl('');
  const DOC = '<span class="ed-xdoc">DOC</span>';
  const tpls = () => [...ED_STYLES_X.map(x => ({ id: x.k, name: `${x.name} template.docx`, font: x.font, size: x.size })), ...edUploads];
  const paintTpl = () => { tplB.classList.toggle('empty', !S.tpl); tplB.innerHTML = S.tpl ? `${DOC}<b>${esc(S.tpl.name)}</b>${chev}` : `<span>Select template</span>${chev}`; };
  tplB.addEventListener('click', e => {
    e.stopPropagation(); if (pop && pop.parentNode === tplRow) return shut();
    openPop(tplRow, 'ed-xpop-t', p => {
      const q = h('label', 'ed-xs', '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="7" cy="7" r="4.2"/><path d="M10.200 10.200l3.300 3.300"/></svg>');
      const inp = h('input'); inp.placeholder = 'Search templates'; q.append(inp);
      const list = h('div', 'ed-xlist');
      const paint = () => {
        list.replaceChildren(); const k = inp.value.trim().toLowerCase();
        tpls().filter(t => !k || t.name.toLowerCase().includes(k)).forEach(t => {
          const it = h('button', 'ed-xdi ed-xdi-i' + (S.tpl && S.tpl.id === t.id ? ' on' : ''), `${DOC}<span><b>${esc(t.name)}</b></span>`); it.type = 'button';
          it.addEventListener('click', ev => { ev.stopPropagation(); S.tpl = t; if (t.page) S.page = t.page; shut(); paintTpl(); paintPage(); });
          list.append(it);
        });
      };
      inp.addEventListener('input', paint); inp.addEventListener('keydown', ev => ev.stopPropagation()); paint();
      const up = h('button', 'ed-xdi ed-xdi-i ed-xup', '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10.500V2.500M5.200 5.200L8 2.500l2.800 2.700M2.800 9.500v3a1 1 0 001 1h8.400a1 1 0 001-1v-3"/></svg><span><b>Upload template</b></span>'); up.type = 'button';
      const file = h('input'); file.type = 'file'; file.accept = '.docx'; file.hidden = true;
      up.addEventListener('click', ev => { ev.stopPropagation(); file.click(); });
      file.addEventListener('change', async () => {
        const f = file.files[0]; if (!f) return;
        try {
          const fm = await edReadDocxFormat(f);
          const t = { id: 'up-' + Date.now(), name: f.name, ...fm }; edUploads.push(t); S.tpl = t; S.page = fm.page;
          shut(); paintTpl(); paintPage();
        } catch (err) { if (typeof pbToast === 'function') pbToast('That file is not a Word document'); }
      });
      p.append(q, list, h('div', 'ed-xrule'), up, file);
      setTimeout(() => inp.focus(), 0);
    });
  });
  tplRow.append(tplB); paintTpl();

  const pageRow = mkRow('Page size'), pageB = ctrl('');
  const paintPage = () => { pageB.innerHTML = `<b>${ED_PAGES.find(x => x[0] === S.page)[1]}</b>${chev}`; };
  pageB.addEventListener('click', e => { e.stopPropagation(); if (pop && pop.parentNode === pageRow) return shut(); openPop(pageRow, 'ed-xpop-s', p => ED_PAGES.forEach(x => {
    const it = h('button', 'ed-xdi' + (S.page === x[0] ? ' on' : ''), `<span><b>${x[1]}</b><small>${x[2]}</small></span>`); it.type = 'button';
    it.addEventListener('click', ev => { ev.stopPropagation(); S.page = x[0]; shut(); paintPage(); }); p.append(it);
  })); });
  pageRow.append(pageB); paintPage();

  const nameRow = mkRow('File name'), name = h('input', 'ed-xi'); name.value = base; nameRow.append(name);
  const hint = h('div', 'ed-xh'), go = h('button', 'ed-xgo', 'Export'), no = h('button', 'ed-xno', 'Cancel');
  go.type = no.type = 'button';
  const upd = () => {
    const f = S.fmt, c = S.clean;
    hint.textContent = f === 'pdf' ? 'Opens your print window. Choose “Save as PDF” there.' : f === 'docx' && !c ? 'The changes open in Word as tracked changes you can accept or reject.'
      : f === 'txt' ? (c ? '' : 'Insertions show as [+like this+] and deletions as [-like this-].') : '';
    tplRow.style.display = pageRow.style.display = f === 'txt' ? 'none' : '';
  };
  card.append(h('div', 'ed-xt', 'Export document'), h('div', 'ed-xsub', 'Choose export format and styling.'), typeRow, fmtRow, tplRow, pageRow, nameRow, hint);
  const row = h('div', 'ed-xf'); row.append(no, go); card.append(row);
  const close = () => { scrim.remove(); removeEventListener('keydown', onKey, true); };
  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); if (pop) shut(); else close(); } };
  addEventListener('keydown', onKey, true);
  scrim.addEventListener('mousedown', e => { if (e.target === scrim) close(); else if (pop && !e.target.closest('.ed-xpop,.ed-xp')) shut(); });
  no.addEventListener('click', close);
  go.addEventListener('click', () => {
    const clean = S.clean === true, fmt = S.fmt;
    const t = S.tpl || ED_STYLES_X[0];
    const st = { font: t.font, size: t.size, page: ED_PAGES.find(x => x[0] === S.page) };
    const file = (name.value.trim() || base) + (clean ? '' : ' (tracked)');
    const ext = ED_FORMATS.find(f => f[0] === fmt)[2];
    if (fmt === 'docx') edSaveBlob(file + ext, edDocx(page, clean, st));
    else if (fmt === 'html') edSaveBlob(file + ext, new Blob([edHtmlFile(page, clean, file, st)], { type: 'text/html' }));
    else if (fmt === 'txt') edSaveBlob(file + ext, new Blob([edText(page, clean)], { type: 'text/plain' }));
    else {
      const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0';
      document.body.append(f); f.srcdoc = edHtmlFile(page, clean, file, st);
      f.onload = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 4000); };
    }
    close();
    if (typeof pbToast === 'function') pbToast(fmt === 'pdf' ? 'Opening the print window' : `Exported ${file}${ext}`);
  });
  scrim.append(card); document.body.append(scrim); upd(); name.focus(); name.select();
}


/* ── the clause library: kept by agreement type ───────────────────
   An agreement type is a template. Each template brings its own clauses
   (read from its headings); a lawyer adds more while reviewing, by
   selecting wording and choosing Save clause, and can share them. */
const edTypes = () => [...(typeof mxData === 'function' ? mxData().templates : []).filter(t => t.kind === 'Agreement' || !t.kind).map(t => ({ id: t.id, name: t.name })),
  ...((typeof state !== 'undefined' && state.clauseTypes) || [])];
const edTplClauses = id => {
  const t = (typeof mxData === 'function' ? mxData().templates : []).find(x => x.id === id);
  const out = []; let cur = null;
  for (const b of (t && t.body) || []) {
    if (b.h) { cur = { id: id + ':' + b.h, name: b.h, text: [], type: id, tpl: true }; out.push(cur); }
    else if (b.p && cur) cur.text.push(b.p);
  }
  return out.map(c => ({ ...c, text: c.text.join('\n\n') })).filter(c => c.text);
};
const edSaved = () => ((typeof state !== 'undefined' && (state.clauses ||= [])) || (edSaved.mem ||= []));
const edAddClause = c => { edSaved().unshift(c); if (typeof save === 'function') save(); };

/* a type-to-search picker over a list, with "Create" for words that name nothing: the
   same control the Save clause window uses for the agreement type */
function edCombo(input, { rows, current, onPick, onCreate }) {
  let pop = null;
  const DOC = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 1.75h5l3 3v8.5a1 1 0 01-1 1H4a1 1 0 01-1-1v-10.5a1 1 0 011-1z"/><path d="M9 1.75v3h3"/></svg>';
  const PLUS = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.5v9M3.5 8h9"/></svg>';
  const shut = () => { if (!pop) return false; pop.el.remove(); pop = null; input.setAttribute('aria-expanded', 'false'); return true; };
  const list = q => {
    const k = q.trim().toLowerCase(), all = rows();
    const out = all.filter(r => !k || r.name.toLowerCase().includes(k)).map(r => ({ r, label: r.name }));
    if (k && onCreate && !all.some(r => r.name.toLowerCase() === k)) out.push({ make: true, label: q.trim().replace(/\s+/g, ' ') });
    return out;
  };
  const paint = () => {
    pop.el.replaceChildren(...pop.rows.map((row, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'option');
      b.className = 'menu-item tpl-ac-it' + (i === pop.at ? ' is-at' : '') + (row.make ? ' is-make' : '');
      b.innerHTML = `<span class="${row.make ? '' : 'mx-fi-ic '}tpl-ac-ic pe-ac-ic">${row.make ? PLUS : DOC}</span><span class="menu-label"></span>`;
      const lab = b.querySelector('.menu-label');
      if (row.make) { lab.append('Create '); const bb = document.createElement('b'); bb.textContent = '“' + row.label + '”'; lab.append(bb); } else lab.textContent = row.label;
      b.addEventListener('mousedown', e => e.preventDefault());
      b.addEventListener('mousemove', () => { if (pop.at !== i) { pop.at = i; paint(); } });
      b.addEventListener('click', () => pick(i));
      return b;
    }));
    pop.el.querySelector('.is-at')?.scrollIntoView({ block: 'nearest' });
  };
  const open = q => {
    const r = list(q); if (!r.length) return void shut();
    if (!pop) { pop = { el: document.createElement('div'), at: 0 }; pop.el.className = 'menu tpl-ac pe-ac'; pop.el.setAttribute('role', 'listbox'); document.body.append(pop.el); input.setAttribute('aria-expanded', 'true'); }
    pop.rows = r; pop.at = Math.max(0, r.findIndex(x => x.r && x.r.id === current()));
    paint();
    const b = input.getBoundingClientRect();
    Object.assign(pop.el.style, { left: b.left + 'px', width: b.width + 'px', maxWidth: 'none' });
    const h0 = pop.el.offsetHeight;
    pop.el.style.top = (b.bottom + 6 + h0 > innerHeight - 8 ? Math.max(8, b.top - h0 - 6) : b.bottom + 6) + 'px';
  };
  const pick = i => {
    const row = pop && pop.rows[i]; if (!row) return;
    shut();
    onPick(row.make ? onCreate(row.label) : row.r);
  };
  input.addEventListener('focus', () => { input.select(); open(''); });
  input.addEventListener('click', () => { if (!pop) open(''); });
  input.addEventListener('input', () => open(input.value));
  input.addEventListener('blur', () => setTimeout(shut, 120));
  input.addEventListener('keydown', e => {
    e.stopPropagation();
    if (!pop) { if (e.key === 'ArrowDown') { e.preventDefault(); open(''); } return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pop.at = (pop.at + (e.key === 'ArrowDown' ? 1 : -1) + pop.rows.length) % pop.rows.length; paint(); }
    else if (e.key === 'Enter' || e.key === 'Tab') { if (e.key === 'Enter') e.preventDefault(); pick(pop.at); }
    else if (e.key === 'Escape') { e.preventDefault(); shut(); }
  });
  return { shut };
}

function edOpen(opts) {
  const embed = !!(opts && opts.host);
  if (ED && !embed) ED.close();
  const doc = opts || edSample();
  const meta = { ...(doc.changes || {}) };
  let manual = false, uid = 0, idx = 0, track = true, mode = (opts && opts.mode) || 'reviewing', cmN = 0, pending = null, cmNode = null, justs = true, zoom = 1, saved = null, menu = null, tab = 'home', raf = 0;
  const hist = { u: [], r: [], last: 0 };
  const refs = {};
  const comments = {};

  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cut = s => (s.length > 60 ? s.slice(0, 57) + '…' : s);
  const elOf = n => (n.nodeType === 3 ? n.parentElement : n);

  const root = h('div', embed ? 'ed-headbar' : 'ed');
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Editor');
  const page = h('div', 'ed-page');
  page.contentEditable = 'true';
  page.spellcheck = true;
  page.innerHTML = doc.html;
  const scroll = h('div', 'ed-scroll' + (embed ? ' ed-embed' : ''));
  const stage = h('div', 'ed-stage');
  const side = h('div', 'ed-side');
  const dock = h('div', 'ed-dock'); dock.hidden = true;
  dock.addEventListener('keydown', e => e.stopPropagation());
  const body = h('div', 'ed-body' + (embed ? ' ad-doc' : ''));
  const rail = h('aside', 'ed-pnl');                 // the right panel: Playbook, Changes, Comments
  const ptabs = h('div', 'ed-ptabs'); ptabs.setAttribute('role', 'tablist');
  const pbody = h('div', 'ed-pbody'); pbody.append(dock);
  rail.append(ptabs, pbody);
  rail.addEventListener('keydown', e => { if (e.target.closest('input,textarea')) e.stopPropagation(); });
  const bar = h('div', 'ed-bar');
  const col = h('div', 'ed-col'); col.append(bar, scroll);
  body.append(col);
  if (!embed) body.append(rail);
  const tabs = h('div', 'ed-tabs');

  /* ── undo, our own ─────────────────────────────────────────────── */
  const snap = () => {
    const html = page.innerHTML;
    if (hist.u[hist.u.length - 1] === html) return;
    hist.u.push(html);
    if (hist.u.length > 200) hist.u.shift();
    hist.r.length = 0;
  };
  const snapSoon = () => { const t = Date.now(); if (t - hist.last > 800) snap(); hist.last = t; };
  const swap = (from, to) => {
    if (!from.length) return;
    to.push(page.innerHTML);
    page.innerHTML = from.pop();
    page.focus();
    soon();
  };
  const undo = () => swap(hist.u, hist.r);
  const redo = () => swap(hist.r, hist.u);

  /* ── the changes ───────────────────────────────────────────────── */
  const marks = () => [...page.querySelectorAll('ins[data-c],del[data-c]')];
  const ids = () => [...new Set(marks().map(e => e.dataset.c))];
  const partsOf = id => marks().filter(e => e.dataset.c === id);
  const newId = () => { const id = 'u' + (++uid); meta[id] = { by: 'You', at: Date.now() }; return id; };
  const summaryOf = id => {
    if (meta[id]?.summary) return meta[id].summary;
    const t = tag => partsOf(id).filter(e => e.tagName === tag).map(e => e.textContent).join('');
    const i = t('INS'), d = t('DEL');
    return i && d ? `Replace “${cut(d)}” with “${cut(i)}”` : i ? `Insert “${cut(i)}”` : `Delete “${cut(d)}”`;
  };
  const ago = at => { const m = Math.floor((Date.now() - at) / 60000); return m < 1 ? 'Just now' : m + ' min ago'; };
  const unwrap = el => { const p = el.parentNode; while (el.firstChild) p.insertBefore(el.firstChild, el); el.remove(); };
  const resolve = (id, accept) => partsOf(id).forEach(el => ((el.tagName === 'INS') === accept ? unwrap(el) : el.remove()));
  const settle = (list, accept) => {
    if (!list.length || mode === 'viewing') return;
    snap();
    const keep = idx;
    list.forEach(id => resolve(id, accept));
    page.normalize();
    idx = Math.min(keep, Math.max(0, ids().length - 1));
    soon();
  };
  const active = () => ids()[idx];

  /* ── typing, tracked ───────────────────────────────────────────── */
  const textParts = range => {
    const sc = range.startContainer, so = range.startOffset, ec = range.endContainer, eo = range.endOffset;
    const base = range.commonAncestorContainer;
    if (base.nodeType === 3) return [{ n: base, s: so, e: eo }];
    const out = [], w = document.createTreeWalker(base, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!range.intersectsNode(n)) continue;
      if (n === sc || n === ec) { out.push({ n, s: n === sc ? so : 0, e: n === ec ? eo : n.length }); continue; }
      const nr = document.createRange(); nr.selectNodeContents(n);
      if (range.compareBoundaryPoints(Range.START_TO_START, nr) <= 0 && range.compareBoundaryPoints(Range.END_TO_END, nr) >= 0) out.push({ n, s: 0, e: n.length });
    }
    return out;
  };
  /* the text in range becomes a deletion; what you typed yourself just goes */
  const markDeleted = (range, id) => {
    let first = null, last = null;
    for (const { n, s, e } of textParts(range)) {
      if (e <= s || elOf(n).closest('del')) continue;
      const own = elOf(n).closest('ins[data-a="you"]');
      let mid = n;
      if (e < n.length) n.splitText(e);
      if (s > 0) mid = n.splitText(s);
      if (own) { const p = mid.parentNode; mid.remove(); if (!p.textContent) p.remove(); continue; }
      const d = h('del', 'ed-del');
      d.dataset.c = id; d.dataset.a = 'you';
      mid.replaceWith(d); d.append(mid);
      first = first || d; last = d;
    }
    return { first, last };
  };
  const put = r => { const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); };
  const trackedDelete = (dir, unit) => {
    const sel = getSelection();
    if (!sel.rangeCount || !page.contains(sel.anchorNode)) return;
    if (sel.isCollapsed) sel.modify('extend', dir, unit);
    const r = sel.getRangeAt(0);
    snap();
    const { first, last } = markDeleted(r, newId());
    const c = document.createRange();
    if (dir === 'backward') { if (first) c.setStartBefore(first); else { c.setStart(r.startContainer, r.startOffset); } }
    else if (last) c.setStartAfter(last); else c.setStart(r.endContainer, r.endOffset);
    c.collapse(true); put(c); soon();
  };
  const trackedInsert = text => {
    const sel = getSelection();
    if (!sel.rangeCount || !page.contains(sel.anchorNode)) return;
    snapSoon();
    let r = sel.getRangeAt(0).cloneRange(), id = null;
    if (!r.collapsed) {
      id = newId();
      const { last } = markDeleted(r, id);
      if (last) { r = document.createRange(); r.setStartAfter(last); }
      r.collapse(true);
    }
    const inDel = elOf(r.startContainer).closest('del');
    if (inDel) { r.setStartAfter(inDel); r.collapse(true); }
    const host = elOf(r.startContainer).closest('ins');
    if (host && host.dataset.a !== 'you') { r.setStartAfter(host); r.collapse(true); }
    if (host && host.dataset.a === 'you') {
      const tn = document.createTextNode(text);
      r.insertNode(tn); r.setStart(tn, tn.length);
    } else {
      const ins = h('ins', 'ed-ins');
      ins.dataset.c = id || newId(); ins.dataset.a = 'you';
      ins.textContent = text;
      r.insertNode(ins); r.setStart(ins.firstChild, text.length);
    }
    r.collapse(true); put(r); soon();
  };

  page.addEventListener('beforeinput', e => {
    const t = e.inputType;
    if (t === 'historyUndo') { e.preventDefault(); return undo(); }
    if (t === 'historyRedo') { e.preventDefault(); return redo(); }
    if (!track) { snapSoon(); return; }
    if (t === 'insertText' && e.data) { e.preventDefault(); trackedInsert(e.data); }
    else if (t === 'insertFromPaste') { e.preventDefault(); trackedInsert(e.dataTransfer.getData('text/plain')); }
    else if (t === 'deleteContentBackward') { e.preventDefault(); trackedDelete('backward', 'character'); }
    else if (t === 'deleteContentForward') { e.preventDefault(); trackedDelete('forward', 'character'); }
    else if (t === 'deleteWordBackward') { e.preventDefault(); trackedDelete('backward', 'word'); }
    else if (t === 'deleteWordForward') { e.preventDefault(); trackedDelete('forward', 'word'); }
    else if (t === 'deleteByCut') { e.preventDefault(); trackedDelete('forward', 'character'); }
    else snapSoon();
  });
  /* paste as plain text always: what comes from Word or the web brings its own styles */
  page.addEventListener('paste', e => {
    if (track) return;                     // beforeinput has it
    e.preventDefault();
    snap();
    document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  });
  page.addEventListener('input', () => { fixFonts(); soon(); });
  page.addEventListener('click', e => {
    const m = e.target.closest?.('[data-c]');
    if (m) { const i = ids().indexOf(m.dataset.c); if (i >= 0) { idx = i; soon(); } }
  });

  /* ── formatting ────────────────────────────────────────────────── */
  document.execCommand('defaultParagraphSeparator', false, 'p');
  const restore = () => {
    page.focus();
    if (saved) { const s = getSelection(); s.removeAllRanges(); s.addRange(saved); }
  };
  const cmd = (name, val, css) => {
    restore(); snap();
    if (css) document.execCommand('styleWithCSS', false, true);
    document.execCommand(name, false, val);
    if (css) document.execCommand('styleWithCSS', false, false);
    fixFonts(); soon(); syncTools();
  };
  /* execCommand writes <font size=7> for a size; swap it for the exact point size asked for */
  let wantSize = null;
  const fixFonts = () => {
    if (wantSize == null) return;
    page.querySelectorAll('font[size="7"]').forEach(f => {
      const s = h('span'); s.style.fontSize = wantSize + 'pt'; s.innerHTML = f.innerHTML; f.replaceWith(s);
    });
  };
  const setSize = pt => { wantSize = pt; cmd('fontSize', '7'); };
  const colour = v => getComputedStyle(root).getPropertyValue(v).trim();
  const block = fn => { restore(); snap(); fn(); soon(); };

  const insertHTML = html => block(() => document.execCommand('insertHTML', false, html));
  const insertBreak = k => {
    const label = k === 'next' ? 'Section break (Next page)' : 'Section break (Continuous)';
    insertHTML(k === 'page'
      ? '<div class="ed-pb" contenteditable="false"></div><p><br></p>'
      : `<div class="ed-sb" contenteditable="false" data-label="${label}"></div><p><br></p>`);
  };
  const insertTable = (rows, cols) => {
    const row = '<tr>' + '<td><br></td>'.repeat(cols) + '</tr>';
    insertHTML(`<table class="ed-tbl"><tbody>${row.repeat(rows)}</tbody></table><p><br></p>`);
  };
  const setMargins = (v, hz) => { page.style.setProperty('--ed-mv', v + 'in'); page.style.setProperty('--ed-mh', hz + 'in'); refs.margins = [v, hz]; soon(); };
  const setCols = n => { page.style.setProperty('--ed-cols', n); refs.cols = n; soon(); };
  const applyZoom = z => { zoom = z; page.style.zoom = z; soon(); };
  const setZoom = z => { manual = true; applyZoom(z); };
  /* wide: the page with its cards beside it. Narrow (an artifact pane): the page takes
     the width and only the active card floats at the foot */
  const fit = () => {
    manual = false;
    const w = scroll.clientWidth;
    if (embed) { root.classList.add('ed-narrow'); scroll.classList.add('ed-narrow'); applyZoom(1); const l = bar.querySelector('[data-r="zoom"]'); if (l) l.textContent = '100%'; return; }   // beside the chat the page reflows
    root.classList.toggle('ed-narrow', embed || w < 900);
    scroll.classList.toggle('ed-narrow', embed || w < 900);
    const room = w - (w < 700 ? 24 : 48);
    applyZoom(Math.max(.25, Math.min(1, Math.floor((room / 816) * 20) / 20)));
  };

  /* ── menus ─────────────────────────────────────────────────────── */
  const closeMenu = () => {
    if (!menu) return;
    menu.node.remove(); menu.anchor.setAttribute('aria-expanded', 'false'); menu = null;
  };
  const openMenu = (anchor, node) => {
    const same = menu && menu.anchor === anchor;
    closeMenu();
    if (same) return;
    node.classList.add('ed-menu');
    node.addEventListener('mousedown', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
    root.append(node);
    const a = anchor.getBoundingClientRect(), r = root.getBoundingClientRect();
    node.style.top = (a.bottom - r.top + 4) + 'px';
    node.style.left = Math.max(8, Math.min(a.left - r.left, r.width - node.offsetWidth - 8)) + 'px';
    anchor.setAttribute('aria-expanded', 'true');
    menu = { node, anchor };
  };
  const item = (label, fn, o = {}) => {
    const b = h('button', 'ed-mi', `${o.check == null ? '' : `<span class="ck">${o.check ? edI('check') : ''}</span>`}<span>${esc(label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span>${o.right ? `<span class="k">${esc(o.right)}</span>` : ''}`);
    b.type = 'button';
    if (o.style) b.firstElementChild.nextElementSibling?.setAttribute('style', o.style);
    if (o.disabled) b.disabled = true;
    b.addEventListener('click', () => { closeMenu(); fn(); });
    return b;
  };
  const mhead = t => h('div', 'ed-mh', esc(t));
  const mdiv = () => h('div', 'ed-md');
  const listMenu = rows => { const m = h('div'); rows.forEach(r => m.append(r)); return m; };

  /* ── the toolbar ───────────────────────────────────────────────── */
  const btn = (icon, label, fn, o = {}) => {
    const b = h('button', 'ed-b' + (o.cls ? ' ' + o.cls : ''), (icon ? edI(icon) : '') + (label ? `<span>${label}</span>` : ''));
    b.type = 'button';
    b.title = o.title || label || '';
    if (!label) b.setAttribute('aria-label', o.title || icon);
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', fn);
    return b;
  };
  const drop = (icon, label, build, o = {}) => {
    const b = btn(icon, label ? `${label}` : '', () => openMenu(b, build()), o);
    b.insertAdjacentHTML('beforeend', edI('chev', 12));
    b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false');
    return b;
  };
  const sep = () => h('span', 'ed-sep');
  const glyph = (cls, ch, name, cmdName) => {
    const b = btn(null, `<span class="ed-g ${cls}">${ch}</span>`, () => cmd(cmdName), { title: name });
    b.dataset.cmd = cmdName;
    return b;
  };

  const homeBar = () => {
    const f = drop(null, '<span class="ed-lbl" data-r="font">Times New Roman</span>', () => listMenu(ED_FONTS.map(n => {
      const it = item(n, () => cmd('fontName', n, true), { check: refs.font === n });
      it.lastElementChild.style.fontFamily = `"${n}"`; return it;
    })), { title: 'Font' });
    const z = drop(null, '<span class="ed-lbl" data-r="zoom">100%</span>', () => listMenu([
      item('Fit to window', fit, {}), ...ED_ZOOMS.map(p => item(p + '%', () => setZoom(p / 100), { check: Math.round(zoom * 100) === p })),
    ]), { title: 'Zoom', cls: 'ed-keep' });
    const sz = drop(null, '<span class="ed-lbl" data-r="size">11</span>', () => listMenu(
      ED_SIZES.map(p => item(String(p), () => setSize(p), { check: refs.size === p }))), { title: 'Font size' });
    const col = drop(null, '<span class="ed-dot" data-r="dot"></span>', () => listMenu(ED_COLOURS.map(([n, v]) => {
      const it = item(n, () => cmd('foreColor', colour(v), true), {});
      it.insertAdjacentHTML('afterbegin', `<span class="ed-sw" style="background:var(${v})"></span>`); return it;
    })), { title: 'Text colour' });
    const ul = btn('bullets', '', () => cmd('insertUnorderedList'), { title: 'Bulleted list' }); ul.dataset.cmd = 'insertUnorderedList';
    const stl = drop(null, '<span class="ed-lbl ed-stl" data-r="style">Normal</span>', () => listMenu(ED_STYLES.map(([k, n, , ex]) => {
      const it = item(n, () => applyStyle(k), { check: refs.style === k, right: ex });
      return it;
    })), { title: 'Style' });
    const ol = drop('numbers', '', () => listMenu([
      ...ED_STYLES.slice(2).map(([k, n, , ex]) => item(n, () => applyStyle(k), { right: ex })),
      item('Remove numbering', () => applyStyle('normal'), {}),
    ]), { title: 'Multilevel list, tied to the styles' });
    const al = (ic, c, t) => { const b = btn(ic, '', () => cmd(c), { title: t }); b.dataset.cmd = c; return b; };
    return [
      btn('undo', '', undo, { title: 'Undo' }), btn('redo', '', redo, { title: 'Redo' }), z, stl, f, sz,
      glyph('', 'B', 'Bold', 'bold'), glyph('i', 'I', 'Italic', 'italic'), glyph('u', 'U', 'Underline', 'underline'),
      glyph('s', 'S', 'Strikethrough', 'strikeThrough'), col, sep(), ul, ol, sep(),
      al('alignL', 'justifyLeft', 'Align left'), al('alignC', 'justifyCenter', 'Align centre'),
      al('alignR', 'justifyRight', 'Align right'), al('alignJ', 'justifyFull', 'Justify'), sep(),
      btn('indent', '', () => shiftLevel(1) || cmd('indent'), { title: 'Increase indent' }), btn('outdent', '', () => shiftLevel(-1) || cmd('outdent'), { title: 'Decrease indent' }),
      btn('clear', '', () => cmd('removeFormat'), { title: 'Clear formatting' }),
    ];
  };
  const insertBar = () => {
    const brk = drop('brk', 'Break', () => listMenu(ED_BREAKS.map(([k, n, s]) => item(n, () => insertBreak(k), { sub: s }))), { title: 'Break' });
    const tbl = drop('table', 'Table', () => {
      const wrap = h('div', 'ed-tblpick');
      const grid = h('div', 'ed-grid'), read = h('div', 'ed-tbl-n', 'Insert table');
      for (let r = 1; r <= 8; r++) for (let c = 1; c <= 10; c++) {
        const cell = h('button', 'ed-cell'); cell.type = 'button'; cell.dataset.r = r; cell.dataset.c = c;
        cell.setAttribute('aria-label', `${r} by ${c} table`);
        cell.addEventListener('click', () => { closeMenu(); insertTable(r, c); });
        grid.append(cell);
      }
      grid.addEventListener('mouseover', e => {
        const t = e.target.closest('.ed-cell'); if (!t) return;
        const r = +t.dataset.r, c = +t.dataset.c;
        grid.querySelectorAll('.ed-cell').forEach(x => x.classList.toggle('hit', +x.dataset.r <= r && +x.dataset.c <= c));
        read.textContent = `${r} × ${c} table`;
      });
      wrap.append(read, grid);
      return wrap;
    }, { title: 'Table' });
    const hdr = drop('header', 'Header', () => listMenu([
      item('Blank', () => setHF('h', '<br>'), {}), item('Confidential', () => setHF('h', 'CONFIDENTIAL'), {}),
      item('Draft — subject to contract', () => setHF('h', 'Draft — subject to contract'), {}),
      item('Edit header', () => editHF('h'), {}), item('Remove header', () => setHF('h', null), {})]), { title: 'Header' });
    const ftr = drop('footer', 'Footer', () => listMenu([
      item('Page X of Y', () => setHF('f', `Page ${FLD.page} of ${FLD.pages}`), {}), item('Document title', () => setHF('f', FLD.title), {}),
      item('Blank', () => setHF('f', '<br>'), {}), item('Edit footer', () => editHF('f'), {}), item('Remove footer', () => setHF('f', null), {})]), { title: 'Footer' });
    const pgn = drop('pagenum', 'Page number', () => listMenu([
      item('Bottom of page: Page X of Y', () => setHF('f', `Page ${FLD.page} of ${FLD.pages}`), {}),
      item('Bottom of page: number only', () => setHF('f', FLD.page), {}),
      item('Top of page: Page X of Y', () => setHF('h', `Page ${FLD.page} of ${FLD.pages}`), {}),
      item('Remove page numbers', dropPageNumbers, {})]), { title: 'Page number' });
    const lib = btn('library', 'Clause library', () => setLib(!refs.libOpen), { title: 'Clause library', cls: refs.libOpen ? 'on' : '' });
    refs.libBtn = lib;
    return [lib, sep(), brk, tbl, sep(), hdr, ftr, pgn];
  };
  const layoutBar = () => {
    const mar = drop('margins', 'Margins', () => listMenu(ED_MARGINS.map(([n, s, v, hz]) =>
      item(n, () => setMargins(v, hz), { check: (refs.margins || [1, 1])[0] === v && (refs.margins || [1, 1])[1] === hz, right: s }))), { title: 'Margins' });
    const col = drop('columns', 'Columns', () => listMenu(ED_COLS.map(([n, c]) =>
      item(n, () => setCols(c), { check: (refs.cols || 1) === c }))), { title: 'Columns' });
    return [mar, col];
  };
  /* ── styles, and numbering that is tied to them ─────────────────
     The numbers (1, 1.1, 1.1.1, (a), (i)) are not typed and not a list
     button's: they come from the paragraph's style, through CSS
     counters. Move a clause, change its level, add one in the middle,
     and every number after it follows — the clause hierarchy stays
     stable while the document is edited. */
  const ED_STYLES = [
    ['normal', 'Normal', null, ''], ['title', 'Title', 'ed-title', ''],
    ['l1', 'Heading 1', 'ed-l1', '1'], ['l2', 'Heading 2', 'ed-l2', '1.1'], ['l3', 'Clause', 'ed-l3', '1.1.1'],
    ['l4', 'Sub-clause', 'ed-l4', '(a)'], ['l5', 'Sub-sub-clause', 'ed-l5', '(i)'],
  ];
  const STYLE_CLS = /\bed-l[1-5]\b|\bed-title\b/g;
  const levelOf = p => { const m = /\bed-l([1-5])\b/.exec(p.className); return m ? +m[1] : 0; };
  const styleOf = p => (ED_STYLES.find(x => x[2] && p.classList.contains(x[2])) || ED_STYLES[0]);
  const blocksIn = () => (saved ? [...page.querySelectorAll('p')].filter(p => saved.intersectsNode(p)) : []);
  const restyle = (p, cls) => { p.className = p.className.replace(STYLE_CLS, '').trim(); if (cls) p.classList.add(cls); };
  const applyStyle = key => {
    restore();
    const bl = blocksIn(); if (!bl.length) return;
    snap();
    const cls = ED_STYLES.find(x => x[0] === key)[2];
    bl.forEach(p => restyle(p, cls));
    soon(); syncTools();
  };
  /* Tab and Shift+Tab, and the indent buttons, move a numbered clause between levels */
  const shiftLevel = d => {
    restore();
    const bl = blocksIn().filter(levelOf); if (!bl.length) return false;
    snap();
    bl.forEach(p => restyle(p, 'ed-l' + Math.min(5, Math.max(1, levelOf(p) + d))));
    soon(); return true;
  };
  const headings = () => {
    const out = [], c = [0, 0, 0, 0, 0];
    for (const p of page.querySelectorAll('p')) {
      const l = levelOf(p);
      if (l) { c[l - 1]++; for (let i = l; i < 5; i++) c[i] = 0; }
      const short = p.textContent.trim().length <= 70;
      if (!(p.classList.contains('ed-title') || (l >= 1 && l <= 2 && short) || p.dataset.h2)) continue;
      out.push({ p, l: l || 1, num: l ? c.slice(0, l).join('.') + (l === 1 ? '.' : '') : '', text: p.textContent.trim() });
    }
    return out;
  };

  /* ── headers, footers, page numbers ────────────────────────────── */
  const FLD = { page: '<span class="ed-pg" data-f="page" contenteditable="false"></span>', pages: '<span class="ed-pg" data-f="pages" contenteditable="false"></span>', title: '<span class="ed-pg" data-f="title" contenteditable="false"></span>' };
  const hfEl = k => page.querySelector(`.ed-hf[data-hf="${k}"]`);
  const setHF = (k, html) => {
    snap();
    let el = hfEl(k);
    if (html == null) { el?.remove(); soon(); return; }
    if (!el) { el = h('div', 'ed-hf ' + (k === 'h' ? 'ed-hdr' : 'ed-ftr')); el.dataset.hf = k; k === 'h' ? page.prepend(el) : page.append(el); }
    el.innerHTML = html; soon();
  };
  const editHF = k => {
    if (!hfEl(k)) setHF(k, '<br>');
    const el = hfEl(k), r = document.createRange();
    r.selectNodeContents(el); r.collapse(false);
    page.focus(); put(r);
  };
  const dropPageNumbers = () => {
    snap();
    page.querySelectorAll('.ed-hf').forEach(el => {
      if (!el.querySelector('.ed-pg[data-f="page"]')) return;
      if (!el.textContent.replace(/[\s\d]|Page|of/g, '')) el.remove(); else el.querySelectorAll('.ed-pg[data-f="page"],.ed-pg[data-f="pages"]').forEach(e => e.remove());
    });
    soon();
  };
  const fillFields = () => {
    const pages = Math.max(1, Math.ceil(page.getBoundingClientRect().height / zoom / 1056 - .001));
    page.querySelectorAll('.ed-pg').forEach(e => { e.textContent = e.dataset.f === 'page' ? '1' : e.dataset.f === 'pages' ? String(pages) : doc.title.replace(/\.[^.]+$/, ''); });
  };

  const lit = el => { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('is-lit'); setTimeout(() => el.classList.remove('is-lit'), 1400); };

  /* ── the Changes tab: every tracked change, as cards like the comments' ─ */
  let chBy = 'all';
  const authorOf = id => { const a = partsOf(id)[0]?.dataset.a || 'you'; return a; };
  const nameOf = id => { const a = authorOf(id), m = meta[id] || {}; return a === 'you' ? who() : (m.by || (a === 'clavia' ? 'Clavia' : 'Counterparty')); };
  const fillChanges = () => {
    if (!refs.chOpen) return;
    const all = ids();
    const list = all.filter(id => chBy === 'all' || authorOf(id) === chBy);
    const view = mode === 'viewing';
    const cur = list.indexOf(active());
    const go = d => { if (!list.length) return; const nx = list[(cur + d + list.length) % list.length]; idx = ids().indexOf(nx); partsOf(nx)[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); soon(); };
    const wrapEl = h('div', 'ed-cg');
    const labels = { all: 'All changes', clavia: 'By Clavia', them: 'By the counterparty', you: 'By you' };
    const ib = (icon, label, fn, off) => { const b = h('button', 'ed-ib0', edI(icon, 14)); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.disabled = !!off; b.addEventListener('click', e => { e.stopPropagation(); fn(); }); return b; };
    const head = h('div', 'ed-ch-h'), nav = h('div', 'ed-ch-nav');
    nav.append(ib('left', 'Previous change', () => go(-1), !list.length), h('span', '', list.length ? `${cur < 0 ? 1 : cur + 1} of ${list.length}` : 'No changes'), ib('right', 'Next change', () => go(1), !list.length));
    const fl = h('button', 'ed-ch-f' + (chBy === 'all' ? '' : ' on'), edI('filter', 14) + (chBy === 'all' ? '' : `<span>${labels[chBy]}</span>`)); fl.type = 'button'; fl.title = 'Filter'; fl.setAttribute('aria-label', 'Filter changes');
    fl.addEventListener('click', () => openMenu(fl, listMenu([
      item('All changes', () => { chBy = 'all'; fillChanges(); }, { check: chBy === 'all' }), mdiv(), mhead('Made by'),
      ...['clavia', 'them', 'you'].map(k => item(labels[k].replace(/^By (the )?/, ''), () => { chBy = k; fillChanges(); }, { check: chBy === k, disabled: !all.some(id => authorOf(id) === k) && chBy !== k })),
    ])));
    head.append(nav, h('span', 'ed-grow'), fl);
    const scr = h('div', 'ed-ch-l');
    if (view) scr.append(h('div', 'ed-cmp-hint', 'Viewing is read only. Switch to Editing or Suggesting to accept or reject.'));
    if (!list.length) scr.append(h('div', 'ed-cmp-empty', chBy === 'all' ? 'No tracked changes left.' : 'No changes by this author.'));
    list.forEach(id => {
      const m = meta[id] || {}, nm = nameOf(id);
      const t = h('div', 'ed-ch' + (ids()[idx] === id ? ' on' : '')); t.tabIndex = 0;
      const ins = partsOf(id).filter(x => x.tagName === 'INS').map(x => x.textContent).join(' ');
      const del = partsOf(id).filter(x => x.tagName === 'DEL').map(x => x.textContent).join(' ');
      const kind = ins && del ? 'Replaced' : ins ? 'Inserted' : 'Deleted';
      const first = partsOf(id)[0];
      let ctx = ''; for (let n = first?.previousSibling; n && ctx.length < 60; n = n.previousSibling) { if (n.nodeType === 1 && /^(INS|DEL)$/.test(n.tagName)) break; ctx = n.textContent + ctx; }
      const words = ctx.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
      const lead = words.length ? (words.length > 4 ? '…' : '') + words.slice(-4).join(' ') + ' ' : '';
      const top = h('div', 'ed-ch-t');
      const mins = Math.floor((Date.now() - (m.at || Date.now())) / 60000), short = mins < 1 ? 'now' : mins < 60 ? mins + 'm' : mins < 1440 ? Math.floor(mins / 60) + 'h' : Math.floor(mins / 1440) + 'd';
      const face = nm === 'Clavia' && typeof quillSVG === 'function' ? `<span class="ed-ch-q"><svg viewBox="4 1 42 42" aria-hidden="true">${quillSVG({ f: '#2f4778', s: '#1f3160', n: '#B08A4E', i: '#2f4778', bg: '#efeeec' })}</svg></span>` : `<span class="ed-ch-q">${esc(initials(nm))}</span>`;
      top.innerHTML = `${face}<b>${esc(nm)}</b><span class="ed-ch-k">${kind}</span><span class="ed-grow"></span><time title="${esc(stamp(m.at || Date.now()))}">${short}</time>`;
      if (!view) { const acts = h('span', 'ed-ch-a'); acts.append(ib('check', 'Accept', () => settle([id], true)), ib('close', 'Reject', () => settle([id], false))); top.append(acts); }
      const bd = h('div', 'ed-ch-x');
      const clip = t => (t.length > 130 ? t.slice(0, 127) + '…' : t);
      bd.innerHTML = esc(lead) + (del ? `<del>${esc(clip(del))}</del> ` : '') + (ins ? `<ins>${esc(clip(ins))}</ins>` : '');
      t.append(top, bd);
      const where = first ? headingAbove(first) : '';
      if (where) t.append(h('div', 'ed-ch-w', esc(where)));
      if (m.why) t.append(h('div', 'ed-ch-y', esc(m.why)));
      t.addEventListener('click', () => { idx = ids().indexOf(id); partsOf(id)[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); soon(); });
      scr.append(t);
    });
    wrapEl.append(head, scr);
    if (list.length && !view) {
      const foot = h('div', 'ed-ch-foot'), rj = h('button', 'ed-pbtn', 'Reject all'), ac = h('button', 'ed-pbtn pri', 'Accept all');
      rj.type = ac.type = 'button'; rj.addEventListener('click', () => settle(list, false)); ac.addEventListener('click', () => settle(list, true));
      foot.append(rj, ac); wrapEl.append(foot);
    }
    const keep = dock.querySelector('.ed-ch-l')?.scrollTop || 0;
    dock.replaceChildren(wrapEl); scr.scrollTop = keep;
  };
  const setChanges = open => {
    if (open) {
      if (refs.addin) refs.addin.set(false);
      cmOpen = false; cmBtn.classList.remove('on'); cmBtn.setAttribute('aria-expanded', 'false');
      refs.libOpen = false; refs.libBtn?.classList.remove('on');
    }
    refs.chOpen = open; dock.hidden = !open;
    if (open) fillChanges();
    syncRail(); fit();
  };
  /* ── a table of contents, from the headings ────────────────────── */
  const tocHTML = () => `<div class="ed-toc" contenteditable="false"><p class="ed-toc-t">Table of contents</p>${
    headings().filter(x => x.l <= 2).map(x => `<p class="ed-toc-i" style="padding-left:${(x.l - 1) * 18}px">${x.num ? esc(x.num) + ' ' : ''}${esc(x.text)}</p>`).join('') || '<p class="ed-toc-i">No headings yet.</p>'}</div>`;
  const putToc = () => {
    const old = page.querySelector('.ed-toc');
    if (old) { snap(); old.outerHTML = tocHTML(); soon(); } else insertHTML(tocHTML() + '<p><br></p>');
  };

  /* one row, in the order of the reference: history, zoom, style, type, lists, comment, insert, layout */
  const tableGrid = () => {
    const wrap = h('div', 'ed-tblpick'), grid = h('div', 'ed-grid'), read = h('div', 'ed-tbl-n', 'Insert table');
    for (let r = 1; r <= 8; r++) for (let c = 1; c <= 10; c++) {
      const cell = h('button', 'ed-cell'); cell.type = 'button'; cell.dataset.r = r; cell.dataset.c = c;
      cell.setAttribute('aria-label', `${r} by ${c} table`);
      cell.addEventListener('click', () => { closeMenu(); insertTable(r, c); });
      grid.append(cell);
    }
    grid.addEventListener('mouseover', e => {
      const t = e.target.closest('.ed-cell'); if (!t) return;
      const r = +t.dataset.r, c = +t.dataset.c;
      grid.querySelectorAll('.ed-cell').forEach(x => x.classList.toggle('hit', +x.dataset.r <= r && +x.dataset.c <= c));
      read.textContent = `${r} × ${c} table`;
    });
    wrap.append(read, grid);
    return wrap;
  };
  /* the popovers, as the reference draws them: a row with an icon, what it is set to, and a
     second panel that opens beside the row */
  const PI = {
    lib: '<path d="M12 6.500C10.500 5 8 4.500 4.500 5v13c3.500-.500 6 0 7.500 1.500 1.500-1.500 4-2 7.500-1.500V5C16 4.500 13.500 5 12 6.500zM12 6.500v13"/>',
    brk: '<path d="M6 9V5.500A1.500 1.500 0 0 1 7.500 4h6L18 8.500V9M6 15v3.500A1.500 1.500 0 0 0 7.500 20h9a1.500 1.500 0 0 0 1.500-1.500V15M4 12h2.500M10 12h4M17.500 12H20"/>',
    tbl: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M4 14.500h16M12 10v9"/>',
    hdr: '<rect x="5" y="4" width="14" height="16" rx="2.500"/><path d="M5 9h14"/>',
    ftr: '<rect x="5" y="4" width="14" height="16" rx="2.500"/><path d="M5 15h14"/>',
    pgn: '<path d="M9.500 4.500 8 19.500M16 4.500l-1.500 15M5 9h14.500M4.500 15H19"/>',
    term: '<path d="M4.500 7h15M4.500 12h15M4.500 17h9"/>',
    fn: '<path d="M4.500 7h11M4.500 12h15M4.500 17h15"/>',
    mar: '<rect x="4.500" y="4.500" width="15" height="15" rx="2"/><path d="M8.500 4.500v15M15.500 4.500v15M4.500 8.500h15M4.500 15.500h15" stroke-dasharray="1.500 2"/>',
    ori: '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6.500A1.500 1.500 0 0 1 10.500 5h3A1.500 1.500 0 0 1 15 6.500V8"/>',
    size: '<rect x="5" y="4" width="14" height="16" rx="2.500"/><path d="M9 12.500V15h2.500M15 11.500V9h-2.500"/>',
    col: '<rect x="4.500" y="5" width="15" height="14" rx="2"/><path d="M12 5v14M7 9h2.500M7 12h2.500M14.500 9H17M14.500 12H17"/>',
    line: '<path d="M11 6.500h9M11 12h9M11 17.500h9M6 5v14M4 7l2-2 2 2M4 17l2 2 2-2"/>',
  };
  const pi = n => `<svg class="ed-pi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PI[n]}</svg>`;
  const flyMenu = rows => {
    const m = h('div', 'ed-fly'); let sb = null, on = null;
    const shut = () => { sb?.remove(); sb = null; on?.classList.remove('open'); on = null; };
    const open = (row, build) => {
      if (on === row) return;
      shut(); on = row; row.classList.add('open');
      sb = h('div', 'ed-menu ed-sub'); sb.append(build()); m.append(sb);
      const mr = m.getBoundingClientRect(), rr = row.getBoundingClientRect();
      sb.style.top = (rr.top - mr.top - 6) + 'px';
      if (mr.right + 8 + sb.offsetWidth > innerWidth - 8) sb.style.right = 'calc(100% + 8px)'; else sb.style.left = 'calc(100% + 8px)';
      const over = sb.getBoundingClientRect().bottom - (innerHeight - 8); if (over > 0) sb.style.top = (rr.top - mr.top - 6 - over) + 'px';
    };
    for (const r of rows) {
      if (!r) { m.append(mdiv()); continue; }
      const b = h('button', 'ed-mi ed-fr', `${r.ic ? pi(r.ic) : ''}<span>${esc(r.t)}${r.s ? `<small>${esc(r.s)}</small>` : ''}</span>${r.sub ? '<i class="ed-chv">' + edI('right', 12) + '</i>' : ''}`);
      b.type = 'button';
      b.addEventListener('mouseenter', () => (r.sub ? open(b, r.sub) : shut()));
      b.addEventListener('click', e => { e.stopPropagation(); if (r.sub) return open(b, r.sub); closeMenu(); r.run(); });
      m.append(b);
    }
    return m;
  };
  const pick = (n, run, o = {}) => { const b = item(n, run, { sub: o.sub, right: o.key }); b.classList.add('ed-pick'); if (o.on) b.insertAdjacentHTML('beforeend', edI('check', 14)); return b; };
  const picks = (...rows) => () => listMenu(rows.map(r => r || mdiv()));
  const colBreak = () => insertHTML('<div class="ed-colb" contenteditable="false"></div><p><br></p>');
  const termHead = () => [...page.querySelectorAll('[data-h2]')].find(p => /definition/i.test(p.dataset.h2));
  const defineTerm = () => {
    if (!saved || saved.collapsed) { if (typeof pbToast === 'function') pbToast('Select the words that name the term first'); return; }
    const t = saved.toString().trim();
    const el = h('span', 'ed-term'); el.dataset.term = '1'; el.title = 'Defined term · links to ' + (termHead()?.textContent.trim() || 'Section 1'); el.append(h('b', null, esc('“' + t + '”')));
    snap(); const rg = saved.cloneRange(); rg.deleteContents(); rg.insertNode(el); soon();
  };
  page.addEventListener('click', e => { if (e.target.closest?.('.ed-term') && (e.metaKey || e.ctrlKey || mode === 'viewing')) termHead()?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  const addFootnote = () => {
    if (mode === 'viewing') return;
    snap();
    const n = page.querySelectorAll('.ed-fnref').length + 1, ref = h('sup', 'ed-fnref', String(n));
    if (saved && page.contains(saved.endContainer)) { const r = saved.cloneRange(); r.collapse(false); r.insertNode(ref); }
    else [...page.querySelectorAll('p')].find(x => !x.dataset.h2 && x.textContent.trim().length > 40)?.append(ref);
    const p = h('p', 'ed-fnote'); p.innerHTML = `<sup>${n}</sup> Footnote text`;
    const f = page.querySelector('.ed-hf.ed-ftr'); f ? f.before(p) : page.append(p);
    p.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const r = document.createRange(); r.setStart(p.lastChild, 1); r.setEnd(p.lastChild, p.lastChild.length); page.focus(); put(r); soon();
  };
  const insertMenu = () => flyMenu([
    { ic: 'lib', t: 'Clause library', sub: picks(pick('Browse the library', () => setLib(true)), pick('Save selection as a clause', () => saveClause())) },
    null,
    { ic: 'brk', t: 'Break', sub: picks(pick('Page break', () => insertBreak('page'), { key: '⌘↵' }), pick('Section break', () => insertBreak('next')), pick('Continuous section break', () => insertBreak('cont')), pick('Column break', colBreak)) },
    { ic: 'tbl', t: 'Table', sub: () => { const w = h('div'); w.append(tableGrid(), mdiv(), pick('Table of contents', putToc)); return w; } },
    null,
    { ic: 'hdr', t: 'Header', sub: picks(pick('Blank header', () => setHF('h', '<br>')), pick('Title and date', () => setHF('h', `${FLD.title} · ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`)), pick('Confidential', () => setHF('h', 'CONFIDENTIAL')), pick('Draft — subject to contract', () => setHF('h', 'Draft — subject to contract')), pick('Edit header', () => editHF('h')), null, pick('Remove header', () => setHF('h', null))) },
    { ic: 'ftr', t: 'Footer', sub: picks(pick('Blank footer', () => setHF('f', '<br>')), pick('Page number', () => setHF('f', `Page ${FLD.page} of ${FLD.pages}`)), pick('Confidential', () => setHF('f', 'CONFIDENTIAL')), pick('Document title', () => setHF('f', FLD.title)), pick('Edit footer', () => editHF('f')), null, pick('Remove footer', () => setHF('f', null))) },
    { ic: 'pgn', t: 'Page number', sub: picks(pick('Bottom centre', () => { setHF('f', FLD.page); hfEl('f').style.textAlign = 'center'; }), pick('Bottom right', () => { setHF('f', FLD.page); hfEl('f').style.textAlign = 'right'; }), pick('Top right', () => { setHF('h', FLD.page); hfEl('h').style.textAlign = 'right'; }), null, pick('Page 1 of N', () => setHF('f', `Page ${FLD.page} of ${FLD.pages}`), { sub: 'Shows the total' }), pick('Remove page numbers', dropPageNumbers)) },
    null,
    { ic: 'term', t: 'Defined term', s: 'Links to Section 1', run: defineTerm },
    { ic: 'fn', t: 'Footnote', run: addFootnote },
  ]);
  const setSheet = () => {
    const o = refs.orient || 'Portrait', z = refs.paper || 'A4';
    const w = z === 'A4' ? [794, 1123] : [816, 1056], wide = o === 'Landscape' ? w[1] : w[0];
    if (embed) { page.style.maxWidth = (o === 'Landscape' ? 940 : Math.round(wide * .83)) + 'px'; }
    else { page.style.width = wide + 'px'; page.style.minHeight = (o === 'Landscape' ? w[0] : w[1]) + 'px'; }
    soon();
  };
  const layoutMenu = () => {
    const mg = refs.margins || [1, 1], mName = (ED_MARGINS.find(x => x[2] === mg[0] && x[3] === mg[1]) || ED_MARGINS[0])[0];
    const o = refs.orient || 'Portrait', z = refs.paper || 'A4', c = refs.cols || 1, l = refs.lh || '1.5';
    return flyMenu([
      { ic: 'mar', t: 'Margins', s: mName, sub: picks(...ED_MARGINS.map(([n, , v, hz]) => pick(n, () => setMargins(v, hz), { on: n === mName }))) },
      { ic: 'ori', t: 'Orientation', s: o, sub: picks(...['Portrait', 'Landscape'].map(n => pick(n, () => { refs.orient = n; setSheet(); }, { on: n === o }))) },
      { ic: 'size', t: 'Size', s: z, sub: picks(...['A4', 'US Letter'].map(n => pick(n, () => { refs.paper = n; setSheet(); }, { on: n === z }))) },
      null,
      { ic: 'col', t: 'Columns', s: (ED_COLS.find(x => x[1] === c) || ED_COLS[0])[0], sub: picks(...ED_COLS.map(([n, v]) => pick(n, () => setCols(v), { on: v === c }))) },
      { ic: 'line', t: 'Line spacing', s: l, sub: picks(...['1.0', '1.15', '1.5', '2.0'].map(n => pick(n, () => { refs.lh = n; page.style.setProperty('--ed-lh', n); page.classList.add('ed-lh'); soon(); }, { on: n === l }))) },
    ]);
  };
  const XI = {
    undo: '<path d="M9.5 6.5 5.5 10.5l4 4"/><path d="M5.5 10.5h9a4.5 4.5 0 0 1 0 9H12"/>',
    redo: '<path d="m14.5 6.5 4 4-4 4"/><path d="M18.5 10.5h-9a4.5 4.5 0 0 0 0 9H12"/>',
    bold: '<path stroke-width="1.9" d="M7.5 5h5.25a3.25 3.25 0 0 1 0 6.5H7.5zM7.5 11.5h6a3.5 3.5 0 0 1 0 7h-6z"/>',
    italic: '<path d="M10.5 5h7M6.5 19h7M14 5l-4 14"/>',
    underline: '<path d="M7.5 5v6.25a4.5 4.5 0 0 0 9 0V5M6 19.5h12"/>',
    strike: '<path d="M16.25 7.75C15.7 6 14.1 5 12 5c-2.500 0-4.250 1.250-4.250 3.100 0 1.100.550 1.900 1.550 2.400M4.500 12h15M8 15.750C8.550 17.750 10.150 19 12.400 19c2.600 0 4.350-1.300 4.350-3.250 0-.600-.150-1.100-.450-1.500"/>',
    bullets: '<path d="M10 7h9.500M10 12h9.500M10 17h9.500"/><circle cx="5.750" cy="7" r="1.100" fill="currentColor" stroke="none"/><circle cx="5.750" cy="12" r="1.100" fill="currentColor" stroke="none"/><circle cx="5.750" cy="17" r="1.100" fill="currentColor" stroke="none"/>',
    numbers: '<path d="M10.500 7h9M10.500 12h9M10.500 17h9"/><path stroke-width="1.300" d="M4.750 5.750 6 5v4.250M5 9.250h2M4.750 14.500c.150-.600.650-1 1.300-1 .750 0 1.250.450 1.250 1.050 0 .400-.200.700-.550 1L4.750 18.500H7.500"/>',
    align: '<path d="M4.500 6.500h15M4.500 10.500h15M4.500 14.500h15M4.500 18.500h9"/>',
    link: '<path d="M10.500 13.500a3.500 3.500 0 0 0 5 0l3-3a3.540 3.540 0 0 0-5-5l-.750.750"/><path d="M13.500 10.500a3.500 3.500 0 0 0-5 0l-3 3a3.540 3.540 0 0 0 5 5l.750-.750"/>',
    comment: '<path d="M4.500 7a2.500 2.500 0 0 1 2.500-2.500h10A2.500 2.500 0 0 1 19.500 7v6.500A2.500 2.500 0 0 1 17 16h-5.500l-4 3.500V16H7a2.500 2.500 0 0 1-2.500-2.500z"/>',
    plus: '<path d="M12 5.500v13M5.500 12h13"/>',
    tcol: '<path d="M7 16 12 4.500 17 16M8.800 12h6.400"/><path class="ed-cur" d="M5 20h14"/>',
    mark: '<path d="m9 14 7.500-8.500 3 2.700L12 16.500H9zM9 14l-1.500 2.500H12"/><path class="ed-cur" d="M5 20h14"/>',
    layout: '<rect x="4.500" y="4" width="15" height="16" rx="2.500"/><path d="M4.500 9.500h15M10 9.500V20"/>',
  };
  const xi = n => `<svg class="ed-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${XI[n]}</svg>`;
  const xb = (icon, title, fn, c) => { const b = btn(null, xi(icon), fn, { title }); b.setAttribute('aria-label', title); if (c) b.dataset.cmd = c; return b; };
  const xd = (icon, title, build) => { const b = drop(null, xi(icon), build, { title }); b.setAttribute('aria-label', title); return b; };
  const addLink = () => {
    if (!saved || saved.collapsed) { if (typeof pbToast === 'function') pbToast('Select the words to link first'); return; }
    const keep = saved.cloneRange(), u = window.prompt('Link to');
    if (u && /^(https?:|mailto:)/i.test(u.trim())) { saved = keep; cmd('createLink', u.trim()); }
    else if (u && typeof pbToast === 'function') pbToast('Links start with https:// or mailto:');
  };
  const colourMenu = anchor => {
    const m = h('div', 'ed-swm');
    const row = (title, list, run) => { const g = h('div', 'ed-swg'); for (const [n, v, show] of list) { const b = h('button', 'ed-swb' + (show ? '' : ' none')); b.type = 'button'; b.title = n; b.setAttribute('aria-label', title + ': ' + n); if (show) b.style.background = show; b.addEventListener('click', () => { closeMenu(); run(v, show); }); g.append(b); } m.append(mhead(title), g); };
    if (anchor.dataset.k === 'hl') row('Highlight', ED_HI.map(([n, v]) => [n, v, v === 'transparent' ? '' : v]), v => { cmd('hiliteColor', v, true); anchor.style.setProperty('--ed-cur', v); });
    else row('Text colour', ED_COLOURS.map(([n, v]) => [n, v, `var(${v})`]), v => { const c = colour(v); cmd('foreColor', c, true); anchor.style.setProperty('--ed-cur', c); });
    return m;
  };
  const mainBar = () => {
    const all = homeBar().filter(x => !x.classList.contains('ed-sep'));
    const z = all[2], stl = all[3], f = all[4], sz = all[5];          // history, zoom, style, font, size, then the rest
    const align = xd('align', 'Align', () => listMenu([['justifyLeft', 'Left'], ['justifyCenter', 'Centre'], ['justifyRight', 'Right'], ['justifyFull', 'Justify']].map(([c, n]) => item(n, () => cmd(c), {}))));
    const ins = xd('plus', 'Insert', () => insertMenu());
    const lay = xd('layout', 'Layout', () => layoutMenu());
    /* what the row has no button for sits with its nearest neighbour: type under Style, the view under Zoom */
    const under = (drp, rows) => drp.addEventListener('click', () => { if (menu && menu.anchor === drp) menu.node.append(rows()); });
    under(stl, () => { const w = h('div'); w.append(mdiv(),
      item('Font', () => openMenu(stl, listMenu(ED_FONTS.map(n => item(n, () => cmd('fontName', n, true), { check: refs.font === n })))), { right: '›' }),
      item('Clear formatting', () => cmd('removeFormat'), {})); return w; });
    under(align, () => { const w = h('div'); w.append(mdiv(), item('Increase indent', () => shiftLevel(1) || cmd('indent'), { right: 'Tab' }), item('Decrease indent', () => shiftLevel(-1) || cmd('outdent'), { right: '⇧Tab' })); return w; });
    under(z, () => { const w = h('div'); w.append(mdiv(), item(anyOpen() ? 'Hide side panel' : 'Show side panel', togglePanel, {}));
      if (!embed) w.append(item('Expand editor', () => { root.classList.toggle('ed-full'); fit(); }, {}), item('Document details', () => openMenu(z, details()), {})); return w; });
    const tc = xd('tcol', 'Text colour', () => colourMenu(tc)); tc.classList.add('ed-colb2'); tc.style.setProperty('--ed-cur', 'var(--text)');
    const hl = xd('mark', 'Highlight', () => colourMenu(hl)); hl.dataset.k = 'hl'; hl.classList.add('ed-colb2'); hl.style.setProperty('--ed-cur', ED_HI[0][1]);
    return [xb('undo', 'Undo', undo), xb('redo', 'Redo', redo), sep(), z, sep(), stl, sz, sep(),
      xb('bold', 'Bold', () => cmd('bold'), 'bold'), xb('italic', 'Italic', () => cmd('italic'), 'italic'), xb('underline', 'Underline', () => cmd('underline'), 'underline'), xb('strike', 'Strikethrough', () => cmd('strikeThrough'), 'strikeThrough'), tc, hl, sep(),
      xb('bullets', 'Bulleted list', () => cmd('insertUnorderedList'), 'insertUnorderedList'), xb('numbers', 'Numbered list', () => cmd('insertOrderedList'), 'insertOrderedList'), align, sep(),
      xb('link', 'Link', addLink), xb('comment', 'Comment', startComment), ins, lay, h('span', 'ed-grow'), ...(embed && !modeBtn.dataset.hosted ? [modeBtn] : [])];
  };
  const BARS = { home: mainBar };


  const showTab = t => {
    closeMenu(); tab = t;
    tabs.querySelectorAll('.ed-tab').forEach(b => { const on = b.dataset.t === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    bar.replaceChildren(...BARS[t]());
    bar.classList.toggle('ed-ro', mode === 'viewing');
    syncTools(); updatePager();
  };

  /* ── mode, as in Word: Editing, Reviewing, Viewing ─────────────── */
  const modeBtn = h('button', 'ed-mode'); modeBtn.type = 'button';
  modeBtn.setAttribute('aria-haspopup', 'menu'); modeBtn.setAttribute('aria-expanded', 'false');
  modeBtn.addEventListener('mousedown', e => e.preventDefault());
  modeBtn.addEventListener('click', () => openMenu(modeBtn, (() => {
    const m = h('div', 'ed-modes');
    ED_MODES.forEach(([k, ic, n, d]) => {
      const b = h('button', 'ed-mm' + (k === mode ? ' on' : ''), `<i class="ed-mdot" data-m="${k}"></i><span><b>${n}</b><small>${d}</small></span>${k === mode ? edI('check', 14) : ''}`);
      b.type = 'button'; b.addEventListener('click', () => { closeMenu(); setMode(k); });
      m.append(b);
    });
    const clean = body.classList.contains('ed-clean');
    const c = h('button', 'ed-mm ed-mm-c', `<span><b>${clean ? 'Show markup' : 'Show clean copy'}</b><small>${clean ? 'Bring the tracked changes back' : 'Hide the markup while you read'}</small></span>`);
    c.type = 'button'; c.addEventListener('click', () => { closeMenu(); body.classList.toggle('ed-clean'); soon(); });
    m.append(mdiv(), c);
    return m;
  })()));
  const setMode = k => {
    mode = k; track = k === 'reviewing';
    page.contentEditable = k === 'viewing' ? 'false' : 'true';
    const [, ic, n] = ED_MODES.find(x => x[0] === k);
    modeBtn.dataset.m = k;
    modeBtn.innerHTML = `<i class="ed-mdot" data-m="${k}"></i><span>${n}</span>${edI('chev', 12)}`;
    root.classList.toggle('ed-viewing', k === 'viewing');
    body.classList.toggle('ed-viewing', k === 'viewing');
    bar.classList.toggle('ed-ro', k === 'viewing');
  };

  /* ── comments ──────────────────────────────────────────────────── */
  const cmBtn = h('button', 'ed-cmb', `${edI('comment')}<span>Comments</span>`); cmBtn.type = 'button';
  let cmOpen = false;
  const railBtn = (tip, inner, fn) => { const b = h('button', 'ed-rb', inner); b.type = 'button'; b.dataset.tip = tip; b.setAttribute('aria-label', tip); b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', fn); return b; };
  const ptab = (label, fn) => { const b = h('button', 'ed-ptab', `<span>${label}</span>`); b.type = 'button'; b.setAttribute('role', 'tab'); b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', fn); return b; };
  const chRail = ptab('Changes', () => setChanges(true));
  const cmRail = ptab('Comments', () => setDock(true));
  refs.badge = h('em', 'ed-pc'); chRail.append(refs.badge);
  const cmCount = h('em', 'ed-pc'); cmRail.append(cmCount);
  ptabs.append(chRail, cmRail);
  const anyOpen = () => cmOpen || !!refs.chOpen || !!refs.libOpen || (refs.addins || []).some(c => c.isOpen());
  let lastPane = null;
  const togglePanel = () => {
    if (anyOpen()) {
      const a = (refs.addins || []).find(c => c.isOpen());
      lastPane = a || (cmOpen ? 'cm' : 'ch');
      if (a) a.set(false); setDock(false);
    } else if (lastPane === 'cm') setDock(true);
    else if (lastPane && lastPane.set) { lastPane.set(true); syncRail(); fit(); }
    else setChanges(true);
  };
  const syncRail = () => {
    const mark = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); };
    mark(cmRail, cmOpen); mark(chRail, !!refs.chOpen);
    (refs.addins || []).forEach(c => { if (c.btn) mark(c.btn, c.isOpen()); if (c.holder) c.holder.hidden = !c.isOpen(); });
    cmCount.textContent = Object.keys(comments).filter(id => !comments[id].done).length || '';
    rail.classList.toggle('is-off', !anyOpen());
  };
  cmBtn.title = 'Comments'; cmBtn.setAttribute('aria-label', 'Comments');
  cmBtn.setAttribute('aria-haspopup', 'dialog'); cmBtn.setAttribute('aria-expanded', 'false');
  cmBtn.addEventListener('mousedown', e => e.preventDefault());
  refs.cmN = h('span', 'ed-badge'); refs.cmN.hidden = true; cmBtn.append(refs.cmN);
  const anchors = id => [...page.querySelectorAll(`[data-m="${id}"]`)];
  const wrapAnchor = (range, id) => {
    for (const { n, s, e } of textParts(range)) {
      if (e <= s) continue;
      let mid = n;
      if (e < n.length) n.splitText(e);
      if (s > 0) mid = n.splitText(s);
      const sp = h('span', 'ed-cm'); sp.dataset.m = id;
      mid.replaceWith(sp); sp.append(mid);
    }
  };
  const lightComment = id => {
    page.querySelectorAll('.ed-cm.on').forEach(e => e.classList.remove('on'));
    const a = anchors(id); a.forEach(e => e.classList.add('on'));
    a[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  const syncComments = () => {
    page.querySelectorAll('.ed-cm').forEach(e => e.classList.toggle('done', !!comments[e.dataset.m]?.done));
    const n = Object.values(comments).filter(c => !c.done).length;
    refs.cmN.textContent = n; refs.cmN.hidden = !n;
  };
  const who = () => (typeof USER !== 'undefined' && USER.name) || 'You';
  const initials = n => n.split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
  const stamp = at => { const d = new Date(at); return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + ' at ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
  const setDock = open => {
    refs.libOpen = false; refs.libBtn?.classList.remove('on'); refs.chOpen = false;
    if (open && refs.addin) refs.addin.set(false);      // one task pane at a time, as in Word
    cmOpen = open; dock.hidden = !open;
    cmBtn.setAttribute('aria-expanded', open); cmBtn.classList.toggle('on', open);
    if (open) fillPane();
    syncRail(); fit();
  };
  /* comments the host already holds (the request's own) are put on the page where their words are */
  for (const s of doc.comments || []) {
    const id = 'm' + (++cmN);
    const c = { by: s.by, at: s.at || Date.now(), text: s.text, quote: s.quote || '', general: false, replies: (s.replies || []).map(r => ({ ...r })),
      done: !!s.done, to: s.to || '', assignee: s.assignee || '', other: !!s.other, onV: s.onV || '' };
    if (!c.other) {
      const q = c.quote.trim().slice(0, 80);
      let placed = false;
      if (q) {
        const w = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
        for (let n; (n = w.nextNode());) {
          const i = n.data.indexOf(q); if (i < 0 || elOf(n).closest('del')) continue;
          const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + q.length); wrapAnchor(r, id); placed = true; break;
        }
      }
      if (!placed) c.general = true;
    }
    comments[id] = c;
  }
  syncComments();
  /* ── clause library: by agreement type ─────────────────────────── */
  const libOpenIds = new Set();
  let libQ = '', libType = doc.agreement || '';
  /* the document's own agreement type; a standalone sample takes the closest template by its name */
  const docType = () => doc.agreement || (edTypes().find(t => new RegExp((doc.title || '').split(/[\s-]/)[0] || '^$', 'i').test(t.name)) || edTypes()[0] || {}).id;
  const typeName = id => (edTypes().find(t => t.id === id) || {}).name || 'Agreement';
  const setLib = open => {
    if (open) {
      if (refs.addin) refs.addin.set(false);       // one task pane at a time
      cmOpen = false; cmBtn.classList.remove('on'); cmBtn.setAttribute('aria-expanded', 'false');
    }
    refs.libOpen = open; if (open) refs.chOpen = false; dock.hidden = !open;
    refs.libBtn?.classList.toggle('on', open);
    if (open) fillLib();
    syncRail(); fit();
  };
  /* the clause a selection sits in, by its nearest heading above */
  const headingAbove = node => {
    let b = node && elOf(node);
    while (b && b.parentElement !== page) b = b.parentElement;
    for (; b; b = b.previousElementSibling) if (b.dataset?.h2) return b.textContent.trim();
    return '';
  };
  const saveClause = () => {
    if (mode === 'viewing') return;
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed) return;
    const text = sel.toString().replace(/\n{3,}/g, '\n\n').trim();
    if (!text) return;
    const name = headingAbove(sel.anchorNode);
    hideStrip();
    openPromptEditor({ n: name, t: text, mine: true }, p => {
      /* a type typed in that did not exist is added, so the library has a place for it */
      if (p.typeIsNew && typeof state !== 'undefined') {
        const ex = edTypes().find(t => t.name.toLowerCase() === p.typeName.toLowerCase());
        if (ex) p.type = ex.id; else { p.type = 'ct-' + Date.now(); (state.clauseTypes ||= []).push({ id: p.type, name: p.typeName, custom: true }); }
      }
      edAddClause({ id: 'c' + Date.now(), name: p.n, text: p.t, type: p.type || '', share: p.share, by: who(), at: Date.now() });
      libType = p.type || libType;
      if (typeof pbToast === 'function') pbToast(`Saved to the ${typeName(p.type)} clauses`);
      if (refs.libOpen) fillLib();
    }, { create: true, noun: 'clause', types: edTypes(), type: libType || docType() });
  };
  const putClause = (text) => {
    if (mode === 'viewing') return;
    restore(); snap();
    const sel = getSelection();
    let blk = sel.rangeCount && page.contains(sel.anchorNode) ? elOf(sel.anchorNode) : null;
    while (blk && blk.parentElement !== page) blk = blk.parentElement;
    if (blk && blk.matches('.ed-hf')) blk = null;
    const paras = text.split(/\n+/).filter(Boolean).map(t => {
      const p = h('p');
      if (track) { const ins = h('ins', 'ed-ins'); ins.dataset.c = newId(); ins.dataset.a = 'you'; ins.textContent = t; p.append(ins); }
      else p.textContent = t;
      return p;
    });
    const empty = blk && blk.matches('p') && !blk.textContent.trim() && !blk.querySelector('ins,del');
    let at = blk;
    if (empty) { blk.replaceWith(paras[0]); at = paras[0]; paras.shift(); }
    for (const p of paras) { if (at) at.after(p); else { const f = page.querySelector('.ed-hf.ed-ftr'); f ? f.before(p) : page.append(p); } at = p; }
    const last = at;
    const r = document.createRange(); r.selectNodeContents(last); r.collapse(false); put(r);
    saved = r.cloneRange();
    last.scrollIntoView({ block: 'center', behavior: 'smooth' });
    last.classList.add('is-lit'); setTimeout(() => last.classList.remove('is-lit'), 1400);
    soon();
  };
  const fillLib = () => {
    if (!refs.libOpen) return;
    const q = libQ.trim().toLowerCase();
    const types = edTypes();
    dock.replaceChildren(h('div', 'ed-dock-h', '<b>Clause library</b>'));
    const find = h('label', 'ed-ls', edI('search', 14));
    const inp = h('input'); inp.type = 'search'; inp.placeholder = 'Search clauses'; inp.value = libQ; inp.setAttribute('aria-label', 'Search clauses');
    inp.addEventListener('input', () => { libQ = inp.value; fillLib(); const i = dock.querySelector('.ed-ls input'); i.focus(); i.setSelectionRange(libQ.length, libQ.length); });
    find.append(inp);
    const sel = h('input', 'ed-lib-pb ed-lib-combo'); sel.type = 'text'; sel.setAttribute('role', 'combobox'); sel.setAttribute('aria-label', 'Agreement type'); sel.setAttribute('aria-expanded', 'false'); sel.autocomplete = 'off'; sel.spellcheck = false;
    sel.placeholder = 'Search or add an agreement type';
    sel.value = libType ? typeName(libType) : 'All agreement types';
    edCombo(sel, {
      rows: () => [{ id: '', name: 'All agreement types' }, ...types],
      current: () => libType,
      onPick: r => { libType = r.id; fillLib(); },
      onCreate: name => {
        const ex = edTypes().find(t => t.name.toLowerCase() === name.toLowerCase());
        if (ex) return ex;
        const t = { id: 'ct-' + Date.now(), name, custom: true };
        if (typeof state !== 'undefined') { (state.clauseTypes ||= []).push(t); if (typeof save === 'function') save(); }
        return t;
      },
    });
    sel.addEventListener('blur', () => setTimeout(() => { sel.value = libType ? typeName(libType) : 'All agreement types'; }, 130));
    dock.append(find, sel);
    const rows = [];
    for (const t of types.filter(t => !libType || t.id === libType)) {
      const mine = edSaved().filter(c => c.type === t.id).map(c => ({ ...c, mine: true }));
      rows.push({ t, list: [...mine, ...edTplClauses(t.id)] });
    }
    let n = 0;
    for (const { t, list } of rows) {
      const cl = list.filter(c => !q || (c.name + ' ' + c.text).toLowerCase().includes(q));
      if (!cl.length) continue;
      dock.append(h('div', 'ed-lib-g', esc(t.name)));
      for (const c of cl) {
        n++;
        const key = c.id, open = libOpenIds.has(key);
        const row = h('div', 'ed-lib-c' + (open ? ' open' : ''));
        const tag = c.mine ? `<em class="ed-lib-tag">${esc(typeof peShareLine === 'function' && c.share ? (c.share.scope === 'org' ? 'Everyone' : c.share.scope === 'restricted' ? 'Shared' : 'Only me') : 'Only me')}</em>` : '';
        const hd = h('button', 'ed-lib-h', `<span class="ed-lib-t"><b>${esc(c.name || 'Untitled clause')}</b>${open ? '' : `<small>${esc(c.text.slice(0, 90))}</small>`}</span>${tag}${edI('chev', 12)}`);
        hd.type = 'button';
        hd.addEventListener('click', () => { open ? libOpenIds.delete(key) : libOpenIds.add(key); fillLib(); });
        row.append(hd);
        if (open) {
          const x = h('div', 'ed-lib-x');
          const v = h('div', 'ed-lib-v', `<p>${esc(c.text).replace(/\n\n/g, '</p><p>')}</p>`);
          const go = h('button', 'ed-lib-ins', 'Insert'); go.type = 'button'; go.disabled = mode === 'viewing';
          go.addEventListener('mousedown', e => e.preventDefault());
          go.addEventListener('click', () => { putClause(c.text); go.textContent = 'Inserted'; setTimeout(() => { go.textContent = 'Insert'; }, 1400); });
          v.append(go); x.append(v); row.append(x);
        }
        dock.append(row);
      }
    }
    if (!n) dock.append(h('div', 'ed-lib-none', 'No clauses yet. Select wording in the document and choose Save clause.'));
  };
  /* a comment goes on the selected text; with only a cursor, on the word under it;
     with neither, it is a comment on the document */
  const startComment = () => {
    if (mode === 'viewing') return;
    let r = saved && !saved.collapsed ? saved : null;
    if (!r && saved) {
      restore();
      const sel = getSelection();
      if (sel.rangeCount) {
        sel.modify('move', 'backward', 'word'); sel.modify('extend', 'forward', 'word');
        const w = sel.getRangeAt(0);
        if (!w.collapsed && page.contains(w.commonAncestorContainer) && w.toString().trim()) r = w.cloneRange();
      }
    }
    pending = r ? { range: r.cloneRange(), quote: r.toString().trim() } : { general: true };
    if (!cmOpen) setDock(true); else fillPane();
  };
  const postComment = (text, assignTo) => {
    if (!pending || !text.trim()) return;
    snap();
    const id = 'm' + (++cmN);
    if (!pending.general) wrapAnchor(pending.range, id);
    const to = mentionOf(text);
    comments[id] = { by: who(), at: Date.now(), text: text.trim(), quote: pending.quote || '', general: !!pending.general, replies: [], done: false,
      to: to || '', assignee: assignTo || '' };
    pending = null; syncComments(); fillPane(); soon();
  };
  const avatar = n => `<span class="ed-cav">${esc(initials(n))}</span>`;
  /* ── the Comments pane, as the request page draws it ─────────────────
     A flat list of threads: who, when, what was said, and one mark for where it stands
     (open, replied, resolved). Filters by status and by who it is with; replies open
     under the comment, with a box that can hand the thread to someone. */
  const peopleList = () => (typeof PEOPLE !== 'undefined' ? PEOPLE : []).map(p => p.name || p).filter(n => typeof n === 'string');
  const mentionOf = t => peopleList().find(n => String(t).includes('@' + n)) || '';
  const faceEl = (n, cls = '') => {
    if (typeof mxFace === 'function') { const f = mxFace(n, 'pb-av ed-cp-av ' + cls); return f; }
    return h('span', 'ed-cav ' + cls, esc(initials(n)));
  };
  const nameOfC = n => (n === who() ? 'You' : n);
  const whenOf = at => {
    const d = new Date(at), t = new Date();
    const dd = Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    return dd <= 0 ? 'Today' : dd === 1 ? 'Yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };
  const stOf = c => (c.done ? 'closed' : c.replies.some(r => !r.sys) ? 'replied' : 'open');
  const asgOf = c => c.assignee || c.to || '';
  const CP_IC = {
    open: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.2" fill="currentColor"/></svg>',
    replied: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.500 4.500L3.500 7.500l3 3"/><path d="M3.500 7.500h5a3 3 0 013 3v1"/></svg>',
    closed: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.500l2.800 2.800L12 5.500"/></svg>',
    person: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="8" cy="6" r="2.200"/><path d="M4 12.500a4 4 0 018 0"/></svg>',
    trash: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8h5.800l.6-8"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 8.500l3 3 6-6.500"/></svg>',
    send: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>',
  };
  const stIc = k => h('span', 'ed-cp-st is-' + k, CP_IC[k]);
  const cpOpenIds = new Set();
  let cmStatus = 'all'; const cmWho = new Set();
  const mentionHTML = (c) => {
    let t = esc(c.text);
    if (c.to && !String(c.text).includes('@' + c.to)) t = `<span class="ed-cp-m">@${esc(nameOfC(c.to))}</span> ` + t;
    return t.replace(/@([A-Z][\w’']*(?: [A-Z][\w’']*)?)/g, (m, n) => `<span class="ed-cp-m">@${n}</span>`);
  };
  /* writing @ in a box lists the people; what is typed after it narrows them, Enter or Tab puts the name in */
  const mentionize = ta => {
    let pop = null, at = 0, list = [];
    const shut = () => { pop?.remove(); pop = null; };
    const put = n => {
      const v = ta.value, caret = ta.selectionStart, start = v.lastIndexOf('@', caret - 1);
      ta.value = v.slice(0, start) + '@' + n + ' ' + v.slice(caret);
      const pos = start + n.length + 2; ta.focus(); ta.setSelectionRange(pos, pos); shut(); ta.dispatchEvent(new Event('input'));
    };
    const paint = () => pop.replaceChildren(...list.map((n, i) => {
      const b = h('button', 'wd-men-r' + (i === at ? ' is-at' : '')); b.type = 'button';
      b.addEventListener('mousedown', ev => { ev.preventDefault(); put(n); });
      b.append(faceEl(n, 'wd-men-av'), h('span', null, esc(n))); return b;
    }));
    ta.addEventListener('input', () => {
      const m = /(?:^|\s)@([A-Za-z][A-Za-z'-]*(?: [A-Za-z'-]*)?)?$/.exec(ta.value.slice(0, ta.selectionStart));
      if (!m) return shut();
      const q = (m[1] || '').toLowerCase();
      list = peopleList().filter(n => !q || n.toLowerCase().split(' ').some(w => w.startsWith(q)) || n.toLowerCase().startsWith(q)).slice(0, 6);
      if (!list.length) return shut();
      at = 0;
      if (!pop) { pop = h('div', 'wd-men'); pop.style.zIndex = 'calc(var(--z-dialog) + 6)'; document.body.append(pop); }
      paint();
      const rc = ta.getBoundingClientRect(), h0 = pop.offsetHeight;
      pop.style.position = 'fixed'; pop.style.left = rc.left + 'px'; pop.style.width = Math.min(260, Math.max(rc.width, 220)) + 'px';
      pop.style.top = (rc.bottom + 6 + h0 > innerHeight - 8 ? Math.max(8, rc.top - h0 - 6) : rc.bottom + 6) + 'px';
    });
    ta.addEventListener('keydown', ev => {
      if (!pop) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); ev.stopImmediatePropagation(); at = (at + (ev.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; paint(); }
      else if (ev.key === 'Enter' || ev.key === 'Tab') { ev.preventDefault(); ev.stopImmediatePropagation(); put(list[at]); }
      else if (ev.key === 'Escape') { ev.stopImmediatePropagation(); shut(); }
    }, true);
    ta.addEventListener('blur', () => setTimeout(shut, 120));
  };
  /* a reply box: the pill, and — once somebody is @mentioned — a line to hand the thread to them */
  const composer = ({ placeholder, onSend, onCancel }) => {
    const ta = h('textarea', 'ed-cp-in'); ta.rows = 1; ta.placeholder = placeholder; mentionize(ta);
    const asg = { on: false };
    const chk = h('button', 'ed-cp-asgt', `<span class="ed-cp-ck"></span>Assign to`); chk.type = 'button'; chk.setAttribute('role', 'checkbox'); chk.setAttribute('aria-checked', 'false');
    const asgWho = h('span', 'ed-cp-asgw');
    const asgRow = h('div', 'ed-cp-asgr'); asgRow.hidden = true; asgRow.append(chk, asgWho);
    const go = h('button', 'ed-cp-go', CP_IC.send); go.type = 'button'; go.setAttribute('aria-label', 'Send'); go.disabled = true;
    const box = h('div', 'ed-cp-box');
    const bar = h('div', 'ed-cp-bar'); bar.append(asgRow, go);
    box.append(ta, bar);
    const me = h('div', 'ed-cp-me'); me.append(faceEl(who()), box);
    const paint = () => {
      const m = mentionOf(ta.value);
      asgRow.hidden = !m; box.classList.toggle('tall', !!m); me.classList.toggle('tall', !!m);
      if (m) { asgWho.replaceChildren(faceEl(m), h('span', null, esc(m.split(' ')[0]))); }
      chk.setAttribute('aria-checked', String(asg.on)); chk.classList.toggle('on', asg.on);
      go.disabled = !ta.value.trim(); go.classList.toggle('ready', !!ta.value.trim());
      ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px';
    };
    const send = () => { const t = ta.value.trim(); if (!t) return; const m = mentionOf(t); onSend(t, asg.on && m ? m : '', m); };
    chk.addEventListener('click', () => { asg.on = !asg.on; paint(); });
    ta.addEventListener('input', paint);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } if (e.key === 'Escape' && onCancel) { e.stopPropagation(); onCancel(); } });
    go.addEventListener('click', send);
    return { el: me, focus: () => setTimeout(() => ta.focus(), 0) };
  };
  const popAt = (anchor, node, onGone) => {
    document.querySelector('.ed-cp-pop')?.remove();
    node.classList.add('ed-cp-pop'); document.body.append(node);
    const place = () => { const r = anchor.getBoundingClientRect(); node.style.top = (r.bottom + 6) + 'px'; node.style.left = Math.max(12, Math.min(r.right - node.offsetWidth, innerWidth - node.offsetWidth - 12)) + 'px'; };
    place();
    const out = e => { if (!node.contains(e.target) && !anchor.contains(e.target)) shut(); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
    function shut() { node.remove(); removeEventListener('mousedown', out, true); removeEventListener('keydown', key, true); }
    addEventListener('mousedown', out, true); addEventListener('keydown', key, true);
    return { place, shut };
  };
  const fillPane = () => {
    if (!cmOpen) return;
    const all = Object.keys(comments).filter(id => comments[id].other || anchors(id).length || comments[id].done || comments[id].general);
    const pass = (id, s, w) => { const c = comments[id]; return (s === 'all' || stOf(c) === s) && (!w.size || w.has(asgOf(c) || '__none')); };
    const inWho = all.filter(id => pass(id, 'all', cmWho));
    const cnt = k => inWho.filter(id => k === 'all' || stOf(comments[id]) === k).length;
    const shown = all.filter(id => pass(id, cmStatus, cmWho));
    dock.replaceChildren();
    const head = h('div', 'ed-cp-h', '<b>Comments</b>');
    const add = h('button', 'ed-cp-new', `<span>+</span> Comment`); add.type = 'button'; add.disabled = mode === 'viewing';
    add.addEventListener('click', startComment);
    head.append(add);
    const pills = h('div', 'ed-cp-pills');
    [['all', 'All'], ['open', ''], ['replied', ''], ['closed', '']].forEach(([k, t]) => {
      const b = h('button', 'ed-cp-pill' + (cmStatus === k ? ' on' : ''), k === 'all' ? `<span>All</span><i>${cnt('all')}</i>` : `${stIc(k).outerHTML}<i>${cnt(k)}</i>`);
      b.type = 'button'; b.title = k === 'all' ? 'All' : { open: 'Open', replied: 'Replied', closed: 'Resolved' }[k];
      b.addEventListener('click', () => { cmStatus = cmStatus === k ? 'all' : k; fillPane(); }); pills.append(b);
    });
    pills.append(h('span', 'ed-grow'));
    const names = [...new Set(all.map(id => asgOf(comments[id])).filter(Boolean))];
    if (all.some(id => !asgOf(comments[id]))) names.push('__none');
    const wb = h('button', 'ed-cp-who' + (cmWho.size ? ' set' : ''), ''); wb.type = 'button'; wb.title = cmWho.size ? 'Assignees' : 'All assignees';
    if (cmWho.size) [...cmWho].slice(0, 3).forEach(n => wb.append(n === '__none' ? stIc('open') : faceEl(n, 'sm'))); else wb.innerHTML = `<span class="ed-cp-who-ic">${CP_IC.person}</span>`;
    wb.insertAdjacentHTML('beforeend', edI('chev', 12));
    wb.addEventListener('click', e => {
      e.stopPropagation();
      if (document.querySelector('.ed-cp-pop')) return document.querySelector('.ed-cp-pop').remove();
      const q = h('input'); q.type = 'search'; q.placeholder = 'Search assignees'; q.setAttribute('aria-label', 'Search assignees');
      const list = h('div', 'ed-cp-wl'); const node = h('div', 'ed-cp-wp', ''); 
      node.append(h('label', 'ed-cp-wq', edI('search', 14)), list); node.firstChild.append(q);
      let pop;
      const paint = () => {
        const term = q.value.trim().toLowerCase(); list.replaceChildren();
        const base = all.filter(id => pass(id, cmStatus, new Set()));
        const row = (k, label, n, lead, on, run) => { const r = h('button', 'ed-cp-wr' + (on ? ' on' : '')); r.type = 'button';
          r.append(h('span', 'ed-cp-wcb', CP_IC.check), ...(lead ? [lead] : []), h('span', 'ed-cp-wl2', label), h('span', 'ed-cp-wn', String(n))); r.addEventListener('click', () => { run(); fillPane(); paint(); pop.place(); }); list.append(r); };
        if (!term) row('', 'All assignees', base.length, null, !cmWho.size, () => cmWho.clear());
        names.filter(n => !term || (n === '__none' ? 'not assigned' : n).toLowerCase().includes(term)).sort((a, b) => (b === who()) - (a === who()) || String(a).localeCompare(b)).forEach(n =>
          row(n, n === '__none' ? 'Not assigned' : n + (n === who() ? ' (you)' : ''), base.filter(id => (asgOf(comments[id]) || '__none') === n).length, n === '__none' ? stIc('open') : faceEl(n, 'sm'), cmWho.has(n), () => { cmWho.has(n) ? cmWho.delete(n) : cmWho.add(n); }));
      };
      q.addEventListener('input', paint); q.addEventListener('keydown', ev => ev.stopPropagation());
      pop = popAt(wb, node); paint(); pop.place(); setTimeout(() => q.focus(), 0);
    });
    pills.append(wb);
    dock.append(head, pills);

    const thread = (id, other) => {
      const c = comments[id], st = stOf(c), open = cpOpenIds.has(id);
      const el = h('div', 'ed-cp-t' + (c.done ? ' done' : '') + (open ? ' open' : '')); el.dataset.id = id;
      if (c.assignee) {
        const row = h('div', 'ed-cp-asg'); const ring = h('button', 'ed-cp-ring'); ring.type = 'button'; ring.title = c.done ? 'Reopen' : 'Resolve'; ring.setAttribute('aria-label', c.done ? 'Reopen' : 'Resolve');
        ring.addEventListener('click', ev => { ev.stopPropagation(); c.done = !c.done; syncComments(); fillPane(); });
        row.append(ring, h('span', 'ed-cp-asgl', 'Assigned to'), faceEl(c.assignee, 'sm'), h('b', null, esc(c.assignee)));
        el.append(row);
      }
      const top = h('div', 'ed-cp-top');
      top.append(faceEl(c.by), h('b', null, esc(nameOfC(c.by))), h('small', null, whenOf(c.at)), h('span', 'ed-grow'));
      const more = h('button', 'ed-cp-dots', edI('dots')); more.type = 'button'; more.setAttribute('aria-label', 'More'); more.title = 'More';
      more.addEventListener('click', ev => { ev.stopPropagation(); openMenu(more, listMenu([
        item(c.done ? 'Reopen thread' : 'Resolve thread', () => { c.done = !c.done; syncComments(); fillPane(); }, {}),
        item('Delete thread', () => { snap(); anchors(id).forEach(unwrap); delete comments[id]; syncComments(); fillPane(); soon(); }, {}),
      ])); });
      top.append(more); if (st !== 'open') top.append(stIc(st));
      el.append(top, h('div', 'ed-cp-x', mentionHTML(c)));
      const n = c.replies.filter(r => !r.sys).length;
      if (n && !open) el.append(h('div', 'ed-cp-meta', (other ? `On ${c.onV || 'another version'} · ` : '') + `${n} ${n === 1 ? 'reply' : 'replies'}`));
      else if (other) el.append(h('div', 'ed-cp-meta', `On ${c.onV || 'another version'}`));
      if (open) {
        const rp = h('div', 'ed-cp-rps');
        c.replies.filter(r => !r.sys).forEach(r => {
          const x = h('div', 'ed-cp-rp'); const t = h('div', 'ed-cp-top'); t.append(faceEl(r.by), h('b', null, esc(nameOfC(r.by))), h('small', null, whenOf(r.at)));
          x.append(t, h('div', 'ed-cp-x', esc(r.text))); rp.append(x);
        });
        if (mode !== 'viewing' && !other) {
          const cp = composer({ placeholder: '@mention or reply', onSend: (t, asg, m) => {
            c.replies.push({ by: who(), at: Date.now(), text: t });
            if (asg) { c.assignee = asg; c.to = asg; } else if (m && !c.to) c.to = m;
            fillPane(); }, onCancel: null });
          rp.append(cp.el);
        }
        el.append(rp);
      }
      el.addEventListener('click', ev => { if (ev.target.closest('button,textarea,input,.ed-cp-box')) return; if (open) cpOpenIds.delete(id); else cpOpenIds.add(id); if (!other) lightComment(id); fillPane(); });
      return el;
    };
    if (pending) {
      const card = h('div', 'ed-cp-t ed-cp-draft');
      const top = h('div', 'ed-cp-top'); top.append(faceEl(who()), h('b', null, 'You'), h('span', 'ed-grow'));
      const x = h('button', 'ed-cp-dots', edI('close', 12)); x.type = 'button'; x.title = 'Discard'; x.setAttribute('aria-label', 'Discard'); x.addEventListener('click', () => { pending = null; fillPane(); });
      top.append(x);
      card.append(top, h('div', 'ed-cp-quote', pending.general ? 'On the document' : `“${esc(cut(pending.quote))}”`));
      const cp = composer({ placeholder: '@mention or comment', onSend: (t, asg) => postComment(t, asg), onCancel: () => { pending = null; fillPane(); } });
      card.append(cp.el); dock.append(card); cp.focus();
    }
    const here = shown.filter(id => !comments[id].other), other = shown.filter(id => comments[id].other);
    if (!shown.length && !pending) dock.append(h('div', 'ed-cp-empty', all.length ? 'No threads match these filters.' : 'No comments yet. Select words in the document and choose Comment.'));
    here.forEach(id => dock.append(thread(id, false)));
    if (other.length) { dock.append(h('div', 'ed-cp-sec', 'On other versions')); other.forEach(id => dock.append(thread(id, true))); }
  };
  cmBtn.addEventListener('click', () => setDock(!cmOpen));


  /* ── the strip on a selection, and Ask Clavia ────────────────────
     Select text and a strip opens over it: bold, italic, underline, a
     comment, and Ask Clavia. Ask Clavia opens a small box already
     addressed to Clavia and to the clause the selection sits in; what is
     written goes to the chat, with the clause and the words attached. */
  const strip = h('div', 'ed-sel'); strip.hidden = true;
  const askBox = h('div', 'ed-ask'); askBox.hidden = true;
  askBox.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') closeAsk(); });
  const selRect = () => {
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed || !page.contains(sel.anchorNode) || !page.contains(sel.focusNode)) return null;
    const r = sel.getRangeAt(0).getBoundingClientRect();
    return r.width || r.height ? r : null;
  };
  const hideStrip = () => { strip.hidden = true; };
  const placeStrip = () => {
    const r = selRect();
    if (!r || mode === 'viewing' || !askBox.hidden) return hideStrip();
    strip.hidden = false;
    const w = strip.offsetWidth, hh = strip.offsetHeight;
    let top = r.top - hh - 8; if (top < 8) top = r.bottom + 8;
    strip.style.top = top + 'px';
    strip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px';
  };
  const sbtn = (inner, title, fn, cls) => {
    const b = h('button', 'ed-sbtn' + (cls ? ' ' + cls : ''), inner); b.type = 'button'; b.title = title; b.setAttribute('aria-label', title);
    b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', fn); return b;
  };
  const sfmt = (ch, cls, name, c) => sbtn(`<span class="ed-g ${cls}">${ch}</span>`, name, () => { cmd(c); placeStrip(); });
  const askIcon = () => (typeof quillEl === 'function' ? quillEl('static', { tone: 'paper' }) : h('span'));
  const askBtn = sbtn('', 'Ask Clavia', () => openAsk(), 'ed-sask');
  askBtn.append(askIcon(), h('span', null, 'Ask Clavia'));
  const saveBtn = sbtn(edI('library') + '<span>Save clause</span>', 'Save clause', () => saveClause(), 'ed-ssave');
  strip.append(sfmt('B', '', 'Bold', 'bold'), sfmt('I', 'i', 'Italic', 'italic'), sfmt('U', 'u', 'Underline', 'underline'), h('span', 'ed-sep'),
    sbtn(edI('comment'), 'Comment', () => { hideStrip(); startComment(); }), saveBtn, askBtn);
  const roman = n => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n - 1] || String(n);
  /* the clause a paragraph belongs to, named the way a lawyer would: Clause 2.2, Clause 3.1.1(a) */
  const clauseLabel = p => {
    if (!p) return 'Selected text';
    const c = [0, 0, 0, 0, 0]; let lv = 0, head = '';
    for (const q of page.querySelectorAll('p')) {
      const l = levelOf(q);
      if (l) { c[l - 1]++; for (let i = l; i < 5; i++) c[i] = 0; }
      if (q.dataset.h2) head = q.textContent.trim();
      if (q === p) { lv = l; break; }
    }
    if (lv) {
      const base = c.slice(0, Math.min(lv, 3)).filter(Boolean).join('.');
      return 'Clause ' + base + (lv === 4 ? `(${String.fromCharCode(96 + c[3])})` : lv === 5 ? `(${roman(c[4])})` : '');
    }
    return head ? cut(head).slice(0, 36) : 'Selected text';
  };
  const closeAsk = () => { askBox.hidden = true; askBox.replaceChildren(); };
  const openAsk = () => {
    if (!saved || saved.collapsed) return;
    const quote = saved.toString().trim(), r = saved.getBoundingClientRect();
    const label = clauseLabel(elOf(saved.startContainer).closest('p'));
    hideStrip();
    askBox.replaceChildren();
    const chips = h('div', 'ed-ask-c');
    chips.append(h('span', 'ed-chip', '@Clavia'), h('span', 'ed-chip', `${edI('file', 13)}${esc(label)}`));
    const ta = h('textarea', 'ed-ask-t'); ta.placeholder = 'Describe a change'; ta.rows = 2;
    const foot = h('div', 'ed-ask-f');
    const go = h('button', 'ed-ask-go', edI('up', 15)); go.type = 'button'; go.title = 'Send'; go.setAttribute('aria-label', 'Send'); go.disabled = true;
    const note = h('span', null, typeof doc.ask === 'function' ? 'Sends to the chat' : 'Open a document from a chat to send');
    foot.append(note, go);
    const send = () => {
      const t = ta.value.trim(); if (!t || typeof doc.ask !== 'function') return;
      doc.ask(`${t} (${label}: “${cut(quote)}”)`, label); closeAsk();
    };
    ta.addEventListener('input', () => { go.disabled = !ta.value.trim() || typeof doc.ask !== 'function'; });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    go.addEventListener('click', send);
    askBox.append(chips, ta, foot);
    askBox.hidden = false;
    const w = askBox.offsetWidth;
    askBox.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
    askBox.style.top = Math.min(r.bottom + 10, innerHeight - askBox.offsetHeight - 12) + 'px';
    ta.focus();
  };
  document.body.append(strip, askBox);
  page.addEventListener('mouseup', () => setTimeout(placeStrip, 0));
  page.addEventListener('keyup', e => { if (e.shiftKey || e.key.startsWith('Arrow')) placeStrip(); });
  scroll.addEventListener('scroll', () => { if (!strip.hidden) placeStrip(); });

  const syncTools = () => {
    if (tab !== 'home') return;
    bar.querySelectorAll('[data-cmd]').forEach(b => {
      let on = false;
      try { on = document.queryCommandState(b.dataset.cmd); } catch (_) { /* not in a selection */ }
      b.classList.toggle('on', on);
    });
    const s = getSelection();
    const el = s.rangeCount && page.contains(s.anchorNode) ? elOf(s.anchorNode) : null;
    if (!el) return;
    const cs = getComputedStyle(el);
    refs.font = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    refs.size = Math.round(parseFloat(cs.fontSize) * .75 * 10) / 10;
    const blk = el.closest('p'); const sty = blk ? styleOf(blk) : ED_STYLES[0]; refs.style = sty[0];
    const set = (k, v) => { const n = bar.querySelector(`[data-r="${k}"]`); if (n) n.textContent = v; };
    set('font', refs.font); set('size', refs.size); set('style', styleOf(blk || document.createElement('p'))[1]); set('zoom', Math.round(zoom * 100) + '%');
    const d = bar.querySelector('[data-r="dot"]'); if (d) d.style.background = cs.color;
  };

  /* ── the cards, drawn from the page ────────────────────────────── */
  const step = d => {
    const n = ids().length; if (!n) return;
    idx = (idx + d + n) % n; soon();
    partsOf(active())[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  const updatePager = () => {
    const n = ids().length;
    if (refs.pn) refs.pn.textContent = n ? `${Math.min(idx, n - 1) + 1} of ${n}` : 'No changes';
    if (refs.badge) { refs.badge.textContent = n ? (n > 99 ? '99+' : n) : ''; }
  };
  const buildCards = () => {
    const list = ids();
    if (idx >= list.length) idx = Math.max(0, list.length - 1);
    marks().forEach(e => e.classList.toggle('on', e.dataset.c === list[idx])); return;   // the Changes tab holds the cards
    side.replaceChildren(...list.map((id, i) => {
      const m = meta[id] || { by: 'You', at: Date.now() };
      const c = h('div', 'ed-card' + (i === idx ? ' on' : ''));
      c.dataset.c = id;
      c.innerHTML = `<div class="ed-card-h"><span class="ed-av">${esc(m.by[0])}</span><b>${esc(m.by)}</b><span class="ed-card-t">${edI('pencil', 12)}${ago(m.at)}</span></div>
        <div class="ed-card-s">${esc(summaryOf(id))}</div>
        ${m.why ? `<div class="ed-card-j"><small>Justification</small><div>${esc(m.why)}</div></div>` : ''}
        <div class="ed-card-a"><button type="button" class="ed-rj">Reject</button><button type="button" class="ed-ac">Accept</button></div>`;
      c.addEventListener('click', e => {
        if (e.target.closest('.ed-ac')) return settle([id], true);
        if (e.target.closest('.ed-rj')) return settle([id], false);
        idx = i; soon(); partsOf(id)[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
      return c;
    }));
    marks().forEach(e => e.classList.toggle('on', e.dataset.c === list[idx]));
  };
  const layoutCards = () => {
    if (scroll.classList.contains('ed-narrow')) { for (const c of side.children) c.style.top = ''; side.style.minHeight = ''; return; }
    const top = stage.getBoundingClientRect().top;
    let y = 0;
    for (const c of side.children) {
      const first = partsOf(c.dataset.c)[0];
      const want = first ? first.getBoundingClientRect().top - top - 8 : y;
      const t = Math.max(want, y);
      c.style.top = t + 'px';
      y = t + c.offsetHeight + 12;
    }
    side.style.minHeight = y + 'px';
  };
  /* a host that keeps blocks hears about every real change, a moment after it */
  let lastSaved = null, saveT = 0;
  const changed = () => {
    if (!doc.onChange) return;
    const j = JSON.stringify(edBlocksOf(page));
    if (lastSaved === null) { lastSaved = j; return; }
    if (j === lastSaved) return;
    lastSaved = j; clearTimeout(saveT); saveT = setTimeout(() => doc.onChange(JSON.parse(j)), 700);
  };
  /* a draft made from a template: every clause is locked, and the one thing to do by hand is fill the placeholders.
     Each placeholder is its own small editable place; the same field wherever else it appears takes the same words. */
  if (doc.locked) {
    page.contentEditable = 'false'; page.spellcheck = false; page.classList.add('ed-locked');
    const arm = () => page.querySelectorAll('.fl-f').forEach(f => { f.contentEditable = 'plaintext-only'; f.spellcheck = false; if (f.classList.contains('fv-gap') && !f.dataset.label) f.dataset.label = f.textContent; });
    arm();
    page.addEventListener('focusin', e => { const f = e.target.closest?.('.fl-f.fv-gap'); if (f) { const r = document.createRange(); r.selectNodeContents(f); const x = getSelection(); x.removeAllRanges(); x.addRange(r); } });
    page.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest?.('.fl-f')) { e.preventDefault(); e.target.blur(); } });
    page.addEventListener('input', e => {
      const f = e.target.closest?.('.fl-f'); if (!f) return;
      const k = f.dataset.cl, v = f.textContent;
      page.querySelectorAll('.fl-f').forEach(o => { if (o !== f && o.dataset.cl === k) { o.textContent = v; o.classList.toggle('fv-gap', !v); o.classList.toggle('fv-you', !!v); } });
      f.classList.remove('fv-gap'); f.classList.add('fv-you'); f.title = 'You said so';
      changed();
    });
    page.addEventListener('focusout', e => {
      const f = e.target.closest?.('.fl-f'); if (!f || f.textContent.trim()) return;
      const k = f.dataset.cl, label = f.dataset.label || '[Field]';
      page.querySelectorAll('.fl-f').forEach(o => { if (o.dataset.cl === k) { o.textContent = o.dataset.label || label; o.classList.add('fv-gap'); o.classList.remove('fv-you'); } });
      changed();
    });
  }
  /* in the margins, as in Word: a bar beside every paragraph with a tracked change,
     a speech bubble beside every paragraph that carries a comment */
  const layoutGutter = () => {
    gut.replaceChildren();
    const wr = wrap.getBoundingClientRect(); if (!wr.width) return;
    const owners = sel => [...new Set([...page.querySelectorAll(sel)].map(e => e.closest('p,li,td')).filter(Boolean))];
    for (const p of owners('ins[data-c],del[data-c]')) {
      const r = p.getBoundingClientRect(), b = h('div', 'ed-gb');
      b.style.cssText = `top:${r.top - wr.top}px;height:${r.height}px;left:${30 * zoom}px`; gut.append(b);
    }
    for (const p of owners('.ed-cm:not(.done)')) {
      const r = p.getBoundingClientRect(), b = h('button', 'ed-gc', edI('comment', 16)); b.type = 'button';
      b.title = 'Show comments'; b.style.cssText = `top:${r.top - wr.top}px;right:${12 * zoom + 4}px`;
      b.addEventListener('click', () => { setDock(true); const id = p.querySelector('.ed-cm:not(.done)')?.dataset.m; if (id) lightComment(id); });
      gut.append(b);
    }
  };
  const soon = () => {
    clearTimeout(raf);
    raf = setTimeout(() => { buildCards(); layoutCards(); updatePager(); syncComments(); fillFields(); layoutGutter(); changed(); if (refs.chOpen) fillChanges(); syncRail(); }, 0);
  };

  /* ── head: Context, Export, expand, close ──────────────────────── */
  const words = () => (page.innerText.trim().match(/\S+/g) || []).length;
  const download = (name, html) => {
    const a = h('a'); a.download = name;
    a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const exportHTML = clean => {
    const c = page.cloneNode(true);
    if (clean) {
      c.querySelectorAll('ins[data-c]').forEach(unwrap);
      c.querySelectorAll('del[data-c]').forEach(e => e.remove());
    }
    c.querySelectorAll('.ed-cm').forEach(unwrap);
    c.removeAttribute('contenteditable'); c.removeAttribute('style');
    const css = 'body{font:11pt/1.4 "Times New Roman",serif;max-width:8.5in;margin:1in auto;text-align:justify}ins{color:navy}del{color:firebrick}p.ed-c{text-align:center}p.ed-rec{padding-left:.5in;text-indent:-.5in}';
    download(doc.title.replace(/\.[^.]+$/, '') + (clean ? ' (clean)' : ' (tracked)') + '.html',
      `<!doctype html><meta charset="utf-8"><title>${esc(doc.title)}</title><style>${css}</style>${c.innerHTML}`);
  };
  const head = h('div', 'ed-head');
  if (!embed) head.innerHTML = `<span class="ed-title">${esc(String(doc.title).replace(/\.(docx?|pdf)$/i, ''))}</span><span class="ed-ver">${esc(doc.version || 'v1')}</span>`;
  const details = () => (() => {
    const n = ids(), mine = n.filter(i => !meta[i] || meta[i].by === 'You').length;
    const d = h('div', 'ed-ctx');
    d.innerHTML = `<div><span>Words</span><b>${words()}</b></div><div><span>Pending changes</span><b>${n.length}</b></div>
      <div><span>By Clavia</span><b>${n.length - mine}</b></div><div><span>By you</span><b>${mine}</b></div>
      <div><span>Track changes</span><b>${track ? 'On' : 'Off'}</b></div>`;
    return d;
  })();
  const exp = btn('export', 'Export', () => edExportDialog({ page, title: doc.title }), { cls: 'ed-hb' });
  const full = btn('expand', '', () => { root.classList.toggle('ed-full'); full.innerHTML = edI(root.classList.contains('ed-full') ? 'shrink' : 'expand'); fit(); }, { title: 'Expand', cls: 'ed-ib' });
  const x = btn('close', '', () => api.close(), { title: 'Close', cls: 'ed-ib' });
  const gap = h('span', 'ed-grow');
  exp.innerHTML = ED_DL + '<span>Export</span>';
  if (!embed) head.append(gap, modeBtn, exp, x);   // an artifact pane already has its own title and Export

  /* ── put it together ───────────────────────────────────────────── */
  const wrap = h('div', 'ed-pagewrap'); wrap.append(page);
  const gut = h('div', 'ed-gut'); wrap.append(gut);
  stage.append(wrap, side);
  scroll.append(stage);
  if (!embed) { root.append(head, body); document.body.append(root); }   // embedded, the host places the page and the panel

  /* the keys belong to the document while it is open */
  const onKey = e => {
    e.stopPropagation();
    if (e.key === 'Escape') { if (menu) closeMenu(); return; }
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === 'Tab' && page.contains(e.target) && mode !== 'viewing') { if (shiftLevel(e.shiftKey ? -1 : 1)) e.preventDefault(); return; }
    if (mod && e.key === 'Enter' && page.contains(e.target) && mode !== 'viewing') { e.preventDefault(); insertBreak('page'); return; }
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
    else if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
  };
  root.addEventListener('keydown', onKey);
  if (embed) col.addEventListener('keydown', onKey);
  const onSel = () => {
    if (!selRect() && !askBox.contains(document.activeElement)) hideStrip();
    const s = getSelection();
    if (s.rangeCount && page.contains(s.anchorNode)) { saved = s.getRangeAt(0).cloneRange(); syncTools(); }
  };
  const onDown = e => { if (!askBox.hidden && !askBox.contains(e.target)) closeAsk(); if (menu && !menu.node.contains(e.target) && !menu.anchor.contains(e.target)) closeMenu(); };
  document.addEventListener('selectionchange', onSel);
  document.addEventListener('pointerdown', onDown, true);
  const ro = new ResizeObserver(() => { if (embed && !manual) fit(); else layoutCards(); });
  ro.observe(scroll);

  const redlined = {};
  /* the heading paragraph of a clause, by its words, with or without the number in front */
  const sectionOf = head => {
    const want = String(head || '').trim().toLowerCase().replace(/^\s*\d+(\.\d+)*\.?\s+/, '');
    return [...page.querySelectorAll('[data-h2]')].find(p => p.dataset.h2.replace(/^\s*\d+(\.\d+)*\.?\s+/, '') === want) || null;
  };
  const api = {
    touch: () => soon(),
    root, page, scroll: body, head: root, rail, modeBtn, openExport: () => edExportDialog({ page, title: doc.title }), syncRail: () => syncRail(),
    /* the add-in beside the page, listed under the three dots */
    /* an add-in is a pane of its own beside the page, with its own icon on the rail */
    addin(cfg) {
      (refs.addins ||= []).push(cfg);
      refs.addin = { set: () => refs.addins.forEach(c => c.set(false)) };      // closes them all
      const b = ptab(cfg.name === 'Playbooks' ? 'Playbook' : cfg.name, () => {
        setDock(false); refs.addins.forEach(c => { if (c !== cfg) c.set(false); });
        cfg.set(true); syncRail(); fit();
      });
      if (cfg.el) {
        const holder = h('div', 'ed-pwrap ' + (cfg.holderClass || '')); holder.append(cfg.el); pbody.append(holder); cfg.holder = holder;
      }
      cfg.btn = b; ptabs.insertBefore(b, chRail);
      if (refs.addins.length === 1) { setDock(false); cfg.set(true); }
      syncRail(); fit();
    },
    close() {
      document.removeEventListener('selectionchange', onSel);
      document.removeEventListener('pointerdown', onDown, true);
      ro.disconnect(); clearTimeout(raf); strip.remove(); askBox.remove();
      root.remove(); if (!embed) ED = null;
      if (!embed && location.hash === '#editor') history.replaceState(null, '', location.pathname + location.search + '#' + ((typeof state !== 'undefined' && state.view) || 'home'));
    },
    html: () => page.innerHTML,
    /* the panel changed the document: put the new reading in */
    reload(d) {
      page.innerHTML = d.html;
      for (const k of Object.keys(meta)) delete meta[k];
      Object.assign(meta, d.changes || {});
      for (const k of Object.keys(comments)) delete comments[k];
      hist.u.length = hist.r.length = 0; idx = 0; soon();
    },
    goTo(head) {
      const hit = sectionOf(head);
      if (!hit) return;
      hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
      hit.classList.add('is-lit'); setTimeout(() => hit.classList.remove('is-lit'), 1400);
    },
    /* a clause's wording, changed as a tracked change by Clavia: the old words struck, the new ones in.
       A clause the document lacks goes in as a new paragraph. Returns an id the change can be undone by. */
    redline(head, text, by = 'Clavia') {
      if (mode === 'viewing') return null;
      snap();
      const id = 'a' + (++uid); meta[id] = { by, at: Date.now() };
      const sec = sectionOf(head);
      let target = sec && sec.nextElementSibling;
      while (target && !target.dataset.h2 && !target.matches('p')) target = target.nextElementSibling;
      if (target && target.dataset.h2) target = null;
      const mk = (tag, t) => { const el = h(tag, 'ed-ins'); el.dataset.c = id; el.dataset.a = 'clavia'; el.textContent = t; return el; };
      if (target && !target.querySelector('ins,del')) {
        redlined[id] = target.innerHTML;
        const d = h('del', 'ed-del'); d.dataset.c = id; d.dataset.a = 'clavia';
        while (target.firstChild) d.append(target.firstChild);
        target.append(d, mk('ins', text));
        target.dataset.rl = id;
      } else {
        const p = h('p'); p.append(mk('ins', text)); p.dataset.rl = id; redlined[id] = null;
        const f = page.querySelector('.ed-hf.ed-ftr'); f ? f.before(p) : page.append(p);
        target = p;
      }
      target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      soon(); return id;
    },
    /* start a comment on a clause's wording */
    comment(head) {
      const sec = sectionOf(head); let p = sec && sec.nextElementSibling;
      while (p && !p.dataset.h2 && !p.matches('p')) p = p.nextElementSibling;
      if (!p || p.dataset.h2) return;
      const r = document.createRange(); r.selectNodeContents(p); saved = r; startComment();
    },
    undoRedline(id) {
      const p = page.querySelector(`[data-rl="${id}"]`); if (!p) return false;
      snap();
      if (redlined[id] == null) p.remove(); else { p.innerHTML = redlined[id]; delete p.dataset.rl; }
      delete redlined[id]; delete meta[id]; soon(); return true;
    },
    /* what is selected, and the clause it sits in */
    selection() {
      const r = saved && !saved.collapsed ? saved : null;
      const t = r ? r.toString().replace(/\s+/g, ' ').trim() : '';
      return t ? { text: t, clause: headingAbove(r.startContainer) } : null;
    },
    changes: () => ids().map(id => ({ id, ...meta[id], summary: summaryOf(id) })),
  };
  if (!embed) ED = api;
  setMode(mode);
  showTab('home');
  fit();
  setTimeout(() => { if (!anyOpen()) setChanges(true); else syncRail(); }, 0);
  soon();
  return api;
}

/* the redline document is the editor: the artifact's page is this, with the playbook
   panel (addin.js) beside it */
function edEmbed(a) {
  return { api: edOpen({ ...edFromRdoc(a), host: true, agreement: a.template || a.agreement,
    ask: typeof sendComment === 'function' ? (text, where) => sendComment(a, where, text) : null }) };
}
