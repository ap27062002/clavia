/* ══════════════════ THE ADD-IN, AS THE ARTIFACT ══════════════════
   The mental model this file changes.

   Before: the clause mapping was published as a surface of its own,
   opened beside the chat, approved there, and then thrown away — and
   the redline that followed was a plain document with chips in the
   margin. Two artifacts, and the first one was a form.

   A lawyer does not read a mapping. A lawyer reads the agreement with
   the panel open beside it — the add-in — and the panel is where the
   positions, the marks and the reasons live. So:

     · Anything that has to be ASKED about the mapping is asked in the
       chat, as a card with the pairings in it, because a question
       belongs where the answers get typed.

     · The first thing published is the DOCUMENT: marked up, every
       suggestion applied, with the playbook panel beside it. The
       rationale is in the panel, against the rung that produced it,
       and the mapping is the panel's second tab.

   One artifact, shaped like the thing it is pretending to be.
------------------------------------------------------------------ */

/* ── a reading, asked in the thread ──────────────────────────────
   Three readings happen before a redline, and all three used to be
   published as surfaces of their own: what each column of a
   spreadsheet is, what each sentence of a prose guide is, and which
   clause answers which position. They are the same shape of
   question \u2014 here is a list of things I have read, each read as
   something, tick what is right and change what is not \u2014 so they
   are the same card, said in the conversation where the answer gets
   typed.
------------------------------------------------------------------ */
/* ── why a row is a question, on the row ────────────────────────
   "not confident" is the fact and not the reason, and the reason is
   the thing that decides what to do about it: a clause matched on
   meaning is checked by reading the clause, two clauses on one
   position is answered by knowing which governs, a hedge in a
   sentence is answered by the deal. So the row carries a mark you
   can point at, and the reason is behind it.
------------------------------------------------------------------ */
const AD_INFO = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" '
  + 'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
  + '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6v.4"/></svg>';

function adWhyMark(reason) {
  if (!reason) return null;
  /* the artifact's own mark: an amber info glyph on the value, with the
     reason on the pointer. A hover card was a card too many — the
     reason is one sentence, and a sentence is what a tooltip is for. */
  return h('span', { class: 'mq-i', role: 'img', 'aria-label': reason,
    'data-tip': reason, 'data-tip-wide': '', html: AD_INFO });
}

function adCard(q) {
  if (typeof say !== 'function') return q.onApply(null);
  const rows = q.rows;
  /* ── a card is for a decision, not for a receipt ────────────
     Where every row was read confidently there is nothing on the
     card for anybody to do: the person presses the button, and
     the only thing the step added was the press. So when no row
     is marked as a question the reading is said in one line and
     the work goes on. The card appears when it is needed, which
     is what makes it worth reading when it does. */
  if (!rows.some(r => r.need && !r.dead) && q.quiet) {
    const m = { role: 'bot', steps: [], text: q.quiet(rows), thinking: false };
    thread.messages.push(m);
    if (typeof renderBot === 'function') renderBot(m);
    paintThread();
    return q.onApply(rows);
  }
  const el = h('div', { class: 'agb-q rd-card rd-mapq', role: 'group', 'aria-label': q.title });
  /* ── the title, then the list ────────────────────────────────
     Every card carried a paragraph explaining what ticking a box
     does. The list says that: a tick, a value, and what it is being
     read as. The paragraph was read once, skipped forever after,
     and pushed the thing being asked about below the fold. */
  el.append(h('div', { class: 'agb-q-top' }, h('b', {}, q.title)));
  /* ── the one line that says what the list is ──────────────
     Not the paragraph that explained what a tick does — the count of
     what was matched and the count of what still needs a field, which
     is the thing you would want to know before reading twenty rows. */
  if (q.body) el.append(h('p', { class: 'rd-card-b' }, q.body));

  const list = h('div', { class: 'mq-list' });
  const foot = h('button', { class: 'btn btn--primary', type: 'button' }, '');
  const count = () => {
    const k = rows.filter(r => r.on && !r.dead).length;
    foot.textContent = (q.apply || 'Apply') + ' ' + k + ' ' + (k === 1 ? q.one : q.many);
    /* nothing ticked is nothing to apply */
    foot.disabled = k === 0;
  };

  const side = (r, k) => {
    const v = r[k];
    if (!v.menu) {
      const sp = h('span', { class: k === 'left' ? 'mq-doc' : 'mq-rung' }, v.text);
      if (v.hover && typeof rdHover === 'function') rdHover(sp, v.hover);
      /* the reason a row is a question belongs on the row, whichever
         side of it holds the choice */
      if (k === 'left' && (r.reason || r.why)) sp.append(adWhyMark(r.reason || r.why));
      return sp;
    }
    const b = h('button', { class: 'mq-pick' + (v.empty ? ' is-empty' : ''), type: 'button',
      onclick: (e) => {
        e.stopPropagation();
        menu(b, v.menu().map(it => ({ ...it,
          run: () => { it.run(); r.need = false; r.on = true; paint(); count(); } })));
      } },
      h('span', { class: 'mq-pick-t' }, v.text),
      h('span', { class: 'caret', 'aria-hidden': 'true' }));
    if (v.hover && typeof rdHover === 'function') rdHover(b, v.hover);
    return k === 'left' ? h('span', { class: 'mq-doc' }, b,
        r.why ? h('span', { class: 'mq-why' }, r.why) : null)
      : h('span', { class: 'mq-rung mq-rung--pick' }, b);
  };

  const paint = () => {
    list.replaceChildren();
    const live = rows.filter(r => !r.dead);
    const lit = live.filter(r => r.on).length;
    list.append(h('div', { class: 'mq-row mq-head' },
      h('span', { class: 'mq-box' },
        h('button', { class: 'mq-tick' + (lit === live.length ? ' is-on' : lit ? ' is-some' : ''),
          type: 'button', 'aria-label': 'All of them',
          onclick: (e) => {
            e.stopPropagation();
            /* all of them means all the ones that have a field; a value
               with nowhere to go cannot be used, so selecting
               everything must not pretend otherwise */
            const to = lit !== live.length;
            live.forEach(r => { r.on = to && !r.right?.empty; });
            paint(); count();
          } })),
      h('span', { class: 'mq-doc' }, q.head[0]),
      h('span', { class: 'mq-rung' }, q.head[1])));

    /* the same two sections as the pairing card: what it read, then
       what it needs you for */
    const live2 = rows.filter(r => !r.dead);
    let askHead = false;
    for (const r of [...live2.filter(x => !x.need), ...live2.filter(x => x.need)]) {
      if (r.need && !askHead) {
        askHead = true;
        /* how many are waiting on you, and why they are: an absence is
           not an error, and the heading should not read like one */
        const nAsk = live2.filter(x => x.need).length;
        list.append(h('div', { class: 'mq-group mq-group--ask' },
          h('span', { class: 'mq-group-d' }, 'Mapping required'),
          h('em', { class: 'mq-group-n' }, String(nAsk))));
      }
      const tick = h('button', { class: 'mq-tick' + (r.on ? ' is-on' : '')
          + (r.need ? ' is-ask' : ''), type: 'button', 'aria-pressed': String(r.on),
        onclick: (e) => {
          e.stopPropagation();
          /* ── where it goes, before whether to use it ──────────
             Ticking a value the reading could not place would put
             it in the document with no field to land in. So the
             tick opens the field menu instead, and the value is
             taken only once it has somewhere to go. */
          if (!r.on && r.right?.empty) {
            const pick = row.querySelector('.mq-rung--pick .mq-pick');
            if (pick) return pick.click();
          }
          r.on = !r.on; r.need = false;
          paint(); count();
        } });
      const row = h('div', { class: 'mq-row'
          + (r.need ? ' is-ask' : r.on ? '' : ' is-off') },
        h('span', { class: 'mq-box' }, tick),
        side(r, 'left'), side(r, 'right'));
      list.append(row);
    }
    /* what the reading could not find is part of the reading: said
       under the list, because an absence nobody writes down is an
       absence nobody notices */
    if ((q.gaps || []).length && q.gapHead) {
      list.append(h('div', { class: 'mq-group mq-group--ask' },
        h('span', { class: 'mq-group-d' }, q.gapHead)));
    }
    for (const g of (q.gaps || [])) {
      list.append(h('div', { class: 'mq-row is-gap' },
        h('span', { class: 'mq-box' }),
        h('span', { class: 'mq-doc' }, g.left),
        h('span', { class: 'mq-rung' }, g.right)));
    }
  };
  paint();
  count();
  el.append(list);
  el.append(h('div', { class: 'agb-q-foot rd-card-foot' }, foot));

  /* ── docked above the box, like a question ────────────────
     This is a question — twenty of them — and a question belongs
     where the answer gets typed. Left in the thread it scrolls away
     behind the reading that produced it, and a card you have
     scrolled past is a card nobody answers. So it sits in the tray
     with the list scrolling inside it and the count always in view,
     and answered it leaves one line behind, the same shape an
     answered question leaves. */
  const dock = (typeof RD_TRAY !== 'undefined' && RD_TRAY) || null;

  foot.addEventListener('click', (e) => {
    e.stopPropagation();
    const k = rows.filter(r => r.on && !r.dead).length;
    const ans = k + ' ' + (k === 1 ? q.one : q.many) + ' ' + (q.done || 'applied');
    if (dock) {
      dock.replaceChildren(h('div', { class: 'rd-ans' },
        h('span', { class: 'rd-ans-t', 'aria-hidden': 'true' }, '\u2713'),
        h('span', { class: 'rd-ans-q' }, q.title),
        h('span', { class: 'rd-ans-a' }, ans)));
    } else {
      el.classList.add('is-done');
      for (const b of el.querySelectorAll('button')) b.disabled = true;
      foot.replaceWith(h('span', { class: 'mq-done' }, ans + '.'));
    }
    paintThread();
    q.onApply(rows);
  });

  if (dock) {
    el.classList.add('rd-mapq--dock');
    dock.replaceChildren(el);
    if (typeof threadScroll !== 'undefined' && threadScroll) {
      threadScroll.scrollTo({ top: threadScroll.scrollHeight, behavior: 'smooth' });
    }
  } else {
    const m = say('rdcard', '');
    m.node = el;
    paintThread();
  }
}

