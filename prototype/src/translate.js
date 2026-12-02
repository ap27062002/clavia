/* ══════════════════ TRANSLATING OUR OWN PAPER ══════════════════
   "Translate the NDA template into German."

   Three ways it arrives, and the journey is the same after the first
   step: the template is one of ours and named, it is attached as a
   file, or it is not said at all and has to be asked for.

   What makes this a legal journey rather than a language one is what
   must NOT be translated. A defined term is a defined term because
   the document says so — translate “Confidential Information” in the
   body and leave the definition in English and the contract now has
   two terms, one of them undefined. The same is true of the parties'
   names, the governing law, and anything already standing in for a
   value that gets filled per deal.

   So the reading is: here is what I will translate, here is what
   stays as written and why. And the thing it produces says plainly
   that a translation is not a legal equivalent — the German text of
   an English-law agreement has no standing nobody gave it, and a
   lawyer in that jurisdiction has to read it before it goes out.
------------------------------------------------------------------ */

const TL_WORDS = /\b(translat(e|es|ed|ing|ion|ions)|in (german|french|spanish|dutch|italian|portuguese)|auf deutsch|en fran\u00e7ais)\b/i;

const TL_LANGS = [
  { id: 'de', name: 'German', native: 'Deutsch', re: /\bgerman|deutsch\b/i },
  { id: 'fr', name: 'French', native: 'Français', re: /\bfrench|français\b/i },
  { id: 'es', name: 'Spanish', native: 'Español', re: /\bspanish|español\b/i },
  { id: 'nl', name: 'Dutch', native: 'Nederlands', re: /\bdutch|nederlands\b/i },
];

/* the clauses this prototype actually holds in another language.
   Everything else is reported as not translated rather than guessed:
   a plausible-looking clause in a language the reader cannot check
   is the worst thing this screen could produce. */
const TL_SEED = {
  'mutual-nda': {
    de: {
      title: 'Gegenseitige Geheimhaltungsvereinbarung',
      heads: { 'Purpose': 'Zweck', 'Confidential Information': 'Vertrauliche Informationen',
        'Obligations': 'Pflichten', 'Term': 'Laufzeit', 'Return or Destruction': 'Rückgabe oder Vernichtung',
        'No Licence': 'Keine Lizenz', 'Governing Law': 'Anwendbares Recht' },
      p: {
        0: 'Diese gegenseitige Geheimhaltungsvereinbarung wird am {{effective_date}} zwischen uns und {{counterparty}}, {{counterparty_address}}, geschlossen (jeweils eine „Partei“).',
        1: 'Die Parteien beabsichtigen, einander vertrauliche Informationen zum Zweck von {{purpose}} (der „Zweck“) zu überlassen, und verpflichten sich, diese nach Maßgabe der nachstehenden Bestimmungen zu schützen.',
        2: 'Confidential Information bezeichnet sämtliche Informationen, die eine Partei der anderen in beliebiger Form offenlegt und die als vertraulich gekennzeichnet sind oder die eine verständige Person als vertraulich auffassen würde.',
        3: 'Hiervon ausgenommen sind Informationen, die öffentlich bekannt sind, dem Empfänger bereits bekannt waren, unabhängig entwickelt wurden oder rechtmäßig und ohne Beschränkung von einem Dritten erlangt wurden.',
        4: 'Jede Partei verwendet die Confidential Information der anderen ausschließlich für den Zweck und legt sie nur solchen Mitarbeitern und Beratern offen, die sie kennen müssen und die mindestens ebenso strengen Pflichten unterliegen.',
      },
    },
    fr: {
      title: 'Accord de confidentialité mutuel',
      heads: { 'Purpose': 'Objet', 'Confidential Information': 'Informations confidentielles',
        'Obligations': 'Obligations', 'Term': 'Durée', 'Return or Destruction': 'Restitution ou destruction',
        'No Licence': 'Absence de licence', 'Governing Law': 'Droit applicable' },
      p: {
        0: 'Le présent accord de confidentialité mutuel est conclu le {{effective_date}} entre nous et {{counterparty}}, dont le siège est situé {{counterparty_address}} (chacune une « partie »).',
        1: 'Les parties souhaitent se communiquer des informations confidentielles aux fins de {{purpose}} (l’« Objet ») et s’engagent à les protéger selon les stipulations ci-après.',
        2: 'Confidential Information désigne toute information divulguée par une partie à l’autre, sous quelque forme que ce soit, identifiée comme confidentielle ou qu’une personne raisonnable considérerait comme telle.',
        3: 'Sont exclues les informations publiques, déjà connues du destinataire, développées de manière indépendante ou reçues licitement d’un tiers sans restriction.',
        4: 'Chaque partie n’utilise les Confidential Information de l’autre que pour l’Objet et ne les divulgue qu’aux salariés et conseils qui doivent en connaître et qui sont tenus d’obligations au moins aussi protectrices.',
      },
    },
  },
};

