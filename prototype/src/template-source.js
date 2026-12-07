/* ------------------------------------------------------------------
   template-source.js — drafting from one of our templates with the
   values in whatever somebody attached: an order form, a term sheet,
   a signed agreement, meeting notes, a Word file off their laptop.

   Two questions, kept apart: which template (named, part-named or
   tagged), and where the values come from (anything attached that is
   not itself called a template). Reading is by rules: labelled lines
   first, then the usual contract sentences. What cannot be read is
   said and asked for, never filled with something else's values.
------------------------------------------------------------------ */

/* the ways people refer to a template without giving its whole name */
const TP_ALIAS = [
  [/\bone[- ]way\b|\bunilateral\b/i, ['one-way-nda']],
  [/\bmutual\s+(?:nda|non-?disclosure)/i, ['mutual-nda']],
  [/\bnda\b|non-?disclosure/i, ['mutual-nda', 'one-way-nda']],
  [/\bshort[- ]form\b|\bmaster services agreement\b/i, ['msa-short']],
  [/\bmaster subscription agreement\b|\benterprise (?:msa|agreement)\b/i, ['msa-enterprise']],
  [/\bmsa\b|\bmaster agreement\b/i, ['msa-short', 'msa-enterprise']],
  [/\bdpa\b|data processing (?:addendum|agreement)/i, ['dpa']],
  [/\border form\b/i, ['order-form']],
  [/non-?renewal/i, ['non-renewal']],
  [/\breseller\b/i, ['reseller']],
];

/* words that point at the attachment rather than at one of our templates */
function tpWithoutSource(prompt, files) {
  let n = String(prompt || '');
  for (const f of files) n = n.split(f).join(' ').split(f.replace(/\.\w+$/, '')).join(' ');
  const stop = '(?=\\s*(?:$|[.,;?!]|\\b(?:into|in|to|as|for|and|with|using|on|from)\\b))';
  const cut = (m) => /template|precedent/i.test(m) ? m : ' ';
  return n
    .replace(new RegExp('\\b(?:the|this|that|my|an?)?\\s*(?:attached|enclosed|uploaded)\\s+[\\w’\'-]+(?:\\s+[\\w’\'-]+){0,3}?' + stop, 'gi'), cut)
    .replace(new RegExp('\\b(?:from|using|in|of|off)\\s+(?:this|that|my)\\s+[\\w’\'-]+(?:\\s+[\\w’\'-]+){0,3}?' + stop, 'gi'), cut);
}

/* which template the ask means: { tpl } when it is clear, { choices } when a
   part-name fits more than one, {} when none is mentioned */
function tpMention(prompt, pills, files = []) {
  const all = tpTemplates();
  const tagged = (pills || []).find(p => p.kind === 'source' && all.some(t => t.name.toLowerCase() === String(p.label).toLowerCase()));
  if (tagged) return { tpl: all.find(t => t.name.toLowerCase() === String(tagged.label).toLowerCase()) };
  const n = tpWithoutSource(prompt, files).toLowerCase();
  const full = all.filter(t => n.includes(t.name.toLowerCase())).sort((a, b) => b.name.length - a.name.length)[0];
  if (full) return { tpl: full };
  for (const [re, ids] of TP_ALIAS) {
    if (!re.test(n)) continue;
    const hit = ids.map(id => all.find(t => t.id === id)).filter(Boolean);
    if (hit.length === 1) return { tpl: hit[0] };
    if (hit.length) return { choices: hit };
  }
  /* a template somebody made: its name before any dash */
  const own = all.filter(t => { const s = t.name.split(/\s+[—–-]\s+/)[0].toLowerCase(); return s.length > 4 && n.includes(s); });
  return own.length === 1 ? { tpl: own[0] } : own.length ? { choices: own } : {};
}

