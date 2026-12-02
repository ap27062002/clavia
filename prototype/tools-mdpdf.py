#!/usr/bin/env python3
"""A very small markdown -> PDF typesetter, no dependencies.

Handles what COMPOSER-FEATURES.md actually uses: h1/h2/h3, paragraphs,
bullet lists, two-column tables, bold, inline code, horizontal rules.
Base-14 Helvetica with real AFM widths, so the wrapping is honest.
"""
import re, sys, zlib

W, H = 595.28, 841.89          # A4
ML, MR, MT, MB = 54, 54, 62, 58
COL = W - ML - MR

HELV = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,
667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,
556,556,333,500,278,556,500,722,500,500,500,334,260,334,584]
HELVB = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,
975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,
667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,
333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,
611,611,389,556,333,611,556,778,556,556,500,389,280,389,584]
# Courier is monospaced
def width(s, font, size):
    tbl = HELVB if font == 'B' else HELV
    if font == 'C':
        return len(s) * 600 * size / 1000.0
    t = 0
    for ch in s:
        o = ord(ch)
        t += tbl[o - 32] if 32 <= o <= 126 else 556
    return t * size / 1000.0

# the few non-ASCII characters this document uses, in WinAnsi
WIN = {'—': '\\227', '–': '\\226', '‘': '\\221', '’': '\\222',
       '“': '\\223', '”': '\\224', '…': '\\205', '·': '\\267',
       '×': '\\327', '°': '\\260', ' ': ' '}

# Substitutions that change the LENGTH of a string have to happen before
# anything is measured — esc() runs after width(), so a glyph that becomes
# four characters there leaves the next run starting four characters early,
# printed over the tail of this one.
PRE = [('⌘', 'Cmd-'), ('↵', 'Return'), ('→', '->'), ('⌄', ''),
       ('─', '-')]
def pre(s):
    for a, b in PRE:
        s = s.replace(a, b)
    return s

def esc(s):
    out = []
    for ch in s:
        if ch in WIN:
            out.append(WIN[ch])
        elif ch in '()\\':
            out.append('\\' + ch)
        elif ord(ch) < 127:
            out.append(ch)
        else:
            out.append('?')
    return ''.join(out)

# ── inline parsing: a run is (text, font) where font is R, B or C ──
def runs(s):
    out, i = [], 0
    tok = re.compile(r'\*\*(.+?)\*\*|`(.+?)`|\*([^*]+?)\*')
    for m in tok.finditer(s):
        if m.start() > i:
            out.append((s[i:m.start()], 'R'))
        if m.group(1) is not None:
            out.append((m.group(1), 'B'))
        elif m.group(2) is not None:
            out.append((m.group(2), 'C'))
        else:
            out.append((m.group(3), 'I'))
        i = m.end()
    if i < len(s):
        out.append((s[i:], 'R'))
    return [(t, f) for t, f in out if t]

def wrap(rs, size, avail):
    """greedy wrap a run list into lines of runs"""
    lines, cur, x = [], [], 0.0
    for text, font in rs:
        for word in re.split(r'(\s+)', text):
            if not word:
                continue
            w = width(word, font, size)
            if word.isspace():
                if cur:
                    cur.append((word, font)); x += w
                continue
            if x + w > avail and cur:
                while cur and cur[-1][0].isspace():
                    cur.pop()
                lines.append(cur); cur, x = [], 0.0
            cur.append((word, font)); x += w
    if cur:
        while cur and cur[-1][0].isspace():
            cur.pop()
        lines.append(cur)
    return lines or [[]]

FN = {'R': '/F1', 'B': '/F2', 'C': '/F3', 'I': '/F4'}

class Doc:
    def __init__(self):
        self.pages, self.buf, self.y = [], [], H - MT
    def newpage(self):
        if self.buf:
            self.pages.append(''.join(self.buf))
        self.buf, self.y = [], H - MT
    def room(self, h):
        if self.y - h < MB:
            self.newpage()
    def text(self, lines, x, size, lead, grey=0.0):
        for ln in lines:
            self.room(lead)
            self.buf.append(f'BT {grey} g 1 0 0 1 {x:.1f} {self.y - size:.1f} Tm\n')
            cx = 0.0
            for t, f in ln:
                self.buf.append(f'{FN[f]} {size} Tf {cx:.2f} 0 Td ({esc(t)}) Tj\n')
                cx = width(t, f, size)
            self.buf.append('ET\n')
            self.y -= lead
    def rule(self, grey=.86, pad=7):
        self.room(pad + 2)
        self.y -= pad
        self.buf.append(f'{grey} G 0.7 w {ML} {self.y:.1f} m {W-MR} {self.y:.1f} l S\n')
        self.y -= pad
    def gap(self, h):
        self.y -= h

