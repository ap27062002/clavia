#!/usr/bin/env python3
"""Check a lesson file before it is built and published.

Prints one line per check: <CHECK-ID> <block|report> <count> <first 5 failing items>.
Exits 1 when any blocking count is above 0.

Usage: check.py <lesson.html> [--root <dir>]...
  --root  a folder that data-src paths may start from (repeat it). With at least
          one --root, E10 also checks that each data-src file exists.
"""
import json
import math
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr",
        "circle", "rect", "line", "path", "polyline", "polygon", "ellipse", "use", "stop"}
BANNED = ("leverage utilize robust comprehensive seamless streamline holistic granular nuanced delve crucial "
          "pivotal essentially fundamentally landscape ecosystem tapestry testament underscore showcase foster "
          "garner intricate interplay enhance vibrant groundbreaking notably moreover furthermore additionally").split()
MAX_WORDS = 25      # block: a sentence longer than this
SOFT_WORDS = 20     # report: a sentence longer than this


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent = tag, dict(attrs), parent
        self.kids, self.text, self.seq = [], [], []

    def cls(self):
        return self.attrs.get("class", "").split()

    def all_text(self):
        return "".join(x if isinstance(x, str) else x.all_text() for x in self.seq)

    def walk(self):
        yield self
        for k in self.kids:
            yield from k.walk()

    def find(self, pred):
        return [n for n in self.walk() if n is not self and pred(n)]

    def up(self, pred):
        p = self.parent
        while p is not None:
            if pred(p):
                return p
            p = p.parent
        return None


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", [], None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        self.cur.seq.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        self.cur.seq.append(n)

    def handle_endtag(self, tag):
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.text.append(data)
        self.cur.seq.append(data)


def sentences(text):
    text = re.sub(r"\s+", " ", text).strip()
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'(])", text)
    return [p for p in parts if p]


def words(s):
    return [w for w in re.split(r"\s+", s) if re.search(r"[A-Za-z]", w)]