const TP_VALUE_WORDS = /\b(values?|details?|information|info|data|figures|numbers|particulars|fill|populate)\b/i;
const TP_OTHER_THING = /\b(draft|write|prepare|generate|create)\s+(me\s+)?(a|an|the)?\s*(\w+\s+)?(summary|memo|email|e-mail|reply|response|note|deck|presentation|list|comparison|report)\b/i;
/* the attachment is the template only when somebody calls it one */
const tpAttachedIsTemplate = (prompt, file) =>
  /\b(attached|enclosed|uploaded|this)\s+(\w+\s+){0,2}(template|precedent)\b/i.test(prompt)
  || /\b(template|precedent)\s+(on|in|from|posted|attached)\b[^.]{0,30}(sharepoint|email|mail|#|teams|slack|drive)/i.test(prompt)
  || (/template|precedent/i.test(file) && !TP_VALUE_WORDS.test(prompt));

/* the drafting ask that carries a source document. null: not ours to decide */
function tpSourceAsk(prompt, pills) {
  const n = String(prompt || ''), ps = pills || [];
  const files = ps.filter(p => p.kind === 'file').map(p => String(p.label));
  const first = tpAttached(ps);
  if (first && !files.includes(first)) files.unshift(first);
  if (/\b(mark ?up|marked up|redline|redlined|compare|translat\w*|summari[sz]e)\b/i.test(n) || TP_OTHER_THING.test(n)) return null;
  const m = tpMention(n, ps, files);
  const aboutTemplate = !!(m.tpl || m.choices) || TP_MAKE.test(n);
  const verb = TP_DRAFT.test(n)
    || (/\b(fill|populate|complete)\b/i.test(n) && (aboutTemplate || files.length))
    || (/\b(use|make|create|do|need)\b/i.test(n) && aboutTemplate && files.length && TP_VALUE_WORDS.test(n));
  if (!verb || !files.length) return null;
  /* making a new reusable template is a different job, unless they talk of values to put in */
  if (TP_MAKE_ASK.test(n) && !TP_VALUE_WORDS.test(n)) return null;
  if (!aboutTemplate && !TP_VALUE_WORDS.test(n) && !/\b(agreement|contract)\b/i.test(n)) return null;
  const asTpl = files.find(f => tpAttachedIsTemplate(n, f));
  if (asTpl) {
    const rest = files.filter(f => f !== asTpl);
    return { draft: true, tpl: m.tpl && ps.some(p => p.kind === 'source') ? m.tpl : null, tplFile: asTpl, valFile: rest[0], valFiles: rest, prompt: n, pills: ps };
  }
  return { draft: true, tpl: m.tpl || null, choices: m.choices || null, valFile: files[0], valFiles: files, prompt: n, pills: ps };
}

/* ── reading the attachment ──────────────────────────────────── */
const TP_SAMPLE_DOCS = {
  'Birch Labs — meeting notes.docx': `Notes from the call with Birch Labs, Inc.
Customer: Birch Labs, Inc.
Registered office: 88 Kendall Square, Cambridge, MA 02142, USA
Start date: 12 January 2027
Purpose: assessing a joint research pilot
Confidentiality: three years
Governing law: Delaware
Number of users: 40
Annual fee: probably around £60,000, to be confirmed
Next step: send paper this week`,
};

async function tpDocxText(file) {
  const buf = new Uint8Array(await file.arrayBuffer()), dv = new DataView(buf.buffer);
  let end = -1; for (let i = buf.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { end = i; break; }
  if (end < 0) return null;
  let p = dv.getUint32(end + 16, true);
  for (let k = 0; k < dv.getUint16(end + 10, true); k++) {
    const meth = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), off = dv.getUint32(p + 42, true);
    const name = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + nl));
    p += 46 + nl + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true);
    if (name !== 'word/document.xml') continue;
    const at = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true), raw = buf.subarray(at, at + size);
    const xml = meth === 0 ? new TextDecoder().decode(raw) : await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
    const body = new DOMParser().parseFromString(xml, 'application/xml').getElementsByTagNameNS(W, 'body')[0];
    if (!body) return null;
    const text = el => [...el.getElementsByTagNameNS(W, 't')].map(t => t.textContent).join('');
    const out = [];
    for (const el of body.children) {
      if (el.localName === 'p') out.push(text(el));
      else if (el.localName === 'tbl') for (const tr of el.getElementsByTagNameNS(W, 'tr')) {
        const cells = [...tr.getElementsByTagNameNS(W, 'tc')].map(text).map(x => x.trim());
        out.push(cells.length === 2 ? `${cells[0].replace(/:$/, '')}: ${cells[1]}` : cells.join(' · '));
      }
    }
    return out.join('\n');
  }
  return null;
}

const tpBlocksText = bs => (bs || []).map(b => String(b.v ?? b.p ?? b.h ?? '').replace(/<del\b[^>]*>.*?<\/del>/g, '').replace(/<[^>]+>/g, '')).join('\n');