def render(md, out_path):
    d = Doc()
    lines = md.split('\n')
    i, first = 0, True
    while i < len(lines):
        ln = lines[i]

        if ln.startswith('# '):
            d.gap(2)
            d.text(wrap(runs(ln[2:]), 21, COL), ML, 21, 26)
            d.gap(6); d.rule(.8, 4); d.gap(4)
            i += 1; continue

        if ln.startswith('## '):
            if not first:
                d.gap(16)
            if d.y < MB + 150:
                d.newpage()
            first = False
            d.text(wrap(runs(ln[3:]), 14.5, COL), ML, 14.5, 19)
            d.gap(3); d.rule(.86, 3); d.gap(3)
            i += 1; continue

        if ln.startswith('### '):
            d.gap(9)
            d.text(wrap(runs(ln[4:]), 11.5, COL), ML, 11.5, 15)
            d.gap(3)
            i += 1; continue

        if ln.strip() == '---':
            i += 1; continue

        # ── table ──
        if ln.startswith('|') and i + 1 < len(lines) and set(lines[i+1].replace('|','').strip()) <= set('-: '):
            head = [c.strip() for c in ln.strip('|').split('|')]
            i += 2
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip('|').split('|')])
                i += 1
            idw = 46
            wide_head = max((len(r[0]) for r in rows), default=0) > 14
            d.gap(4)
            # the header, small and grey
            d.room(16)
            if wide_head:
                d.text([runs(head[0] + '  ·  ' + head[-1])], ML, 7.6, 12, .45)
            else:
                d.text([runs(head[0])], ML, 7.6, 12, .45)
                d.y += 12
                d.text([runs(head[-1])], ML + idw, 7.6, 12, .45)
            d.gap(2); d.rule(.9, 2)
            # A table whose first column is a short id gets two columns; one
            # whose first column is a sentence does not fit that shape, so it
            # is laid out as a labelled paragraph instead. Forcing the second
            # kind into the first drew the two cells on top of each other.
            wide = max((len(r[0]) for r in rows), default=0) > 14
            for r in rows:
                idtxt, body = r[0], r[-1]
                if wide:
                    # every cell, not just the ends: a three-column table
                    # was losing its middle one entirely
                    cells = [c for c in r if c.strip()]
                    joined = (cells[0].rstrip('.') + ' — ' + ' · '.join(cells[1:])
                              if len(cells) > 1 else (cells[0] if cells else ''))
                    para = runs(joined)
                    wrapped = wrap(para, 9.3, COL - 10)
                    need = len(wrapped) * 12.6 + 4
                    if d.y - need < MB:
                        d.newpage()
                    d.text(wrapped, ML + 10, 9.3, 12.6, .12)
                    d.gap(3.4)
                    continue
                wrapped = wrap(runs(body), 9.3, COL - idw)
                need = len(wrapped) * 12.6 + 4
                if d.y - need < MB:
                    d.newpage()
                top = d.y
                d.text([runs(idtxt)], ML, 8.4, 12.6, .5)
                d.y = top
                d.text(wrapped, ML + idw, 9.3, 12.6, .12)
                d.gap(3.4)
            d.gap(5)
            continue

        # ── bullet ──
        if ln.startswith('- '):
            body = ln[2:]
            while i + 1 < len(lines) and lines[i+1].startswith('  ') and lines[i+1].strip():
                i += 1; body += ' ' + lines[i].strip()
            wrapped = wrap(runs(body), 9.6, COL - 14)
            top = d.y
            d.room(len(wrapped) * 13.2)
            if d.y != top:
                top = d.y
            d.text([[('·', 'R')]], ML + 3, 9.6, 13.2, .45)
            d.y = top
            d.text(wrapped, ML + 14, 9.6, 13.2, .12)
            d.gap(2)
            i += 1; continue

        if not ln.strip():
            d.gap(5); i += 1; continue

        # ── paragraph ──
        para = [ln]
        while i + 1 < len(lines) and lines[i+1].strip() and not re.match(r'^(#|\||-\s|---)', lines[i+1]):
            i += 1; para.append(lines[i])
        d.text(wrap(runs(' '.join(para)), 9.8, COL), ML, 9.8, 14, .12)
        d.gap(4)
        i += 1

    d.newpage()

    # ── assemble ──
    objs, n = [], len(d.pages)
    kids = ' '.join(f'{4+i} 0 R' for i in range(n))
    objs.append('<< /Type /Catalog /Pages 2 0 R >>')
    objs.append(f'<< /Type /Pages /Count {n} /Kids [{kids}] >>')
    objs.append('<< /Font << /F1 %d 0 R /F2 %d 0 R /F3 %d 0 R /F4 %d 0 R >> >>'
                % (4+2*n, 5+2*n, 6+2*n, 7+2*n))
    streams = []
    for p, body in enumerate(d.pages):
        # page number, quietly
        body += (f'BT .55 g /F1 7.6 Tf 1 0 0 1 {W/2-6:.1f} {MB-24:.1f} Tm ({p+1}) Tj ET\n')
        objs.append(f'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W:.2f} {H:.2f}] '
                    f'/Resources 3 0 R /Contents {4+n+p} 0 R >>')
        streams.append(body)
    for body in streams:
        raw = zlib.compress(body.encode('latin-1', 'replace'))
        objs.append(('<< /Length %d /Filter /FlateDecode >>stream\n' % len(raw), raw))
    for nm in ('Helvetica', 'Helvetica-Bold', 'Courier', 'Helvetica-Oblique'):
        objs.append(f'<< /Type /Font /Subtype /Type1 /BaseFont /{nm} /Encoding /WinAnsiEncoding >>')

    out, offs = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'), []
    for idx, o in enumerate(objs, start=1):
        offs.append(len(out))
        out += f'{idx} 0 obj\n'.encode()
        if isinstance(o, tuple):
            out += o[0].encode() + o[1] + b'\nendstream'
        else:
            out += o.encode()
        out += b'\nendobj\n'
    xref = len(out)
    out += f'xref\n0 {len(objs)+1}\n0000000000 65535 f \n'.encode()
    for off in offs:
        out += f'{off:010d} 00000 n \n'.encode()
    out += (f'trailer\n<< /Size {len(objs)+1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n').encode()
    open(out_path, 'wb').write(out)
    return len(d.pages)

if __name__ == '__main__':
    pages = render(pre(open(sys.argv[1]).read()), sys.argv[2])
    print(f'{pages} pages -> {sys.argv[2]}')