/* what a legal translation leaves alone, and why */
const TL_KEEP = [
  { id: 'defined', label: 'Defined terms', eg: '“Confidential Information”, “Purpose”',
    why: 'A defined term is defined by this document. Translate it in the body and leave the '
      + 'definition in English and the contract has two terms, one of them undefined.' },
  { id: 'parties', label: 'Party names and addresses', eg: 'Lumen Analytics Ltd',
    why: 'A company is named on a register in one language. Translating the name names nobody.' },
  { id: 'law', label: 'Governing law and venue', eg: 'England and Wales',
    why: 'The law is the law of a place, and that place has one name. Translating it reads as '
      + 'choosing a different one.' },
  { id: 'fields', label: 'The blanks', eg: '{{effective_date}}',
    why: 'They are filled per deal, in whatever language the deal is done in.' },
];

function tlIsAsk(prompt, pills) {
  const n = String(prompt || '');
  if (!TL_WORDS.test(n)) return null;
  /* a redline that happens to mention a language is not this */
  if (typeof RD_WORDS !== 'undefined' && RD_WORDS.test(n) && !/translate|translation/i.test(n)) return null;
  const lang = TL_LANGS.find(l => l.re.test(n)) || null;
  const tpl = typeof tpNamed === 'function' ? tpNamed(n, pills) : null;
  const file = typeof tpAttached === 'function' ? tpAttached(pills) : null;
  return { prompt: n, pills: pills || [], lang, tpl, file };
}

function tlTurn(ask) {
  /* ── which template ── */
  if (!ask.tpl && ask.file) {
    const tpl = typeof tpReadFile === 'function' ? tpReadFile(ask.file) : null;
    if (tpl) return tlLang({ ...ask, tpl });
  }
  if (!ask.tpl) {
    const live = (typeof tpTemplates === 'function' ? tpTemplates() : [])
      .filter(t => t.status === 'live').slice(0, 4);
    if (!live.length) return;
    return rdPick({
      title: 'Which template should I translate?',
      body: 'The translation is of one document, and which one decides every term in it.',
      options: live.map(t => ({ label: t.name,
        note: `${t.description || t.kind} · ${(t.body || []).length} passages` })),
      note: (i) => `Translating ${live[i].name}.`,
      onPick: (i) => tlLang({ ...ask, tpl: live[i] }),
    });
  }
  return tlLang(ask);
}

/* ── which language ── */
function tlLang(ask) {
  if (ask.lang) return tlKeep(ask);
  rdPick({
    title: 'Into which language?',
    body: 'Whoever reads it reads it in one language. It changes nothing else about the '
      + 'document — the law it is under and the terms it defines stay where they are.',
    options: TL_LANGS.map(l => ({ label: l.name, note: l.native })),
    note: (i) => `Translating into ${TL_LANGS[i].name}.`,
    onPick: (i) => tlKeep({ ...ask, lang: TL_LANGS[i] }),
  });
}

