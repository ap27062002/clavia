/* ---------- Board 4 + shareable: the Name (document) column can be dragged wider or narrower, like every other column ---------- */
var RHW_GRID = renderGrid;
renderGrid = function (T, mode) {
  var h = RHW_GRID(T, mode); if (!RT4() || !T) return h;
  var w = V(T).rhW;
  h = h.replace(/(<th class="rh" scope="col"><div class="th-rh">[\s\S]*?<\/div>)/, '$1<span class="col-rs rh-rs" data-rs="__rh" title="Drag to resize" aria-hidden="true"></span>');
  return h;
};
document.addEventListener('pointerdown', function (e) {
  var hd = e.target.closest && e.target.closest('.rh-rs'); if (!hd || !RT4()) return;
  e.preventDefault(); e.stopImmediatePropagation();
  var T = curT(), th = hd.closest('th'), x0 = e.clientX, w0 = th.getBoundingClientRect().width, v = V(T), raf = 0;
  function mv(ev) { v.rhW = Math.round(Math.max(200, Math.min(560, w0 + ev.clientX - x0))); if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); }); }
  function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.body.classList.remove('col-drag'); render(); }
  document.body.classList.add('col-drag'); document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
}, true);
