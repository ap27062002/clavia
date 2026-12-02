"""Builds ../src/review-tables-frame.js (window.RT_HTML) from review-tables.html.

review-tables.html is the Review tables design of 2 Dec 2026, kept exactly as it was made (see
README.md). Nothing in it is edited by hand. For the app it gets a small head of its own, added
here: its rail and its Features helper are hidden, it opens on the list (#reviews), and links
inside it stay inside the frame.
"""
import json, os

base = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(base, 'review-tables.html')
html = open(src, encoding='utf-8').read()

HEAD = '''<style id="in-clavia">
/* shown inside the app: the app's rail is beside it, and the Features helper is a demo aid */
.app > .rail { display: none !important; }
#fgBtn, #fgP { display: none !important; }
</style>
<script id="in-clavia-js">
(function () {
  // open on the list unless a Review tables address was asked for
  var rt = /^#(reviews$|review\\/)/;
  if (!rt.test(location.hash)) location.hash = 'reviews';
  // the design's own Home is not shown here: going Home goes back to the list
  addEventListener('hashchange', function () { if (!location.hash || location.hash === '#') location.hash = 'reviews'; });
  // in a srcdoc frame "#x" links resolve against the app's address; keep them in the frame
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    location.hash = a.getAttribute('href').slice(1);
  }, true);
})();
</script>
'''

i = html.find('</head>')
if i < 0:
    raise SystemExit('review-tables.html has no </head>')
emb = html[:i] + HEAD + html[i:]

frame = os.path.join(base, '..', 'src', 'review-tables-frame.js')
with open(frame, 'w', encoding='utf-8') as f:
    f.write('/* made by review-tables/build.py from review-tables/review-tables.html. Do not edit by hand. */\n'
            'window.RT_HTML = ' + json.dumps(emb).replace('</', '<\\/') + ';\n')
print(frame, os.path.getsize(frame))
