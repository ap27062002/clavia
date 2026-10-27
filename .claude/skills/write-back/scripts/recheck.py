#!/usr/bin/env python3
"""Step 3 of write-back: build the book, then list every row to re-check.

    python3 scripts/recheck.py <book> <slice-dir>

Runs write-prd's build.py on the book. Reads generated/recheck.md.
Adds to section 4 of write-back.md, for the ids the change note touches (and the action of each rule):
  - a recheck row whose first column is touched: one row per id in its re-read cell;
  - a recheck row whose re-read cell holds a touched id: one row for its first column.
Columns: row = the id to re-read, changed = the touched id that makes it. New rows get result "todo"; the reviewer fills them.
Rows already in section 4 are kept as they are.
"""
import argparse
import os
import sys

from common import (TODO, WB_FILE, change_block, find_change, ids_in, md, read, section_rows, table_rows, write)
import build  # noqa: E402  (write-prd)
from ids import shape, action_of  # noqa: E402  (write-prd)


def touched(note_block):
    ids = set(note_block.get("added", []) + note_block.get("changed", []) + note_block.get("removed", []))
    for i in list(ids):
        if shape(i) == "rule":
            ids.add(action_of(i))
    return ids


def listed(book, ids):
    """(row to re-read, the touched id that makes it) pairs from generated/recheck.md.
    A recheck row whose first column this change touches gives one pair per id in its re-read cell
    (e2e2.17: before, only re-read ids that were also in the change note were listed, so
    task.lifecycle.r.active-reminder-blocks was never re-read)."""
    p = os.path.join(book, "generated", "recheck.md")
    out = []
    for r in table_rows(read(p), ["changed", "when", "re-read"]):
        head = r["changed"].strip()
        # the change touches the first column: re-read every id in the re-read cell
        for h in sorted(set(ids_in(r["changed"])) & ids):
            for rid in ids_in(r["re-read"]):
                if rid != h:
                    out.append((rid, h))
        # the change touches an id in the re-read cell: re-check the first column it depends on
        for h in sorted((set(ids_in(r["re-read"])) | set(ids_in(r["when"]))) & ids - set(ids_in(r["changed"]))):
            out.append((head, h))
    return out


def add_rows(wb_text, rows):
    """Put new rows at the end of section 4's table."""
    lines = wb_text.splitlines(keepends=True)
    out, in4 = [], False
    for i, ln in enumerate(lines):
        out.append(ln)
        if ln.startswith("## "):
            in4 = ln.startswith("## 4. Rows re-checked")
        elif in4 and ln.startswith("|") and (i + 1 == len(lines) or not lines[i + 1].startswith("|")):
            out += [f"| {a} | {b} | {TODO} | {TODO} |\n" for a, b in rows]
            in4 = False
    return "".join(out)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    a = ap.parse_args(argv)
    book, sdir = os.path.abspath(a.book), os.path.abspath(a.slice_dir)
    wb_path = os.path.join(sdir, WB_FILE)
    if not os.path.isfile(wb_path):
        print(f"no {WB_FILE}; run start.py first", file=sys.stderr)
        return 2
    wb = read(wb_path)
    chg = md.front_matter(wb).get("change", "")
    where, note = find_change(book, chg)
    if not where:
        print(f"no change note {chg} in {book}/changes/", file=sys.stderr)
        return 2
    build.build(book)
    ids = touched(change_block(read(note)))
    have = {(r["row"], r["changed"]) for r in section_rows(wb, "4. Rows re-checked")}
    rows = [r for r in dict.fromkeys(listed(book, ids)) if r not in have]
    write(wb_path, add_rows(wb, rows))
    print(f"built {book}; recheck rows for this change: {len(have) + len(rows)} ({len(rows)} new, result todo)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
