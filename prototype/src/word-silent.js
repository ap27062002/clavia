/* ==================================================================
   Clavia for Word · changes made without tracking, found as part of a
   version comparison.

   The other side sends a draft back. Their tracked changes show
   themselves; this finds the rest. The tracked changes are set aside,
   what is left is held against the earlier version, and every
   difference is an edit nobody marked. Each comes back as a change
   card: accept it, or reject it and the earlier wording goes back as a
   tracked change. Comparison is by rules over the text. Loaded after
   word-actions.js.
   ================================================================== */

/* the open document as it read before its tracked changes, and how each paragraph reads now */
function wsBase(bridge) {
  const d = wtDoc(bridge), tracked = bridge.changes ? bridge.changes().filter(x => x.was !== undefined) : [];
  const before = new Map(tracked.map(x => [wrNorm(x.now), wrNorm(x.was)])), now = new Map();
  const secs = d.secs.map(s => ({ head: s.head, raw: s.raw, paras: s.paras.map(p => {
    const cur = wrNorm(p), was = before.has(cur) ? before.get(cur) : cur;
    if (was) now.set(was, cur);
    return was;
  }).filter(Boolean) }));
  return { d, secs, now, tracked: tracked.length, readable: !!bridge.changes };
}

/* where our words go in a paragraph that also carries tracked changes: the shortest run of
   their words that appears in it once. null when the two overlap and a person has to do it */
function wsSpot(theirs, ours, cur) {
  const a = theirs.split(' '), b = ours.split(' ');
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  for (let k = 0; k <= Math.max(i, j); k++) {
    const l = Math.min(k, i), r = Math.min(k, j), find = a.slice(i - l, a.length - j + r).join(' ');
    if (find && cur.split(find).length === 2) return [find, b.slice(i - l, b.length - j + r).join(' ')];
  }
  return null;
}

/* rows: mine is their silent wording, theirs is the wording we sent */
function wsFind(base, sent) {
  const text = wrNorm(base.d.paras.map(b => b.v).join(' '));
  return wrCompare(base.secs, sent.secs).map(r => ({ ...r, cur: r.mine ? base.now.get(r.mine) ?? r.mine : '' }))
    /* anything already put back is not found again */
    .filter(r => r.kind === 'Missing' ? !text.includes(wrNorm(r.theirs)) : r.kind === 'Extra' ? !!r.cur : r.cur !== wrNorm(r.theirs))
    .map(r => {
      if (r.kind === 'Changed' && r.cur !== r.mine) { r.spot = wsSpot(r.mine, wrNorm(r.theirs), r.cur); r.manual = !r.spot || !base.bridge.swap; }
      /* a removed paragraph goes back after the last one left in its clause */
      if (r.kind === 'Missing') { const s = base.secs.find(x => x.raw === r.head); r.after = s && s.paras.length ? base.now.get(s.paras[s.paras.length - 1]) : null; }
      return r;
    });
}

const wsKind = r => ({ Changed: 'reworded', Extra: 'added', Missing: 'removed' })[r.kind];

/* null when it cannot be told: no tracked changes can be read, or there are none, in which
   case this is an ordinary comparison and nothing is singled out */
function wsSilent(bridge, earlier) {
  if (!earlier.secs || !bridge.changes) return null;
  const base = { ...wsBase(bridge), bridge };
  if (!base.tracked) return null;
  return { base, rows: wsFind(base, earlier) };
}
/* is this row of the comparison one of the unmarked edits */
const wsUnmarked = (found, r) => !!found && found.rows.some(s => r.kind === 'Extra' ? s.cur === wrNorm(r.mine) : s.theirs === r.theirs);

/* the unmarked edits as change cards, under the comparison file */
function wsCards(S, bridge, rows) {
  const put = r => {
    if (r.manual) return null;
    if (r.kind === 'Changed') return r.spot ? bridge.swap(r.cur, ...r.spot) : bridge.edit(r.cur, r.theirs);
    if (r.kind === 'Extra') return bridge.edit(r.cur, '');
    return (r.after && bridge.insertAfter?.(r.after, r.theirs)) || bridge.apply(r.head, r.theirs, true, 'track');
  };
  const set = wcSet(rows, {
    words: { done: 'Accepted', left: 'Rejected · earlier wording restored' },
    name: r => `${r.head.replace(/^[\d.]+\s*/, '')} · ${wsKind(r)}`,
    view: r => ({ before: r.theirs || '', after: r.mine || '', tag: r.manual ? () => h('span', { class: 'wc-tag' }, 'Restore by hand') : r.material ? () => h('span', { class: 'wc-tag' }, 'Matters') : null }),
    /* as in Word: accepting a change keeps it, rejecting it puts back what was there */
    state: r => r.kept ? 'ok' : r.done ? 'no' : null,
    accept: r => { r.kept = true; },
    reject: r => { if (r.manual) return bridge.goTo(r.head); r.done = put(r); },
    canRevert: r => !!r.kept || !!(r.done && bridge.canUndoReplace),
    revert: r => { if (r.kept) r.kept = false; else { bridge.undo(r.done); r.done = null; } },
    goTo: r => bridge.goTo(r.head),
  });
  const el = set.card(); S.ws = { rows, redraw: set.draw, put }; S.foot = set.foot; return el;
}

/* typed follow-ups that act on those cards. null when the words are not about them */
function wsTyped(S, text) {
  const w = S.ws, all = /\b(accept|reject|restore|keep)\b.*\b(all|everything|ours|theirs)\b/i.exec(text);
  if (!w || !all) return null;
  const back = /reject|restore/i.test(all[1]), todo = w.rows.filter(r => !r.done && !r.kept && !(back && r.manual));
  todo.forEach(r => { if (back) r.done = w.put(r); else r.kept = true; });
  w.redraw();
  return todo.length ? `${back ? 'Rejected' : 'Accepted'} ${todo.length} change${todo.length === 1 ? '' : 's'}${back ? ', so the earlier wording is back as tracked changes' : ''}.` : 'Nothing is left to decide.';
}