/* ── the pairing, asked ──────────────────────────────────────────
   A reading the agent is sure of is not worth a row: it is the work
   it was asked to do. What is left after that is two or three real
   questions — is this the clause that answers this position, and
   where two clauses answer one, which governs — and a question is
   asked one at a time, above the box, with the answers as the things
   somebody would actually say.

   (The tick-list card stays where a list is the point: the values in
   a file against the fields of a template, where there are twenty of
   them and reading them is the job.)
------------------------------------------------------------------ */
function rdMapAsk(F, pb, then, opts) {
  return rdMapAskMany([{ F, pb }], (fixes) => then(fixes[0]), opts);
}

function rdMapAskMany(groups, then, opts) {
  if (typeof rdPick !== 'function') return then(groups.map(() => ({})));
  const many = groups.length > 1;
  const nameOf = (c) => c ? (c.heading || 'Clause ' + c.n) : null;
  const short = (d) => String(d || '').replace(/\.\w+$/, '');

  const rows = [];
  groups.forEach((g, gi) => {
    const M = rdMapping(g.F, g.pb, null);
    g.all = (g.F?.A?.clauses || []).filter(c => c.heading || c.n);
    for (const p of M.pairs) {
      /* a position nothing answers is not a pairing to confirm: it is
         a clause that is not there, and the panel files it */
      if (!p.clauses.length) continue;
      for (const c of p.clauses) {
        const soft = !!p.near || p.clauses.length > 1;
        rows.push({ gi, topic: p.topic, n: c.n, head: nameOf(c),
          soft, need: soft, on: !soft });
      }
    }
  });

  const done = () => {
    const fixes = groups.map(() => ({}));
    rows.forEach((r) => {
      const fix = fixes[r.gi];
      (fix[r.topic] = fix[r.topic] || []);
      if (r.on && r.n != null) fix[r.topic].push(r.n);
    });
    then(fixes);
  };

  const asks = rows.filter(r => r.need);
  if (!asks.length) {
    const k = rows.filter(r => r.on).length;
    const m = { role: 'bot', steps: [], thinking: false,
      text: `Every position is answered by one clause, by name \u2014 ${k} of them, `
        + 'and nothing needed deciding.' };
    thread.messages.push(m);
    if (typeof renderBot === 'function') renderBot(m);
    paintThread();
    return done();
  }

  /* one question per position in doubt, in the order the document
     raises them */
  const seen = new Set();
  const queue = [];
  for (const r of asks) {
    const key = r.gi + '|' + r.topic;
    if (seen.has(key)) continue;
    seen.add(key);
    queue.push({ gi: r.gi, topic: r.topic,
      rows: rows.filter(x => x.gi === r.gi && x.topic === r.topic) });
  }

  const ask = (n) => {
    const q = queue[n];
    if (!q) return done();
    const g = groups[q.gi];
    const mine = q.rows;
    const where = many ? `${short(g.doc)} \u00b7 ` : '';
    /* two clauses on one position: which governs is something the
       lawyer knows and the reading cannot */
    if (mine.length > 1) {
      return rdPick({
        step: n + 1, of: queue.length,
        title: `${where}Which clause answers ${q.topic.toLowerCase()}?`,
        body: `Two answer it: ${mine.map(r => r.head).join(' and ')}. They may not say the `
          + 'same thing, and which governs decides what gets marked up.',
        options: [
          ...mine.map(r => ({ label: r.head + ' governs',
            note: 'I read the other as not bearing on this position.' })),
          { label: 'Read them together',
            note: 'Both stand against the position, and I flag it if they disagree.' },
        ],
        onPick: (i) => {
          mine.forEach((r, k) => { r.on = i >= mine.length ? true : k === i; r.need = false; });
          ask(n + 1);
        },
      });
    }
    /* one clause, paired by meaning rather than by name */
    const r = mine[0];
    const others = (g.all || []).filter(c => c.n !== r.n).slice(0, 3);
    rdPick({
        step: n + 1, of: queue.length,
      title: `${where}Is ${r.head} the clause that answers ${q.topic.toLowerCase()}?`,
      body: 'The playbook\u2019s words and the agreement\u2019s words do not match here, so I '
        + 'paired it on what the clause does rather than on what it is called.',
      options: [
        { label: 'Yes, that is the one', note: 'The position is read against it.' },
        ...others.map(c => ({ label: nameOf(c) + ' instead',
          note: 'I read that one against the position, and leave this one alone.' })),
        { label: 'Nothing in the document answers it',
          note: 'The position goes to what the agreement is missing.' },
      ],
      onPick: (i) => {
        r.need = false;
        if (i === 0) r.on = true;
        else if (i === others.length + 1) { r.on = false; r.n = null; }
        else { const c = others[i - 1]; r.n = c.n; r.head = nameOf(c); r.on = true; }
        ask(n + 1);
      },
    });
  };
  ask(0);
}

/* ── what the panel knows about each position ────────────────── */
function rdDeskMarks(pb, F, fix, skip) {
  const M = rdMapping(F, pb, fix || {});
  const must = new Set((F?.must || []).map(c => c.n));
  const cuts = new Map((F?.cuts || rdCuts(F, pb)).map(x => [x.c.n, x]));
  const marks = [];
  const lang = (r) => F?.push === 'preferred'
    ? (r?.preferred_language || r?.preferred)
    : (r?.fallback_language || r?.fallback || r?.preferred_language);
  for (const p of M.pairs) {
    const rung = (pb.clauses || []).find(r => r.topic === p.topic);
    if (!p.clauses.length) {
      const miss = (F?.missing || []).find(m => rdNorm(m.heading) === rdNorm(p.topic));
      marks.push({ topic: p.topic, rung, head: miss ? miss.heading : p.topic,
        /* a position the agreement answers with nothing is not a
           clause standing below our line \u2014 it is a clause that is
           not there, and the add-in files it under its own heading */
        dot: 'gap', gap: true, changed: !!miss, n: null,
        was: miss ? 'The clause is not in the document.'
          : 'The agreement says nothing about this.',
        now: miss?.need || null,
        why: miss
          ? 'The playbook asks for it and the draft does not have it, so it goes back in, in our hand.'
          : 'No text answers this position, so there is nothing to mark up. It is an ask, if you want it.' });
      continue;
    }
    for (const c of p.clauses) {
      const changed = must.has(c.n) && !(skip && skip.has(c.n));
      const cut = cuts.get(c.n);
      marks.push({
        topic: p.topic, rung, c, head: c.heading || ('Clause ' + c.n), n: c.n,
        /* ── the mark says what the clause costs us now ────────
           It used to print the status the clause arrived with, so a
           clause at our fallback that we are content to leave wore
           an amber triangle under the words "It was left as it is" —
           a warning about something nobody is worried about. A
           clause we are not touching is a clause we can sign, and it
           is green. Only what is being marked up, or what was marked
           up and taken back, keeps the colour of the problem. */
        dot: !changed && !cut ? 'good'
          : c.status === 'unacceptable' ? 'bad'
          : c.status === 'fallback' ? 'warn' : 'good',
        near: p.near, changed: changed || !!cut,
        was: c.text || '',
        /* their own change to a clause we are replacing: the one
           thing a replacement quietly loses */
        put: changed ? (c.segments || []).filter(x => x[0] === 'ins')
          .map(x => x[1]).join(' ').trim() : '',
        now: changed ? lang(rung) : cut ? cut.cut : null,
        why: changed
          ? (c.status === 'unacceptable'
              ? 'It is below the line we said we cannot sign, so it is drafted to '
                + (F?.push === 'preferred' ? 'our starting position.'
                  : F?.push === 'walkaway' ? 'the least that clears it.' : 'our fallback.')
              : RD_WHY_CHANGE[c.status]
                || 'It sits below the position the playbook holds here.')
          : cut
            ? 'They struck this sentence out of a clause we are otherwise content with. '
              + 'The playbook has a view on it, so it goes back as a proposal.'
            : AD_STANDS[c.status] || 'Nothing in the playbook puts this clause below '
              + 'what we would sign, so it stands as they wrote it.',
      });
    }
  }
  return { M, marks };
}

/* ── why a clause stands ────────────────────────────────────────
   The panel borrowed the fragments the answer uses mid-sentence
   ("already at our position") and, where there was none, said "It
   was left as it is" \u2014 which is the fact the row already shows and
   not a reason for it. A clause we are not touching has a reason,
   and it is different in each case.
------------------------------------------------------------------ */
const AD_STANDS = {
  better: 'They have come back better than our starting position here, so there is '
    + 'nothing to ask for.',
  preferred: 'It already sits at our starting position \u2014 nothing to ask for.',
  fallback: 'It sits at our fallback, which is what we said we would accept, so it '
    + 'stands as drafted.',
  none: 'The playbook has no view on this clause, so nothing here is measured against '
    + 'anything \u2014 it is read, and left.',
  missing: 'The playbook asks for it and the draft does not have it.',
};

const RD_WHY_CHANGE = {
  unacceptable: 'It is below the line we said we cannot sign, so it is drafted up to '
    + 'the least that clears it.',
  fallback: 'It sits at our fallback rather than our starting position, and you asked '
    + 'me to open at the position.',
};

/* a word-level diff, so a proposal reads as a redline rather than
   as one struck paragraph followed by another */
const adWords = (t) => String(t || '').split(/(\s+)/).filter(x => x !== '');
/* a word-level diff, so the proposal reads as a redline rather than
   as one struck paragraph followed by another */