/* ── what stays as written ── */
function tlKeep(ask) {
  const tpl = ask.tpl;
  rdSteps([
    { source: 'internal', query: `Read ${tpl.name}`,
      count: `${(tpl.body || []).length} passages` },
    { source: 'think',
      query: 'Worked out what a translation must leave alone — the terms this document '
        + 'defines, the names on the register, the law it is under',
      count: `${TL_KEEP.length} kinds` },
  ], (m) => {
    m.text = '';
    renderBot(m); paintThread();
    const rows = TL_KEEP.map(k => ({
      k, on: true, need: false,
      left: { text: k.label, hover: () => h('div', {},
        h('p', { class: 'rd-hov-t' }, k.label),
        h('p', { class: 'rd-hov-x' }, k.eg),
        h('p', { class: 'rd-hov-c' }, k.why)) },
      right: { text: 'Kept as written' },
      reason: k.why,
    }));
    adCard({
      title: `What stays in English`,
      head: ['In the template', 'In the translation'],
      one: 'thing', many: 'things', apply: 'Keep', done: 'kept',
      rows,
      /* nothing here is a guess, so it is said rather than asked —
         the rule is the same for every legal translation */
      quiet: () => 'Everything is translated except the terms this document defines, the '
        + 'parties’ names, the governing law and the blanks — those stay in English, '
        + 'because translating them changes what they refer to.',
      onApply: (rs) => tlDraft(ask, new Set(rs.filter(r => r.on).map(r => r.k.id))),
    });
  });
}

/* ── and the document ── */
function tlDraft(ask, keep) {
  const tpl = ask.tpl, lang = ask.lang;
  const seedId = tpl.standInFor?.id || tpl.id;
  const seed = (TL_SEED[seedId] || {})[lang.id] || null;
  const body = tpl.body || [];
  let done = 0, left = 0;
  const rows = [];
  body.forEach((b, i) => {
    const src = b.h !== undefined ? b.h : b.p;
    let out = null;
    if (seed) {
      out = b.h !== undefined ? (seed.heads || {})[b.h] : (seed.p || {})[i];
    }
    if (out) done += 1; else left += 1;
    rows.push({ i, head: b.h !== undefined, src, out });
  });

  rdSteps([
    { source: 'skill', query: `Translated ${tpl.name} into ${lang.name}`,
      count: `${done} of ${body.length} passages` },
    { source: 'think',
      query: 'Left the defined terms, the names and the governing law as written',
      count: `${keep.size} kinds kept` },
  ], (m) => {
    const pts = [];
    pts.push(`**${lang.name} — ${tpl.name}**`);
    pts.push(`- ${done} of ${body.length} passages translated`
      + (left ? `, ${left} left in English because I have no translation for ${left === 1
        ? 'it' : 'them'} — they are marked in the document rather than guessed at` : ''));
    pts.push(`- Kept as written: ${TL_KEEP.filter(k => keep.has(k.id)).map(k => k.label.toLowerCase()).join(', ')}`);
    pts.push(`- A translation is not a legal equivalent. This one is for reading, not for `
      + `signing: before it goes out, a lawyer qualified in that language has to read it `
      + `against the English.`);
    m.text = pts.join('\n');
    m.artifact = tlDoc(tpl, lang, rows, keep);
    m.keepTpl = null;
    renderBot(m); paintThread();
    const art = ARTIFACTS[m.artifact];
    if (art && typeof openArtifact === 'function') setTimeout(() => openArtifact(art), 320);
  });
}

function tlDoc(tpl, lang, rows, keep) {
  const id = 'tl-' + (tpl.id || tpl.name) + '-' + lang.id;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const seed = (TL_SEED[tpl.standInFor?.id || tpl.id] || {})[lang.id];
  const blocks = [{ t: 'h1', v: esc(seed?.title || tpl.name) }];
  for (const r of rows) {
    const text = r.out || r.src;
    blocks.push({ t: r.head ? 'h2' : 'p',
      v: (r.out ? esc(text) : `<span class="tl-raw">${esc(text)}</span>`) });
  }
  ARTIFACTS[id] = {
    id, kind: 'tdoc', ext: 'docx',
    name: `${tpl.name} — ${lang.name}`,
    sub: `Translated from the English`,
    tpl: tpl.name, lang, rows, keep: [...keep],
    versions: [{ name: lang.name, when: 'Just now', by: 'Clavia', blocks }],
  };
  return id;
}

