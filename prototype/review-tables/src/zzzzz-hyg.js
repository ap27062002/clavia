/* the "+ Add column" card, board 4 + shareable: the same Write layout as the Add columns dialog */
var HYG_CQ = cqHtml;
cqHtml = function () {
  var c = S.cq, T = curT(); if (!RT4() || !c || !T) return HYG_CQ();
  var ok = !!c.q.trim(), pv = c.pv, busy = !!(pv && pv.busy);
  var h = '<div class="ncp ncp3" data-stop role="dialog" aria-label="Add column"><div class="ncp-h"><b>Add column</b><button class="ib" data-act="cqClose" aria-label="Close" data-tip="Close">' + I('x', 'ico-14') + '</button></div>'
    + '<label class="fl fl-1" for="cq-name">Column name</label><input class="inp" id="cq-name" placeholder="e.g. Liability cap" value="' + esc(c.name) + '" data-in="cqName" autocomplete="off">'
    + '<span class="fl">Answer type</span><div class="ncp-type"><button class="ncp-tb" data-act="cqTypeMenu" aria-haspopup="listbox" aria-expanded="' + !!c.typeOpen + '">' + ncpTypeIco(c.type) + '<span>' + esc(c.type) + '</span>' + I('chevD', 'ico-12') + '</button>'
    + (c.typeOpen ? '<div class="ncp-tl" role="listbox">' + NCP_TYPES.map(function (t) { return '<button class="ncp-to' + (t === c.type ? ' on' : '') + '" role="option" aria-selected="' + (t === c.type) + '" data-act="cqType" data-arg="' + t + '">' + ncpTypeIco(t) + '<span>' + esc(t) + '</span></button>'; }).join('') + '</div>' : '') + '</div>';
  if (c.type === 'Pick list') h += '<label class="fl">Options</label><div class="cb-ob">' + c.options.map(function (o, i) { return '<span class="cb-o">' + esc(o) + '<button class="cb-ox" data-act="cqOptDel" data-arg="' + i + '" aria-label="Remove ' + esc(o) + '">' + I('x', 'ico-12') + '</button></span>'; }).join('')
    + '<input class="cb-oi" id="cq-opt" placeholder="' + (c.options.length ? 'Add option' : 'Type an option, then Enter') + '" data-enter="cqOptAdd" autocomplete="off"></div>';
  h += '<label class="fl" for="cq-q">Prompt</label><textarea class="inp rt4-in" id="cq-q" rows="3" placeholder="e.g. What is the liability cap, and what does it not cover?" data-in="cqQ">' + esc(c.q) + '</textarea>';
  if (busy) h += '<p class="ncp-st"><span class="sp-dot"></span>' + (pv.again ? 'Updating the 5 answers…' : 'Reading the first 5 documents…') + '</p>';
  h += '<div class="ncp-f"><span class="grow"></span><button class="btn btn-sm" data-act="cqPreview" data-tip="Answer the first 5 documents in the table"' + (ok && !busy ? '' : ' disabled') + '>Preview</button>'
    + '<button class="btn btn-sm btn-p" data-act="cqAdd"' + (ok && !busy ? '' : ' disabled') + '>' + (pv ? I('play', 'ico-12') + 'Run' : 'Add') + '</button></div>';
  return h + '</div>';
};
CHANGE.cqTypeSel = function (el) { var c = S.cq; c.type = el.value; if (c.type === 'Pick list' && !c.options.length) c.options = ['Yes', 'No']; cqSoon(true); render(); if (c.type === 'Pick list') { var o = $('#cq-opt'); if (o) o.focus(); } };
/* picking Pick list from the icon menu starts with Yes / No, as the old dropdown did */
var HYG_CQT = ACT.cqType;
ACTS({ cqType: function (el) { if (RT4() && S.cq && el.dataset.arg === 'Pick list' && !S.cq.options.length) S.cq.options = ['Yes', 'No']; HYG_CQT(el); } });
