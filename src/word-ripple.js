/* ==================================================================
   Clavia for Word · "Ripple check".

   A clause is rarely changed alone. This follows a change through the
   rest of the agreement: which other clauses now read differently,
   clash with it or leave a gap. Clavia asks which change to follow,
   answers with fixes as change cards, and lists under them what only a
   person can decide. Rules over the sample wording and clause
   references, not a model. Loaded after word-silent.js.
   ================================================================== */

const RC_WORDS = { ...WA_WORDS, 120: 'one hundred and twenty', 150: 'one hundred and fifty', 180: 'one hundred and eighty' };
const rcDays = n => RC_WORDS[n] ? `${RC_WORDS[n]} (${n}) days` : `${n} days`;
/* the number of days or years written just where `re` points */
const rcNum = (text, re) => { const m = re.exec(text || ''); return m ? Number(m[1]) : null; };
const RC_RENEW = /non-renewal at least [^()]*\((\d+)\) days/i, RC_CONV = /for convenience on [^()]*\((\d+)\) days/i,
  RC_RISE = /increase fees[\s\S]*?upon [^()]*\((\d+)\) days/i, RC_DUE = /due within [^()]*\((\d+)\) days/i,
  RC_CURE = /cure the breach within [^()]*\((\d+)\) days/i, RC_YEARS = /continues for [^()]*\((\d+)\) years/i;

/* every numbered paragraph as it reads now, with its clause heading */
function rcDoc(bridge) {
  const d = wtDoc(bridge), paras = [];
  d.secs.forEach(s => s.paras.forEach(p => { const text = wrNorm(p); if (text) paras.push({ text, no: wrNo(text) || '', head: s.raw, name: s.head }); }));
  return { d, paras, find: re => paras.find(p => re.test(p.text)) };
}
/* the tracked changes, each tied to its clause. The opening paragraph has no number */
function rcChanges(bridge, doc) {
  return (bridge.changes ? bridge.changes() : []).map(x => {
    const now = wrNorm(x.now), p = doc.paras.find(q => q.text === now);
    return { now, was: wrNorm(x.was || ''), ins: x.ins, del: x.del, no: p ? p.no : '', label: p && p.no ? `${p.no} ${p.name}` : /effective date/i.test(now) ? 'Effective date' : x.head, head: p ? p.head : x.head };
  });
}

/* what one change reaches. fix: [words there now, words that mend it]; without one it is
   something for a person to decide */
