#!/usr/bin/env python3
"""Open every cited file at its cited line and compare the quote.

Reports, per citation: OK, MOVED (quote found elsewhere in the same file),
MOVED-FILE (quote found in a sibling file, e.g. an automation re-export),
or GONE (quote nowhere in the file or its siblings).
Read-only. Run from the repo root.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__)) + "/../.."
BOOK = os.path.join(ROOT, "prd")
ALIASES = {
    "pm": os.path.join(ROOT, "prd-work/pm"),
    "proto": os.path.join(ROOT, "prototype"),
    "be": os.path.join(ROOT, "backend"),
    "fe": os.path.join(ROOT, "app/src"),
}
SRC = re.compile(r"([a-z]{2,5}):([\w./\-]+):(\d+)\s+\"([^\"]{3,})\"")

_cache = {}


def lines_of(path):
    if path not in _cache:
        try:
            with open(path, errors="ignore") as f:
                _cache[path] = f.read().splitlines()
        except OSError:
            _cache[path] = None
    return _cache[path]


def siblings(full):
    """Other re-exports of the same entity: ..._0.json -> ..._1.json etc."""
    m = re.match(r"^(.*)_(\d+)(\.json)$", full)
    if not m:
        return []
    return sorted(p for p in glob.glob(f"{m.group(1)}_*{m.group(3)}") if p != full)


def main(only=None):
    out = []
    for page in sorted(glob.glob(os.path.join(BOOK, "**/*.md"), recursive=True)):
        rel = os.path.relpath(page, BOOK)
        if only and not rel.startswith(only):
            continue
        with open(page, errors="ignore") as f:
            text = f.read()
        for n, raw in enumerate(text.replace("\\|", "|").splitlines(), 1):
            for m in SRC.finditer(raw):
                alias, path, line, quote = m.group(1), m.group(2), int(m.group(3)), m.group(4)
                if alias not in ALIASES:
                    continue
                where = f"{rel}:{n}"
                full = os.path.join(ALIASES[alias], path)
                ls = lines_of(full)
                if ls is None:
                    hits = []
                    for sib in siblings(full):
                        sl = lines_of(sib)
                        if sl and any(quote in x for x in sl):
                            hits.append((sib, [i + 1 for i, x in enumerate(sl) if quote in x]))
                    if hits:
                        out.append(("MOVED-FILE", where, f"{alias}:{path}:{line}", quote,
                                    "; ".join(f"{os.path.relpath(s, ALIASES[alias])}:{','.join(map(str, h))}"
                                              for s, h in hits)))
                    else:
                        out.append(("NO-FILE", where, f"{alias}:{path}:{line}", quote, "file missing, no sibling has it"))
                    continue
                if line <= len(ls) and quote in ls[line - 1]:
                    out.append(("OK", where, f"{alias}:{path}:{line}", quote, ""))
                    continue
                near = [i + 1 for i, x in enumerate(ls) if quote in x]
                if near:
                    out.append(("MOVED", where, f"{alias}:{path}:{line}", quote,
                                f"-> {','.join(map(str, near))}"))
                    continue
                hits = []
                for sib in siblings(full):
                    sl = lines_of(sib)
                    if sl and any(quote in x for x in sl):
                        hits.append((sib, [i + 1 for i, x in enumerate(sl) if quote in x]))
                if hits:
                    out.append(("MOVED-FILE", where, f"{alias}:{path}:{line}", quote,
                                "; ".join(f"{os.path.relpath(s, ALIASES[alias])}:{','.join(map(str, h))}"
                                          for s, h in hits)))
                else:
                    out.append(("GONE", where, f"{alias}:{path}:{line}", quote, "quote nowhere in the file"))
    bad = [r for r in out if r[0] != "OK"]
    for r in bad:
        print("\t".join(r))
    counts = {}
    for r in out:
        counts[r[0]] = counts.get(r[0], 0) + 1
    print("\n== " + ", ".join(f"{k}={v}" for k, v in sorted(counts.items())), file=sys.stderr)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
