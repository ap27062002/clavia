/* ---------- Board 4 + shareable: a single Wrap text icon, and Share as an icon button ---------- */
var HD_WRAP_IC = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h13a3 3 0 0 1 0 6h-4"/><path d="m14.5 16 -2 2 2 2"/><path d="M4 18h5"/></svg>';
var HD_RT = renderTable;
renderTable = function (T) {
  var h = HD_RT(T); if (!RT4() || !T) return h;
  var on = !!V(T).wrap;
  h = h.replace(/<span class="wrapt"[\s\S]*?<\/span>/, '<button class="ib hd-wrap' + (on ? ' on' : '') + '" data-act="hdWrap" aria-pressed="' + on + '" aria-label="Wrap text" data-tip="' + (on ? 'Wrap text: on' : 'Wrap text') + '">' + HD_WRAP_IC + '</button>');
  /* Share: the icon only, with its name as the tooltip */
  h = h.replace(/(<button class="btn btn-sm tp-actions tp-ix" data-act="shxOpen")([^>]*)>([\s\S]*?)<\/button>/, function (m, a, attrs, inner) {
    var ic = (inner.match(/<svg[\s\S]*?<\/svg>/) || [''])[0];
    return '<button class="ib hd-share" data-act="shxOpen"' + attrs.replace(/ data-tip="[^"]*"/, '') + ' aria-label="Share" data-tip="' + (modeOf(T) === 'owner' ? 'Share' : 'Export') + '">' + ic + '</button>';
  });
  return h;
};
ACTS({ hdWrap: function () { ACT.wrapSet({ dataset: { arg: V(curT()).wrap ? '0' : '1' } }); } });
/* the review button reads "Review mode" with the amber to-review icon; the count stays in its tooltip */
var HD_REV_IC = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.2 1.2L7 5"/><path d="m3.5 12 1.2 1.2L7 11"/><circle cx="5" cy="18" r="1.4"/></svg>';
var HD_RT2 = renderTable;
renderTable = function (T) {
  var h = HD_RT2(T); if (!RT4() || !T) return h;
  return h.replace(/<button class="qa" data-act="revGo">[\s\S]*?<span>(Review [^<]+)<\/span><\/button>/, function (m, lbl) {
    return '<button class="qa hd-rev" data-act="revGo" data-tip="' + esc(lbl) + '" aria-label="Review mode: ' + esc(lbl) + '">' + nrIcon() + '<span>Review mode</span></button>';
  });
};
/* Save: the icon only (a floppy disk), with Save as its tooltip; it still opens the Save menu */
var HD_SAVE_IC = '<svg class="ico ico-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8 4v5h7V4"/><rect x="8" y="13" width="8" height="7" rx=".5"/></svg>';
var HD_RT3 = renderTable;
renderTable = function (T) {
  var h = HD_RT3(T); if (!RT4() || !T) return h;
  return h.replace(/<button class="btn btn-sm tp-actions tp-save" data-act="saveMenu"[^>]*>[\s\S]*?<\/button>/, '<button class="ib hd-share hd-save" data-act="saveMenu" aria-haspopup="menu" aria-label="Save" data-tip="Save">' + HD_SAVE_IC + '</button>');
};
/* its menu hangs from the icon the way Share's panel does: right edges lined up, 10px below, a caret pointing at the icon */
var HD_SAVE_MENU = ACT.saveMenu;
ACTS({ saveMenu: function (el) {
  if (!RT4() || !el.classList.contains('hd-save')) return HD_SAVE_MENU(el);
  var T = curT(), items = [{ t: 'Save as template', act: 'saveTpl', icon: 'layers' }];
  if (modeOf(T) === 'owner') items.push({ t: T.inVault ? 'Saved to Vault' : 'Save to Vault', act: 'saveVault', icon: 'vlt', disabled: !!T.inVault });
  var b = el.getBoundingClientRect(), w = 220;
  openMenu(el, items, 'save', null, { w: w, cls: 'hd-savem', x: Math.max(8, Math.round(b.right - w)), y: Math.round(b.bottom + 10) });
} });
/* the account menu opens beside the profile picture in the rail, not at the bottom of the window */
var HD_USER = ACT.userMenu;
ACTS({ userMenu: function (el) {
  HD_USER(el); if (!RT4() || !S.menu) return;
  var b = el.getBoundingClientRect(), r = $('.rail'), rr = r ? r.getBoundingClientRect() : b;
  S.menu.x = Math.round(rr.right + 8); S.menu.y = Math.max(8, Math.min(Math.round(b.top), innerHeight - 220)); S.menu.up = null; S.menu.maxH = null; render();
} });
