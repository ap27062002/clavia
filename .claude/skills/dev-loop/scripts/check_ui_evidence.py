#!/usr/bin/env python3
"""dev-loop's check over a screen test: was every screen row run from its own address, and was the
text the screen showed written down.

A browser check with no rows of its own reads the easiest run there is. A result message built
from per-item outcomes ("3 added, 1 refused: Seat number") is really several messages, and a run
where every item works shows only one of them (a real incident: both other messages shipped wrong
and QA found them a day after merge). A check with no start address finds its way by clicking
and spends its effort on the app's own header and overlays before it reads anything.

    python3 <plugin>/skills/dev-loop/scripts/check_ui_evidence.py --slice-dir <dir> [--rows-only]

Reads `<slice-dir>/screen-rows.md`, written by the test writer before the build:

    | id | rule | address | input | expected | message | branch |

`address` is the start URL (or a path on the app). `expected` is the exact text the screen must
show. `message` and `branch` are for a message built from per-item outcomes: every row that names
the same `message` is one branch of it, and the message needs a row for each of `all ok`,
`some failed` and `all failed`. Leave both empty for any other row.

Then reads `<slice-dir>/evidence.md`, written by the test stage, for a table with these columns:

    | row | address | expected | seen | result | attachment |

`row` is a screen row's id, `address` the page the run started from, `seen` the text the page
showed, copied from the page, `result` pass or fail.

--rows-only checks screen-rows.md alone (run it before the build). Exit 1 names every fault.
Exit 0 otherwise.
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

BRANCHES = ("all ok", "some failed", "all failed")
EMPTY = ("", "-", "none")


def table_with(text, *columns):
    """Rows of every table whose header has all of `columns`."""
    return [row for tb in md.tables(text) if all(c in tb["header"] for c in columns) for row in tb["rows"]]


def cell(row, name):
    value = (row.get(name) or "").strip().strip("`")
    return "" if value.lower() in EMPTY else value


def is_address(value):
    return value.startswith(("http://", "https://", "/"))


def row_faults(rows):
    faults = []
    if not rows:
        return ["screen-rows.md has no row with id, address, input and expected"]
    branches = {}
    for row in rows:
        rid = cell(row, "id") or f"line {row['_line']}"
        if not is_address(cell(row, "address")):
            faults.append(f"{rid}: no start address (a URL or a /path); a check with none finds its way by clicking")
        for name in ("input", "expected"):
            if not cell(row, name):
                faults.append(f"{rid}: no {name}")
        message, branch = cell(row, "message"), cell(row, "branch").lower()
        if message and branch not in BRANCHES:
            faults.append(f"{rid}: message {message!r} needs a branch, one of {', '.join(BRANCHES)}")
        elif message:
            branches.setdefault(message, set()).add(branch)
    for message, seen in branches.items():
        for branch in BRANCHES:
            if branch not in seen:
                faults.append(f"message {message!r}: no row for the {branch!r} run; one run shows one message only")
    return faults


def evidence_faults(rows, evidence_text):
    runs = {cell(r, "row"): r for r in table_with(evidence_text, "row", "seen")}
    faults = []
    for row in rows:
        rid = cell(row, "id")
        run = runs.get(rid)
        if run is None:
            faults.append(f"{rid}: no run in evidence.md")
            continue
        if not is_address(cell(run, "address")):
            faults.append(f"{rid}: evidence.md records no address the run started from")
        seen = cell(run, "seen")
        if not seen:
            faults.append(f"{rid}: evidence.md records no text the screen showed")
        elif cell(run, "result").lower() == "pass" and " ".join(cell(row, "expected").split()) not in " ".join(seen.split()):
            faults.append(f"{rid}: recorded pass, but the text seen does not hold the expected text")
    return faults


def check(slice_dir, rows_only=False):
    rows_path = os.path.join(slice_dir, "screen-rows.md")
    if not os.path.isfile(rows_path):
        return ["no screen-rows.md: the test writer writes the screen rows before the build"]
    with open(rows_path, encoding="utf-8") as fh:
        rows = table_with(fh.read(), "id", "address", "input", "expected")
    faults = row_faults(rows)
    if rows_only or not rows:
        return faults
    evidence_path = os.path.join(slice_dir, "evidence.md")
    if not os.path.isfile(evidence_path):
        return faults + ["no evidence.md: the test stage writes it"]
    with open(evidence_path, encoding="utf-8") as fh:
        return faults + evidence_faults(rows, fh.read())


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--slice-dir", required=True)
    ap.add_argument("--rows-only", action="store_true")
    args = ap.parse_args(argv)
    faults = check(args.slice_dir, args.rows_only)
    for fault in faults:
        print(f"FAIL  {fault}")
    if not faults:
        print("ok: every screen row has an address and exact text" + ("" if args.rows_only else ", and a run that recorded what the screen showed"))
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
