/* Intake settings and Obligations settings: Settings › Workspace › Fields, the Intake pages (Legal
   capacity, Request Form, Intake properties, Routing rules, Request size, SLA, Approvals), Templates › Template properties, Repository › Repository
   properties and Obligations › Obligation rules and Obligation properties. The screens are the Intake settings
   design of 8 Dec 2026, kept whole in ../intake-settings/settings.html and built into
   intake-settings-frame.js (window.IS_HTML) by its build.py. Each page runs in a frame of its own,
   with the design's own settings sidebar hidden, so its code and styles never meet the app's. The
   app's Settings sidebar opens the page (the frame's name is the design's address for it). The
   design keeps its clicks in this browser (its own local storage keys). */
const IS_PAGES = {
  fields: '#settings/fields/ik',
  lawyers: '#settings/intake/lawyers',
  forms: '#settings/intake/forms',
  iprops: '#settings/intake/props',
  rules: '#settings/intake/rules',
  complexity: '#settings/intake/complexity',
  sla: '#settings/intake/sla',
  approvals: '#settings/approvals',
  tprops: '#settings/templates/props',
  rprops: '#settings/repository/props',
  'ob-rules': '#settings/ob-rules',
  'ob-props': '#settings/ob-props',
};
/* the design's address back to the app's sidebar item, so the sidebar follows a link inside it */
const isKeyOf = (hash) => {
  if (/^#settings\/fields/.test(hash)) return 'fields';
  if (/^#settings\/intake\/lawyers/.test(hash)) return 'lawyers';
  if (/^#settings\/intake\/forms/.test(hash)) return 'forms';
  if (/^#settings\/intake\/props/.test(hash)) return 'iprops';
  if (/^#settings\/intake\/rules/.test(hash)) return 'rules';
  if (/^#settings\/intake\/complexity/.test(hash)) return 'complexity';
  if (/^#settings\/intake\/sla/.test(hash)) return 'sla';
  if (/^#settings\/approvals/.test(hash)) return 'approvals';
  if (/^#settings\/templates\/props/.test(hash)) return 'tprops';
  if (/^#settings\/repository\/props/.test(hash)) return 'rprops';
  if (/^#settings\/ob-rules/.test(hash)) return 'ob-rules';
  if (/^#settings\/ob-props/.test(hash)) return 'ob-props';
  return null;
};
function intakeSettingsPage(key) {
  const box = h('div', { class: 'is-host' });
  if (typeof IS_HTML !== 'string') {
    box.append(h('p', { class: 'is-missing' }, 'Intake settings are not built yet. Run python3 intake-settings/build.py.'));
    return box;
  }
  const f = document.createElement('iframe');
  f.className = 'is-frame';
  f.title = 'Settings';
  f.name = IS_PAGES[key];
  f.srcdoc = IS_HTML;
  box.append(f);
  return box;
}
addEventListener('message', (e) => {
  const hash = e.data && e.data.intakeSettings;
  if (typeof hash !== 'string') return;
  const key = isKeyOf(hash);
  if (!key || !MX.settings || MX.settings.open === key) return;
  MX.settings.open = key;
  document.querySelectorAll('.sx-side-i').forEach(b => {
    const on = b.dataset.sec === key;
    b.classList.toggle('is-on', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
});
