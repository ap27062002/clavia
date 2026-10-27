"""design-loop spec: find a precedent in the app first, then check the spec.

`precedent` greps the app's own source for components that already show a
state (empty, error, loading, read-only/disabled, a deleted or missing
thing), so the designer matches an existing pattern before drawing anything
new (same idea as the design-gaps check: "check for a precedent before
asking anyone").

`check` makes sure design.md's '## 2. Spec' section answers every row of its
own '## 1. States' section: a named pattern (file:line) or "NEW" with a
reason, and a figma cell that is a frame id or a plain reason there is none
(the Figma MCP may be unreachable; say so, never leave it blank). `start` and
`spec` write the same design.md, one section each — it is the one slice file
this skill commits (the book rules: only `evidence.md` and `design.md` survive a
slice folder; `touched.json` stays local).

Usage:
    python3 spec.py precedent <app-src-dir> [--state empty|error|loading|deleted-item|disabled]
    python3 spec.py check <slice-dir>
"""
import argparse
import os
import re
import sys

import common

PATTERN_WORDS = {
    "empty": ["EmptyState", "empty state", "No results", "nothing to show"],
    "error": ["ErrorBanner", "ErrorState", "error.reason", "refuse", "could not"],
    "loading": ["Skeleton", "Loading", "isLoading", "loading"],
    "deleted-item": ["no longer exists", "was deleted", "DeletedBanner", "has been removed"],
    "disabled": ["disabled", "readOnly", "ReadOnly", "read-only"],
    "normal": [],
}


def grep_precedent(app_dir, words):
    hits = []
    for root, _dirs, files in os.walk(app_dir):
        for name in files:
            if not name.endswith((".tsx", ".ts", ".jsx", ".js")):
                continue
            path = os.path.join(root, name)
            try:
                text = common.read(path)
            except (UnicodeDecodeError, OSError):
                continue
            for i, line in enumerate(text.splitlines(), start=1):
                for word in words:
                    if word.lower() in line.lower():
                        hits.append("%s:%d \"%s\"" % (os.path.relpath(path, app_dir), i, line.strip()))
    return hits


def cmd_precedent(args):
    states = [args.state] if args.state else list(PATTERN_WORDS)
    for state in states:
        words = PATTERN_WORDS.get(state, [])
        if not words:
            print("%s: no fixed pattern words for this state (the happy path, or a new state)" % state)
            continue
        hits = grep_precedent(args.app_dir, words)
        print("%s: %d hit(s)" % (state, len(hits)))
        for h in hits[: args.limit]:
            print("  " + h)


def check_spec(slice_dir):
    problems = []
    design_path = os.path.join(slice_dir, "design.md")
    if not os.path.exists(design_path):
        return ["design.md does not exist; run start first"]

    text = common.read(design_path)
    states_body = common.section(text, 1, "States")
    wanted = [row[0] for row in common.table_rows(states_body) if row]

    spec_body = common.section(text, 2, "Spec")
    if not spec_body.strip():
        return ["design.md has no '## 2. Spec' section yet; run spec first"]
    rows = {}
    for row in common.table_rows(spec_body):
        if len(row) >= 3:
            rows[row[0]] = row

    for state in wanted:
        if state not in rows:
            problems.append("design.md's Spec section has no row for state %r" % state)
            continue
        cells = rows[state]
        pattern_or_new, figma = cells[1], cells[2]
        if not pattern_or_new.strip():
            problems.append("state %r has a blank pattern/new column" % state)
        if pattern_or_new.strip().upper().startswith("NEW") and len(pattern_or_new.strip()) <= 3:
            problems.append("state %r says NEW with no reason" % state)
        if not figma.strip():
            problems.append(
                "state %r has a blank figma column — name a frame id, or say why there is none"
                % state
            )
    return problems


def cmd_check(args):
    problems = check_spec(args.slice_dir)
    if problems:
        for p in problems:
            print("FAIL: %s" % p)
        sys.exit(1)
    print("CLEAN")
    sys.exit(0)


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    p1 = sub.add_parser("precedent")
    p1.add_argument("app_dir")
    p1.add_argument("--state", default=None)
    p1.add_argument("--limit", type=int, default=5)
    p1.set_defaults(func=cmd_precedent)

    p2 = sub.add_parser("check")
    p2.add_argument("slice_dir")
    p2.set_defaults(func=cmd_check)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