const adDiff = (was, now) => {
  const A = adWords(was), B = adWords(now);
  const n = A.length, mm = B.length;
  if (!n || !mm || n * mm > 240000) return [['del', was], ['ins', now]];
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(mm + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = mm - 1; j >= 0; j--) {
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out = [];
  const put = (k, t) => {
    const last = out[out.length - 1];
    if (last && last[0] === k) last[1] += t; else out.push([k, t]);
  };
  let i = 0, j = 0;
  while (i < n && j < mm) {
    if (A[i] === B[j]) { put('t', A[i]); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { put('del', A[i]); i++; }
    else { put('ins', B[j]); j++; }
  }
  while (i < n) put('del', A[i++]);
  while (j < mm) put('ins', B[j++]);
  return out;
};


/* ── the pane folds away ─────────────────────────────────────────
   The panel is where the reading is, and the document is what you
   are reading: at a narrow width one of them has to give. So the
   pane folds to the edge and leaves a handle \u2014 the document gets
   the room, and the reading is one press away rather than closed.
------------------------------------------------------------------ */
function adFold(wrap) {
  /* the same control the clause list has in a playbook: the panel
     glyph, in the pane's head to put it away and floating at the
     edge to bring it back \u2014 one mark, learned once */
  const GLYPH = (typeof PBV_PANEL !== 'undefined') ? PBV_PANEL
    : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" '
      + 'stroke-linejoin="round"><rect x="2" y="2.5" width="12" height="11" rx="2"/>'
      + '<path d="M6.2 2.5v11"/></svg>';
  const shut = (on) => {
    wrap.classList.toggle('is-shut', on);
    panel.inert = on;
    tab.hidden = !on;
    btn.setAttribute('aria-expanded', String(!on));
  };
  const panel = wrap.adPanel || wrap.querySelector('.ad-panel');
  const btn = h('button', { class: 'pbv-icon ad-fold', type: 'button',
    'aria-label': 'Hide the panel', 'data-tip': 'Hide Panel', html: GLYPH,
    onclick: (e) => { e.stopPropagation(); shut(true); } });
  const tab = h('button', { class: 'pbv-icon ad-tab-open', type: 'button', hidden: true,
    'aria-label': 'Show the panel', 'data-tip': 'Show Panel', html: GLYPH,
    onclick: (e) => { e.stopPropagation(); shut(false); } });
  wrap.append(tab);
  /* the pane's own switch, left where anything inside the artifact
     can reach it — the source view uses it to take the width */
  wrap.adShut = shut;
  wrap.adIsShut = () => wrap.classList.contains('is-shut');
  shut(false);
  return btn;
}

/* what differs, in a line: short swaps read as the swap, long
   rewrites say so rather than printing two paragraphs */
function adHeadline(head, was, now) {
  const clip = (t, n = 40) => {
    const x = String(t || '').trim().replace(/\s+/g, ' ');
    return x.length > n ? x.slice(0, n).replace(/[\s,;.]+\S*$/, '') + '\u2026' : x;
  };
  const topic = String(head || '').replace(/^\s*\d+\.?\s*/, '');
  if (!was) return `${topic} is not in what we signed`;
  if (!now) return `${topic} is not in this draft`;
  /* the words that actually moved, where only a few did */
  const d = adDiff(was, now);
  const outs = d.filter(x => x[0] === 'del').map(x => x[1].trim()).filter(Boolean);
  const ins = d.filter(x => x[0] === 'ins').map(x => x[1].trim()).filter(Boolean);
  const small = outs.join(' ').length <= 40 && ins.join(' ').length <= 40;
  return small && outs.length && ins.length
    ? `${topic}: ${clip(outs.join(' '))} \u2192 ${clip(ins.join(' '))}`
    : `${topic} differs from what we signed`;
}

/* ── the add-in: the document, with the playbook beside it ─────── */
function rdWorkspace(doc, pb, review, push, skip, F, fix) {
  if (typeof ARTIFACTS === 'undefined') return null;
  const base = 'rw-' + review.id + '-' + pb.id + '-' + (push || 'fallback');
  const id = base + '-' + Date.now().toString(36);
  /* the marks, and the document they were made on. Reverting one
     rebuilds the second from the first, which is why the builder is
     carried on the artifact rather than run once here. */
  const off = new Set([...(skip || [])]);
  const build = (o) => {
    const did = rdDoc(doc, pb, review, push, o, F);
    const a = ARTIFACTS[did];
    /* ── the document is the document ────────────────────────
       On the plain artifact the marks had to carry their own
       footnotes: a chip in the margin saying which rung moved the
       clause, and a line under it when their own wording was lost
       in the replacement. Beside the panel both are furniture \u2014
       the rung is the row you opened to get here, and what they had
       put is in its paragraph. A redline you would send should read
       like a redline you would send.
    ------------------------------------------------------------ */
    const blocks = (a?.versions?.[0]?.blocks || [])
      /* every meta line goes: the banner naming the playbook and the
         two colours, and the notes under a replaced clause. The
         panel's head names the playbook, the colours are the colours,
         and what they had put is in the position's own paragraph. */
      .filter(b => b.t !== 'meta')
      .map(b => ({ ...b, v: typeof b.v === 'string'
        ? b.v.replace(/<span class="doc-cite"[^>]*>[\s\S]*?<\/span>/g, '') : b.v }));
    /* a scratch document: this journey publishes the workspace, and
       two entries for one piece of work is one too many */
    if (did !== id) delete ARTIFACTS[did];
    return blocks;
  };
  const { M, marks } = rdDeskMarks(pb, F, fix, off);
  ARTIFACTS[id] = {
    id, kind: 'rdoc', ext: 'docx',
    name: String(doc).replace(/\.\w+$/, '') + ' — redlined',
    sub: `Against ${pb.name}`,
    doc, pbId: pb.id, pbName: pb.name, push: push || 'fallback', marks,
    /* a playbook read out of a signed agreement has one rung per
       clause: there is no fallback to land on and no red line to
       clear, so what the panel has to report is not a position but
       a difference. It reads as deviations, like two versions do. */
    yard: !!(pb.builtFrom === 'doc' || pb.oneRung), yardName: pb.file || pb.name, pairs: M.pairs, spare: M.spare, off,
    /* ── what this was read from ───────────────────────────────
       A redline is an argument, and an argument is only as good as
       the thing it was measured against. The panel names the
       playbook, but a playbook that arrived this morning as a
       spreadsheet or a Word guide is a file somebody can open, and
       the person reading the markup is the person most likely to
       want to. So the artifact carries its source, and the panel
       hands it back: the file at the head, the rung on the clause. */
    src: pb.file ? { file: pb.file, from: pb.builtFrom || 'doc',
      cols: (pb.cols || []).map(c => ({ head: c.head, role: c.role })) } : null,
    rebuild: build,
    versions: [{ name: 'Marked up', when: 'Just now', by: 'Clavia', blocks: build(off) }],
  };
  return id;
}

/* ── the panel, as Contracts already draws it ───────────────────
   The add-in under Contracts is the product's own review panel, and
   this is the same panel: the same head, the same status stack, the
   same clause rows, the same bottom nav. It is written in that
   panel's classes (jv-*) rather than in a second set of its own,
   so it cannot drift away from the thing it is meant to be.
------------------------------------------------------------------ */
/* the playbook's own marks, read when the panel paints rather than
   when this file loads: PBV_MARK is defined in a script that comes
   after this one, and read too early every row loses its mark */
const adMark = (d) => AD_OFF_IC[d] || ((typeof PBV_MARK !== 'undefined'
  ? PBV_MARK[{ bad: 'walkaway', warn: 'fallback', good: 'preferred' }[d]] : '') || '');
const AD_ICCLS = { bad: 'jv-unacceptable', warn: 'jv-fallback', good: 'jv-preferred',
  gap: 'jv-missing', off: 'jv-none' };
/* the two that are not positions: a clause that is not there, and a
   clause the ladder has no view on. The review panel draws them the
   same way \u2014 an outline plus, and a grey dot. */
const AD_OFF_IC = {
  gap: '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 2v6M2 5h6" '
    + 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  off: '<svg width="6" height="6"><circle cx="3" cy="3" r="3" fill="currentColor"/></svg>',
};
const AD_CHEV = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" '
  + 'stroke="currentColor" stroke-width="2.2"><path d="m9 6 6 6-6 6"/></svg>';
const AD_UNDO = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg>';

/* ── the source, as something you can open ────────────────────
   Every reading here was made against something: a spreadsheet of
   positions, a Word guide, an agreement we have already signed, the
   version we sent last week. Until now the panel named it and
   stopped there, which asks the reader to take the measurement on
   trust. These two pieces give it back — a line at the head of the
   panel naming the source and opening it, and a link on each clause
   to the rung the markup was measured against. */
const AD_SRC_IC = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" '
  + 'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/></svg>';

/* does the prototype hold the file this was read from? */
function adHasSrc(name, pbId) {
  return !!(name && typeof rdSourceDoc === 'function' && rdSourceDoc(name, pbId));
}
/* ── the source, without leaving the markup ──────────────────
   Opening the spreadsheet as its own artifact closed the redline
   and put the reader somewhere else: they came back by pressing
   Back, having lost the clause they were reading. The source is
   evidence for the sentence in front of them, so it belongs on top
   of it — a sheet of its own over the document, the panel still
   beside it, and one press to put it away. */
function adOpenSrc(name, pbId, wrap) {
  if (typeof rdSourceDoc !== 'function') return;
  const art = ARTIFACTS[rdSourceDoc(name, pbId)];
  if (!art) return;
  if (!wrap || typeof RENDER === 'undefined' || typeof RENDER[art.kind] !== 'function') {
    if (typeof openArtifact === 'function') openArtifact(art);
    return;
  }
  wrap.querySelector('.ad-peek')?.remove();
  const made = RENDER[art.kind](art);
  const body = made.body ?? made;
  /* ── the source gets the width ───────────────────────────────
     A spreadsheet in half a screen is a spreadsheet nobody can
     read. While the full source is up the panel folds away, using
     the pane's own control, and comes back as it was when the
     source is closed. */
  const wasShut = wrap.adIsShut ? wrap.adIsShut() : false;
  if (!wasShut && typeof wrap.adShut === 'function') wrap.adShut(true);
  const shut = () => {
    peek.remove();
    made.onClose?.();
    document.removeEventListener('keydown', esc);
    if (!wasShut && typeof wrap.adShut === 'function') wrap.adShut(false);
  };
  const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
  const back = h('button', { class: 'ad-peek-x', type: 'button',
    onclick: (e) => { e.stopPropagation(); shut(); } }, 'Back to the markup');
  const peek = h('div', { class: 'ad-peek' },
    h('div', { class: 'ad-peek-bar' },
      h('span', { class: 'ad-srcic', html: AD_SRC_IC }),
      h('span', { class: 'ad-peek-t' }, name),
      h('span', { class: 'jv-grow' }),
      back),
    h('div', { class: 'ad-peek-body' }, body));
  wrap.append(peek);
  document.addEventListener('keydown', esc);
}
/* the line under the panel's title: what this was measured against */
function adSrcLine(name, pbId, lead, wrap) {
  if (!name) return null;
  const can = adHasSrc(name, pbId);
  const row = h(can ? 'button' : 'span', { class: 'ad-srcline' + (can ? ' is-open' : ''),
    type: can ? 'button' : null,
    title: can ? 'Open ' + name + ' here' : name,
    onclick: can ? (e) => { e.stopPropagation(); adOpenSrc(name, pbId, wrap); } : null },
    adSrcMark(name),
    h('span', { class: 'ad-srct' }, (lead || 'Read from') + ' ' + name));
  return row;
}
/* the links on one clause: the rung it was measured against, and
   the file that rung was read out of */
function adSrcLinks(a, m, hold, wrap) {
  /* the links sit at the right edge of the detail, where the
     chevron and the eye already are */
  const row = h('div', { class: 'ad-src ad-src--end' });
  const topic = m.topic || m.head;
  const rung = m.rung;
  /* ── the rung, only where there is a rung to see ──────────
     A playbook the firm keeps has positions written as positions,
     and "View playbook clause" shows the one this was measured
     against. A playbook that arrived this morning as a spreadsheet
     or a Word guide has no such page: what it has is a row and a
     sentence, and "View source" is the honest way to them. So the
     link belongs to the first kind only. */
  if (rung && !a.yard && !a.src) {
    row.append(h('button', { class: 'ad-link', type: 'button',
      title: 'The position in ' + (a.pbName || 'the playbook'),
      onclick: (e) => {
        e.stopPropagation();
        adSrcSheet(wrap, a, m, adRungSource(a, m, topic));
      } }, 'View playbook clause'));
  }
  const file = a.src?.file || (a.yard ? a.yardName : null);
  if (file && /\.xlsx?$/i.test(file) && adSrcRows(a, m)) {
    /* the row, not the workbook: the positions this clause was
       actually measured against, as a sheet over the markup */
    row.append(h('button', { class: 'ad-link', type: 'button',
      title: 'The row in ' + file,
      onclick: (e) => { e.stopPropagation(); adSrcSheet(wrap, a, m); } }, 'View source row'));
  } else if (file && adSrcRows(a, m)) {
    /* a guide or a signed agreement: the passage this clause was
       read against, in the same sheet — the file itself is behind
       "View full source" on it */
    row.append(h('button', { class: 'ad-link', type: 'button',
      title: 'What this was read against, from ' + file,
      onclick: (e) => { e.stopPropagation(); adSrcSheet(wrap, a, m); } }, 'View source'));
  }
  return row.children.length ? row : null;
}
/* ── the positions this clause was read against ──────────────
   "View source row" used to open the whole spreadsheet, which is
   both too much and too little: the reader wants the one row their
   clause was measured against, with our reading of each column on
   it — which heading we took as the starting position, which as the
   red line, which we read past. So it comes up as a sheet from the
   bottom of the markup, over the document, and goes away again
   without the reader having left anything. */
function adSrcRows(a, m) {
  const file = a.src?.file || a.yardName;
  const topic = m.topic || m.head;
  const LAB = { topic: 'The clause', preferred: 'Our starting position',
    fallback: 'Our fallback', walkaway: 'Our red line', covers: 'What we mean by it',
    skip: 'Read past' };
  if (file && /\.xlsx?$/i.test(file) && typeof rdSheet === 'function') {
    const sh = rdSheet(file);
    const cols = a.src?.cols || [];
    const iT = Math.max(0, cols.findIndex(c => c.role === 'topic'));
    const norm = (t) => String(t || '').trim().toLowerCase();
    const n = (sh.rows || []).findIndex(r => norm(r[iT]) === norm(topic));
    if (n >= 0) {
      return { file, line: String(sh.rows[n][iT] || topic), at: `Row ${n + 2}`,
        rows: (sh.cols || []).map((head, i) => ({
          head, role: LAB[(cols[i] || {}).role] || null, value: sh.rows[n][i] })) };
    }
  }
  const r = m.rung;
  if (!r) return null;
  const KEY = [['covers', 'What we mean by it'], ['preferred', 'Starting position'],
    ['fallback', 'Fallback'], ['walkaway', 'Red line']];
  return { file: file || a.pbName, line: r.topic || topic, at: null,
    rows: KEY.filter(([k]) => r[k]).map(([k, head]) => ({ head, role: null, value: r[k] })) };
}

/* what the source is, in its own mark: a spreadsheet wears Excel,
   a guide or an agreement wears Word, and a playbook that is only a
   playbook wears the playbook glyph */
function adSrcMark(file) {
  const n = String(file || '');
  if (/\.xlsx?$/i.test(n) && typeof brandSrc === 'function') {
    return h('img', { class: 'ad-bs-ic', src: brandSrc('excel'), alt: '' });
  }
  if (/\.(docx?|pdf)$/i.test(n) && typeof brandSrc === 'function') {
    return h('img', { class: 'ad-bs-ic', src: brandSrc('word'), alt: '' });
  }
  if (typeof icon === 'function') {
    const el = icon('playbooks', 'ad-bs-ic ad-bs-ic--pb');
    if (el) return el;
  }
  return h('span', { class: 'ad-srcic', html: AD_SRC_IC });
}

function adSrcSheet(wrap, a, m, given) {
  const found = given || adSrcRows(a, m);
  if (!found) return;
  wrap.querySelector('.ad-bsheet')?.remove();
  const shut = () => { sheet.remove(); document.removeEventListener('keydown', esc); };
  const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } };
  /* 360px of panel, not a page: each column is its heading, how we
     read it, and the words — stacked, because two columns inside
     one column is a table nobody can read */
  const body = h('div', { class: 'ad-bs-body' });
  /* ── a clause, version by version ──────────────────────────
     One block saying what the older file says answers "what was
     it before" and nothing else. A clause has a history — what
     we sent, what came back, what moved in between — and the
     reader is deciding whether to accept this move, so the
     history is the evidence. It reads downward, oldest first,
     with the move named between the two. */
  if (found.steps) {
    const tl = h('div', { class: 'ad-tl' });
    found.steps.forEach((st, i) => {
      const line = h('div', { class: 'ad-tl-s' + (st.now ? ' is-now' : '') });
      line.append(h('span', { class: 'ad-tl-dot' }));
      const col = h('div', { class: 'ad-tl-c' },
        h('div', { class: 'ad-tl-h' },
          h('span', { class: 'ad-tl-v' }, st.name),
          st.note ? h('span', { class: 'ad-tl-n' }, st.note) : null));
      const t = h('p', { class: 'ad-tl-t' + (st.quiet ? ' is-quiet' : '') });
      if (st.segments) {
        for (const [k, w] of st.segments) {
          t.append(k === 'del' ? h('del', {}, w)
            : k === 'ins' ? h('ins', {}, w) : document.createTextNode(w));
        }
      } else t.append(document.createTextNode(st.text || ''));
      col.append(t);
      line.append(col);
      tl.append(line);
      if (st.moved && i < found.steps.length - 1) {
        tl.append(h('div', { class: 'ad-tl-m' }, st.moved));
      }
    });
    body.append(tl);
  }
  /* ── the clause, as the playbook itself draws it ───────────
     Not a paraphrase of the playbook's cards in this panel's own
     markup: the playbook's cards, in the playbook's classes, so a
     position looks the same wherever a lawyer meets it. */
  if (found.pos) {
    const cards = h('div', { class: 'pbv-cards ad-cards' });
    for (const pz of found.pos) {
      cards.append(h('div', { class: 'pbv-pos', 'data-k': pz.k },
        h('div', { class: 'pbv-pos-head' },
          h('span', { class: 'pbv-mark', 'data-k': pz.k,
            html: (typeof PBV_MARK !== 'undefined' && PBV_MARK[pz.k]) || '' }),
          h('span', { class: 'pbv-pos-l' }, pz.label)),
        h('p', { class: 'pbv-pos-t' }, pz.text)));
    }
    body.append(cards);
  }
  for (const r of ((found.steps || found.pos) ? [] : found.rows)) {
    const val = String(r.value || '').trim();
    body.append(h('div', { class: 'ad-bs-row' },
      h('div', { class: 'ad-bs-k' },
        h('span', { class: 'ad-bs-head' }, r.head),
        r.role ? h('span', { class: 'ad-bs-role' }, r.role) : null),
      h('div', { class: 'ad-bs-v' + (val ? '' : ' is-empty') }, val || 'empty')));
  }
  const x = h('button', { class: 'ad-bs-x', type: 'button', 'aria-label': 'Close',
    onclick: (e) => { e.stopPropagation(); shut(); },
    html: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
      + 'stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' });
  const sheet = h('div', { class: 'ad-bsheet' },
    h('div', { class: 'ad-bs-bar' },
      h('span', { class: 'ad-bs-t' }, found.line),
      h('span', { class: 'jv-grow' }),
      x),
    h('p', { class: 'ad-bs-file' },
      adSrcMark(found.file),
      h('span', { class: 'ad-bs-fn' }, found.file + (found.at ? ' \u00b7 ' + found.at : '')),
      h('span', { class: 'jv-grow' }),
      /* the row is the answer; the file is where it came from, and
         one press away rather than gone */
      (!found.nofull && adHasSrc(found.file, a.pbId))
        ? h('button', { class: 'ad-bs-full', type: 'button',
            title: 'Open ' + found.file,
            onclick: (e) => { e.stopPropagation(); shut(); adOpenSrc(found.file, a.pbId, wrap); } },
            'View full source')
        : null),
    body);
  wrap.append(sheet);
  document.addEventListener('keydown', esc);
}