function rcRipples(ch, doc) {
  const out = [], hit = (p, why, fix, more) => { if (p && p.text !== ch.now) out.push({ p, why, fix, from: ch.label, ...more }); };
  /* ways to settle a point, each an edit somewhere. Dropped where the words are not there */
  const ways = (...x) => ({ choices: x.filter(([, p, a]) => p && p.text.includes(a)).map(([label, p, a, b]) => ({ label, p, fix: [a, b] })) });
  const part = (p, re) => (re.exec(p?.text || '') || [])[1] || '\u0000';
  const has = re => re.test(ch.now), renew = doc.find(RC_RENEW), conv = doc.find(RC_CONV), rise = doc.find(RC_RISE), cure = doc.find(RC_CURE), term = doc.find(RC_YEARS), conf = doc.find(/confidential information in confidence/i);
  const N = renew && rcNum(renew.text, RC_RENEW), C = conv && rcNum(conv.text, RC_CONV), R = rise && rcNum(rise.text, RC_RISE);
  const riseRipple = () => {
    if (!rise || !renew || R > N) return;
    const find = (/upon ([^()]*\(\d+\) days)/i.exec(rise.text) || [])[1];
    const why = `A price rise needs ${R} days’ notice and leaving at renewal needs ${N}, so Customer can hear of a rise after the last day to leave.`;
    /* when the rise clause is the one that changed, it is the renewal clause it clashes with */
    out.push({ p: rise, why, fix: find ? [find.trim(), rcDays(N + 30)] : null, from: rise.text === ch.now ? `${renew.no} ${renew.name}` : ch.label });
  };
  if (has(RC_RENEW)) {
    riseRipple();
    if (conv && C < N) hit(conv, `Customer can still leave for convenience on ${C} days at any time, which makes the ${N}-day non-renewal notice matter mainly to Provider.`, null,
      ways(['No exit for convenience in the first year', conv, 'for convenience on', 'for convenience after the first year on'], [`Make the exit notice ${N} days too`, conv, part(conv, /for convenience on ([^()]*\(\d+\) days)/i), rcDays(N)]));
  }
  if (has(RC_RISE) && !has(RC_RENEW)) riseRipple();
  if (has(RC_YEARS)) {
    const years = rcNum(ch.now, RC_YEARS);
    if (rise && /contract year/i.test(rise.text)) hit(rise, `The initial term is now ${years} years, so fees can rise at most ${years - 1 === 1 ? 'once' : `${years - 1} times`} before renewal.`);
    if (conf && !/\b(years?|months?)\b/i.test(conf.text)) hit(conf, 'The term is shorter and this clause does not say how long confidentiality lasts after it ends.', ['in confidence and', 'in confidence for five (5) years after termination and']);
  }
  if (has(RC_DUE)) {
    const due = rcNum(ch.now, RC_DUE), late = doc.find(/^[\d.]+ late payments/i);
    if (late && /undisputed/i.test(ch.now) && !/undisputed/i.test(late.text)) hit(late, 'Only a correct and undisputed invoice now falls due, but interest still runs on any late payment.', ['Late payments', 'Late payments of undisputed amounts']);
    const span = part(cure, /cure the breach within ([^()]*\(\d+\) days)/i);
    if (cure) hit(cure, `Non-payment can be ended only after ${due} days to pay and ${rcNum(cure.text, RC_CURE)} more to cure: ${due + rcNum(cure.text, RC_CURE)} days from the invoice.`, null,
      ways(['Give non-payment only 15 days to cure', cure, `within ${span}.`, `within ${span}, or within fifteen (15) days for non-payment.`]));
    if (conv && /subject to payment/i.test(conv.text) && C <= due) hit(conv, `On termination for convenience after ${C} days’ notice, the last invoice can fall due after the Agreement has ended.`, null,
      ways(['Say payment survives termination', conv, 'up to the effective date of termination', 'up to the effective date of termination, which stays payable after it ends']));
  }
  if (/conflict/i.test(ch.now) && /\bSOW\b/.test(ch.now) && conv && /SOW/.test(conv.text)) hit(conv, 'A SOW can now override a section it names, which could include this right to terminate that SOW.', null,
    ways(['Stop a SOW overriding this right', conv, 'Customer may terminate', 'Whatever any SOW says, Customer may terminate']));
  if (/workmanlike|reasonable manner|standards/i.test(ch.ins || '') && cure) hit(cure, 'The standard of performance changed, so what counts as a material breach here changes with it.');
  if (has(RC_CONV) && !ch.was) {
    if (term) hit(term, 'With a right to leave for convenience, the committed term is in practice only the notice period.', null,
      ways(['No exit for convenience in the first year', conv, 'for convenience on', 'for convenience after the first year on']));
    const fees = doc.find(/pay the fees set out/i);
    if (fees) hit(fees, /in arrears/i.test(fees.text) ? 'Nothing says whether an early-termination fee applies. Fees are invoiced in arrears, so refunds matter less.' : 'Nothing says what happens to fees paid in advance, or whether an early-termination fee applies.', null,
      ways(['Add an early-termination fee', conv, 'subject to payment for', 'subject to payment of an early-termination fee of [amount] and for'], ['Say no fee applies', conv, 'subject to payment for', 'with no early-termination fee, subject to payment for']));
  }
  /* the effective date moves every date counted from it */
  const date = /entered into as of ([A-Z][a-z]+ \d{1,2}, \d{4})/.exec(ch.now);
  if (date && term && renew) {
    const end = new Date(date[1]), years = rcNum(term.text, RC_YEARS);
    end.setFullYear(end.getFullYear() + years); end.setDate(end.getDate() - 1);
    const last = new Date(end); last.setDate(last.getDate() - N);
    const say = x => x.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    hit(term, `Counted from ${date[1]}, the initial term now ends ${say(end)} and the last day to give notice of non-renewal is about ${say(last)}.`, null,
      { date: last, event: 'Last day to give notice of non-renewal' });
  }
  /* anything that points at the clause by its number */
  if (ch.no) doc.paras.filter(p => new RegExp(`\\b(clause|section)s? ${ch.no.replace('.', '\\.')}\\b`, 'i').test(p.text)).forEach(p => hit(p, `It refers to ${ch.no}, which changed.`));
  return out;
}
/* several changes can reach one place for the same reason: say it once */
const rcOnce = list => list.filter((x, i) => list.findIndex(y => y.p.no === x.p.no && (x.fix ? String(y.fix) === String(x.fix) : y.why === x.why)) === i);

