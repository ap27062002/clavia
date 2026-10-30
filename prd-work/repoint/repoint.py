#!/usr/bin/env python3
"""Re-point a drifted citation's line number to the one line that holds its quote.

Only touches citations whose quote is found at exactly one line of the cited file
(so there is nothing to disambiguate), and only ever rewrites the line number.
Everything else -- quotes gone, quotes in several places, files that moved --
is printed and left alone for a person to read.
Run from the repo root: python3 prd-work/repoint/repoint.py [--write] [path-prefix]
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
SRC = re.compile(r"([a-z]{2,5}):([\w./\-]+):(\d+)(\s+\")([^\"]{3,})(\")")

_cache = {}


def lines_of(path):
    if path not in _cache:
        try:
            with open(path, errors="ignore") as f:
                _cache[path] = f.read().splitlines()
        except OSError:
            _cache[path] = None
    return _cache[path]


def main(write, only):
    changed = skipped = 0
    for page in sorted(glob.glob(os.path.join(BOOK, "**/*.md"), recursive=True)):
        rel = os.path.relpath(page, BOOK)
        if only and not rel.startswith(only):
            continue
        with open(page) as f:
            raw = f.read()
        out = []
        for n, ln in enumerate(raw.split("\n"), 1):
            def fix(m):
                global_skip = None
                alias, path, line, mid, quote, close = m.groups()
                if alias not in ALIASES:
                    return m.group(0)
                ls = lines_of(os.path.join(ALIASES[alias], path))
                q = quote.replace("\\|", "|")
                if ls is None:
                    return m.group(0)
                if int(line) <= len(ls) and q in ls[int(line) - 1]:
                    return m.group(0)
                hits = [i + 1 for i, x in enumerate(ls) if q in x]
                if len(hits) != 1:
                    print(f"SKIP {rel}:{n} {alias}:{path}:{line} \"{quote}\" -> "
                          f"{hits or 'nowhere'}")
                    return m.group(0)
                print(f"FIX  {rel}:{n} {alias}:{path}:{line} -> {hits[0]} \"{quote}\"")
                return f"{alias}:{path}:{hits[0]}{mid}{quote}{close}"
            out.append(SRC.sub(fix, ln))
        new = "\n".join(out)
        if new != raw:
            changed += 1
            if write:
                with open(page, "w") as f:
                    f.write(new)
    print(f"\n== pages {'rewritten' if write else 'that would change'}: {changed}")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--write"]
    main("--write" in sys.argv, args[0] if args else None)