/* ── the playbook clause, as the add-in draws it ─────────────
   Under Contracts a position is a card: its mark, its name, and
   the wording underneath. The sheet shows the same three cards for
   the clause this markup was measured against, so the two places a
   lawyer meets a position look like one place. */
function adRungSource(a, m, topic) {
  const r = (typeof rdLadderById === 'function'
    && rdLadderById(a.pbId)?.clauses?.find(c => c.topic === topic)) || m.rung;
  if (!r) return null;
  const LAB = (typeof PBV_POS !== 'undefined') ? PBV_POS : {
    preferred: { label: 'Starting Position' }, fallback: { label: 'Fallback' },
    walkaway: { label: 'Not acceptable' },
  };
  /* the playbook's own order, and its own three cards: starting
     position, what we will not accept, then the fallbacks */
  const pos = ['preferred', 'walkaway', 'fallback']
    .filter(k => r[k])
    .map(k => ({ k, label: LAB[k].label, text: r[k] }));
  return {
    file: a.pbName || 'Playbook', line: r.topic || topic, at: 'Playbook clause',
    pos, rows: [], nofull: true,
  };
}

/* the document is the editor (editor.js); the playbook panel sits beside it */
function renderRdoc(a) {
  const wrap = h('div', { class: 'jv ad' });
  const page = h('div', { class: 'doc-page' });
  const edit = typeof edEmbed === 'function' ? edEmbed(a) : null;
  const scroll = edit ? edit.api.scroll : h('div', { class: 'doc-scroll ad-doc' }, page);
  const panel = h('div', { class: 'jv-panel ad-panel' });
  wrap.append(scroll, panel);
  /* in the editor the add-in sits under its tabs and toolbar, beside the page, as in Word */
  const outer = edit ? h('div', { class: 'ed-host' }, edit.api.head, h('div', { class: 'ed-main' }, wrap, edit.api.rail)) : null;
  if (edit) new MutationObserver(() => edit.api.syncRail()).observe(wrap, { attributes: true, attributeFilter: ['class'] });
  /* the mode sits in the pane's head, beside Export */
  if (edit) setTimeout(() => {
    const exp = [...document.querySelectorAll('#artifactPanel button')].find(b => b.textContent.trim() === 'Export');
    if (!exp || !outer.isConnected) return;
    edit.api.modeBtn.dataset.hosted = '1'; edit.api.modeBtn.classList.add('ed-mode-h'); exp.before(edit.api.modeBtn);
    /* the head as the reference draws it: name, version; mode, Export, close */
    const pane = document.getElementById('artifactPanel'), title = pane.querySelector('.deck-title'), ver = pane.querySelector('.ver-btn');
    exp.classList.add('ed-exp-h'); exp.innerHTML = ED_DL + '<span>Export</span>';
    const bar = exp.parentElement; bar.classList.add('ed-ahead');
    if (title && ver) { title.after(ver); ver.classList.add('ed-ver-h'); }
    for (const b of bar.querySelectorAll('button')) if (b !== exp && b !== edit.api.modeBtn && b !== ver && !/close/i.test(b.getAttribute('aria-label') || '') && !b.closest('.deck-title')) b.classList.add('ed-gone');
  }, 80);
  if (edit) { wrap.classList.add('ed-moved'); wrap.adPanel = panel; edit.api.addin({ name: 'Playbooks', icon: 'playbook', el: panel, holderClass: 'jv ad', isOpen: () => !wrap.classList.contains('is-shut'),
    set: (open) => wrap.classList.toggle('is-shut', !open) }); }

  const paintDoc = () => {
    if (edit) { edit.api.reload(edFromRdoc(a)); return; }
    page.replaceChildren(...a.versions[0].blocks.map(b => {
      const tag = { h1: 'h1', h2: 'h2', meta: 'p', quote: 'blockquote', ul: 'ul', p: 'p' }[b.t] || 'p';
      const cls = { h1: 'doc-h1', h2: 'doc-h2', meta: 'doc-meta', quote: 'doc-quote',
        ul: 'doc-ul', p: 'doc-p' }[b.t] || 'doc-p';
      return h(tag, { class: cls, contenteditable: b.t === 'meta' ? null : 'true',
        spellcheck: 'false', oninput: (e) => { b.v = e.currentTarget.innerHTML; },
        html: Array.isArray(b.v) ? b.v.join(' ') : b.v });
    }));
    if (typeof rdHover === 'function') {
      for (const el of page.querySelectorAll('[data-rung]')) {
        rdHover(el, () => rdRungCard(el.dataset.pb, el.dataset.rung));
      }
    }
  };

  /* the panel and the page are one screen: a position you open takes
     you to the clause it is about */
  const goTo = (head) => {
    if (edit) return edit.api.goTo(head);
    const hit = [...page.querySelectorAll('.doc-h2')]
      .find(x => x.textContent.trim().toLowerCase() === String(head || '').trim().toLowerCase());
    if (!hit) return;
    hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
    hit.classList.add('is-lit');
    setTimeout(() => hit.classList.remove('is-lit'), 1400);
  };

  let q = '', openRow = null;
  const fold = adFold(wrap);
  /* in the editor the panel is closed with an X; the rail's Legal Brain icon brings it back */
  if (edit) {
    fold.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
    fold.dataset.tip = 'Close'; fold.setAttribute('aria-label', 'Close the panel');
  }
  const n = (k) => a.marks.filter(m => m.dot === k).length;
  /* ── the reason, as one paragraph ─────────────────────────
     It was a table: the three positions, then the wording that went
     in, each in its own row. Four blocks of small print to answer
     one question, and the wording is already in the document three
     inches to the left. A reason is a sentence \u2014 why this moved,
     measured against which line \u2014 so that is what it is. */
  const cut = (t, n = 180) => {
    t = String(t || '').trim();
    return t.length > n ? t.slice(0, n).replace(/[\s,;.]+\S*$/, '') + '\u2026' : t;
  };
  const why = (m) => {
    const bits = [String(m.why || '').trim()];
    const held = a.push === 'preferred'
      ? ['starting position', m.rung?.preferred]
      : a.push === 'walkaway' ? ['red line', m.rung?.walkaway]
      : ['fallback', m.rung?.fallback || m.rung?.preferred];
    if (m.changed && held[1]) {
      bits.push(`The ${held[0]} the playbook holds here is \u201c${cut(held[1])}\u201d.`);
    }
    if (m.changed && !m.off && m.put) {
      bits.push(`They had put \u201c${cut(m.put, 90)}\u201d here; our wording does not carry `
        + 'it, so it goes back by hand if you want it.');
    }
    if (m.near) bits.push('It was paired by meaning rather than by name.');
    return bits.filter(Boolean).join(' ');
  };

  const item = (m, i) => {
    const key = m.topic + '#' + i;
    const open = openRow === key;
    const it = h('div', { class: 'jv-pi' + (open ? ' jv-open' : '') });
    const row = h('button', { class: 'jv-row2', type: 'button',
      onclick: () => { openRow = open ? null : key; paint(); goTo(m.head); } },
      h('span', { class: 'jv-ic ' + AD_ICCLS[m.dot], html: adMark(m.dot) }),
      h('span', { class: 'jv-h' }, m.head),
      h('span', { class: 'jv-chev', html: AD_CHEV }));
    it.append(row);
    if (open) {
      const d = h('div', { class: 'jv-pdetail ad-detail' }, h('p', { class: 'ad-why' }, why(m)));
      /* the rung this was measured against, and the file it was
         read out of — the reason, then its source */
      const links = adSrcLinks(a, m, d, wrap);
      if (links) d.append(links);
      /* ── the change, as a card you can undo ──────────────────
         The row used to carry a green "Applied" pill and a revert
         arrow that appeared on hover: a state and a control on a
         line whose job is to say which clause this is. They belong
         to the change, so they are on the change \u2014 the same
         applied card the review panel already uses, at the foot of
         what was done and why, with Undo in its own foot. */
      if (m.changed && m.n != null) d.append(m.off ? proposalCard(m) : appliedCard(m));
      it.append(d);
    }
    return it;
  };

  /* ── a change taken back is a change on offer again ───────────
     Undo does not throw the redline away, it un-applies it: what
     comes back is the proposal the run made \u2014 their words struck,
     ours underlined, with Apply on it. Press Apply and it is applied
     again. The two states are the same change seen from either side,
     and the panel can go round that loop as many times as the
     drafting takes.
  ------------------------------------------------------------ */
  const setApplied = (m, on) => {
    m.off = !on;
    if (m.off) a.off.add(m.n); else a.off.delete(m.n);
    a.versions[0].blocks = a.rebuild(a.off);
    paintDoc();
    paint();
    if (typeof toast === 'function') {
      toast(m.off ? `${m.head} left as they wrote it.` : `${m.head} marked up again.`);
    }
  };

  const proposalCard = (m) => {
    const [title] = AD_PUSH[a.push] || AD_PUSH.fallback;
    const card = h('div', { class: 'jv-scard jv-sg ad-prop' });
    card.append(h('div', { class: 'jv-sg-h' },
      h('span', { class: 'jv-ic ' + AD_ICCLS[m.dot], html: adMark(m.dot) }),
      h('span', { class: 'jv-sg-t' }, title)));
    const rl = h('div', { class: 'jv-rl' });
    for (const [k, t] of adDiff(m.was, m.now || '')) {
      rl.append(k === 'del' ? h('del', {}, t)
        : k === 'ins' ? h('ins', { class: 'jv-ours' }, t) : document.createTextNode(t));
    }
    card.append(rl);
    const edit = h('button', { class: 'jv-aiedit', type: 'button',
      onclick: (e) => {
        e.stopPropagation();
        const box = document.querySelector('#composerInput, .cp-input, .composer textarea, textarea');
        if (box) box.focus();
        else if (typeof toast === 'function') toast('Ask Clavia in the thread.');
      } });
    if (typeof quillEl === 'function') edit.append(quillEl('static', { cls: 'jv-ai-q' }));
    edit.append(document.createTextNode('Edit with AI'));
    const apply = h('button', { class: 'jv-btn jv-primary', type: 'button',
      onclick: (e) => { e.stopPropagation(); setApplied(m, true); } }, 'Apply');
    card.append(h('div', { class: 'jv-sfoot' }, edit, h('div', { class: 'jv-acts2' }, apply)));
    return card;
  };

  /* what the position we drafted to is called, and what applying it
     did \u2014 one line, because the wording itself is in the document */
  const AD_PUSH = {
    preferred: ['Starting position', 'Brings the clause to our starting position.'],
    fallback: ['Fallback', 'Brings the clause to the most we would concede.'],
    walkaway: ['Red line', 'Brings the clause to the least that we could sign.'],
  };
  const appliedCard = (m) => {
    const [title, line] = AD_PUSH[a.push] || AD_PUSH.fallback;
    const card = h('div', { class: 'jv-scard jv-applied-card' });
    card.append(h('div', { class: 'jv-acard-top' },
      h('b', {}, title),
      h('p', {}, m.n == null ? 'Puts the clause back in, in our hand.' : line)));
    const state = h('span', { class: 'jv-applied' + (m.off ? ' is-off' : '') });
    state.innerHTML = m.off ? '' : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" '
      + 'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    state.append(document.createTextNode('Applied'));
    state.title = 'In the document as a tracked change';
    const undo = h('button', { class: 'jv-btn jv-ghost jv-ic-btn', type: 'button',
      onclick: (e) => { e.stopPropagation(); setApplied(m, false); } });
    undo.innerHTML = AD_UNDO;
    undo.append(document.createTextNode('Undo'));
    card.append(h('div', { class: 'jv-sfoot' }, state, h('div', { class: 'jv-acts2' }, undo)));
    return card;
  };

  const paint = () => {
    panel.replaceChildren();
    const head = h('div', { class: 'jv-phead' });
    head.append(h('div', { class: 'jv-phead-top' },
      h('span', { class: 'jv-pbswitch' }, h('span', { class: 'jv-t' }, a.pbName)),
      h('span', { class: 'jv-grow' }),
      fold));
    /* no source line under the title: the panel's title is the
       playbook, and the file it was read from belongs to the
       clauses read from it — it is on each row, behind "View
       source", where somebody doubting a position already is. */
    const stack = h('div', { class: 'jv-stack' });
    for (const [cls, k] of [['jv-seg-u', 'bad'], ['jv-seg-f', 'warn'], ['jv-seg-p', 'good']]) {
      stack.append(h('div', { class: cls, style: `flex-grow:${Math.max(n(k), 0.6)}` }, String(n(k))));
    }
    head.append(stack);
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" '
      + 'stroke="currentColor" stroke-width="2" stroke-linecap="round">'
      + '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(h('input', { type: 'search', placeholder: 'Search', value: q,
      oninput: (e) => { q = e.currentTarget.value; paint(); } }));
    head.append(h('div', { class: 'jv-tools2' }, search));
    panel.append(head);

    const hit = (s) => !q || String(s).toLowerCase().includes(q.toLowerCase());
    const list = h('div', { class: 'jv-plist' });
    const shown = a.marks.filter(m => hit(m.head + ' ' + m.topic));
    /* ── measured against a signed agreement ─────────────────
       The same panel, reporting the other kind of fact. Against a
       playbook a clause sits on a rung and the question is whether
       to move it. Against what we signed there are no rungs: there
       is what we agreed and what this draft says instead, so each
       one is a deviation \u2014 laid out as the add-in lays deviations
       out, with the signed wording underneath. */
    if (a.yard) {
      const off = shown.filter(m => !m.changed);
      for (const m of shown.filter(m => m.changed)) {
        const signed = m.rung?.preferred || '';
        const it = h('div', { class: 'vd-dev' });
        it.append(h('p', { class: 'vd-sec' }, m.head));
        /* ── where the difference actually lives ─────────────
           Not in the two texts side by side: the draft arrives as
           their markup of what we signed, so the difference is
           already in the clause \u2014 struck where they took our
           wording out, inserted where they put theirs in. Diffing
           the whole paragraphs instead would be computing a
           difference the document is already carrying. */
        const segs = (m.c?.segments || []).length ? m.c.segments
          : adDiff(signed, m.was);
        const outs = segs.filter(x => x[0] === 'del').map(x => x[1].trim()).filter(Boolean);
        const ins = segs.filter(x => x[0] === 'ins').map(x => x[1].trim()).filter(Boolean);
        /* an insertion into a clause we signed is an addition, not a
           missing clause: the words are the difference, not the
           whole paragraph */
        const topic = String(m.head || '').replace(/^\s*\d+\.?\s*/, '');
        const clip = (t, n = 44) => {
          const x = String(t || '').trim().replace(/\s+/g, ' ');
          return x.length > n ? x.slice(0, n).replace(/[\s,;.]+\S*$/, '') + '\u2026' : x;
        };
        const headline = m.n == null ? `${topic} is not in this draft`
          : (!outs.length && ins.length)
            ? `Added to ${topic.toLowerCase()}: \u201c${clip(ins.join(' '))}\u201d`
            : (outs.length && !ins.length)
              ? `Taken out of ${topic.toLowerCase()}: \u201c${clip(outs.join(' '))}\u201d`
              : adHeadline(m.head, outs.join(' '), ins.join(' '));
        it.append(h('p', { class: 'vd-head' }, headline));
        const body = h('p', { class: 'vd-body2' });
        for (const [k, t] of segs) {
          body.append(k === 'del' ? h('del', {}, t)
            : k === 'ins' ? h('ins', {}, t) : document.createTextNode(t));
        }
        it.append(body);
        it.append(h('p', { class: 'vd-prov' },
          `Against ${a.yardName} \u00b7 ${m.n == null
            ? 'the draft has no clause for this'
            : 'struck is what we signed, underlined is what this draft says'}`));
        const yl = adSrcLinks(a, m, it, wrap);
        if (yl) it.append(yl);
        it.addEventListener('click', () => goTo(m.head));
        list.append(it);
      }
      if (!list.children.length) {
        list.append(h('p', { class: 'vd-none' },
          'Nothing in this draft differs from what we signed.'));
      }
      if (off.length) {
        list.append(h('div', { class: 'jv-group' }, 'Matches what we signed'));
        for (const m of off) {
          list.append(h('div', { class: 'jv-pi' },
            h('button', { class: 'jv-row2', type: 'button',
              onclick: () => goTo(m.head) },
              h('span', { class: 'jv-ic jv-preferred', html: adMark('good') }),
              h('span', { class: 'jv-h' }, m.head))));
        }
      }
      panel.append(list);
      return;
    }
    /* ── three things, and only the first is a position ─────────
       A clause sitting below our line, a position the agreement
       answers with nothing, and a clause the playbook has no view
       on are different kinds of fact. Run together they read as
       one list of problems \u2014 a missing clause wearing a red
       triangle looks like a clause we cannot sign. So each gets
       its own heading, as the review panel does. */
    shown.filter(m => !m.gap).forEach((m, i) => list.append(item(m, i)));
    const gaps = shown.filter(m => m.gap);
    if (gaps.length) {
      list.append(h('div', { class: 'jv-group' }, 'Missing from this document'));
      gaps.forEach((m, i) => list.append(item(m, 1000 + i)));
    }
    const spare = (a.spare || []).filter(c => hit(c.heading || ''));
    if (spare.length) {
      list.append(h('div', { class: 'jv-group' }, 'Not covered by this playbook'));
      for (const c of spare) {
        const head = c.heading || 'Clause ' + c.n;
        list.append(h('div', { class: 'jv-pi' },
          h('button', { class: 'jv-row2', type: 'button', onclick: () => goTo(head) },
            h('span', { class: 'jv-ic jv-none', html: adMark('off') }),
            h('span', { class: 'jv-h' }, head))));
      }
    }
    panel.append(list);

  };

  paintDoc();
  paint();
  return { body: outer || wrap, where: () => 'the document' };
}

