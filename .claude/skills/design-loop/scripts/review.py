"""design-loop review: checks design.md's States section before anyone trusts it.

Two faults this catches, named in the designer-loop design doc's risks:
  - a state the book's rules can never reach (a cite that is not a real
    rule or ripple id, and not explicitly "n/a: <reason>");
  - one of the 4 required states missing a row at all.

Scripts count; the designer agent still judges which state is real
(LINE.md rule 3). This never edits design.md.

design.md is the one file `start` and `spec` write together (the book rules,
"A slice folder is scratch space": only `evidence.md` and `design.md` are
committed; `touched.json` stays local, gitignored working data).

Usage:
    python3 review.py <slice-dir> [--touched <touched.json>]
Exit 0 and prints "CLEAN" when every check passes. Exit 1 and prints every
failing check otherwise.
"""
import argparse
import os
import sys

import common


def known_ids(touched):
    ids = set()
    for key in ("rules", "ripple", "part_way", "thing_rules"):
        for r in touched.get(key, []):
            if r.get("id"):
                ids.add(r["id"])
    return ids


def state_rows(design_text):
    """The '## 1. States' table of design.md, as {state: cites}."""
    body = common.section(design_text, 1, "States")
    rows = common.table_rows(body) if body else []
    out = {}
    for row in rows:
        if len(row) >= 3:
            out[row[0]] = row[2]
    return out, rows


def check(slice_dir, touched):
    problems = []
    design_path = os.path.join(slice_dir, "design.md")
    if not os.path.exists(design_path):
        return ["design.md does not exist"]

    text = common.read(design_path)
    fm = common.front_matter(text)
    if not fm.get("slice"):
        problems.append("design.md front matter is missing slice:")
    if fm.get("action") != touched.get("action"):
        problems.append(
            "design.md says action: %r, touched.json says %r"
            % (fm.get("action"), touched.get("action"))
        )

    seen_states, raw_rows = state_rows(text)
    for row in raw_rows:
        if len(row) < 3:
            problems.append("row %r has fewer than 3 columns (state, reachable, cites)" % (row,))

    for required in common.BASE_STATES:
        if required not in seen_states:
            problems.append("missing the required state %r" % required)

    ids = known_ids(touched)
    for state, cites in seen_states.items():
        cites = cites.strip()
        if cites.startswith("n/a:") and len(cites) > len("n/a:"):
            continue
        # a row may cite more than one id, split by ";"
        cite_ids = [c.strip() for c in cites.split(";") if c.strip()]
        if not cite_ids:
            problems.append("state %r cites nothing" % state)
            continue
        for cite in cite_ids:
            if cite not in ids:
                problems.append(
                    "state %r cites %r, which is not a rule or ripple row the book has for this action"
                    % (state, cite)
                )

    return problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--touched", default=None)
    args = ap.parse_args()

    touched_path = args.touched or os.path.join(args.slice_dir, "touched.json")
    touched = common.load_json(touched_path)

    problems = check(args.slice_dir, touched)
    if problems:
        for p in problems:
            print("FAIL: %s" % p)
        sys.exit(1)
    print("CLEAN")
    sys.exit(0)


if __name__ == "__main__":
    main()
