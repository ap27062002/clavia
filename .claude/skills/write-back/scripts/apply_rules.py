#!/usr/bin/env python3
"""Step 1b of write-back: write the new text of the change note's section 3 into the book pages.

    python3 scripts/apply_rules.py <book> <slice-dir> [--dry-run]

In the second end-to-end run no step did this: the report page still said a Setup pick is dropped,
while the decided and proven text said it is kept. The rule updater may change only status, proofs
and sources, so 7 book items stayed older than the change.

Reads section 3 of the slice's chg.md ("New and changed rows in full"):
  - a rule:  "#### <id> · <title>" and its sentence on the next lines (up to a blank line or a fence);
  - a table row whose first cell is an id, under the book's own table header.
For each one it finds the same id in the book and writes the new text there:
  - a rule: the heading line and the sentence; the ```rule block under it is left alone;
  - a table row: every cell but status and source (the rule updater owns those).
An id the book does not have yet is listed as "not in the book": the rule updater adds it, with its
block, by hand. check.py WB13 fails while any section 3 text is not in the book.
Then it runs write-prd's build.py, so generated/ and answers/ follow the pages.
Exit code 1 when an id is not in the book.
"""
import argparse
import os
import re
import sys

from common import CHG_FILE, read, sections, write, md
import build  # noqa: E402  (write-prd)

HEAD = re.compile(r"^#### ([a-z0-9][a-z0-9.~-]*) · (.+)$")
ROW_ID = re.compile(r"^\| *([a-z0-9][a-z0-9.~-]*\.[a-z0-9.~-]+) *\|")
SKIP_DIRS = {"generated", "changes", "decisions", "answers"}
# cells a later step may change in a table row (the rule updater sets status and source)
LATER_CELLS = ("status", "source", "sources")


def section3(chg_text):
    for name, body in sections(chg_text):
        if name.startswith("3."):
            return body
    return ""


def wanted(chg_text):
    """[{kind, id, ...}] for every rule and table row in section 3 of chg.md, in order."""
    body = section3(chg_text)
    out = []
    lines = body.splitlines()
    i = 0
    in_fence = False
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            in_fence = not in_fence
            i += 1
            continue
        m = None if in_fence else HEAD.match(ln)
        if m:
            sent = []
            j = i + 1
            while j < len(lines) and lines[j].strip() and not lines[j].startswith(("```", "#")):
                sent.append(lines[j])
                j += 1
            out.append({"kind": "rule", "id": m.group(1), "heading": ln, "sentence": sent})
            i = j
            continue
        i += 1
    for tb in md.tables(body):
        if not tb["header"] or tb["header"][0] != "id":
            continue
        for r in tb["rows"]:
            rid = r["id"].strip()
            line = body.splitlines()[r["_line"] - 1] if r.get("_line") else None
            out.append({"kind": "row", "id": rid, "header": tb["header"],
                        "cells": {k: v.strip() for k, v in r.items() if k != "_line"}, "line": line})
    return out


def book_pages(book):
    for root, dirs, files in os.walk(book):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith("."))
        for f in sorted(files):
            if f.endswith(".md"):
                yield os.path.join(root, f)


def find_rule(book, rid):
    """(page, line index of the heading) for '#### <rid> · ...', or (None, None)."""
    for p in book_pages(book):
        lines = read(p).splitlines()
        for k, ln in enumerate(lines):
            m = HEAD.match(ln)
            if m and m.group(1) == rid:
                return p, k
    return None, None


def sentence_end(lines, k):
    j = k + 1
    while j < len(lines) and lines[j].strip() and not lines[j].startswith(("```", "#")):
        j += 1
    return j


def find_row(book, rid):
    """(page, line index) of the table row whose first cell is rid, or (None, None)."""
    for p in book_pages(book):
        for k, ln in enumerate(read(p).splitlines()):
            m = ROW_ID.match(ln)
            if m and m.group(1) == rid:
                return p, k
    return None, None


def row_cells(line, header):
    cells = [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]
    return dict(zip(header, cells)) if len(cells) == len(header) else None


def apply(book, items, dry_run=False):
    """Write each item into the book. Returns (written, same, missing) id lists."""
    written, same, missing = [], [], []
    for it in items:
        if it["kind"] == "rule":
            p, k = find_rule(book, it["id"])
            if not p:
                missing.append(it["id"])
                continue
            lines = read(p).splitlines()
            end = sentence_end(lines, k)
            new = [it["heading"]] + it["sentence"]
            if lines[k:end] == new:
                same.append(it["id"])
                continue
            lines[k:end] = new
        else:
            p, k = find_row(book, it["id"])
            if not p or not it["line"]:
                missing.append(it["id"])
                continue
            lines = read(p).splitlines()
            have = row_cells(lines[k], it["header"])
            if have is None:
                missing.append(it["id"] + " (the book row has other columns)")
                continue
            # status and source stay as the book has them: the rule updater owns them
            cells = [have[c] if c in LATER_CELLS else it["cells"].get(c, "") for c in it["header"]]
            new_line = "| " + " | ".join(cells) + " |"
            if [have[c] for c in it["header"]] == cells:
                same.append(it["id"])
                continue
            lines[k] = new_line
        written.append(it["id"])
        if not dry_run:
            write(p, "\n".join(lines) + "\n")
    return written, same, missing


def not_in_book(book, items):
    """WB13: each section 3 item whose text is not in the book. A table row may differ in status and source."""
    bad = []
    for it in items:
        if it["kind"] == "rule":
            p, k = find_rule(book, it["id"])
            if not p:
                bad.append(f"{it['id']}: in chg.md section 3 but not in the book")
                continue
            lines = read(p).splitlines()
            if lines[k:sentence_end(lines, k)] != [it["heading"]] + it["sentence"]:
                bad.append(f"{it['id']}: the book page {os.path.relpath(p, book)} still has older text than "
                           "chg.md section 3 (run apply_rules.py)")
        else:
            p, k = find_row(book, it["id"])
            if not p:
                bad.append(f"{it['id']}: in chg.md section 3 but not in the book")
                continue
            have = row_cells(read(p).splitlines()[k], it["header"])
            if have is None:
                bad.append(f"{it['id']}: the book row has other columns than chg.md section 3")
                continue
            diff = [c for c in it["header"] if c not in LATER_CELLS and have.get(c, "") != it["cells"].get(c, "")]
            if diff:
                bad.append(f"{it['id']}: the book row differs from chg.md section 3 in {', '.join(diff)} "
                           "(run apply_rules.py)")
    return bad


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)
    p = os.path.join(a.slice_dir, CHG_FILE)
    if not os.path.isfile(p):
        print(f"no {CHG_FILE} in {a.slice_dir}", file=sys.stderr)
        return 2
    items = wanted(read(p))
    written, same, missing = apply(os.path.abspath(a.book), items, a.dry_run)
    if written and not a.dry_run:
        build.build(os.path.abspath(a.book))   # generated/ and answers/ follow the pages
    verb = "would write" if a.dry_run else "wrote"
    print(f"section 3 items {len(items)}: {verb} {len(written)}, already the same {len(same)}, "
          f"not in the book {len(missing)}")
    for i in written:
        print(f"  {verb}: {i}")
    for i in missing:
        print(f"  not in the book (the rule updater adds it with its block): {i}")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
