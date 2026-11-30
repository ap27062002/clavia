import sys, os, re
base = os.path.dirname(os.path.abspath(__file__))
site = os.path.join(base, '..', 'site')
rd = lambda p: open(p, encoding='utf-8').read()
if os.path.isfile(os.path.join(site, 'sprite.svgfrag')):
    sprite = rd(os.path.join(site, 'sprite.svgfrag'))
    sprite = re.sub(r'<symbol id="i-(logomark|wordmark|agent)".*?</symbol>', '', sprite, flags=re.S)
    sprite += '<symbol id="q-paper" viewBox="0 0 48 48">' + rd(os.path.join(site, 'quill-paper.svg')) + '</symbol>'
    sprite += '<symbol id="q-rail" viewBox="0 0 48 48">' + rd(os.path.join(site, 'quill-rail.svg')) + '</symbol>'
    photos = {k: rd(os.path.join(site, k + '.uri')).strip() for k in ['matt', 'grace', 'roger']}
    photo_js = 'var PHOTO = {' + ','.join("%s:'%s'" % (k, v) for k, v in photos.items()) + '};'
else:
    # the shared asset folder is gone: use the copy taken from the last good build
    sprite = rd(os.path.join(base, '_assets', 'defs.html'))
    photo_js = rd(os.path.join(base, '_assets', 'photo.js'))
html = '''<!doctype html>
<meta charset="utf-8">
<title>Clavia Review Tables</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Geist:wght@100..900&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<style>
%s
</style>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>%s</defs></svg>
<div id="pbar" role="region" aria-label="Prototype controls"></div><div id="app" class="app"><aside id="rail" class="rail" aria-label="Clavia navigation"></aside><main id="main" class="main"></main></div>
<div id="over"></div>
<div class="narrow-note"><div><h2>Made for a desktop screen</h2><p>This Review tables prototype is designed for 1280 to 1440 pixels wide. Open it on a laptop or desktop to click through.</p></div></div>
<script>
%s
%s
</script>
''' % (rd(os.path.join(base, 'style.css')), sprite, photo_js, re.sub(r'if \(typeof module[\s\S]*$', '', rd(os.path.join(base, 'data.js'))) + rd(os.path.join(base, 'data2.js')) + ''.join(rd(os.path.join(base, 'src', f)) for f in sorted(os.listdir(os.path.join(base, 'src')))))
# the board the design was signed off on (30 Nov): version 3, the demo table and its demo data
html = html.replace('<script>', '<script>window.FIXED_VER = 3; window.PRESET_TABLE = true; window.PRESET_DEMO = true;</script>\n<script>', 1)
out = os.path.join(base, 'review-tables.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, len(html))
# the copy the main prototype shows under Review tables in its rail: the same page, with its own
# rail hidden because the app's rail is beside it (see README.md)
emb = html.replace('<script>', '<script>document.documentElement.classList.add("in-clavia");</script>\n<style>.in-clavia .app { grid-template-columns: minmax(0, 1fr); } .in-clavia #rail { display: none; } .in-clavia .main { grid-column: 1 / -1; }</style>\n<script>', 1)
import json
frame = os.path.join(base, '..', 'src', 'review-tables-frame.js')
open(frame, 'w', encoding='utf-8').write('/* made by review-tables/build.py from review-tables/src. Do not edit by hand. */\nwindow.RT_HTML = ' + json.dumps(emb).replace('</', '<\\/') + ';\n')
print(frame, os.path.getsize(frame))
