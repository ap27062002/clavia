#!/usr/bin/env python3
"""dev-loop pick: decide short vs full line for one slice. A script decides, never a feeling.

    python3 <plugin>/skills/dev-loop/scripts/size_slice.py <slice-id> --book <book> --inventory <inventory.json> [--chg <chg.md>] [--out <path>]

Prints one word, "short" or "full", then the reasons, one per line, to stderr.
Exit code: 0 for short, 1 for full (so a caller can branch on it directly: `if size_slice.py ...; then`).

With --out, also writes the full decision -- the word, the reasons, and the confirmed gap row
ids this decision counted -- to that path as JSON. The pick stage's first action should always
pass --out <slice-dir>/size.json: a plan's own claimed sizing is then a claim `check_pick.py` can
check against this script's REAL answer, instead of trusting whatever an agent remembered it to
be (a plan stated this script's answer from memory, twice, and was wrong twice).

Rules (dev-loop SKILL.md, "Short path vs. full line"):
  1. 1 to 3 confirmed gap rows for this slice. A slice whose rows are all dropped has nothing left to
     build, so rule 1 holds for it: S1 (which runs first) may find the row was never a real gap.
  2. every gap row (or the ticket's own Severity field, passed with --severity) is "normal", not
     higher.
  3. no open PM question: no gap row or passed-in flag says a question is open.
  4. the change note's own text (chg.md, once check-today writes it) hits no door word from
     make-decisions' DOOR_WORDS list.
  5. chg.md's ```change block adds, changes or removes no field or thing id. Words can miss a new
     stored field; the ids cannot.
  6. no gap row is of kind "access" or "privacy". Who may reach a record is a door even when the
     gap row says "normal": a workspace filter added to Email CRUD's update (2026-11-03) broke
     every save in the caller's own workspace for 45 minutes.
  7. no automation the slice changes has 2 or more callers in the code reader's inventory.json.
     A change for one caller meets the others' normal input: a refusal added to Email CRUD for the
     AI assistant refused every new email made from a copied template for 10 days.

Rule 4 needs chg.md, which check-today (S1) writes — so this script is meant to run AFTER S1 has
written chg.md, even on the short path (SKILL.md: "today.md ... is non-negotiable"). Call it with
--chg once chg.md exists; without --chg it answers based on rules 1-3 only and says so.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "make-decisions", "scripts"))
sys.path.append(HERE)
from common import door_hits, md, shape  # noqa: E402  (make-decisions, which re-exports write-prd's readers)
import data  # noqa: E402  (write-prd: the one reader of <book>/data/)
import levels  # noqa: E402  (write-prd: the rows one ticket's slice id holds)

STORED_SHAPES = ("field", "thing")


def stored_shape_ids(text):
    """Field and thing ids the ```change block adds, changes or removes. A stored shape can be for good on
    the platform, so it goes to the full line whatever words the note uses."""
    out = []
    for d, _ in md.fenced(text, "change"):
        for key in ("added", "changed", "removed"):
            out += [i for i in md.as_list(d.get(key)) if shape(i) in STORED_SHAPES]
    return out

MAX_GAPS = 3
DOOR_KINDS = ("access", "privacy")
MAX_CALLERS = 1

# The slice files a PR commits, by path. check_pr_slice.py reads this list. The PR shows the code, the test rows,
# the book's data rows and these few files; the line's other files (hard parts, reviews, questions, tasks) stay in
# the slice folder (2 December 2026: LB-1028's PR had 57 files, 54 of them line paperwork, and dev-loop already
# said evidence.md is the slice file it commits). A full slice adds only its case list. Only short carries size.json:
# it is the proof that size_slice.py said short. A full slice needs none, because full is allowed on any slice, and
# pick step 5 skips size_slice.py for a slice whose tasks.md already exists (it was built on the book line).
FILES_BY_PATH = {
    "short": ("today.md", "chg.md", "size.json", "finders/code.md"),
    "full": ("today.md", "chg.md", "cases.md"),
}


def callers_by_automation(inv):
    """Each automation id -> the set of automations and screen controls that call it."""
    known = {a["id"] for a in inv.get("automations", [])}
    out = {}
    for a in inv.get("automations", []):
        for c in a.get("calls", []):
            out.setdefault(c.split(":")[0], set()).add(a["id"])
    for s in inv.get("screen_controls", []):
        calls = s.get("calls")
        for c in ([calls] if isinstance(calls, str) else list(calls or [])) + list(s.get("also_calls", [])):
            if c.split(":")[0] in known:
                out.setdefault(c.split(":")[0], set()).add(s["id"])
    return out


def shared_automations(rows, inventory_path):
    """{automation name: caller count} for each automation a gap row names that has more than
    MAX_CALLERS callers. The automation a row names comes from pick.py's own lookup."""
    import pick  # noqa: E402  (loads the app's settings, so only when an inventory is given)
    inv = read_json(inventory_path)
    actions_by_id, automations_by_id = pick.load_inventory(inventory_path)
    callers = callers_by_automation(inv)
    out = {}
    for r in rows:
        auto, _, _ = pick.resolve_automation(r, actions_by_id, automations_by_id)
        if auto and len(callers.get(auto["id"], ())) > MAX_CALLERS:
            out[auto["name"]] = len(callers[auto["id"]])
    return out


def read_json(path):
    with open(path) as f:
        return json.load(f)


def gap_rows_for_slice(book, slice_id):
    """The slice's confirmed and dropped rows of <book>/data/gaps.json. A book with no gaps file stops."""
    if not os.path.isfile(data.path(book, "gaps")):
        sys.exit(f"no gap rows: {data.path(book, 'gaps')} does not exist")
    return levels.slice_rows(data.load(book, "gaps"), slice_id, ("confirmed", "dropped"))


def chg_text(chg_path):
    if not chg_path or not os.path.isfile(chg_path):
        return ""
    with open(chg_path) as f:
        return f.read()


def decide(slice_id, book, chg_path, severity_override, inventory_path=None):
    reasons = []
    held = gap_rows_for_slice(book, slice_id)
    rows = [r for r in held if r.get("status") == "confirmed"]
    dropped = [r for r in held if r.get("status") == "dropped"]
    row_ids = sorted(r.get("id", "") for r in rows if r.get("id"))
    n = len(rows)
    ok = True
    if n == 0 and dropped:
        # S1 runs before this script (it writes chg.md) and may close the ticket's rows: a gap that was
        # never real, or one already fixed. Nothing is left to build, and S1 alone is the short path.
        reasons.append(f"0 confirmed gap rows left: all {len(dropped)} of {slice_id}'s rows are dropped, "
                       "so nothing is left to build")
    elif n == 0:
        reasons.append(f"0 confirmed gap rows for {slice_id} in {data.path(book, 'gaps')} (expected 1 to {MAX_GAPS})")
        ok = False
    elif n > MAX_GAPS:
        reasons.append(f"{n} confirmed gap rows (max for short path is {MAX_GAPS})")
        ok = False
    else:
        reasons.append(f"{n} confirmed gap row(s), within 1 to {MAX_GAPS}")

    severities = {severity_override} if severity_override else {r.get("severity", "") for r in rows}
    bad_sev = {s for s in severities if s and s != "normal"}
    if bad_sev:
        reasons.append(f"severity {sorted(bad_sev)} is not all 'normal'")
        ok = False
    else:
        reasons.append("severity is normal")

    door_kinds = sorted({r.get("kind") for r in rows if r.get("kind") in DOOR_KINDS})
    if door_kinds:
        reasons.append(f"gap row kind {door_kinds} changes who may reach a record")
        ok = False

    if not inventory_path or not os.path.isfile(inventory_path):
        reasons.append("inventory.json not read (caller count not checked); pass --inventory")
        ok = False
    else:
        shared = shared_automations(rows, inventory_path)
        if shared:
            reasons.append(f"changes an automation with {MAX_CALLERS + 1} or more callers: {shared}")
            ok = False
        else:
            reasons.append(f"no changed automation has more than {MAX_CALLERS} caller")

    text = chg_text(chg_path)
    if not text:
        reasons.append("chg.md not read yet (door-word check not run); re-run with --chg once S1 has written it")
        ok = False
    else:
        hits = door_hits(text)
        if hits:
            reasons.append(f"chg.md hits door word(s): {hits}")
            ok = False
        else:
            reasons.append("chg.md hits no door word")
        stored = stored_shape_ids(text)
        if stored:
            reasons.append(f"chg.md's change block adds, changes or removes stored shape: {stored}")
            ok = False
        else:
            reasons.append("chg.md's change block names no field or thing")

    return ok, reasons, row_ids


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_id")
    ap.add_argument("--book", required=True, help="the book, whose data/gaps.json holds the gap rows")
    ap.add_argument("--chg", default=None)
    ap.add_argument("--inventory", default=None, help="the code reader's <work>/inventory.json")
    ap.add_argument("--severity", default=None, help="override: the ticket's own Severity field")
    ap.add_argument("--out", default=None, help="also write the full decision as JSON to this path")
    args = ap.parse_args()

    ok, reasons, row_ids = decide(args.slice_id, args.book, args.chg, args.severity, args.inventory)
    decision = "short" if ok else "full"
    print(decision)
    for r in reasons:
        print(f"- {r}", file=sys.stderr)
    if args.out:
        os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as fh:
            json.dump({"slice": args.slice_id, "decision": decision, "reasons": reasons,
                       "gap_row_ids": row_ids, "gap_row_count": len(row_ids)}, fh, indent=2)
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
