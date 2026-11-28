/* ------------------------------------------------------------------
   Improve prompt — the quill asks what it needs, then writes the
   prompt out properly, in front of you.

   What it writes is the house structure for asking a legal AI
   anything, in its order:

     Context          what matter, document or transaction this is
     Legal task       summarise, compare, draft, issue spot, extract,
                      rewrite, critique, analyse
     Audience         who will read the output, which sets the tone
                      and the level of detail
     Instructions     constraints, jurisdiction, assumptions,
                      governing law, sources, review standards
     Mode of output   table, outline, memo, chronology, issue list,
                      deposition digest, checklist

   Those five are the whole of it. A prompt that carries them comes
   back right the first time; a prompt that leaves one out gets an
   answer written for somebody else. So every rewrite carries all
   five, in that order, every time.

   The structure is how the prompt is built, not how it is written.
   Nothing is labelled: the parts are written as sentences and run
   together, because what the person reads back should be the prompt
   they would have written with more time, not a form with their
   words in the boxes. Each part therefore has to stand as a sentence
   on its own — "Write it for the board", not "Audience: the board".

   The person's own sentence becomes the Legal task, tidied, because
   that is the part they actually wrote. The other four are read off
   what the words imply: what kind of work this is decides the
   context, the reader, the standing instructions and the shape the
   answer comes back in.

   One press, one rewrite. Nothing is asked first — the press is the
   whole of the interaction, and anything the house assumed is there
   in plain words for the person to change by typing over it.

   The rewrite is shown being written. The mark goes to its `work`
   state, the old words are taken back a few at a time and the new
   ones are laid down after them, because a prompt that changes in
   one frame reads as the box losing your typing — the thing people
   fear most about a button that edits their words. Watching it
   happen is also the only way to learn the structure, which is the
   point of the feature.

   Nothing here calls a model. The prototype writes with rules, in
   the house's own voice; what matters at this stage is the shape of
   the interaction and of the prompt, not the sentence.

   initImprove(askEl, box, bar, before) puts the button in the bar and
   returns { sync }, which the composer calls whenever the box changes
   under it.
------------------------------------------------------------------ */

/* ── the five parts ──────────────────────────────────────────── */

const IMP_PARTS = ['context', 'task', 'audience', 'instructions', 'mode'];

/* The way people actually open a box: a greeting, a hedge, or an
   apology for asking. None of it is the request. */
const IMP_FILLER = /^(hey|hi|hello|ok|okay|so|just|quickly|please|pls|kindly|can you|could you|would you|i want to|i wanna|i need to|i need you to|i'd like to|help me|let's|lets)\b[\s,:-]*/i;

/* What is being asked for. First match wins, so the narrow ones come
   before the broad ones — "compare these two NDAs" is a comparison,
   not a review.

   Each kind carries the four parts the person did not write: the
   context their words imply, who the answer is for, the standing
   instructions for that kind of work, and the shape it should come
   back in. */
