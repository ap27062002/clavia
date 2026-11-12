#!/usr/bin/env python3
"""dev-loop's check over a screen test: was every screen row run from its own address, and was the
text the screen showed written down.

A browser check with no start address finds its way by clicking and spends its effort on the app's
own header and overlays before it reads anything.

    python3 <plugin>/skills/dev-loop/scripts/check_ui_evidence.py --book <book> --slice-dir <dir> [--before-build | --done]

The slice's rows are the agreed rows of <book>/proofs.md that prove an id the slice touches
(prove's slice_proofs). A screen row is one whose `expected` cell has a `screen:` part. The book holds
no URL: the test author turns each `screen.` id in the row's action into an address.

Reads `<slice-dir>/evidence.md`, written by the test stage, for a table with these columns:

    | row | address | expected | seen | result | attachment |

`row` is a proof id, `address` the page the run started from (a URL or a /path), `seen` the text the
page showed, copied from the page, `result` pass, fail or blocked. Every screen row needs a run with an
address and a `seen` text, and a pass's `seen` must hold the text of each `screen:` part.

A browser check that cannot run here (the browser or the app will not start, no sign-in) is `blocked`,
never skipped and never passed: its `seen` says why, and no address is needed. Any other result word
(`skipped`, `n/a`) is refused. A blocked row makes the check exit 3, so the ticket goes to Dev Blocked
with that reason and review (`check_review.py`) refuses the PR until the row runs.

A message built from per-item outcomes is three rows on one rule (write-proofs), so each is a screen
row here. The states every screen must answer are write-proofs' P25 on the proofs page.

A run sees only the state it happened to be in, so a read tied to the wrong workspace, or a guard that
needs an id the first message does not have yet, passes and ships. So evidence.md also has this table:

    | state | what | first | second | seen | result |

It has at least one row for each of two states:
  - `selector`: a control on the page that picks what a changed read shows (a workspace, an account, a
    filter set by the page). `first` and `second` are two different values it was switched between.
  - `first use`: a key the change reads that can be empty (an id from the last request, the first
    record). `first` is the run before the key exists, `second` the run after it does.
When a state does not apply, `what` says why, as `none: <why>`, and the other cells stay empty. A named
row needs two different runs, what was seen, and a pass: a failed state goes back to the build. `none` in
`first` or `second` is a run like any other (the filter value None, the key with no value), and only an
empty cell or `-` is no run. A ticket with no page still has a first use: `check_review.py` reads the
`first use` row of every ticket.

--done is for the later re-check of a Done ticket. A ticket that closed before this table was asked for
has none, and nothing can go back and run it. So --done passes a missing table and says so. A table
that is there is still checked. The test stage never passes it.

--before-build checks only that the slice's rows are agreed (run it before the build, for any ticket,
screen or not). A row still draft, or a rule with no agreed row, means the ticket waits for the proofs
step. Exit 3 when a screen row is blocked, exit 1 for any other fault; both name every fault. Exit 0 otherwise.
"""
import argparse
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

EMPTY = ("", "-", "none")
RESULTS = ("pass", "fail", "blocked")
BLOCKED = "BLOCKED"  # the start of a fault for a browser check that could not run
# Each state a run can miss by staying where it started, and what proves it.
STATES = {"selector": "switch it to a second value and check the read again",
          "first use": "run it once before the key exists"}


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


def screen_runs(evidence_text):
    """The rows of evidence.md's screen table, found by its header. The state table has six columns too."""
    return [r for tb in md.tables(evidence_text) if "row" in tb["header"] and "seen" in tb["header"] for r in tb["rows"]]


