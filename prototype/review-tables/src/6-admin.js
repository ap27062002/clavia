/* ================================================================
   Templates (Documents · Column sets · Review table rules),
   Playbooks, Vault, and the areas this prototype leaves alone.
 ================================================================ */
var TEMPLATES = [
  ['Reseller Agreement', 'Agreement', 'Draft', 'v1', 0, 'matt', '27 Sept'], ['Mutual NDA', 'Agreement', 'Published', 'v4', 48, 'roger', '24 Sept'],
  ['Master Services Agreement – short form', 'Agreement', 'Published', 'v3', 34, 'roger', '17 Sept'], ['Order Form', 'Order form', 'Published', 'v5', 63, 'grace', '11 Sept'],
  ['One-way NDA', 'Agreement', 'Published', 'v2', 21, 'roger', '2 Sept'], ['Data Processing Addendum', 'Addendum', 'Published', 'v2', 27, 'roger', '29 Aug'], ['Notice of Non-renewal', 'Letter', 'Published', 'v1', 9, 'matt', '14 Aug']
];
function stPill(st) { var k = st === 'Published' || st === 'Approved' ? 'live' : st === 'Draft' ? 'draft' : 'archived'; return '<span class="pb-st" data-st="' + k + '"><span class="pb-st-ic">' + (k === 'live' ? STATE.v.svg : k === 'draft' ? STATE.tc.svg : STATE.nyv.svg) + '</span>' + st + '</span>'; }
function pageHead(title, btn) { return '<header class="ph"><h1 class="view-title">' + title + '</h1>' + (btn || '') + '</header>'; }
function renderTemplates() {
  var t = S.tplTab, ops = S.viewer === 'sofia';
  var h = '<div class="page" data-keep="tpl">' + pageHead('Templates', t === 'docs' ? '<button class="btn btn-p" data-act="stub" data-arg="New Template">' + I('plus', 'ico-14') + 'New Template</button>' : '')
    + '<div class="pg-tabs" role="tablist"><button role="tab" aria-selected="' + (t === 'docs') + '" data-act="tplTab" data-arg="docs">Documents <span class="n">' + TEMPLATES.length + '</span></button><button role="tab" aria-selected="' + (t === 'sets') + '" data-act="tplTab" data-arg="sets">Column sets <span class="n">' + COLSETS.length + '</span></button><button role="tab" aria-selected="' + (t === 'rules') + '" data-act="tplTab" data-arg="rules">Review table rules</button></div>';
  if (t === 'docs') {
    h += '<table class="lt"><thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Version</th><th>Used</th><th>Owner</th><th>Last updated</th></tr></thead><tbody>' + TEMPLATES.map(function (x) { return '<tr><td class="b">' + esc(x[0]) + '</td><td>' + x[1] + '</td><td>' + stPill(x[2]) + '</td><td>' + x[3] + '</td><td class="tnum">' + x[4] + '</td><td>' + av(x[5], 'av-20') + ' ' + PEOPLE[x[5]].name + '</td><td>' + x[6] + '</td></tr>'; }).join('') + '</tbody></table>';
  } else if (t === 'sets') h += renderSets(ops);
  else h += renderRules(ops);
  return h + '</div>';
}
function renderSets(ops) {
  if (S.editSet) return renderSetEditor(ops);
  var h = '<p class="lead">Saved, reusable groups of columns. Legal ops approves which sets everyone can use; drafts are only for the person who saved them.</p>'
    + '<table class="lt"><thead><tr><th>Name</th><th>Columns</th><th>Status</th><th>Owner</th><th>Used in</th><th>Last updated</th><th><span class="sr">Actions</span></th></tr></thead><tbody>';
  COLSETS.forEach(function (s) {
    h += '<tr><td class="b">' + esc(s.name) + '<div class="s">' + s.cols.map(function (k) { return COLDEF[k] ? COLDEF[k].name : k; }).join(' · ') + '</div></td><td class="tnum">' + s.cols.length + '</td><td>' + stPill(s.status) + '</td><td>' + av(s.owner, 'av-20') + ' ' + PEOPLE[s.owner].name + '</td><td class="tnum">' + s.used + ' tables</td><td>' + s.updated + '</td>'
      + '<td class="acts">' + (ops && s.status === 'Draft' ? '<button class="btn btn-sm btn-p" data-act="approveSet" data-arg="' + s.id + '">Approve</button>' : '') + (ops || s.owner === S.viewer ? '<button class="btn btn-sm" data-act="editSet" data-arg="' + s.id + '">Edit</button>' : '') + '</td></tr>';
  });
  h += '</tbody></table>';
  if (!ops) h += '<p class="s" style="margin-top:12px">Only legal ops can approve column sets. You are viewing as ' + esc(PEOPLE[S.viewer].name) + '.</p>';
  return h;
}
function renderSetEditor(ops) {
  var s = COLSETS.find(function (x) { return x.id === S.editSet; });
  var h = '<div class="crumb"><button class="link" data-act="closeSetEditor">' + I('arrowL', 'ico-12') + ' Column sets</button></div><div class="se-h"><h2 class="view-sub">' + esc(s.name) + '</h2>' + stPill(s.status) + '<span class="grow"></span>' + (ops && s.status === 'Draft' ? '<button class="btn btn-p" data-act="approveSet" data-arg="' + s.id + '">Approve</button>' : '') + '</div>'
    + '<table class="lt"><thead><tr><th>Column</th><th>Question</th><th>Answer type</th><th><span class="sr">Remove</span></th></tr></thead><tbody>';
  s.cols.forEach(function (k, i) {
    var d = COLDEF[k];
    h += '<tr><td class="b">' + esc(d.name) + '</td><td><label class="sr" for="sq-' + i + '">Question</label><input class="inp" id="sq-' + i + '" value="' + esc(d.q) + '" data-change="setQ" data-k="' + k + '"></td><td>' + esc(d.type) + '</td><td><button class="ib" data-act="setRemoveCol" data-arg="' + k + '" aria-label="Remove ' + esc(d.name) + '">' + I('x', 'ico-14') + '</button></td></tr>';
  });
  h += '</tbody></table><div class="se-add"><label class="sr" for="se-add">Add a column</label><select id="se-add" class="dv-sel" data-change="setAddCol"><option value="">Add a column…</option>' + Object.keys(COLDEF).filter(function (k) { return s.cols.indexOf(k) < 0 && !COLDEF[k].playbook; }).map(function (k) { return '<option value="' + k + '">' + esc(COLDEF[k].name) + '</option>'; }).join('') + '</select><span class="s">Changes save as you make them. Tables already run keep their columns.</span></div>';
  return h;
}
CHANGE.setQ = function (el) { COLDEF[el.dataset.k].q = el.value; touchSet(); toast('Saved.'); };
CHANGE.setAlways = function (el) { var k = el.dataset.k; COLDEF[k].always = el.checked; var i = RULES.always.indexOf(k); if (el.checked && i < 0) RULES.always.push(k); if (!el.checked && i >= 0) RULES.always.splice(i, 1); touchSet(); render(); toast('Saved. New runs follow it.'); };
CHANGE.setAddCol = function (el) { if (!el.value) return; var s = COLSETS.find(function (x) { return x.id === S.editSet; }); s.cols.push(el.value); touchSet(); render(); toast('Column added to ' + s.name + '.'); };
function touchSet() { var s = COLSETS.find(function (x) { return x.id === S.editSet; }); if (s) s.updated = NOW.label; }
ACTS({
  tplTab: function (el) { S.tplTab = el.dataset.arg; S.editSet = null; render(); },
  approveSet: function (el) { var s = COLSETS.find(function (x) { return x.id === el.dataset.arg; }); s.status = 'Approved'; s.updated = NOW.label; RULES.log.push(NOW.label + ' · ' + PEOPLE[S.viewer].name + ' approved ' + s.name); render(); toast(s.name + ' is approved. Everyone can use it now.', function () { s.status = 'Draft'; }); },
  editSet: function (el) { S.editSet = el.dataset.arg; render(); },
  closeSetEditor: function () { S.editSet = null; render(); },
  setRemoveCol: function (el) { var s = COLSETS.find(function (x) { return x.id === S.editSet; }), k = el.dataset.arg, i = s.cols.indexOf(k); s.cols.splice(i, 1); touchSet(); toast(COLDEF[k].name + ' removed from ' + s.name + '.', function () { s.cols.splice(i, 0, k); }); }
});