/* ══════════════ TWO VERSIONS, IN THE SAME PANEL ══════════════
   The same mental model as the playbook pass, for the job that has
   no playbook in it: the newer version on the left, and beside it
   every place it differs from the older one.

   What changes is the question each row asks. Against a playbook it
   is "does this clear our line" and the answer is a redline. Between
   two versions of one agreement there is no line to clear — there is
   only what they have done since the last draft, and two things you
   can do about each: take it, or push it back. So the panel is a
   list of deviations with those two buttons, and pressing one
   changes the document in front of you.
------------------------------------------------------------------ */

/* what kind of move it was, in the panel's own marks */
const VD_ICCLS = { changed: 'jv-fallback', added: 'jv-missing', cut: 'jv-none',
  gone: 'jv-unacceptable' };
const VD_IC = {
  get changed() { return (typeof PBV_MARK !== 'undefined' && PBV_MARK.fallback) || ''; },
  added: '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M5 2v6M2 5h6" '
    + 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  cut: '<svg width="8" height="8" viewBox="0 0 10 10"><path d="M2 5h6" '
    + 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  get gone() { return (typeof PBV_MARK !== 'undefined' && PBV_MARK.walkaway) || ''; },
};

/* ── the marks the tiles wear ─────────────────────────────────
   The playbook pane marks a position — red, amber, green. A
   comparison marks a kind of move, and those are not the same five
   things, so they do not borrow the same five marks: a rewording,
   an addition, a deletion, a clause gone and a clause untouched
   each get a shape and a colour of their own. */
