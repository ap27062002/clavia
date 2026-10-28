#!/usr/bin/env python3
"""N7 of the nightly run: the PR title and body, from the night's report.json.

    python3 pr_body.py --report <work>/nightly/<date>/report.json

Line 1: the title. Line 2: draft or ready. Then the body. Any failed step makes it a draft
and goes at the top. A report that lost its date or part is not a clean night: it is a draft.
"""
import argparse
import json
import sys


def body(report):
    c = report.get("counts") or {}
    date = report.get("date") or "unknown"
    part = report.get("part") or "unknown"
    title = f"Nightly review: cleanup only, {date}" if part == "cleanup-only" else f"Nightly review: {part}, {date}"
    failures = report.get("failures") or []
    draft = bool(failures) or bool(report.get("draft")) or "unknown" in (date, part) or "counts" not in report
    lines = []
    if failures:
        lines += ["**Failed steps**", ""] + [f"- step {f.get('step', '?')}: {f.get('what', '')}" for f in failures] + [""]
    lines += [f"**{c.get('gap_rows', 0)}** new gap rows · **{c.get('book_questions', 0)}** new book questions · "
              f"**{c.get('findings_closed', 0)}** findings closed · **{c.get('cleanup_commits', 0)}** cleanup commits",
              ""]
    if c.get("new_candidates"):
        lines += [f"**{c['new_candidates']}** new gap candidates — run scan-gaps to confirm.", ""]
    lines += ["Each cleanup change is its own commit. Drop a commit to undo one change.",
              "After merging, run `/lead-loop --mode now` to sync Atlas, close done gaps and run improve-loop.",
              ""]
    nw = report.get("not_written") or []
    if nw:
        lines += ["**Seen, not written**", ""] + [f"- {n.get('id', '?')}: {n.get('why', '')}" for n in nw] + [""]
    lines += [f"Cost: {report.get('agent_runs', 0)} agent runs, {report.get('minutes', 0)} minutes."]
    return title, "\n".join(lines), draft


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", required=True)
    a = ap.parse_args()
    try:
        with open(a.report) as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError("not an object")
    except (OSError, ValueError) as e:
        print(f"refused: cannot read the report {a.report}: {e}")
        sys.exit(1)
    t, b, d = body(rep)
    print(t)
    print("draft" if d else "ready")
    print(b)