const IMP_KINDS = [
  {
    id: 'compare',
    when: /\b(compare|comparison|diff|difference|versus|vs\.?|which (one|of these)|side by side|benchmark)\b/,
    context: 'Two versions of the same paper, read side by side.',
    audience: 'Write it for me, in-house counsel — keep the terms of art.',
    instructions: [
      'Put the differences first and the terms that match second.',
      'For each difference, say which side it favours and what it would cost us to accept.',
    ],
    mode: 'Come back with a table of the differences, then one recommendation underneath it.',
  },
  {
    id: 'review',
    when: /\b(review|check|mark ?up|markup|redline|red-line|risk|vet|assess|look over|go through|is (this|it) (ok|okay|safe|fine)|can we sign)\b/,
    context: 'A contract we have been sent, read before we sign it.',
    audience: 'Write it for me, in-house counsel — keep the terms of art.',
    instructions: [
      'Check it against our playbook and flag every clause that departs from our preferred position.',
      'For each departure, quote the clause, rate the risk high, medium or low, and give fallback wording we would accept.',
      'Name anything our playbook requires that is missing.',
    ],
    mode: 'Come back with an issue list, highest risk first, with a clause number against each.',
  },
  {
    id: 'draft',
    when: /\b(draft|write|prepare|generate|create|produce|put together|rewrite|redraft|reword|amend|clause for)\b/,
    context: 'A document we are writing, from our own paper.',
    audience: 'I am the first reader, before it goes out.',
    instructions: [
      'Start from our standard template and our preferred positions in the playbook.',
      'Leave anything I must fill in as [square brackets], and flag any clause you had to invent.',
    ],
    mode: 'Give me the draft itself, then a short note on what you changed from the template and why.',
  },
  {
    id: 'find',
    when: /\b(find|search|look up|lookup|locate|which contracts?|how many|list( all)?|show me|where (is|are|do)|do we have|pull up)\b/,
    context: 'A question about paper we already hold.',
    audience: 'Write it for me, in-house counsel.',
    instructions: [
      'Search our own vault, contracts and past decisions — not the open web.',
      'Cite every source as the document name, the clause number and the date.',
      'If nothing matches, say so plainly instead of filling the gap.',
    ],
    mode: 'Give the answer first, then the sources it rests on.',
  },
  {
    id: 'summarise',
    when: /\b(summari[sz]e|summary|brief me|tl;?dr|key (terms|points)|what('s| is) in|overview|digest)\b/,
    context: 'A document someone needs the short version of.',
    audience: 'Write it for me, in-house counsel.',
    instructions: [
      'Lead with the three things that matter most to us commercially.',
      'Give a clause number for every fact.',
    ],
    mode: 'Keep it under 200 words: the three points, then the key terms — parties, term, value, renewal, liability cap, termination, governing law.',
  },
  {
    id: 'explain',
    when: /\b(explain|what does|what is|why (do|does|is|are)|how does|meaning of|in plain|help me understand)\b/,
    context: 'A term or a clause I need in plain words.',
    audience: 'Write it for someone who is not a lawyer.',
    instructions: [
      'Explain it in plain English, without the terms of art.',
      'Name the risk if we get it wrong.',
    ],
    mode: 'Keep it short: the explanation, then one worked example.',
  },
];

const IMP_GENERIC = {
  id: 'generic',
  context: 'In-house legal work at a software company.',
  audience: 'Write it for me, in-house counsel.',
  instructions: [
    'Work from our own playbooks, contracts and past decisions, and cite each one you rely on.',
    'If something is missing before you can answer, ask me for it rather than assuming it.',
  ],
  mode: 'Give the answer first, then the reasoning behind it.',
};

/* ── writing the five parts ──────────────────────────────────── */

/* the lower-case i of someone typing fast */
const impI = (s) => s.replace(/\bi\b/g, 'I').replace(/\bi'/g, "I'");
const impCap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Nobody types "NDA" with the shift key held. The rewrite is the
   finished version of the question, and the finished version spells
   the contracts' names the way the contracts do. */
const IMP_CASE = { saas: 'SaaS', mnda: 'mNDA', poc: 'PoC' };
const IMP_ACRO = new Set(['nda', 'msa', 'dpa', 'dpia', 'sow', 'sla', 'loi', 'rfp', 'rfi',
  'gdpr', 'ccpa', 'hipaa', 'eula', 'baa', 'tsa', 'ip']);
/* One pass over the words, with the set looked up rather than a second
   regex run against the same global one — a /g regex keeps its place
   between calls, and a .test() inside a .replace() of it skips every
   other match. */
const impAcronyms = (s) => s.replace(/\b[A-Za-z]{2,6}\b/g, (w) => {
  const k = w.toLowerCase();
  if (IMP_CASE[k]) return IMP_CASE[k];
  if (IMP_ACRO.has(k)) return k.toUpperCase();
  const one = k.slice(0, -1);                 // a plural keeps its small s
  if (k.endsWith('s') && IMP_CASE[one]) return IMP_CASE[one] + 's';
  if (k.endsWith('s') && IMP_ACRO.has(one)) return one.toUpperCase() + 's';
  return w;
});

/* Does it already end like a sentence? A question keeps its mark. */
const impStop = (s) => (/[.?!]$/.test(s) ? s : s + (/^(what|why|how|when|who|which|where|is|are|does|do|can|should|could|would)\b/i.test(s) ? '?' : '.'));

/* the sentence the person typed, tidied — everything the Legal task
   is built on top of */
function impCore(src) {
  let core = String(src || '').trim().replace(/\s+/g, ' ');
  if (!core) return '';

  /* Peel the pleasantries, but never the whole thing: "please" on its
     own is all the person wrote, and an empty prompt is not an
     improvement on it. A cut that leaves a dangling preposition —
     "help me with the DPA" down to "with the DPA" — took the verb
     with it, so that one is put back. */
  for (let i = 0; i < 3; i++) {
    const cut = core.replace(IMP_FILLER, '');
    if (!cut || cut === core) break;
    if (/^(with|about|on|for|in|of|to|at|by|from|the|a|an|my|our|this|that|these|those)\b/i.test(cut)) break;
    core = cut;
  }
  return core.replace(/\s+$/, '').replace(/[,;:]$/, '');
}

/* which kind of request this is, and therefore what it will ask */
function impKindOf(src) {
  const core = impCore(src).toLowerCase();
  return IMP_KINDS.find(k => k.when.test(core)) || IMP_GENERIC;
}

/* A request that already runs long has been thought about. It still
   gets the structure, but the standing instructions stay out of the
   way of the ones the person wrote themselves. */
const IMP_LONG = 'Follow the order I set out above, cite the clause or document behind every fact, and flag anything you are unsure of.';

function improvedPrompt(src) {
  const core = impCore(src);
  if (!core) return '';

  /* a stray "?" or an emoji is not a prompt with something wrong
     with it — there is nothing there to improve */
  if (!/[a-z]{2}/i.test(core)) return core;

  const kind = impKindOf(src);
  const parts = {
    context: kind.context,
    /* their own sentence is the Legal task — the only part they wrote */
    task: impStop(impCap(impI(impAcronyms(core)))),
    audience: kind.audience,
    instructions: kind.instructions.join(' '),
    mode: kind.mode,
  };

  /* Someone who wrote a paragraph has thought about it already, and
     the house instructions on top would bury their own. */
  if (core.length > 240) parts.instructions = IMP_LONG;

  /* The structure is how the prompt is built, not how it is written.
     Its five parts go in their order and nothing is labelled, because
     what the person reads back should be the prompt they would have
     written with more time, not a form with their words in the
     boxes. Each part therefore stands as a sentence of its own. */
  const all = IMP_PARTS.map(k => parts[k]).filter(Boolean);
  return all.filter((x, i) => all.indexOf(x) === i).join(' ');
}

/* ── the button and the writing ──────────────────────────────── */

/* The button is a pencil: the plain mark for "change what is written
   here". It sits with + and @ because all three act on the question
   rather than ending it, and it leans into its work while it writes. */
const IMP_PENCIL = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
  + 'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M4.5 19.5l3.2-.8 9.9-9.9a1.9 1.9 0 0 0-2.7-2.7l-9.9 9.9z"/>'
  + '<path d="M13.6 7.4l3 3"/>'
  + '<path d="M18.4 3l.65 1.75L20.8 5.4l-1.75.65L18.4 7.8l-.65-1.75L16 5.4l1.75-.65z"/></svg>';

const IMP_REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function initImprove(askEl, box, bar, before) {
  let busy = false;    // writing right now — declared first, the hover
                       // handlers below read it
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'iconbtn improve';
  btn.setAttribute('aria-label', 'Improve prompt');
  btn.setAttribute('data-tip', 'Improve prompt');
  /* A pencil, not the house mark: this one edits what you wrote, and
     the quill is what answers you. Two different jobs should not wear
     the same face in the same bar. */
  const quill = null;
  btn.innerHTML = IMP_PENCIL;
  bar.insertBefore(btn, before || null);

  /* it stirs under the pointer — the inkwell state, which is the mark
     saying it is ready rather than that anything is happening */
  const rest = (state) => quill && typeof quillState === 'function' && quillState(quill, state);
  btn.addEventListener('pointerenter', () => { if (!busy) rest('idle'); });
  btn.addEventListener('pointerleave', () => { if (!busy) rest('static'); });

  /* the ink the nib leaves while it writes — it runs under the box
     rather than through the words, so nothing is ever hidden behind it */
  const ink = document.createElement('span');
  ink.className = 'ask-ink';
  ink.setAttribute('aria-hidden', 'true');
  askEl.append(ink);

  let last = null;     // what the quill last wrote, so it is not rewritten
  let prev = null;     // what the person typed, kept for ⌘Z

  const sync = () => {
    if (busy) return;
    if (!box.value) box.style.height = '';   // sent: back to the box it was
    if (last !== null && box.value.trim() !== last) { last = null; prev = null; }
  };

  /* The docked composer grows as you type; the one on Home does not,
     because nobody types six lines into it by hand. The quill does, so
     it has to open the box it is writing into — otherwise the rewrite
     lands below the fold of a field two lines tall, and the person is
     left reading the end of a prompt they never saw the start of. */
  const MINI = askEl.classList.contains('ask-mini');
  const fit = () => {
    if (MINI) return;                        // its own grow handler has this
    box.style.height = 'auto';
    box.style.height = Math.min(box.scrollHeight, 260) + 'px';
  };

  /* the box is the composer's, not ours: every frame tells it the text
     changed, so the pill grows and Send lights up exactly as it does
     while a person types */
  const put = (text) => {
    box.value = text;
    box.dispatchEvent(new Event('input', { bubbles: true }));
    try { box.setSelectionRange(text.length, text.length); } catch {}
    fit();
    box.scrollTop = box.scrollHeight;        // follow the nib
  };

  function write(from, to, done) {
    if (IMP_REDUCED()) { put(to); return done(); }
    /* long rewrites are written faster, not for longer — past about a
       second and a half, watching stops being charming */
    const back = Math.min(380, 90 + from.length * 2.4);
    const fwd  = Math.min(1500, 420 + to.length * 6.5);
    const t0 = performance.now();
    const step = (now) => {
      const t = now - t0;
      if (t < back) {
        const p = t / back;
        put(from.slice(0, Math.round(from.length * (1 - p * p))));
        return requestAnimationFrame(step);
      }
      const p = Math.min(1, (t - back) / fwd);
      /* eases out at the end, the way a hand slows into a full stop */
      const e = 1 - Math.pow(1 - p, 1.6);
      put(to.slice(0, Math.round(to.length * e)));
      if (p < 1) return requestAnimationFrame(step);
      done();
    };
    requestAnimationFrame(step);
  }

  /* one press, one rewrite */
  function run() {
    const src = box.value.trim();
    if (busy) return;
    /* It is never greyed out — a mark that dims itself teaches people
       it is usually unavailable, and this one is available as soon as
       there is a sentence. Pressed with an empty box it says what it
       wants rather than doing nothing at all. */
    if (!src) {
      btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge');
      box.focus();
      return typeof toast === 'function' && toast('Write the question first — then I will tidy it.');
    }
    if (last !== null && src === last) {
      btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge');
      return typeof toast === 'function' && toast('That prompt is already as clear as Clavia can make it.');
    }
    const out = improvedPrompt(src);
    if (!out || out === src) {
      btn.classList.remove('nudge'); void btn.offsetWidth; btn.classList.add('nudge');
      return;
    }

    busy = true; prev = box.value;
    askEl.classList.add('is-improving');
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    box.readOnly = true;
    box.focus({ preventScroll: true });

    /* the state it uses everywhere else for "writing" — the nib moves,
       the feather does not bend */
    if (quill) rest('work'); else btn.classList.add('spin');

    write(prev.trim(), out, () => {
      busy = false; last = out;
      box.readOnly = false;
      askEl.classList.remove('is-improving');
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      /* the signature, then back to the inkwell */
      if (quill && typeof quillState === 'function') quillState(quill, 'done', 'static');
      /* the writing is done, so the reading starts — at the first word,
         not wherever the nib happened to stop */
      fit(); box.scrollTop = 0;
      btn.classList.remove('spin');
      sync();
    });
  }

  btn.addEventListener('click', (e) => { e.preventDefault(); run(); });

  box.addEventListener('keydown', (e) => {
    /* ⌘J / Ctrl+J — the same press from the keyboard, for the people
       who never take their hands off it */
    if ((e.metaKey || e.ctrlKey) && (e.key === 'j' || e.key === 'J')) { e.preventDefault(); return run(); }
    /* ⌘Z over a rewrite puts your own words back. Setting .value from
       script empties the browser's own undo stack, so the one key
       everyone presses after a change they did not like would do
       nothing at all unless we answer it ourselves. */
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && (e.key === 'z' || e.key === 'Z')
        && !busy && prev !== null && box.value.trim() === last) {
      e.preventDefault();
      put(prev);
      fit(); box.scrollTop = 0;
      last = null; prev = null;
    }
  });

  sync();
  return { sync, run };
}

/* ------------------------------------------------------------------
   The prompt library.

   The quill rewrites what you typed; this is the shelf of things
   already written. Every one of them is in the five-part structure,
   with the bits only you can know left as [square brackets], so
   picking one is both a head start and a worked example of what the
   quill is aiming at.

   They are the jobs this team does in a week, in the order they come
   up. Nothing clever — the value is that the structure is already
   there and the brackets say what is missing.
------------------------------------------------------------------ */
const PROMPT_LIB = [
  {
    n: 'Review an inbound NDA',
    d: 'Their paper, before we sign',
    t: 'An NDA a counterparty has sent us, read before we sign it. Review [the document]. '
      + 'Write it for me, in-house counsel — keep the terms of art. Measure it against our Mutual NDA playbook '
      + 'and flag every clause that departs from our preferred position. For each departure, quote the clause, '
      + 'rate the risk high, medium or low, and give fallback wording we would accept. '
      + 'Come back with an issue list, highest risk first, with a clause number against each.',
  },
  {
    n: 'Compare their redline with ours',
    d: 'What moved, and what it costs',
    t: 'Two versions of the same paper, read side by side: [our last draft] and [their redline]. '
      + 'Compare them. Write it for me, in-house counsel. Put the differences first and the terms that match '
      + 'second, and for each difference say which side it favours and what it would cost us to accept. '
      + 'Come back with a table of the differences, then one recommendation underneath it.',
  },
  {
    n: 'Summarise a contract for the business',
    d: 'The short version, in their words',
    t: 'A contract the business owner needs the short version of: [the document]. Summarise it. '
      + 'Write it for the business owner, in their words rather than legal ones. Lead with what they have to '
      + 'do and every date they are held to, and give a clause number for every fact. '
      + 'Keep it under 200 words.',
  },
  {
    n: 'Find what we agreed',
    d: 'Across the vault, with citations',
    t: 'A question about paper we already hold: what did we agree with [the counterparty] about [the point]? '
      + 'Search our own vault, contracts and past decisions — not the open web. Give the answer first, then '
      + 'cite the document name, clause number and date behind each part of it. If nothing matches, say so '
      + 'plainly instead of filling the gap.',
  },
  {
    n: 'Draft from our template',
    d: 'Our paper, ready to send',
    t: 'A document we are writing from our own paper: [what is needed] for [the counterparty]. '
      + 'Start from our standard template and our preferred positions in the playbook. Write it ready to send: '
      + 'plain language, no internal notes, anything I must fill in left as [square brackets], and flag any '
      + 'clause you had to invent. Give me the draft, then a short note on what you changed and why.',
  },
  {
    n: 'Explain a clause',
    d: 'Plain English, with the risk named',
    t: 'A clause I need in plain words: [the clause] in [the document]. Explain it. '
      + 'Write it for someone who is not a lawyer, without the terms of art. Say what it means for us in '
      + 'practice and name the risk if we get it wrong. Keep it short: the explanation, then one worked example.',
  },
  {
    n: 'Check a DPA',
    d: 'Against the privacy playbook',
    t: 'A data processing addendum sent to us for signature: [the document]. Review it. '
      + 'Measure it against our Data processing addendum playbook and flag every clause that departs from our '
      + 'preferred position. Look hardest at sub-processors, international transfers, security measures and '
      + 'breach notice. Come back with an issue list, highest risk first, with a clause number against each.',
  },
  {
    n: 'Prepare for a renewal',
    d: 'What we signed, what we would change',
    t: 'A contract coming up for renewal: [the document], due [the date]. Prepare me for the conversation. '
      + 'Write it for me, in-house counsel. Set out what we agreed, what has been difficult to live with, and '
      + 'the three changes worth asking for, with the clause behind each. Come back on one page.',
  },
];

/* ------------------------------------------------------------------
   The prompts this person wrote themselves.

   The library above ships with the house's eight. A prompt someone
   writes and would write again belongs on the same shelf, so the
   composer offers to keep it the moment what is in the box is not
   something the shelf already holds.

   `promptLib()` is the shelf as it stands: the house's, then theirs.
------------------------------------------------------------------ */

const promptSaved = () => {
  try { return (typeof state !== 'undefined' && state.savedPrompts) || []; }
  catch { return []; }
};
/* The eight the house ships with cannot be deleted from everybody,
   but they can be taken off this person's shelf — so a removed one is
   remembered by name rather than cut out of the file. Editing one
   does the same and keeps the edited copy as theirs. */
const promptGone = () => {
  try { return (typeof state !== 'undefined' && state.promptGone) || []; }
  catch { return []; }
};
const promptLib = () => PROMPT_LIB.filter(p => !promptGone().includes(p.n)).concat(promptSaved());

const promptWrite = (fn) => {
  try {
    if (typeof state === 'undefined' || !state) return;
    fn();
    if (typeof save === 'function') save();
  } catch {}
};

function promptDelete(name) {
  promptWrite(() => {
    const mine = promptSaved();
    if (mine.some(p => p.n === name)) state.savedPrompts = mine.filter(p => p.n !== name);
    else state.promptGone = [...promptGone(), name];
    state.pinnedPrompts = (state.pinnedPrompts || []).filter(n => n !== name);
  });
}

/* An edit to one of the house's becomes a copy of their own, which is
   the only honest way to let them change something they do not own. */
function promptUpdate(was, p) {
  promptWrite(() => {
    const mine = promptSaved();
    const next = { n: p.n, d: p.d || 'Yours', t: p.t, mine: true };
    if (mine.some(x => x.n === was)) {
      state.savedPrompts = mine.map(x => (x.n === was ? next : x));
    } else {
      state.promptGone = [...promptGone(), was];
      state.savedPrompts = [...mine, next];
    }
    if (was !== p.n) {
      state.pinnedPrompts = (state.pinnedPrompts || []).map(n => (n === was ? p.n : n));
    }
  });
}

/* the same words, however they were spaced or capitalised */
const promptKey = (t) => String(t || '').trim().replace(/\s+/g, ' ').toLowerCase();

/* Is this worth offering to keep? Not a greeting, not a line, and not
   something already on the shelf — including the one it was taken
   from, so picking a prompt and sending it does not offer to save it
   back again. */
function promptIsNew(text) {
  const t = String(text || '').trim();
  /* Enough to be a question rather than a greeting. It used to want
     forty characters and seven words, which is a long sentence —
     most real prompts fell under it and the offer looked as though
     it had been taken away. */
  if (t.length < 22 || t.split(/\s+/).length < 4) return false;
  const k = promptKey(t);
  return !promptLib().some(p => promptKey(p.t) === k);
}

/* A name it can be found by: the first sentence, cut at the first
   bracket so a filled-in prompt is not filed under one counterparty. */
function promptName(text) {
  let n = String(text || '').trim().replace(/\s+/g, ' ');
  const stop = n.search(/[.?!]\s/);
  if (stop > 12) n = n.slice(0, stop);
  n = n.split('[')[0].trim().replace(/[,;:–—-]$/, '');
  if (n.length > 52) n = n.slice(0, 49).replace(/\s\S*$/, '') + '…';
  return n.charAt(0).toUpperCase() + n.slice(1);
}

function promptSave(text) {
  const t = String(text || '').trim().replace(/\s+/g, ' ');
  if (!t) return null;
  const p = { n: promptName(t), d: 'Yours', t, mine: true };
  try {
    if (typeof state === 'undefined' || !state) return p;
    state.savedPrompts = [...promptSaved(), p];
    if (typeof save === 'function') save();
  } catch {}
  return p;
}

/* ------------------------------------------------------------------
   Editing a prompt.

   A window rather than an inline field, because a prompt is a
   paragraph: the thing being edited is the five-part structure, and
   it has to be read as a whole to be changed well.

   One field, not three. The name and the line under it in the
   library are read off the prompt itself — asking for them again
   made a form out of a piece of writing, and left two of its three
   fields saying what the third already said.
------------------------------------------------------------------ */
function openPromptEditor(p, onSave) {
  const dim = document.createElement('div');
  dim.className = 'pk-dim';
  dim.innerHTML = `
    <div class="pk-card pe-card" role="dialog" aria-modal="true" aria-label="Edit prompt">
      <header class="pe-head">
        <span class="pe-title">Edit prompt</span>
        <button type="button" class="pk-x" aria-label="Close">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </header>
      <div class="pe-body">
        <div class="pe-box">
          <textarea class="pe-t" spellcheck="false">${p.t || ''}</textarea>
          <div class="pe-ai"></div>
        </div>
        ${p.mine ? '' : '<p class="pe-note">This one ships with Clavia. Saving keeps your version '
          + 'on your shelf in place of it.</p>'}
      </div>
      <footer class="pk-foot">
        <span class="pk-acts">
          <button type="button" class="pk-cancel">Cancel</button>
          <button type="button" class="pk-add">Save</button>
        </span>
      </footer>
    </div>`;
  document.body.append(dim);

  const close = () => { dim.remove(); document.removeEventListener('keydown', key, true); };
  const key = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    /* ⌘↵ saves, the way it does in every box that holds a paragraph */
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); done(); }
  };
  function done() {
    const t = dim.querySelector('.pe-t').value.trim();
    if (!t) return;
    close();
    /* the name follows the words, the way it does for one saved
       straight out of the box */
    onSave({ n: promptName(t), d: p.mine ? (p.d || 'Yours') : 'Yours', t });
  }
  document.addEventListener('keydown', key, true);
  dim.addEventListener('click', (e) => { if (e.target === dim) close(); });
  dim.querySelector('.pk-x').addEventListener('click', close);
  dim.querySelector('.pk-cancel').addEventListener('click', close);
  dim.querySelector('.pk-add').addEventListener('click', done);

  /* ── Edit with AI ────────────────────────────────────────────
     The contract page's interaction, move for move: a quiet button
     that opens into a pill to write in, the pill saying "Rewriting"
     over the mark at work while it thinks, the new wording landing
     softly, and a shake and nothing said when the asking was not
     something it can do. */
  const row = dim.querySelector('.pe-ai');
  const body = dim.querySelector('.pe-t');
  let draft = '';

  const SEND_IC = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    + 'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  const qmark = (st) => (typeof quillEl === 'function'
    ? quillEl(st, { cls: 'pe-ai-mark' }) : Object.assign(document.createElement('span'), { className: 'pe-ai-mark' }));

  /* at rest */
  function shut() {
    row.innerHTML = '';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pe-aibtn';
    b.append(qmark('static'), Object.assign(document.createElement('span'), { textContent: 'Edit with AI' }));
    b.addEventListener('click', (e) => { e.stopPropagation(); open(); });
    row.append(b);
  }

  /* open, with whatever was being written still in it */
  function open(miss) {
    row.innerHTML = '';
    const pill = document.createElement('div');
    pill.className = 'pe-aipill' + (miss ? ' miss' : '');
    const inp = Object.assign(document.createElement('input'), {
      type: 'text', value: draft, placeholder: 'What should change?',
    });
    inp.setAttribute('aria-label', 'What should change?');
    const send = document.createElement('button');
    send.type = 'button';
    send.className = 'pe-aisend';
    send.innerHTML = SEND_IC;
    send.setAttribute('aria-label', 'Send');
    send.disabled = !inp.value.trim();
    inp.addEventListener('input', () => { draft = inp.value; send.disabled = !inp.value.trim(); });
    inp.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); go(inp.value.trim()); }
      if (e.key === 'Escape') { draft = ''; shut(); body.focus(); }
    });
    send.addEventListener('click', (e) => { e.stopPropagation(); go(inp.value.trim()); });
    pill.append(qmark('static'), inp, send);
    row.append(pill);
    requestAnimationFrame(() => {
      inp.focus({ preventScroll: true });
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
  }

  /* thinking about it */
  function working() {
    row.innerHTML = '';
    const pill = document.createElement('div');
    pill.className = 'pe-aipill busy';
    pill.append(qmark('work'), Object.assign(document.createElement('span'),
      { className: 'pe-aiw', textContent: 'Rewriting' }));
    row.append(pill);
  }

  function go(ask) {
    if (!ask) return;
    const next = promptAsk(body.value, ask);
    working();
    setTimeout(() => {
      if (!next || next === body.value.trim()) {
        /* the pill shakes, and says nothing — a rewrite nobody asked
           for is worse than a shrug */
        open(true);
        return;
      }
      body.value = next;
      body.classList.remove('fresh'); void body.offsetWidth; body.classList.add('fresh');
      draft = '';
      shut();
      if (typeof toast === 'function') toast('Prompt updated');
    }, 1100);
  }

  /* a click anywhere else in the window puts the pill away */
  dim.addEventListener('click', (e) => { if (!row.contains(e.target)) shut(); });

  shut();
  body.focus({ preventScroll: true });
  body.setSelectionRange(body.value.length, body.value.length);
}

