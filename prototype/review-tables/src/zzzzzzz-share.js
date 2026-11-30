/* ---------- Board 4 + shareable: Share for every role, and the "verified answers only" box back under General access ----------
   The owner sees Share | Export and can add people; editors and viewers get the same button with Export only.
   A viewer of a "verified only" table exports verified answers only (exportAs already enforces this). */
var SHV_TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8.3 2.6 2.6L12 5.4"/></svg>';
var SHV_HTML = shxHtml;
shxHtml = function () {
  var T = curT(); if (!RT4() || !T) return SHV_HTML();
  if (modeOf(T) !== 'owner') { S.shx = 'export'; return SHV_HTML().replace(/<div class="shx-seg"[\s\S]*?<\/div>/, '<p class="shv-sub">Export</p>'); }
  var h = SHV_HTML(); if (S.shx !== 'share' || !S.shxD || S.shxD.pick.length) return h;
  var on = !!S.shxD.verifiedOnly;
  return h.replace('<div class="sh2-foot">', '<button class="shv-row" role="checkbox" aria-checked="' + on + '" data-act="shvTick" data-keep-menu="1"><span class="shv-box">' + SHV_TICK + '</span><span>People who can view see verified answers only</span></button><div class="sh2-foot">');
};
ACTS({ shvTick: function () { S.shxD.verifiedOnly = !S.shxD.verifiedOnly; render(); } });
/* editors and viewers get the Share button too */
var SHV_RT = renderTable;
renderTable = function (T) {
  var h = SHV_RT(T); if (!RT4() || !T || modeOf(T) === 'owner' || h.indexOf('data-act="shxOpen"') >= 0) return h;
  var btn = '<button class="btn btn-sm tp-actions tp-ix" data-act="shxOpen" aria-haspopup="dialog" data-tip="Export this table"><svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>Share' + I('chevD', 'ico-12') + '</button>';
  return h.replace(/(<button class="ib" data-act="closeTable")/, btn + '$1');
};
var SHV_OPEN = ACT.shxOpen;
ACT.shxOpen = function (el) { SHV_OPEN(el); var T = curT(); if (RT4() && T && modeOf(T) !== 'owner') { S.shx = 'export'; render(); } };