/* the translation on the page, the English beside it ─────────────
   Every claim a translation makes is about a sentence somebody else
   wrote, so the sentence it came from is one press away — and the
   passages it could not translate are listed as what they are. */
function renderTdoc(a) {
  const wrap = h('div', { class: 'jv ad' });
  const page = h('div', { class: 'doc-page' });
  const scroll = h('div', { class: 'doc-scroll ad-doc' }, page);
  const panel = h('div', { class: 'jv-panel ad-panel' });
  wrap.append(scroll, panel);

  const paintDoc = () => {
    page.replaceChildren(...a.versions[0].blocks.map(b => h(b.t === 'h1' ? 'h1' : b.t === 'h2' ? 'h2' : 'p', {
      class: b.t === 'h1' ? 'doc-h1' : b.t === 'h2' ? 'doc-h2' : 'doc-p',
      contenteditable: 'true', spellcheck: 'false',
      oninput: (e) => { b.v = e.currentTarget.innerHTML; }, html: b.v })));
  };
  const goTo = (text) => {
    const hit = [...page.querySelectorAll('.doc-h2, .doc-p')]
      .find(x => x.textContent.trim().slice(0, 40) === String(text || '').trim().slice(0, 40));
    if (!hit) return;
    hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
    hit.classList.add('is-lit');
    setTimeout(() => hit.classList.remove('is-lit'), 1400);
  };

  let q = '';
  const fold = adFold(wrap);
  const paint = () => {
    panel.replaceChildren();
    const head = h('div', { class: 'jv-phead' });
    head.append(h('div', { class: 'jv-phead-top' },
      h('span', { class: 'jv-pbswitch' }, h('span', { class: 'jv-t' }, a.lang.name)),
      h('span', { class: 'jv-grow' }),
      h('span', { class: 'vd-in' }, 'from the English'),
      fold));
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" '
      + 'stroke="currentColor" stroke-width="2" stroke-linecap="round">'
      + '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(h('input', { type: 'search', placeholder: 'Search', value: q,
      oninput: (e) => { q = e.currentTarget.value; paint(); } }));
    head.append(h('div', { class: 'jv-tools2' }, search));
    panel.append(head);

    const list = h('div', { class: 'jv-plist' });
    const hit = (s) => !q || String(s).toLowerCase().includes(q.toLowerCase());
    const one = (r) => {
      const it = h('div', { class: 'vd-dev' });
      it.append(h('p', { class: 'vd-sec' }, r.head ? 'Heading' : 'Passage ' + (r.i + 1)));
      it.append(h('p', { class: 'vd-head' }, r.out || r.src));
      it.append(h('p', { class: 'vd-body2' }, r.src));
      it.append(h('p', { class: 'vd-prov' }, r.out
        ? 'The English it was made from'
        : 'Left in English — I have no translation for this passage'));
      it.addEventListener('click', () => goTo(r.out || r.src));
      return it;
    };
    const did = a.rows.filter(r => r.out && hit(r.src + ' ' + r.out));
    const not = a.rows.filter(r => !r.out && hit(r.src));
    if (did.length) {
      list.append(h('div', { class: 'jv-group' }, 'Translated'));
      for (const r of did) list.append(one(r));
    }
    if (not.length) {
      list.append(h('div', { class: 'jv-group' }, 'Left in English'));
      for (const r of not) list.append(one(r));
    }
    list.append(h('div', { class: 'jv-group' }, 'Kept as written'));
    for (const k of TL_KEEP.filter(k => a.keep.includes(k.id))) {
      const it = h('div', { class: 'vd-dev' });
      it.append(h('p', { class: 'vd-head' }, k.label));
      it.append(h('p', { class: 'vd-body2' }, k.eg));
      it.append(h('p', { class: 'vd-prov' }, k.why));
      list.append(it);
    }
    panel.append(list);
  };

  paintDoc();
  paint();
  return { body: wrap, where: () => 'the translation' };
}
