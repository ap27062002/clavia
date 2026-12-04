#!/usr/bin/env python3
"""Checks LINE.md itself: one maker per slice file, and no step reads a file a later step makes.

    python3 scripts/line_check.py [<path to LINE.md>] [--full]

Reads two tables of LINE.md:
- the step table (| Step | Skill | Reads | Writes ... |), in line order;
- "Who writes each slice file" (| file | made by | also changed by |).
Only file names in backticks that end in .md or .json and hold no "<" or "/" count as slice files.

L1  every file in the files table is listed once, with one maker that is a step of the step table
L2  every slice file a step writes is in the files table, and that step is its maker or may also change it
L3  every slice file a step reads is made by an earlier step

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
LINE = os.path.join(os.path.dirname(os.path.dirname(HERE)), "LINE.md")
sys.path.append(os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

FILE_NAME = re.compile(r"`([^`<>/\s]+\.(?:md|json))`")


def names(cell):
    return FILE_NAME.findall(cell or "")


def slice_tables(path=LINE):
    """LINE.md's two tables: [(step, reads, writes)] in line order, and the file rows (None with no file table).
    The one reader of them; the book page reads a slice's station from the same rows."""
    text = open(path, encoding="utf-8").read()
    steps, files = [], None
    for tb in md.tables(text):
        h = tb["header"]
        if h[:3] == ["step", "skill", "reads"] and len(h) == 4:
            steps = [(r["step"], r["reads"], r[h[3]]) for r in tb["rows"]]
        if h == ["file", "made by", "also changed by"]:
            files = tb["rows"]
    return steps, files


def run(path):
    steps, files = slice_tables(path)
    out = []
    order = [s for s, _, _ in steps]
    l1 = [] if steps else ["no step table"]
    if files is None:
        l1.append("no table | file | made by | also changed by |")
        files = []
    made, also = {}, {}
    for r in files:
        f = r["file"].strip("`")
        if f in made:
            l1.append(f"{f}: listed twice")
        made[f] = r["made by"]
        also[f] = r["also changed by"]
        if r["made by"] not in order:
            l1.append(f"{f}: made by '{r['made by']}', not one step of the step table")
    out.append(("L1", True, "every slice file has one row and one maker, a step of the step table", l1))
    l2 = []
    for step, _, writes in steps:
        for f in names(writes):
            if f not in made:
                l2.append(f"{step} writes {f}: not in the files table")
            elif made[f] != step and also[f] != "any step" and step not in [x.strip() for x in also[f].split(",")]:
                l2.append(f"{step} writes {f}, made by {made[f]}; {step} is not in 'also changed by'")
    out.append(("L2", True, "a step writes only files it makes, or may change by the files table", l2))
    l3 = []
    for i, (step, reads, _) in enumerate(steps):
        for f in names(reads):
            if f in made and made[f] in order and order.index(made[f]) >= i:
                l3.append(f"{step} reads {f}, made by {made[f]} (same or later step)")
    out.append(("L3", True, "a step reads only files an earlier step made", l3))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("line", nargs="?", default=LINE)
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args()
    failed = False
    for cid, blocking, name, items in run(a.line):
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {items[:5]}  # {name}")
        if a.full:
            for i in items:
                print(f"    {i}")
        failed |= blocking and bool(items)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