/* the fixes as change cards, and under them what is left to a person */
function rcResult(S, bridge, found) {
  const fixes = found.filter(x => x.fix), checks = found.filter(x => !x.fix).sort((a, b) => a.p.no.localeCompare(b.p.no, undefined, { numeric: true }));
  const label = x => `${x.p.no} ${x.p.name}`;
  fixes.forEach(x => { x.before = x.p.text; x.after = x.p.text.replace(x.fix[0], x.fix[1]); });
  const put = x => ptPut(bridge, x);
  const parts = [];
  if (fixes.length) {
    const set = wcSet(fixes, {
      name: x => label(x), why: x => `Follows from ${x.from}. ${x.why}`,
      view: x => ({ before: x.before, after: x.after }),
      state: x => x.done ? 'ok' : x.no ? 'no' : null,
      accept: x => { x.done = put(x); }, reject: x => { x.no = true; },
      canRevert: x => !!x.no || !!(x.done && bridge.canUndoReplace),
      revert: x => { if (x.no) x.no = false; else { bridge.undo(x.done); x.done = null; } },
      goTo: x => bridge.goTo(x.p.head),
    });
    parts.push(h('div', { class: 'wr-sub' }, 'Fixes to accept'), set.card());
    S.rc = { fixes, redraw: set.draw, put }; S.foot = set.foot;
  } else { S.rc = null; S.foot = null; }
  if (checks.length) parts.push(h('div', { class: 'wr-sub' }, 'For you to decide'),
    ...checks.map(x => ptCard(bridge, { ...x, label: label(x), head: x.p.head, note: `Follows from ${x.from}` })));
  return h('div', { class: 'wr-stack' }, ...parts);
}

/* “accept all” or “reject all”, typed, acting on the cards on screen */
function rcTyped(w, text) {
  const m = w.S.rc, all = /\b(accept|reject)\b.*\b(all|everything)\b/i.exec(text);
  if (!m || !all) return false;
  w.me(text);
  const yes = /accept/i.test(all[1]), todo = m.fixes.filter(x => !x.done && !x.no);
  todo.forEach(x => { if (yes) x.done = m.put(x); else x.no = true; });
  m.redraw();
  w.bot(todo.length ? `${yes ? 'Accepted' : 'Rejected'} ${todo.length} fix${todo.length === 1 ? '' : 'es'}.` : 'Nothing is left to decide.');
  return true;
}

WT_UI.u_rip = (t, c) => {
  c.close(); let w;
  const run = (picked, doc) => {
    const found = rcOnce(picked.flatMap(x => x.reach)), fixes = found.filter(x => x.fix).length, checks = found.length - fixes;
    const places = new Set(found.map(x => x.p.no)).size, what = picked.length === 1 ? picked[0].ch.label : `${picked.length} changes`;
    if (!found.length) return w.bot(`I followed ${what} through the agreement and found nothing else it reaches with the checks I have.`);
    w.bot(`Following ${what}, ${places} ${picked.length === 1 ? 'other ' : ''}clause${places === 1 ? ' is' : 's are'} affected. ${fixes ? `${fixes} ${fixes === 1 ? 'has a fix' : 'have fixes'} you can accept` : 'None has a fix I can write'}${checks ? `, and ${checks} ${checks === 1 ? 'point is' : 'points are'} for you to decide` : ''}. These checks do not catch every knock-on.`,
      m => rcResult(w.S, c.bridge, found),
      [{ source: 'agreement', query: 'Read the whole agreement', count: `${doc.paras.length} paragraphs`, rows: doc.d.secs.map(s => ({ title: s.raw })) },
        { source: 'think', query: picked.length === 1 ? `Took the change to ${picked[0].ch.label}` : 'Took each tracked change in turn', count: `${picked.length}`, rows: picked.map(x => ({ title: x.ch.label, meta: `${x.reach.length} reached` })) },
        { source: 'think', query: 'Followed notice periods, dates, payment, term and clause references', count: `${places} clauses`, rows: found.map(x => ({ title: `${x.p.no} ${x.p.name}`, meta: `from ${x.from}` })) },
        ...(fixes ? [{ source: 'edit', query: 'Drafted the fixes', count: `${fixes}`, ms: 900 }] : [])]);
  };
  const begin = () => {
    if (!c.bridge.changes) return w.bot('I cannot read tracked changes here, so I have no change to follow.');
    const doc = rcDoc(c.bridge), all = rcChanges(c.bridge, doc).map(ch => ({ ch, reach: rcRipples(ch, doc) }));
    if (!all.length) return w.bot('There are no tracked changes in this document, so there is nothing to follow yet.');
    const live = all.filter(x => x.reach.length);
    if (!live.length) return w.bot(`I checked ${all.length} tracked change${all.length === 1 ? '' : 's'} and none of them reaches another clause with the checks I have.`);
    const moved = x => wtClip([x.ch.del, x.ch.ins].filter(Boolean).join(' → '), 34);
    const options = [...(live.length > 1 ? [{ name: 'All of them', d: `${live.length} changes reach other clauses`, run: () => run(live, doc) }] : []),
      ...live.slice(0, 8).map(x => ({ name: x.ch.label, d: `${x.reach.length} knock-on${x.reach.length === 1 ? '' : 's'} · ${moved(x)}`, run: () => run([x], doc) }))];
    w.ask('Which change should I follow through the agreement?', options);
  };
  w = waSession(c.bridge, c.chat, 'Check what my changes ripple into', begin); w.start();
  w.follow = text => rcTyped(w, text);
};