def run(path, roots):
    src = Path(path).read_text()
    t = Tree()
    t.feed(src)
    root = t.root
    out = []

    def add(cid, level, items):
        out.append((cid, level, items))

    # E01 title: a name of 2 to 6 words
    m = re.search(r"<title>(.*?)</title>", src, re.S)
    title = m.group(1).strip() if m else ""
    n = len(title.split())
    add("E01", "block", [] if title and 2 <= n <= 6 and not re.search(r"[:—]| - ", title) else [title or "no title"])

    chapters = root.find(lambda x: x.tag == "section" and "chapter" in x.cls())
    # E02 every chapter has an id, a short name and one h2
    bad = [c.attrs.get("id", "?") for c in chapters
           if not c.attrs.get("id") or not c.attrs.get("data-short") or len(c.find(lambda x: x.tag == "h2")) != 1]
    add("E02", "block", (["no chapters"] if not chapters else []) + bad)

    # E03 every chapter ends with a recap of 3 to 5 lines
    bad = []
    for c in chapters:
        r = c.find(lambda x: "recap" in x.cls())
        lis = r[0].find(lambda x: x.tag == "li") if r else []
        if not r or not (3 <= len(lis) <= 5):
            bad.append(c.attrs.get("id", "?"))
    add("E03", "block", bad)

    # E04 every chapter has a picture: a stepper or a figure with an svg
    bad = [c.attrs.get("id", "?") for c in chapters
           if not c.find(lambda x: "data-stepper" in x.attrs or (x.tag == "figure" and x.find(lambda y: y.tag == "svg")))]
    add("E04", "block", bad)

    # E05 every chapter but the last has a check question; the page has at least one guess per 2 chapters
    quizzes = root.find(lambda x: "data-quiz" in x.attrs)
    guesses = [q for q in quizzes if "guess" in q.cls()]
    bad = [c.attrs.get("id", "?") for c in chapters[:-1]
           if not c.find(lambda x: "data-quiz" in x.attrs and "guess" not in x.cls())]
    if len(guesses) < math.ceil(len(chapters) / 2):
        bad.append(f"guesses {len(guesses)} < {math.ceil(len(chapters) / 2)}")
    add("E05", "block", bad)

    # E06 every question: an ask, 2+ choices, exactly one right, every choice says why
    bad = []
    for i, q in enumerate(quizzes, 1):
        qid = q.attrs.get("id", f"quiz {i}")
        btns = q.find(lambda x: x.tag == "button")
        ok = [b for b in btns if "data-ok" in b.attrs]
        if not q.find(lambda x: "ask" in x.cls()) or len(btns) < 2 or len(ok) != 1 \
                or any(not b.attrs.get("data-why", "").strip() for b in btns):
            bad.append(qid)
    add("E06", "block", bad)

    # E07 every stepper: 2+ captions; no step number past the last; every step from 2 changes something
    bad = []
    for i, f in enumerate(root.find(lambda x: "data-stepper" in x.attrs), 1):
        fid = f.attrs.get("id", f"stepper {i}")
        caps = [li for li in f.find(lambda x: x.tag == "li") if li.up(lambda p: "captions" in p.cls())]
        total = len(caps)
        if total < 2:
            bad.append(f"{fid}: {total} captions")
            continue
        changed = set()
        for el in f.walk():
            for a in ("data-s", "data-on", "data-go", "data-only", "data-dim"):
                if a in el.attrs:
                    for v in re.split(r"[\s,]+", el.attrs[a].strip()):
                        if not v.isdigit() or int(v) > total or int(v) < 1:
                            bad.append(f"{fid}: {a}={v}")
                        else:
                            changed.add(int(v))
        missing = [s for s in range(2, total + 1) if s not in changed]
        if missing:
            bad.append(f"{fid}: steps {missing} change nothing")
    add("E07", "block", bad)

    # E08 every svg says what it shows
    bad = [f"svg {i}" for i, s in enumerate(root.find(lambda x: x.tag == "svg"), 1)
           if s.attrs.get("role") != "img" or not s.attrs.get("aria-label", "").strip()]
    add("E08", "block", bad)

    # E09 glossary: every marked word has a meaning; every meaning is used
    gl = root.find(lambda x: x.tag == "script" and x.attrs.get("id") == "glossary")
    glossary, bad = {}, []
    if gl:
        try:
            glossary = {k.lower(): v for k, v in json.loads(gl[0].all_text()).items()}
        except ValueError as e:
            bad.append(f"glossary JSON: {e}")
    else:
        bad.append("no glossary block")
    used = set()
    for term in root.find(lambda x: "term" in x.cls()):
        key = (term.attrs.get("data-term") or term.all_text()).strip().lower()
        used.add(key)
        if key not in glossary:
            bad.append(f"no meaning: {key}")
    bad += [f"never used: {k}" for k in glossary if k not in used]
    add("E09", "block", bad)

    # E10 every number marked .num names its source file
    bad = []
    for x in root.find(lambda x: "num" in x.cls()):
        s = x.attrs.get("data-src", "").strip()
        if not s:
            bad.append(f"no source: {x.all_text().strip()}")
        elif roots:
            file = s.split(":")[0].split("#")[0].strip()
            file = str(Path(file).expanduser())
            if not any((Path(r).expanduser() / file).exists() for r in roots) and not Path(file).exists():
                bad.append(f"missing file: {file}")
    add("E10", "block", bad)

    # E11 every real excerpt names where it came from
    bad = []
    for x in root.find(lambda x: "excerpt" in x.cls()):
        sib = x.parent.kids
        i = sib.index(x)
        if i + 1 >= len(sib) or "excerpt-src" not in sib[i + 1].cls():
            bad.append(x.all_text().strip()[:40])
    add("E11", "block", bad)

    # E12 sentences: none over MAX_WORDS words; no banned words
    long_bad, long_soft, banned = [], [], []
    for x in root.find(lambda x: x.tag in ("p", "li", "figcaption", "dd") or "ask" in x.cls()):
        if x.up(lambda p: p.tag in ("pre", "script", "style") or "excerpt" in p.cls()):
            continue
        txt = x.all_text()
        for s in sentences(txt):
            n = len(words(s))
            if n > MAX_WORDS:
                long_bad.append(s[:60])
            elif n > SOFT_WORDS:
                long_soft.append(s[:60])
        low = txt.lower()
        banned += [w for w in BANNED if re.search(rf"\b{w}\b", low)]
    add("E12", "block", long_bad + [f"banned: {w}" for w in sorted(set(banned))])
    add("R01", "report", long_soft)

    # E13 the lesson holds no script but the glossary, and nothing plays by itself
    bad = [x.tag for x in root.find(lambda x: x.tag == "script" and x.attrs.get("id") != "glossary")]
    bad += [f"{x.tag} autoplay" for x in root.find(lambda x: "autoplay" in x.attrs)]
    add("E13", "block", bad)

    # E14 no outside files but Google Fonts
    bad = []
    for x in root.walk():
        for a in ("src", "href"):
            v = x.attrs.get(a, "")
            if x.tag in ("script", "img", "link", "iframe", "video", "audio") and v.startswith("http") \
                    and not v.startswith(("https://fonts.googleapis.com", "https://fonts.gstatic.com")):
                bad.append(v[:60])
    add("E14", "block", bad)

    # E15 a linked highlight joins at least two parts
    refs = {}
    for x in root.walk():
        if "data-ref" in x.attrs:
            refs[x.attrs["data-ref"]] = refs.get(x.attrs["data-ref"], 0) + 1
    add("E15", "block", [k for k, v in refs.items() if v < 2])

    # E16 a moving token has a path to move on
    bad = [x.attrs.get("data-go") for x in root.find(lambda x: "data-go" in x.attrs)
           if "offset-path" not in x.attrs.get("style", "")]
    add("E16", "block", [f"data-go={b}" for b in bad])

    # E17 a calculator names its inputs, and each formula only uses those names
    bad = []
    for i, c in enumerate(root.find(lambda x: "data-calc" in x.attrs), 1):
        names = {x.attrs.get("name") for x in c.find(lambda x: x.tag in ("input", "select")) if x.attrs.get("name")}
        outs = c.find(lambda x: "data-formula" in x.attrs)
        if not names or not outs:
            bad.append(f"calc {i}: no inputs or no outputs")
        for o in outs:
            idents = set(re.findall(r"\b[a-z_][a-z0-9_]*\b", o.attrs["data-formula"])) - {"Math", "max", "min", "ceil", "floor", "round"}
            extra = idents - names
            if extra:
                bad.append(f"calc {i}: unknown {sorted(extra)}")
    add("E17", "block", bad)

    # R02 chapters with less than one picture per 350 words of text
    bad = []
    for c in chapters:
        nwords = len(words(" ".join(p.all_text() for p in c.find(lambda x: x.tag in ("p", "li")))))
        pics = len(c.find(lambda x: "data-stepper" in x.attrs or x.tag == "figure" or "data-calc" in x.attrs))
        if pics and nwords / pics > 350:
            bad.append(f"{c.attrs.get('id')}: {nwords} words, {pics} pictures")
    add("R02", "report", bad)
    return out


def main():
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    roots = []
    while "--root" in args:
        i = args.index("--root")
        roots.append(args[i + 1])
        del args[i:i + 2]
    results = run(args[0], roots)
    failed = False
    for cid, level, items in results:
        print(f"{cid} {level} {len(items)} {items[:5]}")
        if level == "block" and items:
            failed = True
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
