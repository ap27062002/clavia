#!/usr/bin/env python3
"""Weigh the job before any task is listed: write the size and the range into tasks.md.

    python3 <plugin>/skills/plan-tasks/scripts/weigh.py <book-dir> <slice-dir>

Reads the feature in section 1, the build items in section 2 and the rows in section 4 of tasks.md,
plus the rows and proofs of the slice. Works out the depth, the counts and the range, and writes them
into the size table. The first time it runs it also saves size-first.json; later runs never change it,
so the first range stays on record (P7: a plan that grows or shrinks after the first weigh must say why).
When a later run gives another range, it adds a row to the "moves" list of size-first.json: the new range,
which counts moved (old and new), and the --why text. P14 blocks a move with no why.

    python3 <plugin>/skills/plan-tasks/scripts/weigh.py <book-dir> <slice-dir> --why "<why the count moved>"
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import load_json, parse, read, read_tasks, rows_to_cover, save_json, size_from  # noqa: E402


def set_row(text, measure, value, source):
    pat = re.compile(r"^\| " + re.escape(measure) + r" \|[^\n]*$", re.M)
    line = f"| {measure} | {value} | {source} |"
    if pat.search(text):
        return pat.sub(line.replace("\\", "\\\\"), text, count=1)
    return text.replace("\n## 2. Build items", f"{line}\n\n## 2. Build items", 1)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--why", default="", help="why the range moved since the last weigh (kept in size-first.json)")
    a = ap.parse_args(argv)
    path = os.path.join(a.slice_dir, "tasks.md")
    T = read_tasks(path)
    R = rows_to_cover(parse(a.book), a.book, a.slice_dir)
    c, faults = size_from(T, R, a.book)
    if faults:
        for f in faults:
            print("STOP", f)
        sys.exit(1)
    lo, hi = c["range"]
    first_path = os.path.join(a.slice_dir, "size-first.json")
    if not os.path.exists(first_path):
        save_json(first_path, {k: v for k, v in c.items() if k != "layer names"} | {"range": [lo, hi]})
    first = load_json(first_path)
    moves = first.setdefault("moves", [])
    last = moves[-1] if moves else first
    if list(last["range"]) != [lo, hi]:
        changed = {k: [last.get(k), v] for k, v in c.items()
                   if k not in ("layer names", "range") and isinstance(v, int) and last.get(k) != v}
        moves.append({"range": [lo, hi], "changed": changed, "why": a.why.strip()})
        save_json(first_path, first)
    elif moves and a.why.strip() and not moves[-1].get("why"):
        moves[-1]["why"] = a.why.strip()
        save_json(first_path, first)
    t = read(path)
    how = "features.md" if c["depth how"] == "chosen" else "proposed in features.md; the person has not chosen"
    t = set_row(t, "depth", c["depth"], how)
    t = set_row(t, "rows to cover", c["rows to cover"], "cases.md, chg.md and the decisions, counted by script")
    t = set_row(t, "proofs", c["proofs"], "<book>/data/proofs.json")
    t = set_row(t, "rows that need no build", c["rows that need no build"], "section 4")
    t = set_row(t, "rows to build", c["rows to build"], "rows to cover minus section 4")
    t = set_row(t, "build items", c["build items"], "section 2")
    t = set_row(t, "layers", c["layers"], ", ".join(c["layer names"]) or "none")
    t = set_row(t, "data moves", c["data moves"], "section 2")
    t = set_row(t, "rows per task at most", c["rows per task at most"], f"{c['depth']} depth")
    t = set_row(t, "range", f"{lo} to {hi}", "weigh.py, the size sum in SKILL.md")
    t = set_row(t, "first range", f"{first['range'][0]} to {first['range'][1]}", "size-first.json")
    with open(path, "w") as fh:
        fh.write(t)
    print(f"feature {c['feature']}  depth {c['depth']} ({c['depth how']})  rows {c['rows to cover']} "
          f"(build {c['rows to build']}, no build {c['rows that need no build']})  proofs {c['proofs']}  "
          f"items {c['build items']}  layers {c['layers']}  data moves {c['data moves']}")
    print(f"range {lo} to {hi}  (first range {first['range'][0]} to {first['range'][1]})")
    if moves and not moves[-1].get("why"):
        print("the range moved: run weigh.py again with --why \"<why the count moved>\" (P14)")


if __name__ == "__main__":
    main()
