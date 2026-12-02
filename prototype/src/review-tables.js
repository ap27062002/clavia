/* Review Tables (rail item after Repository): ask the same questions of many documents and read
   the answers as a table. The screens are the Review tables design of 2 Dec 2026, kept whole in
   ../review-tables/review-tables.html and built into review-tables-frame.js (window.RT_HTML) by
   its build.py. The page runs in a frame of its own, with its own rail and Features helper hidden,
   so its code and styles never meet the app's. It opens on its list (#reviews inside the frame).
   Its clicks live in the frame's memory only: leaving Review Tables and coming back starts it
   again at the list. */
function reviewTablesView() {
  const box = h('div', { class: 'rt-host' });
  if (typeof RT_HTML !== 'string') {
    box.append(h('p', { class: 'rt-missing' }, 'Review Tables is not built yet. Run python3 review-tables/build.py.'));
    return box;
  }
  const f = document.createElement('iframe');
  f.className = 'rt-frame';
  f.title = 'Review Tables';
  f.srcdoc = RT_HTML;
  box.append(f);
  return box;
}