const VD_TILE = {
  /* amber disc, two arrows passing: wording swapped for other wording */
  changed: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" style="fill:var(--mv-changed)"/>'
    + '<path d="M4.4 6.4h6.1M8.9 4.6l1.8 1.8-1.8 1.8M11.6 9.8H5.5m2.8-1.8L6.5 9.8l1.8 1.8" '
    + 'fill="none" style="stroke:var(--mv-changed-ink)" stroke-width="1.25" stroke-linecap="round" '
    + 'stroke-linejoin="round"/></svg>',
  /* green disc, a plus: wording that was not there before */
  added: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" style="fill:var(--mv-added)"/>'
    + '<path d="M8 4.6v6.8M4.6 8h6.8" style="stroke:var(--mv-added-ink)" stroke-width="1.7" '
    + 'stroke-linecap="round"/></svg>',
  /* red disc, a bar: wording taken out */
  cut: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" style="fill:var(--mv-cut)"/>'
    + '<path d="M4.6 8h6.8" style="stroke:var(--mv-cut-ink)" stroke-width="1.7" '
    + 'stroke-linecap="round"/></svg>',
  /* violet disc, a cross: the clause itself is no longer here */
  gone: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" style="fill:var(--mv-gone)"/>'
    + '<path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8" style="stroke:var(--mv-gone-ink)" stroke-width="1.6" '
    + 'stroke-linecap="round"/></svg>',
  /* grey disc, a dot: read, and nothing moved */
  same: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" style="fill:var(--mv-same)"/>'
    + '<circle cx="8" cy="8" r="2.4" style="fill:var(--mv-same-ink)"/></svg>',
};