/* the words of an attached document, or null when this prototype cannot open it */
async function tpDocText(name) {
  const local = window.ATT_FILES && window.ATT_FILES.get(name);
  if (local) {
    try {
      if (/\.(docx|dotx)$/i.test(name)) return await tpDocxText(local);
      if (/\.(txt|md|csv|eml)$/i.test(name)) {
        const t = await local.text();
        return /\.csv$/i.test(name) ? t.replace(/^"?([^",\n]+)"?,"?(.*?)"?\r?$/gm, '$1: $2') : t;
      }
    } catch (e) { console.warn('read', name, e); }
    return null;
  }
  if (TP_SAMPLE_DOCS[name]) return TP_SAMPLE_DOCS[name];
  if (/trellis/i.test(name) && /order form/i.test(name) && typeof MX_LONG_DOCS !== 'undefined') return MX_LONG_DOCS['RQ-1042'];
  const art = typeof ARTIFACTS !== 'undefined' && Object.values(ARTIFACTS).find(a => a && a.name === name && a.versions);
  if (art) return tpBlocksText(art.versions[art.versions.length - 1].blocks);
  try {
    for (const r of mxData().requests || []) for (const d of r.documents || []) {
      const v = [...(d.versions || [])].reverse().find(x => x.file === name);
      if (v || d.title === name) return tpBlocksText((v || d.versions[d.versions.length - 1]).blocks);
    }
  } catch { /* no requests loaded */ }
  return null;
}

/* ── finding each field's value ──────────────────────────────── */
const TP_DATE = '(?:\\d{1,2}\\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\\s+\\d{4}|(?:January|February|March|April|May|June|July|August|September|October|November|December)\\s+\\d{1,2},?\\s+\\d{4}|\\d{4}-\\d{2}-\\d{2}|\\d{1,2}/\\d{1,2}/\\d{4})';
const TP_NUM = '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve|eighteen|twenty-four|twenty|thirty-six|thirty|forty-five|sixty|ninety)';
const TP_SPAN = TP_NUM + '(?:\\s*\\(\\d+\\))?[\\s-]+(?:months?|years?)';
const TP_MONEY = '(?:[£$€₹]|GBP |USD |EUR |INR )\\s?\\d[\\d,]*(?:\\.\\d+)?(?:\\s?(?:million|k|m)\\b)?';
const re = (s, f = 'i') => new RegExp(s, f);

/* label: what the document might call it. shape: the part of that line that is the value.
   prose: the usual sentences that carry it when nothing is labelled */
