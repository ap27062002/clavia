#!/usr/bin/env python3
"""Start tasks.md for one slice: count the rows and proofs, and list every read limit.

    python3 <plugin>/skills/plan-tasks/scripts/start.py <book-dir> <slice-dir> --planner <agent name>

Reads <slice-dir>/cases.md, chg.md and limits.md, and the book (its data/proofs.json is where the slice's proofs are).
Writes <slice-dir>/tasks.md from templates/tasks.md, with the counts filled in, the rows to cover
listed in a note above the tasks table, the layers, kinds and agents in a note above the build items
(common.kinds_note), and one row per read limit in section 5.
It never overwrites a tasks.md that exists.
It writes nothing, and exits 1 naming the proofs step, while the slice's proofs are not agreed: a rule
with a draft row or no row, or no agreed row at all. Every plan would fail P20 or P05 then (#233).
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import SKILL, kinds_note, parse, proof_stops, read, read_limits, rows_to_cover, rule_limits, slice_slug  # noqa: E402


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--planner", required=True)
    a = ap.parse_args(argv)
    out_path = os.path.join(a.slice_dir, "tasks.md")
    if os.path.exists(out_path):
        sys.exit(f"{out_path} exists. Edit it, or delete it to start again.")
    B = parse(a.book)
    R = rows_to_cover(B, a.book, a.slice_dir)
    stops, waiting = proof_stops(B, R["slice_proofs"], "its feature")
    if not stops and not R["proofs"]:
        stops = ["no agreed row of <book>/data/proofs.json proves a row this slice touches, and every task names one "
                 "(P05)"] + waiting
    if stops:
        sys.exit("The slice's proofs are not ready, so every plan would fail P20 or P05. Run /next-step's proofs "
                 f"step (write-proofs) for the feature first, with --slice {a.slice_dir} so it asks only this "
                 "slice's rules, then start again. Wrote nothing.\n  "
                 + "\n  ".join(stops))
    sid = os.path.basename(os.path.abspath(a.slice_dir).rstrip(os.sep))
    t = read(os.path.join(SKILL, "templates", "tasks.md"))
    # front matter
    t = t.replace("id: tasks.<slice slug>", f"id: tasks.{slice_slug(a.slice_dir)}")
    t = t.replace("slice: slice.<thing>-<slug>", f"slice: {sid}")
    t = t.replace("change: chg.<yyyy-mm-dd>.<slug>", f"change: {R['chg']['id']}")
    t = t.replace("planned_by: <agent name>", f"planned_by: {a.planner}")
    t = t.replace("# Tasks: slice.<thing>-<slug>", f"# Tasks: {sid}")
    # the template's comment and example rows go; the empty tables stay
    t = re.sub(r"<!-- TEMPLATE.*?-->\n", "", t, flags=re.S)
    t = re.sub(r"<!-- EXAMPLE ROWS? below\. -->\n", "", t)
    t = re.sub(r"(\| entity \| layer .*?\n\|---.*?\n)\| automation: .*?\n", r"\1", t)
    t = re.sub(r"(\| id \| task \| side .*?\n\|---.*?\n)(?:\| task:.*?\n)+", r"\1", t)
    t = re.sub(r"(\| row \| why no build .*?\n\|---.*?\n)\| project\.archive.*?\n", r"\1", t)
    src_of = {}
    for rid, where in R["rows"].items():
        src_of.setdefault(where, []).append(rid)
    rows_src = ", ".join(f"{k} {len(v)}" for k, v in src_of.items()) or "none"
    t = t.replace("| rows to cover | <start.py> | cases.md, chg.md, decisions |",
                  f"| rows to cover | {len(R['rows'])} | start.py: {rows_src} |")
    t = t.replace("| proofs | <start.py> | <book>/data/proofs.json |", f"| proofs | {len(R['proofs'])} | start.py: <book>/data/proofs.json |")
    note = ["<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.",
            *[f"     {rid}  ({where})" for rid, where in R["rows"].items()],
            "     PROOFS. Each one goes in exactly one test task.",
            *[f"     {pid}  proves: {', '.join(ids)}" for pid, ids in R["proofs"].items()],
            "-->"]
    t = t.replace("## 3. Tasks\n", "## 3. Tasks\n" + "\n".join(note) + "\n")
    t = t.replace("## 2. Build items\n", "## 2. Build items\n" + kinds_note() + "\n")
    limits = read_limits(a.slice_dir)
    lim_rows = []
    for n, where, reads in (limits or []):
        lim_rows.append(f"| {n} | {where} | {reads} | todo |")
    for n, rid in rule_limits(B, R["rows"]):
        lim_rows.append(f"| {n} | {rid} | the rule sentence | todo |")
    if lim_rows:
        t = t.replace("| limit | where | reads | handled by |\n|---|---|---|---|\n",
                      "| limit | where | reads | handled by |\n|---|---|---|---|\n" + "\n".join(lim_rows) + "\n")
    else:
        t = t.replace("| limit | where | reads | handled by |\n|---|---|---|---|\n",
                      "None: limits.md and the covered rules name no read limit.\n")
    with open(out_path, "w") as fh:
        fh.write(t)
    print(f"rows to cover: {len(R['rows'])}  proofs: {len(R['proofs'])}  decisions: {len(R['decisions'])}  "
          f"read limits: {len(lim_rows)}" + ("" if limits is not None else "  (no limits.md: run decide-cases "
                                             "find_limits.py)"))
    print(f"wrote {out_path}")


if __name__ == "__main__":
    main()
