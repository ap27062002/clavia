/* ---------- Board 4 + shareable: the list page's template picker works like "Add template" in the table:
   tick one or more templates, the chevron shows the columns inside, then "Use N templates" ---------- */
VL.tp = null;
/* the columns' kinds, so each shows the same type icon as in the table's Add template */
function tpType(c) {
  if (/expiry|deadline|rent review|date/i.test(c)) return 'Date';
  if (/period|notice to (end|stop)/i.test(c)) return 'Number';
  if (/cap\b|^rent$|price/i.test(c)) return 'Money';
  if (/mutual|renewal|break option|exclusivity|assignment|change of control|non-solicit|agreement type|governing law/i.test(c)) return 'Pick list';
  if (/playbook/i.test(c)) return 'Clause text';
  return 'Free text';
}
var TP_DLG = vlDlgHtml;
vlDlgHtml = function () {
  if (!RT4() || VL.dlg !== 'tpl') return TP_DLG();
  var t = VL.tp || (VL.tp = { q: '', on: {}, open: {} }), q = (t.q || '').trim().toLowerCase();
  var n = Object.keys(t.on).filter(function (k) { return t.on[k]; }).length;
  var h = '<div class="vl-dim" data-act="vlDlgClose"><div class="tp-card" role="dialog" aria-modal="true" aria-label="Review table templates" data-stop><div class="ncp tq"><div class="ncp-h"><b>Review table templates</b><button class="ib" data-act="vlDlgClose" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<label class="tq-s">' + I('search', 'ico-14') + '<input id="tp-q" placeholder="Search templates" value="' + esc(t.q || '') + '" data-in="vlTpQ" autocomplete="off"></label><div class="tq-l">';
  var shown = 0;
  VL_TPLS.forEach(function (x, i) {
    if (q && x[0].toLowerCase().indexOf(q) < 0) return; shown++;
    var on = !!t.on[i], open = !!t.open[i];
    h += '<div class="tq-i' + (on ? ' on' : '') + '"><div class="tq-hd"><button class="tq-pick" role="checkbox" aria-checked="' + on + '" data-act="vlTpTick" data-arg="' + i + '"><span class="cm-ck" aria-hidden="true">' + (on ? I('check', 'ico-12') : '') + '</span><span class="tq-t"><b>' + esc(x[0]) + '</b><span>' + pl(x[3], 'column') + '</span></span></button>'
      + '<button class="ib tq-chev' + (open ? ' tq-open' : '') + '" data-act="vlTpOpen" data-arg="' + i + '" aria-expanded="' + open + '" aria-label="Show the columns in ' + esc(x[0]) + '" data-tip="' + (open ? 'Hide columns' : 'Show columns') + '">' + I('chevD', 'ico-14') + '</button></div>';
    if (open) h += '<ul class="tq-cols">' + x[2].split(' · ').map(function (c) { return '<li>' + I(TYPE_ICO[tpType(c)] || 'tyText', 'ico-14') + '<span>' + esc(c) + '</span></li>'; }).join('') + '</ul>';
    h += '</div>';
  });
  if (!shown) h += '<p class="mf-e">No template matches \u201c' + esc(t.q.trim()) + '\u201d.</p>';
  return h + '</div><div class="ncp-f"><span class="grow"></span><button class="btn btn-sm" data-act="vlDlgClose">Cancel</button><button class="btn btn-sm btn-p" data-act="vlTpUse"' + (n ? '' : ' disabled') + '>' + (n ? 'Use ' + pl(n, 'template') : 'Use') + '</button></div></div></div></div>';
};
INPUT.vlTpQ = function (el) { VL.tp.q = el.value; var p = el.selectionStart; render(); var i = $('#tp-q'); if (i) { i.focus(); i.setSelectionRange(p, p); } };
/* the create page: one chip per chosen template, beside the Vault chip if there is one */
var TP_CREATE = vlCreate;
vlCreate = function () {
  var c = VL.create || {}, h = TP_CREATE(); if (!RT4() || !c.tpls || !c.tpls.length) return h;
  var chips = c.tpls.map(function (nm, i) { return '<span class="vl-modechip" data-act="vlTpOff" data-arg="' + i + '" title="Remove ' + esc(nm) + '">' + VL_ICON.layers + esc(nm) + '</span>'; }).join('');
  if (h.indexOf('<div class="vl-modebar">') >= 0) h = h.replace('<div class="vl-modebar">', '<div class="vl-modebar">' + chips);
  else h = h.replace('<div class="vl-ask">', '<div class="vl-ask hasmode"><div class="vl-modebar">' + chips + '</div>');
  return h.replace(/(<button class="vl-send" data-act="vlGo" aria-label="Send") disabled>/, '$1>');
};
var TP_GO = ACT.vlGo, TP_VAULT = ACT.vlVaultGo, TP_WAY = ACT.vlWay;
ACTS({
  vlTpTick: function (el) { var k = el.dataset.arg; VL.tp.on[k] = !VL.tp.on[k]; render(); },
  vlTpOpen: function (el) { var k = el.dataset.arg; VL.tp.open[k] = !VL.tp.open[k]; render(); },
  vlTpUse: function () {
    var names = VL_TPLS.filter(function (x, i) { return VL.tp.on[i]; }).map(function (x) { return x[0]; }); if (!names.length) return;
    var c = VL.create || {}; VL.dlg = null; VL.tp = null;
    VL.create = { chip: c.chip && c.chip.k === 'vault' ? c.chip : null, t: c.t || '', tpls: names }; S.page = 'tablesNew'; render(); var a = $('#vl-ask'); if (a) a.focus();
  },
  vlTpOff: function (el) { var c = VL.create; if (c && c.tpls) c.tpls.splice(+el.dataset.arg, 1); render(); },
  vlWay: function (el) { if (RT4() && el.dataset.arg === 'template') VL.tp = { q: '', on: {}, open: {} }; TP_WAY(el); var qi = $('#tp-q'); if (qi) qi.focus(); },
  vlVaultGo: function () { var keep = VL.create && VL.create.tpls; TP_VAULT(); if (keep && VL.create) { VL.create.tpls = keep; render(); } },
  vlGo: function () {
    var c = VL.create || {}; if (!RT4() || !c.tpls || !c.tpls.length) return TP_GO();
    var t = (c.t || '').trim(), list = c.tpls.length === 1 ? 'the ' + c.tpls[0] + ' template' : 'the ' + c.tpls.slice(0, -1).join(', ') + ' and ' + c.tpls[c.tpls.length - 1] + ' templates';
    var q = t || ('Set up a review table from ' + list + (c.chip && c.chip.k === 'vault' ? ' for every document in ' + c.chip.n : '') + '.');
    VL.create = null; vlRestoreName(); ask(q);
  }
});
