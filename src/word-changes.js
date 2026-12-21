/* A set of changes in the add-in chat, drawn as the editor's Changes tab draws them: one card
   per change, tick and cross on the card, Reject all and Accept all underneath (docked above the
   box). Nothing reaches the document until a change is accepted. */

const WC_I = d => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const WC_TICK = WC_I('<path d="m5 12.500 4.500 4.500L19 7.500"/>'), WC_CROSS = WC_I('<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>'), WC_BACK = WC_I('<path d="M9 7 4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 5"/>');

/* the status circle: changed, added, removed, or waiting on the person */
function wcMark(kind) {
  const [cls, d] = kind === 'Inserted' ? ['add', '<path d="M8 4.500v7M4.500 8h7"/>'] : kind === 'Deleted' ? ['del', '<path d="M4.500 8h7"/>']
    : kind === 'To resolve' ? ['ask', '<path d="M8 4.500v4.500M8 11.200v.100"/>'] : ['chg', '<path d="M4.500 6h6.500L9 4.200M11.500 10H5l2 1.800"/>'];
  return h('span', { class: 'wc-mk ' + cls, 'aria-hidden': 'true', html: `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round">${d}</svg>` });
}

/* what leaves and what arrives, with the few words before it to say where */
function wcParts(before, after) {
  const a = String(before || '').split(/\s+/).filter(Boolean), b = String(after || '').split(/\s+/).filter(Boolean);
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const del = a.slice(i, a.length - j).join(' '), ins = b.slice(i, b.length - j).join(' ');
  const lead = i ? (i > 4 ? '…' : '') + a.slice(Math.max(0, i - 4), i).join(' ') : '';
  return { lead, del, ins, kind: del && ins ? 'Replaced' : ins ? 'Inserted' : 'Deleted' };
}

/* how: view(it) -> { before, after, tag(draw) }, state(it) -> 'ok' | 'no' | null,
   accept(it), reject(it), revert(it), canRevert(it), goTo(it). Optional: name(it, kind) for the
   card's title, why(it) for a line under it, and words for what the buttons and the settled card say */
function wcSet(items, how) {
  const say = { yes: 'Accept', no: 'Reject', done: 'Applied', left: 'Not applied', ...how.words };
  let box = null, foot = null, lit = null;
  const pending = () => items.filter(x => !how.state(x));
  const ib = (icon, name, fn) => h('button', { class: 'ed-ib0', type: 'button', 'aria-label': name, title: name, html: icon, onclick: e => { e.stopPropagation(); fn(); } });
  const clip = x => x.length > 130 ? x.slice(0, 127) + '…' : x;
  /* one change, as the design system's position card: a status circle and what kind of change
     it is, the words that move, and a footer that says what can be done or what was done */
  const card = it => {
    const v = how.view(it), p = wcParts(v.before, v.after), state = how.state(it);
    const body = h('div', { class: 'wc-x', html: !p.del && !p.ins ? `Extra space removed: <ins>${wtEsc(clip(String(v.after).trim()))}</ins>`
      : (p.lead ? wtEsc(p.lead) + ' ' : '') + (p.del ? `<del>${wtEsc(clip(p.del))}</del> ` : '') + (p.ins ? `<ins>${wtEsc(clip(p.ins))}</ins>` : '') });
    const btn = (label, fn, cls = '') => h('button', { type: 'button', class: 'wc-b' + cls, 'aria-label': label, onclick: e => { e.stopPropagation(); fn(); draw(); } }, label);
    const foot = how.readOnly ? null : h('div', { class: 'wc-f' }, ...(!state
      ? [h('span', { class: 'jv-grow' }), btn(say.no, () => how.reject(it), ' ghost'), btn(say.yes, () => how.accept(it))]
      : [h('span', { class: 'wc-done' }, state === 'ok' ? say.done : say.left), h('span', { class: 'jv-grow' }), how.canRevert(it) ? btn('Undo', () => how.revert(it), ' ghost') : null]));
    return h('div', { class: 'ed-ch wc' + (lit === it ? ' on' : '') + (state ? ' settled' : ''), tabindex: '0', onclick: () => { lit = lit === it ? null : it; how.goTo && how.goTo(it); draw(); } },
      h('div', { class: 'wc-h' }, wcMark(p.kind), h('b', {}, how.name ? how.name(it, p.kind) : p.kind), h('span', { class: 'jv-grow' }), v.tag ? v.tag(draw) : null),
      how.why ? h('p', { class: 'wc-why' }, how.why(it)) : null, body, foot);
  };
  const drawFoot = () => {
    const left = pending(), back = items.filter(x => how.state(x) && how.canRevert(x));
    foot.replaceChildren(h('div', { class: 'wr-count' }, h('span', {}, left.length ? `${left.length} of ${items.length} left` : 'All reviewed'),
      back.length ? h('button', { type: 'button', class: 'wr-link', onclick: () => { [...back].reverse().forEach(x => how.revert(x)); draw(); } }, 'Undo all') : null,
      h('span', { class: 'jv-grow' }),
      h('button', { class: 'ed-pbtn', type: 'button', disabled: !left.length, onclick: () => { pending().forEach(x => how.reject(x)); draw(); } }, say.no.split(' ')[0] + ' all'),
      h('button', { class: 'ed-pbtn pri', type: 'button', disabled: !left.length, onclick: () => { pending().forEach(x => how.accept(x)); draw(); } }, say.yes.split(' ')[0] + ' all')));
  };
  const draw = () => { if (box) box.replaceChildren(...items.map(card)); if (foot) drawFoot(); };
  return { draw,
    card: () => { box = h('div', { class: 'wr-card wr-chg ed-pnl' }); draw(); return box; },
    /* only once the cards are on screen */
    foot: () => { if (!box || how.readOnly) return null; foot = h('div', { class: 'wr-card wr-chg wr-dock ed-pnl' }); drawFoot(); return foot; } };
}
