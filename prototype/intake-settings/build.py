"""Builds ../src/intake-settings-frame.js (window.IS_HTML) from settings.html.

settings.html is the Intake settings design (Clavia Fields prototype, version 149, 7 Dec 2026), kept
exactly as it was made (see README.md). Nothing in it is edited by hand. For the app it gets a small
head of its own, added here: its own settings sidebar is hidden (the app's Settings sidebar is beside
it), it opens on the page the app asks for (the frame's name), it stays on its settings pages, and it
tells the app which page it is on so the app's sidebar can follow.
"""
import json, os

base = os.path.dirname(os.path.abspath(__file__))
html = open(os.path.join(base, 'settings.html'), encoding='utf-8').read()

HEAD = '''<style id="in-clavia">
/* shown inside the app's Settings: the app's sidebar is beside it */
.cf-nav { display: none !important; }
.cf-wrap { grid-template-columns: minmax(0, 1fr) !important; }
</style>
<script id="in-clavia-js">
(function () {
  var start = window.name && window.name.charAt(0) === '#' ? window.name : '#settings/fields/ik';
  if (location.hash !== start) location.hash = start;
  // its pages draw on an address change: give the starting page one once everything has loaded
  addEventListener('load', function () { setTimeout(function () { var h = location.hash; location.hash = '#settings/'; location.hash = h; }, 0); });
  // only its settings pages are shown here
  addEventListener('hashchange', function () {
    if (!/^#settings\\//.test(location.hash)) { location.hash = start; return; }
    try { parent.postMessage({ intakeSettings: location.hash }, '*'); } catch (e) {}
  });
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

# more template properties to pick from (dummy, 14 Dec): the design is kept whole, so they are added here, after its last template property
ANCHOR = " addL({id:'lupd',n:'Last updated',t:'date',d:'When it last changed. Set by Clavia.',use:['tp','rp']});\n"
EXTRA = [
    "{id:'tbu',n:'Business unit',t:'one',d:'Which team the template is for.',opts:['Sales','Procurement','People','Finance','Engineering'],use:['tp']}",
    "{id:'trk',n:'Risk level',t:'one',d:'How much care a draft from this template needs.',opts:['Low','Medium','High'],use:['tp']}",
    "{id:'tpb',n:'Playbook',t:'one',d:'The playbook a draft is checked against.',opts:['Customer MSA','Mutual NDA','Supplier terms','Data processing'],use:['tp']}",
    "{id:'tind',n:'Industry',t:'many',d:'The industries the template suits.',opts:['Technology','Financial services','Healthcare','Energy','Retail'],use:['tp']}",
    "{id:'tsig',n:'Signature method',t:'one',d:'How the agreement is signed.',opts:['E-signature','Wet ink','Either'],use:['tp']}",
    "{id:'tcur',n:'Currency',t:'one',d:'The currency the template prices in.',opts:['GBP','EUR','USD','INR','SGD'],use:['tp']}",
    "{id:'tren',n:'Auto-renewal',t:'one',d:'Whether the agreement renews by itself.',opts:['Auto-renews','Fixed term'],use:['tp']}",
    "{id:'ttm',n:'Termination for convenience',t:'one',d:'Whether either party can leave without cause.',opts:['Yes','No','Customer only'],use:['tp']}",
    "{id:'tlc',n:'Liability cap',t:'text',d:'The most either party can be liable for under this template.',use:['tp']}",
    "{id:'tnt',n:'Notice period',t:'num',u:'days',d:'Notice needed to end the agreement.',use:['tp']}",
    "{id:'tdp',n:'Data protection terms',t:'one',d:'Whether a data processing addendum comes with it.',opts:['Included','Separate DPA','Not needed'],use:['tp']}",
    "{id:'trv',n:'Last reviewed',t:'date',d:'When legal last checked the template.',use:['tp']}",
    "{id:'trc',n:'Review cycle',t:'num',u:'months',d:'How often the template is reviewed.',use:['tp']}",
    "{id:'tapp',n:'Approval needed',t:'one',d:'Who signs off a draft from this template.',opts:['None','Legal','Finance','Legal and Finance'],use:['tp']}",
    "{id:'tnote',n:'Drafting notes',t:'text',d:'Guidance for whoever fills the template.',use:['tp']}",
]
if ANCHOR not in html:
    raise SystemExit('settings.html no longer has the template properties anchor: update EXTRA in build.py')
html = html.replace(ANCHOR, ANCHOR + ''.join(' addL(' + x + ');\n' for x in EXTRA), 1)

i = html.find('</head>')
if i < 0:
    raise SystemExit('settings.html has no </head>')
emb = html[:i] + HEAD + html[i:]
frame = os.path.join(base, '..', 'src', 'intake-settings-frame.js')
with open(frame, 'w', encoding='utf-8') as f:
    f.write('/* made by intake-settings/build.py from intake-settings/settings.html. Do not edit by hand. */\n'
            'window.IS_HTML = ' + json.dumps(emb).replace('</', '<\\/') + ';\n')
print(frame, os.path.getsize(frame))