/* ------------------------------------------------------------------
   Edit with AI, inside the prompt editor.

   The same pill the contract page puts under a clause — the quill, a
   line to say what should change, and send — doing the same kind of
   work on a prompt instead of on wording. It sits inside the box it
   edits, the way the composer's own bar sits inside the box you type
   into, so the words and the way to change them are one thing. Like that one it calls no
   model: a handful of plain instructions are worked out by rule, and
   anything else is declined rather than guessed at, because a rewrite
   nobody asked for is worse than a shrug.
------------------------------------------------------------------ */
const PA_SENT = (t) => t.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [t];
const PA_TIDY = (t) => t.replace(/\s{2,}/g, ' ').replace(/\s+([.,;:])/g, '$1').trim();
const PA_QUOTE = (x) => x.trim().replace(/^["“'‘]|["”'’]$/g, '').replace(/[.\s]+$/, '');

function promptAsk(text, ask) {
  const q = ask.trim().replace(/[.\s]+$/, '');
  const rx = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  /* take something out */
  let m = /^(?:please\s+)?(?:remove|delete|drop|cut|take out|lose)\s+(.+)$/i.exec(q);
  if (m) {
    const ss = PA_SENT(text);
    if (/\blast (?:sentence|line|bit)\b/i.test(m[1])) {
      return ss.length > 1 ? PA_TIDY(ss.slice(0, -1).join('')) : null;
    }
    /* "remove the sentence about X" takes the sentence; "remove X"
       takes the words. Without that distinction, asking for the
       sentence cut the phrase out of the middle of it and left the
       grammar in pieces. */
    const whole = /\b(sentence|line|part|bit)\b/i.test(m[1]);
    const what = PA_QUOTE(m[1].replace(/^(?:the|any|all)\s+/i, '')
      .replace(/^(?:sentence|part|bit|line|words?|reference)\s+(?:about|on|saying|that says|to|for)\s+/i, ''));
    const words = what.toLowerCase().split(/\W+/).filter(w => w.length > 3);
    if (!whole) {
      const at = text.toLowerCase().indexOf(what.toLowerCase());
      if (at >= 0) return PA_TIDY(text.slice(0, at) + text.slice(at + what.length));
    }
    const keep = ss.filter(x => !(words.length && words.every(w => x.toLowerCase().includes(w))));
    if (keep.length && keep.length < ss.length) return PA_TIDY(keep.join(''));
    /* nothing matched as a sentence — fall back to the words */
    const at = text.toLowerCase().indexOf(what.toLowerCase());
    return at >= 0 ? PA_TIDY(text.slice(0, at) + text.slice(at + what.length)) : null;
  }

  /* one thing for another */
  m = /^(?:please\s+)?(?:change|replace|swap|make)\s+(.+?)\s+(?:to|with|into|for)\s+(.+)$/i.exec(q);
  if (m) {
    const from = PA_QUOTE(m[1]), to = PA_QUOTE(m[2]);
    const hit = new RegExp(rx(from), 'i').exec(text);
    if (hit) return PA_TIDY(text.slice(0, hit.index) + to + text.slice(hit.index + hit[0].length));
    return null;
  }

  /* say more */
  m = /^(?:please\s+)?(?:add|also|and)\s+(.+)$/i.exec(q);
  if (m) {
    let line = PA_QUOTE(m[1]);
    line = line.charAt(0).toUpperCase() + line.slice(1);
    return PA_TIDY(text + ' ' + line + '.');
  }

  /* say less */
  if (/^(?:please\s+)?(?:make it )?(?:shorter|tighter|briefer|cut it down|trim)/i.test(q)) {
    const ss = PA_SENT(text);
    return ss.length > 2 ? PA_TIDY(ss.slice(0, Math.max(2, ss.length - 2)).join('')) : null;
  }

  return null;                                  // it would be a guess
}
