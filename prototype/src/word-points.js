/* ==================================================================
   Clavia for Word · a point left to a person.

   Not everything found has one right wording. Such a point says what
   kind it is (a decision, a date, or something to know) and what can be
   done with it: pick a way to settle it, which drafts a change card; add
   a reminder; comment on the clause; or put it aside. Nothing reaches
   the document until a change is accepted or a button says so.
   Used by Ripple check and Read as the other side.
   ================================================================== */

const PT_KIND = { decide: 'Decide', date: 'Date', info: 'For information' };

/* a fix into the open document, looked up by clause number since an earlier one may have
   changed how the paragraph reads. A missing clause goes in at the end, numbered next */
function ptPut(bridge, x) {
  const doc = rcDoc(bridge);
  if (x.gap) { const n = Math.max(0, ...doc.d.secs.map(s => parseInt(s.num, 10) || 0)) + 1; return bridge.apply(`${n}. ${x.gap}`, `${n}.1 ${x.text}`, true, 'track'); }
  const cur = doc.paras.find(p => p.no === x.p.no && p.text.includes(x.fix[0]));
  if (!cur) return null;
  return bridge.swap ? bridge.swap(cur.text, ...x.fix) : bridge.edit(cur.text, cur.text.replace(...x.fix));
}

/* a day for the person's own calendar, as a file they open themselves */
function ptReminder(day, title, note) {
  const ymd = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const next = new Date(day); next.setDate(next.getDate() + 1);
  const esc = s => String(s).replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Clavia//Word add-in//EN', 'BEGIN:VEVENT', `UID:${Date.now()}@clavia`, `DTSTAMP:${ymd(new Date())}T000000Z`,
    `DTSTART;VALUE=DATE:${ymd(day)}`, `DTEND;VALUE=DATE:${ymd(next)}`, `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(note)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = h('a', { href: url, download: 'reminder.ics' }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* x: { label, why, note, head, p, kind, choices: [{label, p, fix} | {label, gap, text}], date, event } */
function ptCard(bridge, x) {
  const kind = x.choices?.length ? 'decide' : x.date ? 'date' : 'info';
  const box = h('div', { class: 'pt' });
  let mode = 'open', draft = null, commented = false, reminded = false;
  const btn = (label, fn, cls = '') => h('button', { type: 'button', class: 'pt-b' + cls, onclick: fn }, label);
  const jump = () => { if (x.head) bridge.goTo(x.head); };
  const comment = () => {
    const text = `Clavia: ${x.why}`;
    if (bridge.commentOn && x.p) bridge.commentOn(x.p.text, text); else bridge.comment(x.head, text);
    commented = true; draw();
  };
  const choose = ch => {
    const item = { ...ch, before: ch.gap ? '' : ch.p.text, after: ch.gap ? ch.text : ch.p.text.replace(...ch.fix) };
    draft = wcSet([item], {
      name: i => i.gap || `${i.p.no} ${i.p.name}`, why: i => i.failed ? `${i.label}. That clause has changed since, so make this edit by hand.` : i.label,
      view: i => ({ before: i.before, after: i.after }),
      state: i => i.done ? 'ok' : i.no ? 'no' : null,
      accept: i => { i.done = ptPut(bridge, i); i.failed = !i.done; }, reject: i => { i.no = true; },
      canRevert: i => !!i.no || !!(i.done && bridge.canUndoReplace),
      revert: i => { if (i.no) i.no = false; else { bridge.undo(i.done); i.done = null; } },
      goTo: i => { if (!i.gap) bridge.goTo(i.p.head); },
    });
    draft.item = item; mode = 'drafted'; draw();
  };
  const again = () => { const i = draft.item; if (i.done) { if (!bridge.canUndoReplace) return; bridge.undo(i.done); } draft = null; mode = 'open'; draw(); };
  const settled = (said, back) => h('div', { class: 'pt-card pt-done' }, h('span', {}, h('b', {}, x.label), h('small', {}, said)), btn('Undo', back, ' link'));
  function draw() {
    if (mode === 'dismissed') return box.replaceChildren(settled('Dismissed', () => { mode = 'open'; draw(); }));
    if (mode === 'kept') return box.replaceChildren(settled('Kept as it reads', () => { mode = 'open'; draw(); }));
    if (mode === 'drafted') return box.replaceChildren(draft.card(), btn('Choose again', again, ' link'));
    box.replaceChildren(h('div', { class: 'pt-card' },
      h('div', { class: 'pt-h' }, h('button', { type: 'button', class: 'pt-t', onclick: jump }, x.label), h('span', { class: 'pt-kind ' + kind }, PT_KIND[kind])),
      h('p', { class: 'pt-why' }, x.why),
      x.note ? h('small', { class: 'pt-note' }, x.note) : null,
      kind === 'decide' ? h('div', { class: 'pt-opts' }, ...x.choices.map(ch => btn(ch.label, () => choose(ch), ' opt')), btn('Keep as it reads', () => { mode = 'kept'; draw(); }, ' opt')) : null,
      h('div', { class: 'pt-f' },
        kind === 'date' ? btn(reminded ? 'Downloaded ✓' : 'Add reminder', () => { ptReminder(x.date, x.event, x.why); reminded = true; draw(); }, ' main') : null,
        h('button', { type: 'button', class: 'pt-b', disabled: commented, onclick: comment }, commented ? 'Commented ✓' : 'Add comment'),
        h('span', { class: 'jv-grow' }), btn('Dismiss', () => { mode = 'dismissed'; draw(); }, ' link'))));
  }
  draw();
  return box;
}
