#!/usr/bin/env python3
"""Join the agents' part files into write-back.md.

    python3 scripts/merge_parts.py <slice-dir>

In the second end-to-end run the rule updater and the bug converter both saved write-back.md at
the same time, and one save wiped the other's section. Now each agent writes only its own file:
  <slice-dir>/write-back-parts/1-rules.md   the rule updater: a table with section 1's header
  <slice-dir>/write-back-parts/2-bugs.md    the bug converter: a table with section 2's header
  <slice-dir>/write-back-parts/4-recheck.md the recheck reviewer: a table with section 4's header
Each part file holds one table. This script finds the section with the same header and, row by row,
puts each part row in place of the write-back.md row with the same first cell, or adds it at the end
of that table. Rows only in write-back.md stay. Run it after each agent, as many times as needed.
Exit code 1 when a part file has no table, or its header matches no section.
"""
import argparse
import glob
import os
import sys

from common import WB_FILE, WB_HEADERS, md, read, write

PARTS_DIR = "write-back-parts"


def row_line(header, row):
    return "| " + " | ".join(row[c] for c in header) + " |"


def merge(wb, section, header, rows):
    """wb text with the rows put into the table under '## <section>'."""
    lines = wb.splitlines()
    start = next((i for i, ln in enumerate(lines) if ln.strip() == f"## {section}"), None)
    if start is None:
        return wb, False
    end = next((i for i in range(start + 1, len(lines)) if lines[i].startswith("## ")), len(lines))
    want = "| " + " | ".join(header) + " |"
    head = next((i for i in range(start, end) if lines[i].strip() == want), None)
    if head is None:
        return wb, False
    first = head + 2
    last = first
    while last < end and lines[last].startswith("|"):
        last += 1
    by_key = {}
    for k in range(first, last):
        by_key[lines[k].split("|")[1].strip()] = k
    added = []
    for r in rows:
        key = r[header[0]].strip()
        if key in by_key:
            lines[by_key[key]] = row_line(header, r)
        else:
            added.append(row_line(header, r))
    lines[last:last] = added
    return "\n".join(lines) + "\n", True


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    a = ap.parse_args(argv)
    wb_path = os.path.join(a.slice_dir, WB_FILE)
    if not os.path.isfile(wb_path):
        print(f"no {WB_FILE}; run start.py first", file=sys.stderr)
        return 2
    wb = read(wb_path)
    bad = 0
    for p in sorted(glob.glob(os.path.join(a.slice_dir, PARTS_DIR, "*.md"))):
        tables = [tb for tb in md.tables(read(p)) if tb["header"]]
        if not tables:
            print(f"{p}: no table")
            bad += 1
            continue
        for tb in tables:
            section = next((s for s, h in WB_HEADERS.items() if h == tb["header"]), None)
            if not section:
                print(f"{p}: header {' | '.join(tb['header'])} is not the header of any write-back.md section")
                bad += 1
                continue
            wb, ok = merge(wb, section, tb["header"], tb["rows"])
            if not ok:
                print(f"{p}: write-back.md has no table under '## {section}'")
                bad += 1
                continue
            print(f"{os.path.basename(p)}: {len(tb['rows'])} rows into '{section}'")
    write(wb_path, wb)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
