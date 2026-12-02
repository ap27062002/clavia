#!/usr/bin/env python3
"""Write each proof row's `last run` and `test case` in the book's proof rows (data/proofs.json and runs.json), from a slice's run.

    python3 <plugin>/skills/prove/scripts/record_runs.py <book> <slice-dir> [--results <results.json>] \\
        [--root <repo root>] [--date YYYY-MM-DD] [--check]

The slice's rows are the agreed rows of <book>/data/proofs.json whose `proves` names an id the slice touches
(common.slice_proofs). For each one, the result comes from a file, never from an agent's word:
1. <slice-dir>/proof-results.md (prove, S8): the row's result in its highest round, and its evidence cell.
2. Else <slice-dir>/evidence.md (dev-loop's test stage): its screen table `row | address | expected | seen |
   result | attachment`, by proof id. With --results, run_tests.py's results.json adds the rest: a row passes
   when every test row of its rules passed, and fails when one failed.
A result of not-run leaves the cell as it is.

`last run` becomes `<pass or fail> <date> <evidence>`: the evidence is the path from the repo root (--root,
default the current folder) of each evidence file, or a link, split by ', ' when the run named several. `test case` is kept unless the evidence names a
new one (a ```evidence block with `test_case: <id>`, or the evidence table's `test case` column).

Then it reads the page again and prints the done verdict (common.done) from what the page holds: every row of
the slice has a pass with evidence that exists, dated on or after the slice's release. It exits 1 when a result it meant to write is not in the page
(a row whose cells do not match the page's columns), and with --check also when the slice is not done.
It never changes a row's expected.
"""
import argparse
import datetime
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (NO_CASE_YET, done, last_round, md, parse, read, read_results, set_cells,  # noqa: E402
                    slice_proofs, split_list)

TEST_CASE_KEY = re.compile(r"^test_case:\s*(\S.*)$", re.M)


def rel(root, path):
    """The path from the repo root. realpath on both, so a link in either (/var and /private/var) adds no '../'."""
    return os.path.relpath(os.path.realpath(path), os.path.realpath(root))


def case_in(path):
    """A Test Studio case id named in an evidence file's ```evidence block, or ''."""
    if not path or not os.path.isfile(path):
        return ""
    for d, _ in md.fenced(read(path), "evidence"):
        if d.get("test_case", "").strip():
            return d["test_case"].strip()
    return ""


def from_proof_results(slice_dir, root, pids):
    """{proof id: (result, evidence, test case)} from proof-results.md's highest round. Every path of the evidence
    cell is kept (one file per oracle), joined by ', '; the test case is the first one a file names."""
    p = os.path.join(slice_dir, "proof-results.md")
    if not os.path.isfile(p):
        return {}
    out = {}
    for pid, r in last_round(read_results(p)).items():
        if pid not in pids:
            continue
        paths, cases = [], []
        for x in split_list(r.get("evidence")):
            if x.startswith(("http://", "https://")):
                paths.append(x)
            else:
                full = os.path.join(slice_dir, x)
                paths.append(rel(root, full))
                cases.append(case_in(full))
        out[pid] = ((r.get("result") or "").strip(), ", ".join(paths), next((c for c in cases if c), ""))
    return out


def from_evidence_md(slice_dir, root, proofs, results_json):
    """{proof id: (result, evidence, test case)} from evidence.md's screen table and run_tests.py's results.json."""
    p = os.path.join(slice_dir, "evidence.md")
    if not os.path.isfile(p):
        return {}
    text = read(p)
    evidence = rel(root, p)
    out = {}
    for tb in md.tables(text):
        if "row" in tb["header"] and "result" in tb["header"]:
            for r in tb["rows"]:
                pid = r["row"].strip().strip("`")
                if pid in proofs:
                    out[pid] = (r["result"].strip().lower(), evidence, (r.get("test case") or "").strip())
    if results_json and os.path.isfile(results_json):
        with open(results_json) as fh:
            rows = json.load(fh).get("results", [])
        for pid, row in proofs.items():
            if pid in out:
                continue
            rules = set(split_list(row.get("proves")))
            mine = [r for r in rows if r.get("rule") in rules]
            statuses = {r.get("status") for r in mine}
            if mine:
                out[pid] = ("fail" if "fail" in statuses else "pass" if statuses == {"pass"} else "not-run",
                            evidence, "")
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--results", help="run_tests.py's results.json (dev-loop)")
    ap.add_argument("--root", default=".", help="the repo root; evidence paths are written from it")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    ap.add_argument("--check", action="store_true", help="exit 1 when the slice is not done")
    a = ap.parse_args(argv)
    if a.results and not os.path.isfile(a.results):
        # a named run that is not there did not happen; never read it as a run that found nothing (#281)
        print(f"--results {a.results} is not a file: the backend run did not happen, or its file is elsewhere",
              file=sys.stderr)
        return 2
    B = parse(os.path.abspath(a.book))
    S = slice_proofs(B, a.book, a.slice_dir)
    page = os.path.join(a.book, "data", "proofs.json")
    got = from_proof_results(a.slice_dir, a.root, set(S["proofs"])) or \
        from_evidence_md(a.slice_dir, a.root, S["proofs"], a.results)
    cells = {}
    for pid, (result, evidence, case) in got.items():
        if result not in ("pass", "fail"):
            continue
        new = {"last run": f"{result} {a.date} {evidence}"}
        if case and case != NO_CASE_YET:
            new["test case"] = case
        cells[pid] = new
    n = set_cells(a.book, cells) if cells else 0
    # done counts what the page holds now, read again: a row set_cells could not write must not look written
    S = slice_proofs(B, a.book, a.slice_dir)
    lost = sorted(pid for pid, new in cells.items()
                  if any((S["proofs"].get(pid, {}).get(k) or "").strip() != v for k, v in new.items()))
    ok, why = done(S["proofs"], a.root, S["counts_from"])
    print(f"wrote {n} rows of {page}: {len(S['proofs'])} agreed rows of this slice, {len(S['draft'])} not agreed, "
          f"{len(S['no_proof'])} rules with no row")
    for pid in S["draft"]:
        print(f"  not agreed: {pid}")
    for rule in S["no_proof"]:
        print(f"  no row: {rule}")
    if lost:
        print("not written (the row is not in data/proofs.json; fix the row, then run again):")
        for pid in lost:
            print(f"  {pid}: {cells[pid]['last run']}")
        return 1
    if ok and S["proofs"] and not S["draft"] and not S["no_proof"]:
        print("done: every row of the slice has a pass with evidence")
        return 0
    print("not done:")
    for pid, w in why.items():
        print(f"  {pid}: {w}")
    if not S["proofs"]:
        print("  the slice has no agreed row; run the proofs step for its feature first")
    return 1 if a.check else 0


if __name__ == "__main__":
    sys.exit(main())
