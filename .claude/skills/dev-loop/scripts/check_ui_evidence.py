#!/usr/bin/env python3
"""dev-loop's check over a screen test: was every screen row run from its own address, and was the
text the screen showed written down.

A browser check with no start address finds its way by clicking and spends its effort on the app's
own header and overlays before it reads anything.

    python3 <plugin>/skills/dev-loop/scripts/check_ui_evidence.py --book <book> --slice-dir <dir> [--before-build]

The slice's rows are the agreed rows of <book>/proofs.md that prove an id the slice touches
(prove's slice_proofs). A screen row is one whose `expected` cell has a `screen:` part. The book holds
no URL: the test author turns each `screen.` id in the row's action into an address.

Reads `<slice-dir>/evidence.md`, written by the test stage, for a table with these columns:

    | row | address | expected | seen | result | attachment |

`row` is a proof id, `address` the page the run started from (a URL or a /path), `seen` the text the
page showed, copied from the page, `result` pass or fail. Every screen row needs a run with an address
and a `seen` text, and a pass's `seen` must hold the text of each `screen:` part.

A message built from per-item outcomes is three rows on one rule (write-proofs), so each is a screen
row here. The states every screen must answer are write-proofs' P25 on the proofs page.

--before-build checks only that the slice's rows are agreed (run it before the build, for any ticket,
screen or not). A row still draft, or a rule with no agreed row, means the ticket waits for the proofs
step. Exit 1 names every fault. Exit 0 otherwise.
"""
import argparse
import importlib.util
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

EMPTY = ("", "-", "none")


def load(name, relative):
    """Another skill's common.py under its own name; each skill calls its file common.py."""
    spec = importlib.util.spec_from_file_location(name, os.path.join(SKILLS, relative))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


prove = load("prove_common", "prove/scripts/common.py")
proofs = load("write_proofs_common", "write-proofs/scripts/common.py")


def cell(row, name):
    value = (row.get(name) or "").strip().strip("`")
    return "" if value.lower() in EMPTY else value


def is_address(value):
    return value.startswith(("http://", "https://", "/"))


def squeeze(text):
    return " ".join(text.split())


def screen_texts(row):
    """The text of each `screen:` part of a book row's expected cell."""
    parts = proofs.parts(proofs.unquoted(row.get("expected")))
    return [squeeze(p.split(":", 1)[1]) for p in parts if p.startswith("screen:")]


def row_faults(found):
    faults = [f"{pid}: not agreed yet; the ticket waits for the proofs step" for pid in found["draft"]]
    faults += [f"{rule}: no agreed row proves it; the ticket waits for the proofs step" for rule in found["no_proof"]]
    return faults


def evidence_faults(rows, evidence_text):
    runs = {cell(r, "row"): r for tb in md.tables(evidence_text) if "row" in tb["header"] and "seen" in tb["header"]
            for r in tb["rows"]}
    faults = []
    for pid, row in rows.items():
        run = runs.get(pid)
        if run is None:
            faults.append(f"{pid}: no run in evidence.md")
            continue
        if not is_address(cell(run, "address")):
            faults.append(f"{pid}: evidence.md records no address the run started from (a URL or a /path)")
        seen = squeeze(cell(run, "seen"))
        if not seen:
            faults.append(f"{pid}: evidence.md records no text the screen showed")
        elif cell(run, "result").lower() == "pass":
            for text in screen_texts(row):
                if text not in seen:
                    faults.append(f"{pid}: recorded pass, but the text seen does not hold the screen: part '{text[:60]}'")
    return faults


def check(book, slice_dir, before_build=False):
    found = prove.slice_proofs(prove.parse(os.path.abspath(book)), book, slice_dir)
    rows = {pid: r for pid, r in found["proofs"].items() if screen_texts(r)}
    faults = row_faults(found)
    if before_build:
        return faults
    if not rows:
        return faults + ["the slice has no agreed row with a screen: part; the ticket waits for the proofs step"]
    evidence_path = os.path.join(slice_dir, "evidence.md")
    if not os.path.isfile(evidence_path):
        return faults + ["no evidence.md: the test stage writes it"]
    with open(evidence_path, encoding="utf-8") as fh:
        return faults + evidence_faults(rows, fh.read())


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--slice-dir", required=True)
    ap.add_argument("--before-build", action="store_true")
    args = ap.parse_args(argv)
    faults = check(args.book, args.slice_dir, args.before_build)
    for fault in faults:
        print(f"FAIL  {fault}")
    if not faults:
        print("ok: every row of the slice is agreed" + ("" if args.before_build else
              ", and every screen row has a run that recorded its address and what the screen showed"))
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