const TP_READ = {
  effective_date: { label: /^(start|start date|effective date|commencement( date)?)$/i, shape: re(TP_DATE), prose: [re('(?:effective date|commenc\\w+|starts?)\\b[^.\\n]{0,30}?(' + TP_DATE + ')'), re('(?:is made|entered into|dated)(?: as of| on)?\\s+(' + TP_DATE + ')')] },
  start_date: 'effective_date',
  agreement_date: { label: /^(date of (the )?(main |master )?agreement|agreement date)$/i, shape: re(TP_DATE), prose: [re('Agreement[^.\\n]{0,40}?dated\\s+(' + TP_DATE + ')')] },
  term: { label: /^((initial )?(subscription )?term|duration|contract length)$/i, shape: re(TP_SPAN), prose: [re('(?:term of|continues for|for a period of|initial term of)\\s+(' + TP_SPAN + ')')] },
  initial_term: 'term',
  term_years: { label: /^(confidentiality( period)?|survival( period)?)$/i, shape: re(TP_SPAN), prose: [re('confiden[^.\\n]{0,120}?(?:for|period of)\\s+(' + TP_SPAN + ')')] },
  seats: { label: /(number of )?(named )?(users|seats|licen[cs]es)$/i, shape: /\d[\d,]*/, prose: [/(\d[\d,]*)\s+(?:named\s+)?(?:users|seats|licen[cs]es)\b/i] },
  annual_fee: { label: /^(annual( subscription| contract)? (fee|value|price)|contract value|subscription fee)$/i, shape: re(TP_MONEY), prose: [re('(' + TP_MONEY + ')[^.\\n]{0,25}?(?:a year|per year|per annum|annually)'), re('annual[^.\\n]{0,40}?fee[^.\\n]{0,20}?(' + TP_MONEY + ')')] },
  payment_days: { label: /^payment (terms|days|period)$/i, shape: /\d+/, prose: [/(?:payable|due|paid|pay\w*)\b[^.\n]{0,40}?within\s+(?:[a-z-]+\s+\()?(\d+)\)?\s+days/i] },
  cap_months: { label: /^(liability )?cap$/i, shape: re(TP_NUM), prose: [re('liabilit[^.\\n]{0,220}?(' + TP_NUM + ')(?:\\s*\\(\\d+\\))?\\s+months')] },
  governing_law: { label: /^(governing law|law|jurisdiction)$/i, prose: [/governed by(?: and construed in accordance with)?\s+(?:the\s+)?laws?\s+of\s+(?:the\s+)?([A-Z][\w ]+?)(?=[,.;\n]|$)/] },
  purpose: { label: /^(purpose|reason|use case)$/i, prose: [/for the purposes? of\s+((?:evaluating|exploring|assessing|discussing|considering|testing)[^.;\n]+)/i] },
  territory: { label: /^territory$/i, prose: [/["“]Territory["”]\s+means\s+([^;.\n]+)/i] },
  discount: { label: /discount/i, shape: /\d+(?:\.\d+)?\s?%/, prose: [/discount[^.\n]{0,40}?(\d+(?:\.\d+)?\s?%)/i] },
  hosting_region: { label: /^(hosting|data) (region|location)$/i, shape: /^[^.]+/ },
  end_date: { label: /^(end date|expiry( date)?|last day( of term)?)$/i, shape: re(TP_DATE), prose: [re('(?:expires?|ends?)\\s+on\\s+(' + TP_DATE + ')')] },
  agreement_name: { label: /^agreement( name)?$/i, prose: [re('((?:Master [A-Z]\\w+ Agreement|[A-Z]\\w+ Agreement)[^.\\n]{0,30}?dated ' + TP_DATE + ')', '')] },
  notice_clause: { label: /^notice clause$/i, prose: [/notice of non-renewal[^.\n]{0,160}?(clause\s+\d+(?:\.\d+)*)/i] },
  signatory: { label: /^our signatory$/i },
};
const TP_PARTY_LABEL = /^(customer|client|counterparty|buyer|reseller|supplier|vendor|recipient|company( name)?|other party|party b)$/i;
const TP_ADDRESS_LABEL = /^((customer|client|their|supplier|vendor|counterparty)('s)? )?(registered )?(office|address)$/i;

function tpExtract(text, tpl) {
  const flat = String(text).replace(/[ \t]+/g, ' ');
  const lines = flat.split(/\n+/).map(l => l.replace(/^[#>\s•*-]+/, '').replace(/^\d+(\.\d+)*[.)]?\s+/, '').trim()).filter(Boolean);
  const rows = [];
  for (const l of lines) { const m = /^([A-Z][A-Za-z ’'()/-]{1,48}?)\s*:\s+(\S.{0,220})$/.exec(l); if (m) rows.push({ label: m[1].trim(), value: m[2].trim(), line: l, used: false }); }
  const clip = s => s.length > 150 ? s.slice(0, 148) + '…' : s;
  const around = i => { const a = Math.max(flat.lastIndexOf('\n', i), flat.lastIndexOf('. ', i)) + 1; const e = flat.slice(i).search(/\.\s|\n/); return clip(flat.slice(a, e < 0 ? flat.length : i + e + 1).trim()); };
  const tidy = v => String(v).replace(/\s*\(\d+\)/, '').replace(/[\s.;,]+$/, '');

  /* the other side: a labelled line, else the first company named that is not us */
  const names = [...flat.matchAll(/\b([A-Z][\w&'.-]*(?: (?:[A-Z][\w&'.-]*|&|of))*?,? (?:Ltd|Limited|LLC|Inc\.|plc|PLC|GmbH|LLP|Corporation))(?![A-Za-z])/g)];
  const us = /^lumen\b/i;
  const party = rows.find(r => TP_PARTY_LABEL.test(r.label));
  const other = names.find(m => !us.test(m[1]));
  const cp = party ? { v: tidy(party.value.split(/\s*\(/)[0]).replace(/\b(Ltd|Inc)$/, party.value.includes('Inc.') ? '$&.' : '$&'), quote: party.line, label: party.label, row: party }
    : other ? { v: other[1], quote: around(other.index), label: 'Party named' } : null;
  const afterCp = cp ? flat.slice(Math.max(0, flat.indexOf(cp.v))) : '';

  const pairs = [], got = new Set();
  const put = (f, v, quote, label, sure = .9, row) => {
    if (!v || got.has(f.key)) return; got.add(f.key); if (row) row.used = true;
    pairs.push({ label, value: v, quote, f, sure });
  };
  for (const f of tpl.fields || []) {
    const key = f.key;
    if (key === 'counterparty') { if (cp) put(f, cp.v, cp.quote, cp.label, .95, cp.row); continue; }
    if (/^(counterparty|customer)_address$/.test(key)) {
      const r = rows.find(x => TP_ADDRESS_LABEL.test(x.label));
      if (r) { put(f, tidy(r.value), r.line, r.label, .95, r); continue; }
      const m = /(?:registered|principal) office (?:is )?(?:at )?([^("\n]+?)(?=\s*\(|\.\s|\.$|,? (?:and|\()|\n|$)/i.exec(afterCp);
      if (m && m.index < 260) put(f, tidy(m[1]), around(flat.indexOf(m[0])), 'Registered office', .8);
      continue;
    }
    if (key === 'customer_entity') {
      const m = /,\s+(an? [^,("]*?(?:company|corporation|partnership)[^,("]*?(?:registered|incorporated|organised) (?:in|under)[^,("]*?)(?=\s+(?:under number|whose)|[,(])/i.exec(afterCp);
      if (m && m.index < 120) put(f, tidy(m[1]), around(flat.indexOf(m[0])), 'Described as', .8);
      continue;
    }
    let spec = TP_READ[key]; if (typeof spec === 'string') spec = TP_READ[spec];
    const same = rows.find(r => r.label.toLowerCase() === f.label.toLowerCase());
    const r = same || (spec && rows.find(x => spec.label.test(x.label)));
    if (r) {
      const m = spec?.shape ? spec.shape.exec(r.value) : null;
      if (!spec?.shape || m) { put(f, tidy(m ? m[0] : r.value), clip(r.line), r.label, .95, r); continue; }
    }
    for (const p of spec?.prose || []) { const m = p.exec(flat); if (m) { put(f, tidy(m[1]), around(m.index + m[0].indexOf(m[1])), f.label, .75); break; } }
  }
  /* a hedge in the sentence makes it a proposal */
  for (const p of pairs) p.hedged = /\b(about|around|roughly|i think|probably|should be|maybe|to be confirmed|tbc|approximately)\b/i.test(p.quote || '');
  const stray = rows.filter(r => !r.used).slice(0, 5).map(r => ({ label: r.label, value: clip(r.value), quote: r.line, f: null, sure: 0 }));
  return { pairs, stray };
}

/* every attached source, read in order: the first to answer a field wins */
async function tpReadSources(files, tpl) {
  const pairs = [], stray = [], unread = [], read = [];
  for (const file of files) {
    /* the prepared ones, unless it is a real file of that name; the sheet also arrives on an email */
    const known = !window.ATT_FILES?.has(file) && (TP_EMAILS[file] || TP_VALUE_FILES[file]
      || (/northwind.*deal sheet/i.test(file) ? TP_VALUE_FILES['Northwind — deal sheet.xlsx'] : null));
    let got;
    if (known) {
      const r = tpPairValues(tpl, known); got = { pairs: r.pairs.filter(p => p.f), stray: r.pairs.filter(p => !p.f) };
      for (const p of got.pairs) if (p.quote && /\b(about|around|roughly|i think|probably|should be|maybe|ish)\b/i.test(p.quote)) p.hedged = true;
    } else {
      const text = await tpDocText(file);
      if (!text || !text.trim()) { unread.push(file); continue; }
      got = tpExtract(text, tpl);
    }
    read.push(file);
    for (const p of got.pairs) if (!pairs.some(x => x.f.key === p.f.key)) pairs.push({ ...p, file });
    stray.push(...got.stray.map(p => ({ ...p, file })));
  }
  return { pairs, stray: stray.slice(0, 6), unread, read };
}

/* which template, when a source is attached and none is clearly meant:
   ours, ordered by how much of each the document can answer */
async function tpWhichFor(ask) {
  const pool = ask.choices || tpTemplates().filter(t => t.status === 'live');
  const scored = await Promise.all(pool.map(async t => ({ t, n: (await tpReadSources(ask.valFiles, t)).pairs.length })));
  scored.sort((a, b) => b.n / (b.t.fields.length || 1) - a.n / (a.t.fields.length || 1) || b.n - a.n);
  const top = scored.slice(0, 5);
  rdPick({
    title: ask.choices ? 'Which of these templates do you mean?' : 'Which of our templates should this fill?',
    body: `I will take the values from ${ask.valFiles.join(' and ')}.`,
    options: top.map(x => ({ label: x.t.name, note: `the attachment answers ${x.n} of ${x.t.fields.length} fields${x.t.status === 'live' ? '' : ' · not yet approved'}` })),
    note: (i) => `Drafting from ${top[i].t.name}.`,
    onPick: (i) => tpGo(ask, top[i].t),
  });
}
