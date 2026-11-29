/* ------------------------------------------------------------------
   One working card for every wait.

   Whenever Clavia does something that takes more than a moment, this
   card opens in the space where the result will appear. The look and
   behaviour never change; only the title, the subtitle and the steps
   do. From the PM's "One working card for every wait" artifact
   (claude.ai/artifact/Ubhu4ZhbciLkr2cDNtDEyV, 5 Nov), translated into
   the house design system: the Clavia quill as the mark, tokens.css
   colours, Geist, the document-panel card shadow.

   runWorkingCard(mount, opts) -> controller

     mount   where the result will appear; the card replaces its
             children and the caller paints the result after onDone
     opts    {
       title, sub            what Clavia is doing, with real names
       steps                 [[label, meta], ...] — meta appears after
                             a middle dot when the step finishes
       beat   (1000)         ms a scripted step stays active
       slow                  line shown under a step that runs long
       slowAfter (8000)      ms before the slow line appears
       failAt (-1)           script a failure at this step (demos)
       err                   the failure message for failAt
       onStep(i)             each time step i becomes active
       onDone()              after the last tick: hold 400ms, fade
                             250ms, then this — paint the result here
       onRetry(ctrl)         Try again pressed; default: resume the
                             script from the failed step
       onClose()             Close pressed on a failure
     }

   controller {
     el                      the card element
     hold()                  stop the script at the current step (for
                             real async work); release() to go on
     release(meta)           finish the held step, with its result
     fail(message)           the current step turns red; Try again
                             resumes from it, finished ticks kept
     finish()                tick every remaining step and leave
     cancel()                clear timers, remove the card
   }

   role="status" aria-live="polite"; prefers-reduced-motion stops the
   spinner and the transitions (working-card.css).
------------------------------------------------------------------ */

/* the four step states, drawn small — green tick, turning ring,
   dashed circle, red cross */
const WC_ICON = {
  done: '<svg class="wc-ic" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="currentColor"/><path d="M5.4 9.2l2.4 2.3 4.6-4.8" fill="none" stroke="var(--surface)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  active: '<svg class="wc-ic wc-spin" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7" fill="none" stroke="var(--line)" stroke-width="1.8"/><path d="M9 2a7 7 0 0 1 7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  pending: '<svg class="wc-ic" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.2 2.4"/></svg>',
  failed: '<svg class="wc-ic" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="currentColor"/><path d="M6.3 6.3l5.4 5.4M11.7 6.3l-5.4 5.4" stroke="var(--surface)" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

function runWorkingCard(mount, opts) {
  const steps = (opts.steps || []).map(s => Array.isArray(s) ? { label: s[0], meta: s[1] || '' } : { ...s });
  const beat = opts.beat || 1000;
  const slowAfter = opts.slowAfter ?? 8000;
  const states = steps.map(() => 'pending');
  let timers = [], slowT = null, at = -1, held = false, over = false;

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clear = () => { timers.forEach(clearTimeout); timers = []; clearTimeout(slowT); slowT = null; };

  const list = h('ol', { class: 'wc-steps' });
  const card = h('div', { class: 'wc-card', role: 'status', 'aria-live': 'polite' },
    h('div', { class: 'wc-head' },
      typeof quillEl === 'function' ? quillEl('work', { cls: 'wc-mark' }) : h('span', { class: 'wc-mark' }),
      h('div', { class: 'wc-title' }, opts.title || 'Working'),
      opts.sub ? h('div', { class: 'wc-sub' }, opts.sub) : null),
    list);

  const paint = (extra = {}) => {
    list.replaceChildren(...steps.map((s, i) => {
      const st = states[i];
      const row = h('li', { class: 'wc-step is-' + st },
        h('span', { class: 'wc-ic-slot', html: WC_ICON[st] }),
        h('span', { class: 'wc-lbl' }, s.label,
          st === 'done' && s.meta ? h('span', { class: 'wc-m' }, ' · ' + s.meta) : null));
      if (st === 'active' && extra.slowAt === i && opts.slow)
        row.append(h('span', { class: 'wc-note' }, 'Still working. ' + opts.slow));
      if (st === 'failed')
        row.append(h('span', { class: 'wc-note is-bad' }, extra.message || opts.err || 'Something went wrong.'));
      return row;
    }));
    card.querySelector('.wc-actions')?.remove();
    if (extra.failed) card.append(h('div', { class: 'wc-actions' },
      h('button', { class: 'pb-btn pb-btn--primary wc-btn', type: 'button',
        onclick: () => { opts.onRetry ? opts.onRetry(ctrl) : ctrl.resume(); } }, 'Try again'),
      h('button', { class: 'pb-btn wc-btn', type: 'button',
        onclick: () => { clear(); opts.onClose ? opts.onClose() : leave(); } }, 'Close')));
  };

  const quill = card.querySelector('.cq');
  const leave = () => {
    if (over) return; over = true; clear();
    if (quill && typeof quillState === 'function') quillState(quill, 'done');
    later(() => card.classList.add('wc-leaving'), 400);
    later(() => { card.remove(); opts.onDone?.(); }, 650);
  };
  const watchSlow = (i) => {
    clearTimeout(slowT);
    if (!opts.slow) return;
    slowT = setTimeout(() => { if (states[i] === 'active') paint({ slowAt: i }); }, slowAfter);
  };
  const activate = (i) => {
    at = i; states[i] = 'active'; paint(); watchSlow(i); opts.onStep?.(i);
    if (opts.failAt === i) { later(() => ctrl.fail(opts.err), beat); return false; }
    return true;
  };
  const tick = (i, meta) => {
    if (meta != null) steps[i].meta = meta;
    states[i] = 'done'; clearTimeout(slowT); paint();
  };
  const run = (from) => {
    clear();
    for (let i = from; i < steps.length; i++) {
      const t0 = (i - from) * beat;
      later(() => { if (!activate(i)) return; }, t0);
      if (opts.failAt === i) return;
      if (steps[i].wait) {
        /* the script stops here; the caller's real work releases it */
        later(() => { held = true; }, t0);
        return;
      }
      later(() => tick(i), t0 + beat);
    }
    later(leave, (steps.length - from) * beat + 20);
  };

  const ctrl = {
    el: card,
    hold() { if (at >= 0) { steps[at].wait = true; held = true; clear(); watchSlow(at); } },
    release(meta) {
      if (!held && at < 0) return;
      held = false; steps[at] && (steps[at].wait = false);
      tick(at, meta);
      if (at + 1 < steps.length) later(() => run(at + 1), 180); else later(leave, 20);
    },
    resume() { states[at] = 'pending'; paint(); run(at); },
    fail(message) {
      clear(); held = false;
      if (at < 0) at = 0;
      states[at] = 'failed'; paint({ failed: true, message });
    },
    finish(metas) {
      clear(); held = false;
      steps.forEach((s, i) => { if (states[i] !== 'done') { if (metas?.[i] != null) s.meta = metas[i]; states[i] = 'done'; } });
      paint(); leave();
    },
    cancel() { clear(); over = true; card.remove(); },
  };

  if (mount) { mount.replaceChildren(card); }
  run(0);
  return ctrl;
}