/* ---------- Review table rules ---------- */
function ruleRow(label, sub, control) { return '<div class="rr"><div><div class="rl">' + label + '</div>' + (sub ? '<div class="s">' + sub + '</div>' : '') + '</div><div class="rc">' + control + '</div></div>'; }
function sw(key, on, dis) { return '<label class="swrow sm"><input type="checkbox" data-change="rule" data-k="' + key + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '><span class="sw" aria-hidden="true"><i></i></span><span class="swl">' + (on ? 'On' : 'Off') + '</span></label>'; }
function locked(t) { return '<span class="lockd">' + I('lock', 'ico-12') + t + '</span>'; }
function renderRules(ops) {
  var dis = !ops;
  var h = '<p class="lead">Owned by legal ops' + (ops ? '' : ' (Sofia Marin). You can read these rules; only legal ops can change them') + '. Every table follows them. Changes save as you make them and are logged.</p><div class="rules">';
  h += '<section class="rs"><h3>Who can verify</h3>' + ruleRow('Legal team', 'Roger Bennett, Grace Coleman, Matt Rivera', sw('legal', RULES.legal, dis)) + ruleRow('Legal ops', 'Sofia Marin', sw('ops', RULES.ops, dis)) + ruleRow('Business users', 'Only on tables or columns they are given “Can check answers” on', sw('biz', RULES.biz, dis)) + '</section>';
  h += '<section class="rs"><h3>When an answer needs review</h3>' + ruleRow('Clavia isn’t fully sure', 'Mark it Needs review', sw('low', RULES.low, dis)) + ruleRow('Two different answers found', 'Mark it Needs review and show both', sw('two', RULES.two, dis)) + '</section>';
  h += '<section class="rs"><h3>What can leave a table</h3>' + ruleRow('Write to contract fields', 'Table columns are their own answers, not contract data', locked('Never')) + ruleRow('Export to Excel', 'All cells, with a Status column and clause links', sw('excel', RULES.excel, dis)) + ruleRow('Share', 'Verified cells only, unless the owner chooses to show the rest', locked('Verified only by default')) + '</section>';
  h += '<section class="rs"><h3>Re-runs and history</h3>' + ruleRow('Re-run column', 'Never overwrites a verified cell', locked('Locked')) + ruleRow('Changed answer', 'Goes back to Needs review; the old answer is kept', sw('changed', RULES.changed, dis))
    + ruleRow('Keep history for', 'Who did what, when, and from which clause', '<label class="sr" for="rk">Keep history for</label><select id="rk" class="dv-sel" data-change="ruleKeep"' + (dis ? ' disabled' : '') + '>' + ['3 years', '7 years', '10 years'].map(function (y) { return '<option' + (RULES.keep === y ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>') + '</section>';
  h += '<section class="rs"><h3>Change log</h3>' + (RULES.log.length ? RULES.log.slice().reverse().map(function (l) { return '<div class="s">' + esc(l) + '</div>'; }).join('') : '<div class="s">No changes yet.</div>') + '</section></div>';
  return h;
}
var RULE_NAMES = { legal: 'Legal team can verify', ops: 'Legal ops can verify', biz: 'Business users can verify when given permission', low: 'Answers Clavia isn’t sure of need review', two: 'Two answers need review', excel: 'Export to Excel', changed: 'Changed answers go back to Needs review' };
CHANGE.rule = function (el) { RULES[el.dataset.k] = el.checked; RULES.log.push(NOW.label + ' · ' + PEOPLE[S.viewer].name + ' turned ' + (el.checked ? 'on' : 'off') + ': ' + RULE_NAMES[el.dataset.k]); render(); toast('Saved. ' + RULE_NAMES[el.dataset.k] + ': ' + (el.checked ? 'on' : 'off') + '.'); };
CHANGE.ruleKeep = function (el) { RULES.keep = el.value; RULES.log.push(NOW.label + ' · ' + PEOPLE[S.viewer].name + ' set history to ' + el.value); render(); toast('Saved. History is kept for ' + el.value + '.'); };
CHANGE.ruleAlways = function (el) { if (!el.value) return; RULES.always.push(el.value); RULES.log.push(NOW.label + ' · ' + PEOPLE[S.viewer].name + ' always checks ' + COLDEF[el.value].name); render(); toast('Saved. ' + COLDEF[el.value].name + ' now always goes to a person in new runs.'); };
ACTS({ ruleUnalways: function (el) { var k = el.dataset.arg, i = RULES.always.indexOf(k); RULES.always.splice(i, 1); COLDEF[k].always = false; RULES.log.push(NOW.label + ' · ' + PEOPLE[S.viewer].name + ' stopped always checking ' + COLDEF[k].name); render(); toast('Saved.', function () { RULES.always.splice(i, 0, k); COLDEF[k].always = true; }); } });

/* ---------- Playbooks ---------- */
function renderPlaybooks() {
  return '<div class="page">' + pageHead('Playbooks', '<button class="btn btn-p" data-act="stub" data-arg="New Playbook">' + I('plus', 'ico-14') + 'New Playbook</button>')
    + '<table class="lt"><thead><tr><th>Name</th><th>Status</th><th>Clauses</th><th>Version</th><th>Owner</th><th>Last updated</th></tr></thead><tbody>'
    + PBLIST.map(function (p) { return '<tr class="click" data-act="openPlaybook" data-arg="' + p.id + '" tabindex="0"><td class="b">' + esc(p.name) + '</td><td>' + stPill(p.status) + '</td><td class="tnum">' + p.clauses + '</td><td>' + p.ver + '</td><td>' + av(p.owner, 'av-20') + ' ' + PEOPLE[p.owner].name + '</td><td>' + p.updated + '</td></tr>'; }).join('') + '</tbody></table></div>';
}
function renderPlaybook() {
  var p = PBLIST.find(function (x) { return x.id === S.pbId; }), rules = PBRULES[p.id];
  var back = S.pbBack ? '<button class="link" data-act="pbBack">' + I('arrowL', 'ico-12') + ' Back to the table</button>' : '<button class="link" data-act="nav" data-arg="playbooks|Playbooks">' + I('arrowL', 'ico-12') + ' Playbooks</button>';
  var h = '<div class="page"><div class="crumb">' + back + '</div><header class="ph"><h1 class="view-title">' + esc(p.name) + '</h1>' + stPill(p.status) + '<span class="s">' + p.ver + ' · ' + (p.side ? 'used for rows where our side is ' + p.side : '') + '</span></header>';
  if (!rules) return h + '<p class="lead">This playbook’s clauses work as they do in Clavia today.</p></div>';
  rules.forEach(function (r) {
    h += '<section class="pbc" id="rule-' + r.no + '"><h3><span class="n">' + r.no + '</span>' + esc(r.name) + '</h3>'
      + '<div class="pos"><span class="pl"><span class="pbr Within">' + PBM.Within + 'Standard position</span></span><p>' + esc(r.sp) + '</p></div>'
      + '<div class="pos"><span class="pl"><span class="pbr Outside">' + PBM.Outside + 'Not acceptable</span></span><p>' + esc(r.na) + '</p></div>'
      + '<div class="pos"><span class="pl"><span class="pbr Fallback">' + PBM.Fallback + 'Fallback</span></span><p>' + esc(r.fb) + '</p></div></section>';
  });
  var excs = []; TABLES.forEach(function (T) { Object.keys(T.exceptions).forEach(function (id) { var d = DOCS[id]; var pb = { id: PB(T, +id).pid }; if (pb && pb.id === p.id) excs.push({ T: T, d: d, e: T.exceptions[id] }); }); });
  if (excs.length) h += '<section class="pbc"><h3>Exceptions recorded in review tables</h3>' + excs.map(function (x) { return '<div class="s">' + esc(x.d.n) + ' · ' + esc(x.e.status === 'approved' ? 'approved by ' + PEOPLE[x.e.approver].name : 'waiting for ' + PEOPLE[x.e.approver].name) + ' · until ' + esc(x.e.end) + ' · in ' + esc(x.T.name) + '</div>'; }).join('') + '<p class="s">Listed here to read. They live in the table they were recorded in.</p></section>';
  return h + '</div>';
}
ACTS({ histFold: function () { S.histFold = !S.histFold; render(); }, pbBack: function () { var b = S.pbBack; S.pbBack = null; S.page = b.page; S.chatId = b.chatId; S.tableId = b.tableId; S.tableOpen = true; render(); } });

/* ---------- Vault ---------- */
function renderVault() {
  if (S.vaultId) {
    var v = VAULTS.find(function (x) { return x.id === S.vaultId; }), docs = DOCS.filter(function (d) { return d.vault === v.id && !d.uploaded; }), shown = docs.slice(0, S.vaultPage * 50);
    return '<div class="page"><div class="crumb"><button class="link" data-act="vaultOpen" data-arg="">' + I('arrowL', 'ico-12') + ' Vault</button></div>' + pageHead(esc(v.name), '<button class="btn btn-p" data-act="vaultAsk" data-arg="' + v.id + '">Ask Clavia</button>')
      + '<p class="lead">' + esc(v.src) + ' · ' + docs.length + ' files</p><table class="lt"><thead><tr><th>Name</th><th>Type</th><th>Our side</th><th>Status</th><th>Renews or ends</th><th>Length</th></tr></thead><tbody>'
      + shown.map(function (d) { return '<tr><td class="b"><span class="tile"><b>' + (/docx$/.test(d.file) ? 'DOC' : 'PDF') + '</b></span> ' + esc(d.n) + '</td><td>' + esc(d.t) + '</td><td>' + d.s + '</td><td>' + dstTag(d.status) + '</td><td class="tnum">' + fmt(d.r) + '</td><td class="tnum">' + d.N + ' pages</td></tr>'; }).join('') + '</tbody></table>'
      + (docs.length > shown.length ? '<button class="btn btn-sm" style="margin-top:12px" data-act="vaultMore">Show 50 more of ' + (docs.length - shown.length) + '</button>' : '') + '</div>';
  }
  return '<div class="page">' + pageHead('Vault', '<button class="btn btn-p" data-act="stub" data-arg="New Vault">' + I('plus', 'ico-14') + 'New Vault</button>')
    + '<table class="lt"><thead><tr><th>Name</th><th>Source</th><th>Files</th><th>Owner</th></tr></thead><tbody>'
    + VAULTS.map(function (v, i) { var n = DOCS.filter(function (d) { return d.vault === v.id && !d.uploaded; }).length; return '<tr class="click" data-act="vaultOpen" data-arg="' + v.id + '" tabindex="0"><td class="b">' + esc(v.name) + '</td><td>' + esc(v.src) + '</td><td class="tnum">' + n.toLocaleString('en-GB') + '</td><td>' + av(['matt', 'grace', 'roger', 'sofia', 'sofia'][i], 'av-20') + ' ' + PEOPLE[['matt', 'grace', 'roger', 'sofia', 'sofia'][i]].name + '</td></tr>'; }).join('') + '</tbody></table></div>';
}
ACTS({
  vaultOpen: function (el) { S.vaultId = el.dataset.arg || null; S.vaultPage = 1; render(); },
  vaultMore: function () { S.vaultPage++; render(); },
  vaultAsk: function (el) {
    var v = VAULTS.find(function (x) { return x.id === el.dataset.arg; }), ids = DOCS.filter(function (d) { return d.vault === v.id && !d.uploaded; }).map(function (d) { return d.id; });
    var C = newChat(S.viewer, 'Review: ' + v.name); C.msgs.push({ k: 'c', t: v.name + ' holds ' + ids.length + ' contracts. Pick the columns, narrow the set if you need to, then Run.' });
    C.msgs.push({ k: 'proposal', state: 'open', cfg: { name: v.name, docs: ids, filter: { q: '', types: [], sides: [], status: [], from: '', to: '', vaults: [v.id] }, filterDesc: 'Vault · ' + v.name, cols: [], pb: true, checker: 'grace' } });
    S.page = 'chat'; S.chatId = C.id; S.tableOpen = false; render();
  }
});

function renderStub() { return '<div class="page">' + pageHead(esc(S.stub || '')) + '<div class="stub">' + I('info', 'ico-20') + '<p>' + esc(S.stub) + ' works as it does in Clavia today. It is not part of the review tables prototype.</p></div></div>'; }

/* document status pills, in the app's own status colours */
function dstTag(st) { var k = { 'Draft': 'is-work', 'Out for signature': 'is-sign', 'Executed': 'is-done', 'Expired': 'is-old', 'Terminated': 'is-old' }[st] || 'is-old'; return '<span class="dst ' + k + '">' + esc(st) + '</span>'; }
