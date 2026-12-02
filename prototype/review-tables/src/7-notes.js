/* ================================================================
   Design notes: optional, from the person menu. Numbered pins with
   what you can do, why, the pattern borrowed, and Phase 2 hooks.
 ================================================================ */
function currentScreen() {
  if (S.modal) return S.modal.kind || 'confirm';
  if (S.queue) return S.queue.done ? 'done' : 'queue';
  if (S.doc) return 'doc';
  if (S.pop && typeof showPop === 'function' && showPop()) return 'pop';
  if (S.page === 'home') return 'home';
  if (S.page === 'templates') return S.tplTab === 'rules' ? 'rules' : S.tplTab === 'sets' ? 'sets' : 'tpl';
  if (S.page === 'playbook') return 'playbook';
  if (S.page === 'table') { var T = curT(); if (S.panel && S.sel) return 'source'; return modeOf(T) === 'view' ? 'view' : 'shared'; }
  if (S.page === 'chat') {
    var C = getC(S.chatId); var T2 = C && C.tableId && getT(C.tableId);
    if (!T2) return 'proposal';
    if (T2.run.active) return 'running';
    if (!S.tableOpen) return 'card';
    return S.panel && S.sel ? 'source' : 'table';
  }
  return S.page;
}
var NOTES = {
  home: [
    { sel: '.composer', t: 'Ask in plain words', d: 'Ask about many contracts. Clavia answers and proposes a table when one helps. Try the renewal question, a counterparty (“What did we agree with Brightline?”), or “Review all our contracts”.', w: 'Ask Clavia stays the front door. No new menu item.', p: 'Legora and SpotDraft start tables from chat.', p2: 'Start from an Intake request or a Vault folder.' },
    { sel: '[data-act=plusMenu]', t: 'Direct start', d: '+ › New review table opens an empty set-up card.', p: 'Legora: Create › Tabular Review.' },
    { sel: '.rail-hist', t: 'Chat history', d: 'Tables live in the chat that made them. Tables shared with you sit above your own chats.', p2: 'A home outside the chat, only if usage shows the need.' },
    { sel: '.rail-user', t: 'Switch person', d: 'Be Matt, Grace, Roger, Sofia or Priya; skip to Wednesday when Grace has verified 512 answers.', w: 'Prototype only.' }
  ],
  proposal: [
    { sel: '.ntc [data-k=docs]', t: 'Documents', d: 'The set Clavia found, with its filter. Change opens Choose contracts.', p: 'Harvey and CoCounsel start from a folder; SpotDraft from its repository.' },
    { sel: '.ntc [data-k=cols]', t: 'Columns', d: 'A column set plus Playbook check. Edit columns opens sets, Add column and Describe what you need.', w: 'Defaults filled in; advanced settings behind Edit.', p: 'Harvey Column builder; Legora templates.' },
    { sel: '.ntc [data-k=side]', t: 'Our side, per row', d: 'Buyer or Seller, read from the parties.', p: 'Clavia first.' },
    { sel: '.ntc [data-k=pb]', t: 'Only published playbooks', d: 'One playbook per document type. DPAs are left unchecked while their playbook is a draft.', p2: 'Per-entity playbook variants.' },
    { sel: '.ntc [data-act=run]', t: 'Run in one click', d: 'Nothing runs until you click Run. Cancel leaves nothing behind.', w: 'The chat proposes; buttons act.' }
  ],
  running: [
    { sel: '.runbar', t: 'Progress and time left', d: 'Rows fill in as they are read. Open any finished cell, or leave.', p: 'Harvey and CoCounsel show progress on big runs.' },
    { sel: '.ttc', t: 'Leave and come back', d: 'The chat card and History keep the progress. You get a toast when it is ready.' }
  ],
  card: [
    { sel: '.ttc', t: 'The table in the thread', d: 'Name, counts and the first rows. Open table puts it beside the chat.', p: 'SpotDraft keeps tables in its chat; Clavia adds verification and playbook checks.' },
    { sel: '.h-chip', t: 'Reopen from History', d: 'The chip shows verified progress. Reopening restores the table as you left it.' }
  ],
  table: [
    { sel: '[data-act=queue]', t: 'Check N', d: 'The one primary button, showing how many cells are left to check. It opens a focused review queue, one cell at a time.', w: 'People always know what is left.', p: 'Clavia first.' },
    { sel: 'td.cell .pbcm', t: 'Playbook flags per cell', d: 'Nothing when the answer is within the playbook. A yellow flag for Fallback, a red flag for Outside. Hover for the rule.', w: 'Only what needs a look is marked.' },
    { sel: '.tbar', t: 'Four toolbar actions', d: 'Add documents, Column builder, Filter, More.' },
    { sel: 'td.cell', t: 'A cell', d: 'The answer, plus a yellow dot for medium extraction confidence (60–89%) or a red dot for low (under 60%). High confidence and verified answers stay quiet. Click for a short card; arrow keys move.', w: 'Never colour alone: every mark has a tooltip and a label.', p: 'Lexis shows confidence; Harvey verifies. Clavia does both.' },
    { sel: '.thb', t: 'Column header', d: 'Click to sort (A–Z, Z–A, off). The arrow opens Edit question, Filter, Hide, Remove.' },
    { sel: '.chat .composer', t: 'Ask a follow-up', d: 'Answers come from the table and cite cells as chips. If the table can’t answer, Clavia offers a column.', p: 'Harvey and Legora: chat over the table.' }
  ],
  pop: [
    { sel: '#cpop', t: 'A short card, not a panel', d: 'Answer (edit, copy), additional context, the source document and clause, who it is assigned to, Verify, extraction confidence and the playbook result.', w: 'The table stays in full view while you click through cells.', p: 'Harvey cell card, without flagging.' }
  ],
  source: [
    { sel: '.quote', t: 'The quoted clause', d: 'Clause, page and paragraph; Open document goes straight there.', w: 'No source, no answer.', p: 'Harvey citations; CoCounsel verbatim.' },
    { sel: '.sp-acts', t: 'Verify, Edit answer, Mark not in contract', d: 'Each keeps a name and date, with Undo.', w: 'One primary button.' },
    { sel: '.hist', t: 'History', d: 'Who, what and when. Re-runs never overwrite Verified.', p2: 'Scheduled re-runs.' },
    { sel: '[data-act=exception]', t: 'Record exception', d: 'Approver, reason and end date. A head-of-legal approval is asked for, not assumed.', p: 'Clavia first: an exception register per row.' }
  ],
  doc: [
    { sel: '.stepper', t: 'Step through contracts', d: 'In the table’s current order.', p: 'Harvey document view.' },
    { sel: '#hl', t: 'Highlighted clause' },
    { sel: '.dv-ans', t: 'This row’s answers', d: 'Each with a quick Verify; click to jump to its clause.' },
    { sel: '.divider', t: 'Drag to resize', d: 'Or use the arrow keys.' }
  ],
  queue: [
    { sel: '.rq-prog', t: 'Progress', d: 'Soonest notice deadline first, then left to right.' },
    { sel: '.rq-a .sp-acts', t: 'Decide, then the next cell', d: 'Verify (V), Edit answer (E), Mark not in contract. J and K move.', p: 'Clavia first.' }
  ],
  shared: [{ sel: '.shared-b', t: 'Shared with you', d: 'Reviewers and approvers see the table, not the owner’s chat.' }],
  view: [
    { sel: '.shared-b', t: 'Read-only view', d: 'Verified answers show with their clause. The rest show a dash until Legal verifies them.', w: 'Business-safe sharing.', p: 'Harvey and Legora share tables, but not filtered by verification.' },
    { sel: 'td.cell', t: 'Clause one click away', d: 'Click a verified answer to read its clause, or ask Legal in the comments.' }
  ],
  picker: [],
  cols: [{ sel: '.c2-l', t: 'What the table asks', d: 'Every column in the table, in order. Click one to edit it in the builder, or remove it.' }, { sel: '.cb-gen', t: 'Describe what you need', d: 'Clavia suggests columns as rows. Check each one, edit it if needed, then Add.', w: 'Clavia suggests; a person confirms.', p: 'Harvey Column builder; Hebbia drafts columns.' }, { sel: '.cb-t', t: 'The column builder', d: 'Name, question and answer type for every column, editable in place. Add column gives a blank row.' }, { sel: '[data-act=colSetsOpen]', t: 'Add from column set', d: 'Approved sets of columns. Adding one brings all its columns into the builder and the list.', p: 'Legora and Harvey templates.' }],
  exportDlg: [{ sel: '.xsum', t: 'Every cell, with its status', d: 'Excel keeps the status and a link to each clause.', p: 'Harvey’s export keeps review state.' }],
  share: [{ sel: '.swrow', t: 'Verified only by default', d: 'Business users see verified answers; the owner can show the rest, marked.', p: 'Clavia first.' }],
  sets: [{ sel: '.lt', t: 'Column sets', d: 'Legal ops approves which sets everyone can use. Drafts belong to whoever saved them.', p: 'Legora and Harvey templates.' }],
  rules: [{ sel: '.rules', t: 'Review table rules', d: 'Who verifies, what goes to To check, what can leave a table, how long history is kept.', w: 'One place, owned by legal ops; changes are logged.' }]
};
function renderNotes() {
  var cur = currentScreen(), list = NOTES[cur] || [];
  var h = '<aside class="drawer r" aria-label="Design notes"><div class="dr-h"><b>Design notes</b><button class="ib" data-act="notes" aria-label="Close design notes">' + I('x') + '</button></div><div class="dr-b">';
  list.forEach(function (n, i) {
    h += '<div class="note' + (S.hot === i ? ' hot' : '') + '" data-note="' + i + '"><span class="pn" aria-hidden="true">' + (i + 1) + '</span><dl><dd class="ttl">' + esc(n.t) + '</dd>' + (n.d ? '<dt>What you can do</dt><dd>' + esc(n.d) + '</dd>' : '') + (n.w ? '<dt>Why it works this way</dt><dd>' + esc(n.w) + '</dd>' : '') + '<dt>Pattern</dt><dd>' + esc(n.p || 'Clavia first.') + '</dd>' + (n.p2 ? '<dt>Phase 2 hook</dt><dd>' + esc(n.p2) + '</dd>' : '') + '</dl></div>';
  });
  if (!list.length) h += '<p style="padding:12px;color:var(--soft)">No notes for this screen.</p>';
  return h + '</div></aside>';
}
function placePins() {
  $$('.pin').forEach(function (p) { p.remove(); });
  if (!S.notes) return;
  (NOTES[currentScreen()] || []).forEach(function (n, i) {
    var el = $(n.sel); if (!el) return;
    var b = el.getBoundingClientRect(); if (!b.width && !b.height) return;
    var p = document.createElement('button');
    p.className = 'pin' + (S.hot === i ? ' hot' : ''); p.textContent = i + 1; p.setAttribute('aria-label', 'Note ' + (i + 1) + ': ' + n.t); p.dataset.act = 'hotNote'; p.dataset.arg = i;
    p.style.left = Math.max(4, Math.min(innerWidth - 400, b.left - 9)) + 'px'; p.style.top = Math.max(4, Math.min(innerHeight - 26, b.top - 9)) + 'px';
    document.body.appendChild(p);
  });
}

/* ---------- boot ---------- */
render();