/* what each mark means, in the words the panel uses for it */
const VD_MEANS = {
  changed: 'Reworded — the same clause, different words',
  added: 'Added — words that were not in the older version',
  cut: 'Deleted — words taken out of the older version',
  gone: 'Gone — the clause itself is not in this version',
  same: 'Untouched — read, and nothing moved',
};


/* the two of them are the same forty-character name but for the
   version mark, so the mark is the label: "v2" reads, "ACME
   CORPORATION MASTER SERVICES AGREEMENT V2" does not */
function vdShort(name) {
  const n = String(name).replace(/\.\w+$/, '');
  const m = /\bv\s?\d+[a-z]?\b/i.exec(n);
  return m ? n.slice(m.index) : n;
}

function rdVersionDesk(pair, rows) {
  if (typeof ARTIFACTS === 'undefined') return null;
  const id = 'vd-' + String(pair.now).slice(0, 40) + '-' + Date.now().toString(36);
  /* the untouched ones come too: "nothing moved here" is a finding
     and the only way to see that the comparison read the whole
     agreement rather than the parts it could explain */
  const moved = rows.filter(r => r.c || r.kind === 'gone');
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const marks = moved.map(r => ({
    n: r.n, head: r.head, kind: r.kind, cut: r.cut, put: r.put, c: r.c, state: 'open',
  }));
  const byN = new Map(marks.map(m => [m.n, m]));

  /* the document, as it stands after what has been taken and what
     has been pushed back */
  const build = () => {
    const A = rows.find(r => r.c)?.c ? null : null;
    const all = (ARTIFACTS[id]?.clauses) || [];
    const blocks = [];
    for (const c of all) {
      const m = byN.get(c.n);
      const segs = (c.segments || []).length ? c.segments : [['t', c.text || '']];
      let html = '';
      for (const [k, t] of segs) {
        if (k === 't') { html += esc(t); continue; }
        const st = m ? m.state : 'open';
        if (st === 'accept') html += k === 'ins' ? esc(t) : '';
        else if (st === 'push') {
          html += k === 'ins' ? `<del class="ours">${esc(t)}</del>` : `<ins class="ours">${esc(t)}</ins>`;
        } else html += k === 'del' ? `<del>${esc(t)}</del>` : `<ins>${esc(t)}</ins>`;
      }
      if (c.heading) blocks.push({ t: 'h2', v: esc(c.heading) });
      blocks.push({ t: 'p', v: html });
    }
    return blocks;
  };

  ARTIFACTS[id] = {
    id, kind: 'vdoc', ext: 'docx',
    name: String(pair.now).replace(/\.\w+$/, ''),
    sub: `Against ${String(pair.was).replace(/\.\w+$/, '')}`,
    was: vdShort(pair.was), now: vdShort(pair.now),
    full: { was: String(pair.was), now: String(pair.now) },
    clauses: (rows.find(r => r.A)?.A?.clauses) || [],
    marks, rebuild: build,
    versions: [{ name: 'As it stands', when: 'Just now', by: 'Clavia', blocks: [] }],
  };
  ARTIFACTS[id].versions[0].blocks = build();
  return id;
}

/* what moved, in a line somebody would write themselves */
function vdHeadline(m) {
  const clip = (t, n = 44) => {
    const x = String(t || '').trim().replace(/\s+/g, ' ');
    return x.length > n ? x.slice(0, n).replace(/[\s,;.]+\S*$/, '') + '\u2026' : x;
  };
  const topic = String(m.head || '').replace(/^\s*\d+\.?\s*/, '');
  if (m.kind === 'gone') return `${topic} is gone from this version`;
  if (m.kind === 'added') return `Added to ${topic.toLowerCase()}: \u201c${clip(m.put)}\u201d`;
  if (m.kind === 'cut') return `Taken out of ${topic.toLowerCase()}: \u201c${clip(m.cut)}\u201d`;
  const short = String(m.cut).length <= 40 && String(m.put).length <= 40;
  return short ? `${topic}: ${clip(m.cut, 40)} \u2192 ${clip(m.put, 40)}`
    : `${topic} reworded`;
}

/* where it came from: the version it was not in, said plainly. No
   claim about who agreed what \u2014 nothing here knows that. */
function vdProv(m, a) {
  if (m.kind === 'gone') return `In ${a.was}, not in ${a.now}`;
  if (m.kind === 'added') return `New in ${a.now}`;
  return `Changed in ${a.now} \u00b7 was \u201c${String(m.cut || '').trim().slice(0, 60)
    + (String(m.cut || '').trim().length > 60 ? '\u2026' : '')}\u201d in ${a.was}`;
}

