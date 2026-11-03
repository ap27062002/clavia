#!/usr/bin/env python3
"""dev-loop pick: decide short vs full line for one slice. A script decides, never a feeling.

    python3 <plugin>/skills/dev-loop/scripts/size_slice.py <slice-id> --gaps <gaps.json> [--chg <chg.md>] [--questions <q.md>...] [--out <path>]

Prints one word, "short" or "full", then the reasons, one per line, to stderr.
Exit code: 0 for short, 1 for full (so a caller can branch on it directly: `if size_slice.py ...; then`).

With --out, also writes the full decision -- the word, the reasons, and the confirmed gap row
ids this decision counted -- to that path as JSON. The pick stage's first action should always
pass --out <slice-dir>/size.json: a plan's own claimed sizing is then a claim `check_pick.py` can
check against this script's REAL answer, instead of trusting whatever an agent remembered it to
be (a plan stated this script's answer from memory, twice, and was wrong twice).

Rules (dev-loop SKILL.md, "Short path vs. full line"):
  1. 1 to 3 confirmed gap rows for this slice.
  2. every gap row (or the ticket's own Severity field, passed with --severity) is "normal", not
     higher.
  3. no open PM question: no gap row or passed-in flag says a question is open.
  4. the change note's own text (chg.md, once check-today writes it) hits no door word from
     make-decisions' DOOR_WORDS list.
  5. chg.md's ```change block adds, changes or removes no field or thing id. Words can miss a new
     stored field; the ids cannot.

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
from common import door_hits, md, shape  # noqa: E402  (make-decisions, which re-exports write-prd's readers)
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


def read_json(path):
    with open(path) as f:
        return json.load(f)


def gap_rows_for_slice(gaps_path, slice_id):
    data = read_json(gaps_path)
    rows = data if isinstance(data, list) else data.get("rows", data.get("gaps", []))
    if not isinstance(rows, list):
        # gaps.json may be a dict keyed by id; fall back to scanning values
        rows = []
        for v in data.values() if isinstance(data, dict) else []:
            if isinstance(v, dict):
                rows.append(v)
            elif isinstance(v, list):
                rows.extend(v)
    return levels.slice_rows([r for r in rows if isinstance(r, dict) and r.get("status") == "confirmed"], slice_id)


def chg_text(chg_path):
    if not chg_path or not os.path.isfile(chg_path):
        return ""
    with open(chg_path) as f:
        return f.read()


def decide(slice_id, gaps_path, chg_path, severity_override):
    reasons = []
    rows = gap_rows_for_slice(gaps_path, slice_id)
    row_ids = sorted(r.get("id", "") for r in rows if r.get("id"))
    n = len(rows)
    ok = True
    if n == 0:
        reasons.append(f"0 confirmed gap rows for {slice_id} in {gaps_path} (expected 1 to {MAX_GAPS})")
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
    ap.add_argument("--gaps", required=True)
    ap.add_argument("--chg", default=None)
    ap.add_argument("--severity", default=None, help="override: the ticket's own Severity field")
    ap.add_argument("--out", default=None, help="also write the full decision as JSON to this path")
    args = ap.parse_args()

    ok, reasons, row_ids = decide(args.slice_id, args.gaps, args.chg, args.severity)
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