def evidence_faults(rows, evidence_text):
    runs = {cell(r, "row"): r for r in screen_runs(evidence_text)}
    faults = []
    for pid, row in rows.items():
        run = runs.get(pid)
        if run is None:
            faults.append(f"{pid}: no run in evidence.md")
            continue
        result = cell(run, "result").lower()
        if result not in RESULTS:
            faults.append(f"{pid}: result '{result or '-'}' is not pass, fail or blocked; a browser check that "
                          "cannot run is blocked, never skipped")
            continue
        if result == "blocked":
            why = squeeze(cell(run, "seen"))
            faults.append(f"{BLOCKED} {pid}: the browser check could not run: {why}" if why else
                          f"{BLOCKED} {pid}: the browser check could not run, and `seen` does not say why")
            continue
        if not is_address(cell(run, "address")):
            faults.append(f"{pid}: evidence.md records no address the run started from (a URL or a /path)")
        seen = squeeze(cell(run, "seen"))
        if not seen:
            faults.append(f"{pid}: evidence.md records no text the screen showed")
        elif result == "pass":
            for text in screen_texts(row):
                if text not in seen:
                    faults.append(f"{pid}: recorded pass, but the text seen does not hold the screen: part '{text[:60]}'")
    return faults


def state_rows(evidence_text):
    return [r for tb in md.tables(evidence_text) if "state" in tb["header"] and "second" in tb["header"]
            for r in tb["rows"]]


def state_run(row, column):
    """What a state row names in `first` or `second`, or '' for no run."""
    value = squeeze((row.get(column) or "").strip().strip("`"))
    return "" if value == "-" else value


def run_id(run):
    """The test row a state row's run names as `row <id>`, else the run as written. More words after `row`
    are a browser run told in words."""
    m = re.fullmatch(r"row\s+`?([\w.\-]+)`?", run, re.I)
    return m.group(1) if m else run


def state_faults(evidence_text, states=tuple(STATES)):
    """What the state table leaves unproved: a state with no row, or a named state run only one way."""
    rows = state_rows(evidence_text)
    faults = []
    for state in states:
        fix = STATES[state]
        mine = [r for r in rows if cell(r, "state").lower() == state]
        if not mine:
            faults.append(f"{state}: evidence.md's state table has no row; name it, or write none: <why>")
        for r in mine:
            what = cell(r, "what")
            if what.lower().startswith("none:"):
                if not what[len("none:"):].strip():
                    faults.append(f"{state}: `none:` needs its reason")
                continue
            if not what:
                faults.append(f"{state}: a row names nothing; name it, or write none: <why>")
                continue
            first, second = state_run(r, "first"), state_run(r, "second")
            if not first or not second or run_id(first).lower() == run_id(second).lower():
                faults.append(f"{state} {what}: only one run recorded; {fix}")
            elif not squeeze(cell(r, "seen")):
                faults.append(f"{state} {what}: evidence.md records nothing seen")
            elif cell(r, "result").lower() != "pass":
                faults.append(f"{state} {what}: did not pass; it goes back to the build")
    return faults


def check(book, slice_dir, before_build=False, done=False):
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
        text = fh.read()
    if done and not state_rows(text):
        print("note: no state table; this ticket closed before one was asked for")
        return faults + evidence_faults(rows, text)
    return faults + evidence_faults(rows, text) + state_faults(text)


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--slice-dir", required=True)
    ap.add_argument("--before-build", action="store_true")
    ap.add_argument("--done", action="store_true", help="the later re-check of a Done ticket; see the top of this file")
    args = ap.parse_args(argv)
    faults = check(args.book, args.slice_dir, args.before_build, args.done)
    for fault in faults:
        print(fault if fault.startswith(BLOCKED) else f"FAIL  {fault}")
    if any(f.startswith(BLOCKED) for f in faults):
        print("blocked: the ticket goes to Dev Blocked with the reason above; it is not passed and not skipped")
        return 3
    if not faults:
        print("ok: every row of the slice is agreed" + ("" if args.before_build else
              ", and every screen row has a run that recorded its address and what the screen showed"
              + ("" if args.done else ", and the state table is answered")))
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