function renderVdoc(a) {
  const wrap = h('div', { class: 'jv ad' });
  const page = h('div', { class: 'doc-page' });
  const scroll = h('div', { class: 'doc-scroll ad-doc' }, page);
  const panel = h('div', { class: 'jv-panel ad-panel' });
  wrap.append(scroll, panel);

  const paintDoc = () => {
    page.replaceChildren(...a.versions[0].blocks.map(b => h(b.t === 'h2' ? 'h2' : 'p', {
      class: b.t === 'h2' ? 'doc-h2' : 'doc-p',
      contenteditable: 'true', spellcheck: 'false',
      oninput: (e) => { b.v = e.currentTarget.innerHTML; },
      html: b.v })));
  };
  const goTo = (head) => {
    const hit = [...page.querySelectorAll('.doc-h2')]
      .find(x => x.textContent.trim().toLowerCase() === String(head || '').trim().toLowerCase());
    if (!hit) return;
    hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
    hit.classList.add('is-lit');
    setTimeout(() => hit.classList.remove('is-lit'), 1400);
  };

  let q = '', open = null, filter = 'all', openRow = null;
  const fold = adFold(wrap);

  /* ── the same panel, counting a different thing ──────────────
     The playbook pane has a bar of the three positions, a filter
     and a search, and rows that wear their position's mark. A
     comparison has four kinds instead of three positions, and they
     behave the same way: a count you can see at a glance, a filter
     that puts you on one of them, and a mark on every row so the
     list reads without being read. */
  /* ── three moves, and a tail ──────────────────────────────
     Reworded, Added and Deleted are to a comparison what counter,
     accept and reject are to the review panel: the three things
     that happened, counted in the bar and named in the legend. A
     clause nobody touched is not a fourth kind of move — it is the
     panel's other list, the one the add-in keeps under its own
     heading at the foot, beside "not covered by this playbook". */
  const KINDS = [
    { k: 'changed', label: 'Reworded', cls: 'vd-c-changed' },
    { k: 'added', label: 'Added', cls: 'vd-c-added' },
    { k: 'cut', label: 'Deleted', cls: 'vd-c-cut' },
    { k: 'gone', label: 'Gone from this version', cls: 'vd-c-gone' },
  ];
  const SAME = { k: 'same', label: 'Untouched', cls: 'vd-c-same' };
  const countOf = (k) => a.marks.filter(m => m.kind === k).length;

  const paint = () => {
    panel.replaceChildren();
    const head = h('div', { class: 'jv-phead' });
    head.append(h('div', { class: 'jv-phead-top' },
      h('span', { class: 'jv-pbswitch' }, h('span', { class: 'jv-t' }, 'Changes')),
      h('span', { class: 'jv-grow' }),
      fold));
    /* no source line here: the artifact's own title names this
       version, every row says what the older one had, and each one
       opens it. A line repeating the file name under the title was
       a third copy of the same fact. */

    /* the bar: what moved, and how much of it */
    const stack = h('div', { class: 'jv-stack' });
    const BAR = [['vd-seg-changed', 'changed'], ['vd-seg-added', 'added'],
      ['vd-seg-cut', 'cut'], ['vd-seg-gone', 'gone']];
    let drew = 0;
    for (const [cls, k] of BAR) {
      const n = countOf(k);
      if (!n) continue;
      drew += n;
      const seg = h('div', { class: cls, style: `flex-grow:${Math.max(n, .6)}`,
        title: `${n} ${(KINDS.find(x => x.k === k) || {}).label}` }, String(n));
      seg.addEventListener('click', () => { filter = filter === k ? 'all' : k; paint(); });
      stack.append(seg);
    }
    if (drew) head.append(stack);

    /* search, and the filter beside it */
    const search = h('label', { class: 'jv-search2' });
    search.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" '
      + 'stroke="currentColor" stroke-width="2" stroke-linecap="round">'
      + '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>';
    search.append(h('input', { type: 'search', placeholder: 'Search', value: q,
      oninput: (e) => { q = e.currentTarget.value; paint(); } }));
    /* ── the filter, beside the search ──────────────────────
       The kinds were a row of pills under the bar, which is a lot
       of furniture for a panel 360px wide. They are a filter, so
       they are the filter: one control next to the search, each row
       of it wearing its mark and its count, the way the add-in's
       own filter does. */
    const cur = filter === 'all' ? null : KINDS.find(x => x.k === filter);
    const fBtn = h('button', { class: 'vd-fbtn' + (cur ? ' is-on' : ''),
      type: 'button', 'aria-haspopup': 'listbox',
      title: cur ? VD_MEANS[cur.k] : 'Filter by what moved',
      onclick: (e) => {
        e.stopPropagation();
        menu(fBtn, [
          { label: `All changes (${a.marks.filter(m => m.kind !== 'same').length})`,
            tick: filter === 'all', run: () => { filter = 'all'; paint(); } },
          { rule: true },
          ...KINDS.filter(x => countOf(x.k)).map(x => ({
            label: `${x.label} (${countOf(x.k)})`, tick: filter === x.k,
            html: VD_TILE[x.k] || '',
            run: () => { filter = x.k; paint(); } })),
        ]);
      } },
      cur ? h('span', { class: 'jv-ic ' + cur.cls, html: VD_TILE[cur.k] || '' }) : null,
      h('span', {}, cur ? cur.label : 'All changes'),
      h('span', { class: 'caret', 'aria-hidden': 'true' }));
    head.append(h('div', { class: 'jv-tools2' }, search, fBtn));
    panel.append(head);

    const list = h('div', { class: 'jv-plist' });
    const hit = (s) => !q || String(s).toLowerCase().includes(q.toLowerCase());
    /* ── one list, in the document's order ───────────────────
       It was bucketed under Reworded, Added, Untouched, which the
       panel next door does not do: the add-in lists clauses in the
       order they appear and lets the mark say what each one is. The
       headings also fought the bar and the filter, which already
       count and sort by kind — three ways to say the same thing.
       So the list is a list, and the clauses stay where the
       agreement put them. */
    const byKind = new Map(KINDS.map(k => [k.k, k]));
    /* the agreement's own order: clause 1, then 2, then 3 — the
       order the reader is reading in, not the order the comparison
       happened to produce */
    const at = (m) => {
      const n = /^\s*(\d+)/.exec(String(m.head || ''));
      return n ? Number(n[1]) : (m.n != null ? m.n : 999);
    };
    const seen = a.marks.filter(m => hit(m.head + ' ' + m.cut + ' ' + m.put));
    seen.filter(m => m.kind !== 'same' && (filter === 'all' || m.kind === filter))
      .slice().sort((x, y) => at(x) - at(y))
      .forEach((m, i) => {
        const kind = byKind.get(m.kind);
        if (kind) list.append(vdOne(m, kind, i));
      });
    /* the ones nobody touched: the comparison read them, and that
       is the whole of what there is to say about them */
    const same = filter === 'all'
      ? seen.filter(m => m.kind === 'same').slice().sort((x, y) => at(x) - at(y)) : [];
    if (same.length) {
      list.append(h('div', { class: 'jv-group' }, 'Untouched in this version'));
      same.forEach((m, i) => list.append(vdOne(m, SAME, 1000 + i)));
    }
    if (!list.children.length) {
      list.append(h('p', { class: 'vd-none' },
        q ? `Nothing here matches \u201c${q}\u201d.` : 'Nothing moved between the two versions.'));
    }
    panel.append(list);
  };

  /* ── one change, one tile ─────────────────────────────────
     The list used to print every change in full, which made a
     comparison of fourteen clauses a wall of small print with no
     shape. The playbook pane next door has the answer already: one
     line per clause, its mark on the left, and the reading only
     when you ask for it. So a change is a tile — the clause's name
     and what kind of move it was — and the wording, struck and
     underlined, is what opens underneath. */
  function vdOne(m, kind, i) {
    const key = kind.k + '#' + i;
    const isOpen = openRow === key;
    const it = h('div', { class: 'jv-pi' + (isOpen ? ' jv-open' : '') });
    const row = h('button', { class: 'jv-row2', type: 'button',
      onclick: () => {
        openRow = (isOpen || m.kind === 'same') ? null : key;
        paint(); goTo(m.head);
      } },
      h('span', { class: 'jv-ic ' + kind.cls, title: VD_MEANS[m.kind] || kind.label,
        html: VD_TILE[m.kind] || '' }),
      h('span', { class: 'jv-h' }, m.head),
      m.kind === 'same' ? null : h('span', { class: 'jv-chev', html: AD_CHEV }));
    it.append(row);
    if (isOpen && m.kind !== 'same') {
      /* no headline over the words: the row above is the clause's
         name and the words below are the change itself, struck and
         underlined. A bold line between them saying the same thing
         in a third form is furniture. */
      const d = h('div', { class: 'jv-pdetail vd-detail' });
      const body = h('p', { class: 'vd-body2' });
      for (const [k, t] of (m.c?.segments || [['t', m.put || m.cut || '']])) {
        body.append(k === 'del' ? h('del', {}, t)
          : k === 'ins' ? h('ins', {}, t) : document.createTextNode(t));
      }
      d.append(body);
      d.append(h('p', { class: 'vd-prov' }, vdProv(m, a)));
      /* the version this was read against, opened at a press */
      const was = a.full?.was || a.was;
      /* ── what the older version actually said ───────────────
         Not the whole file in a view of its own: the passage this
         row is a claim about, as a sheet at the foot of the panel.
         The file is still one press further, on the sheet. */
      const older = (m.c?.segments || []).length
        ? m.c.segments.filter(x => x[0] !== 'ins').map(x => x[1]).join('').trim()
        : (m.kind === 'gone' ? (m.cut || '') : '');
      /* one link, and the eye is already at the right edge of the
         row it belongs to */
      d.append(h('div', { class: 'ad-src ad-src--end' },
        h('button', { class: 'ad-link', type: 'button',
          title: 'What ' + a.was + ' says here',
          onclick: (e) => {
            e.stopPropagation();
            const segs = (m.c?.segments || []);
            adSrcSheet(wrap, a, m, { file: was, line: m.head, at: a.was + ' \u2192 ' + a.now,
              /* newest at the top: the reader is deciding about this
                 version, and what came before is what they scroll
                 back to — the same order the version menu uses */
              steps: [
                { name: a.now, note: 'this version', now: true,
                  quiet: m.kind === 'gone',
                  segments: m.kind === 'gone' ? null : (segs.length ? segs : null),
                  text: m.kind === 'gone'
                    ? 'The clause is not in this version.'
                    : (segs.length ? '' : (m.put || m.cut || '')),
                  moved: vdHeadline(m) },
                { name: a.was, note: 'as it stood',
                  quiet: !older,
                  text: older || 'Nothing here \u2014 the clause says this for the first time '
                    + 'in ' + a.now + '.' },
              ] });
          } }, 'View source')));
      it.append(d);
    }
    return it;
  }

  paintDoc();
  paint();
  return { body: wrap, where: () => 'the document' };
}
/* ══════════════ WHAT WAS ACTUALLY ATTACHED ══════════════
   A file chip in the thread was a name and an icon. In a prototype
   that is the one place the illusion breaks on contact: the whole
   conversation is about a document, and the document itself is the
   only thing nobody can look at. Every claim after it — this clause
   sits below our line, that column is the fallback — is checkable
   against something the reader cannot open.

   So the chip opens what it names. The text is the same text the
   reading and the redline are built from, not a second copy written
   to look convincing: the agreement's own clauses with the other
   side's marks still on them, the spreadsheet's own rows, the
   guide's own sentences.
------------------------------------------------------------------ */
function rdSourceDoc(name, pbId) {
  if (typeof ARTIFACTS === 'undefined') return null;
  const n = String(name || '');
  if (!n) return null;
  const id = 'src-' + n;
  if (ARTIFACTS[id]) return id;
  const esc = (t) => String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* a playbook that arrived as a spreadsheet opens as the sheet */
  if (/\.xlsx?$/i.test(n) && typeof rdSheet === 'function') {
    const sh = rdSheet(n);
    if (sh) {
      ARTIFACTS[id] = { id, kind: 'sheet', ext: 'xlsx', name: n.replace(/\.\w+$/, ''),
        sub: `${sh.rows.length} rows`,
        /* the grid sizes its own columns, and a sheet with none
           reaches past the end of the array on the first paint */
        sheets: [{ name: 'Positions', cols: sh.cols, rows: sh.rows,
          widths: sh.cols.map((c, i) => i === 0 ? 180 : 260) }] };
      return id;
    }
  }
  /* a guide written in prose opens as the guide */
  if (typeof RD_RULEBOOKS !== 'undefined' && RD_RULEBOOKS[n]) {
    const blocks = [];
    for (const sec of RD_RULEBOOKS[n]) {
      blocks.push({ t: 'h2', v: esc(sec.head) });
      for (const line of sec.lines) blocks.push({ t: 'p', v: esc(line) });
    }
    ARTIFACTS[id] = { id, kind: 'doc', ext: 'docx', name: n.replace(/\.\w+$/, ''),
      sub: 'As attached',
      versions: [{ name: 'As attached', when: 'Attached', by: 'You', blocks }] };
    return id;
  }
  /* an agreement opens as the agreement, with their marks on it */
  if (typeof RD_REVIEWS === 'undefined' || typeof JV_REVIEWS === 'undefined') return null;
  /* the same fallback the reading itself uses: a counterparty we
     have no seeded file for still has a document, and it is the one
     the rest of the turn is about */
  const r = RD_REVIEWS.find(x => x.who.test(n) && x.what.test(n))
    || RD_REVIEWS.find(x => x.who.test(n))
    || (pbId && RD_REVIEWS.find(x => x.what.test(n) && x.pb === pbId))
    || RD_REVIEWS.find(x => x.what.test(n))
    || (pbId && RD_REVIEWS.find(x => x.pb === pbId));
  const A = r && JV_REVIEWS[r.id];
  if (!A || !(A.clauses || []).length) return null;
  const blocks = [{ t: 'h1', v: esc(n.replace(/\.\w+$/, '')) }];
  const marked = (A.clauses || []).some(c => (c.segments || []).some(x => x[0] !== 't'));
  if (marked) blocks.push({ t: 'meta', v: 'As attached · their changes are tracked' });
  for (const c of A.clauses || []) {
    if (c.heading) blocks.push({ t: 'h2', v: esc(c.heading) });
    const segs = (c.segments || []).length ? c.segments : [['t', c.text || '']];
    blocks.push({ t: 'p', v: segs.map(([k, t]) => k === 'del' ? `<del>${esc(t)}</del>`
      : k === 'ins' ? `<ins>${esc(t)}</ins>` : esc(t)).join('') });
  }
  ARTIFACTS[id] = { id, kind: 'doc', ext: /\.pdf$/i.test(n) ? 'pdf' : 'docx',
    name: n.replace(/\.\w+$/, ''), sub: 'As attached',
    versions: [{ name: 'As attached', when: 'Attached', by: 'Them', blocks }] };
  return id;
}
