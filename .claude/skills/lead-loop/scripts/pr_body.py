#!/usr/bin/env python3
"""N7 of the nightly run: the PR title and body, from the night's report.json.

    python3 pr_body.py --report <work>/nightly/<date>/report.json

Line 1: the title. Line 2: draft or ready. Then the body. Any failed step makes it a draft
and goes at the top. A report that lost its date or part is not a clean night: it is a draft.
Kept items (a root note or a slice file left in place on purpose) are listed as "kept" lines;
they never make a draft. The commands in nightly.after_merge are listed under "After merge, run".
The body always ends with a "**Found or missed:** found." line, so the app's PR check
(improve-loop's pr_answer.py) passes: the night's own review found every row it writes.
"""
import argparse
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def after_merge_commands():
    spec = importlib.util.spec_from_file_location("pb_settings", os.path.join(HERE, "..", "..", "..", "scripts", "settings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    got = mod.load().get("nightly.after_merge") or []
    return [g for g in got if isinstance(g, str) and g.strip()]


def body(report, after_merge=None):
    c = report.get("counts") or {}
    date = report.get("date") or "unknown"
    part = report.get("part") or "unknown"
    title = f"Nightly review: cleanup only, {date}" if part == "cleanup-only" else f"Nightly review: {part}, {date}"
    failures = report.get("failures") or []
    draft = bool(failures) or bool(report.get("draft")) or "unknown" in (date, part) or "counts" not in report
    lines = []
    if failures:
        lines += ["**Failed steps**", ""] + [f"- step {f.get('step', '?')}: {f.get('what', '')}" for f in failures] + [""]
    code_rows, confirmed = c.get("gap_rows", 0), c.get("confirmed_gaps", 0)
    lines += [f"**{code_rows + confirmed}** new gap rows · **{c.get('book_questions', 0)}** new book questions · "
              f"**{c.get('findings_closed', 0)}** findings closed · **{c.get('cleanup_commits', 0)}** cleanup commits",
              ""]
    if "confirmed_gaps" in c:
        lines += [f"Gap rows: **{code_rows}** from the code review, **{confirmed}** of **{c.get('new_candidates', 0)}** "
                  f"new candidates confirmed, **{c.get('dropped_candidates', 0)}** dropped.", ""]
        if c.get("candidates_left"):
            lines += [f"**{c['candidates_left']}** new gap candidates left unchecked — run scan-gaps to confirm.", ""]
    elif c.get("new_candidates"):
        lines += [f"**{c['new_candidates']}** new gap candidates — run scan-gaps to confirm.", ""]
    kept = report.get("kept") or []
    if kept:
        lines += [f"**Kept, as expected**: {c.get('notes_kept', 0)} root notes, {c.get('slice_files_kept', 0)} slice files. "
                  "Not failures.", ""]
        for k in kept:
            by = k.get("cited_by") or []
            lines.append(f"- step {k.get('step', '?')}: kept `{k.get('file', '?')}`: {k.get('why', '')}"
                         + (f" ({', '.join(by)})" if by else ""))
        lines.append("")
    lines += ["Each cleanup change is its own commit. Drop a commit to undo one change.",
              "After merging, run `/lead-loop --mode now` to sync Atlas, close done gaps and run improve-loop.",
              ""]
    if after_merge:
        lines += ["**After merge, run**", "", "The night may not run these. `/lead-loop --mode now` runs them first, from the repo root.", ""]
        lines += [f"- `{cmd}`" for cmd in after_merge] + [""]
    nw = report.get("not_written") or []
    if nw:
        lines += ["**Seen, not written**", ""] + [f"- {n.get('id', '?')}: {n.get('why', '')}" for n in nw] + [""]
    lines += [f"Cost: {report.get('agent_runs', 0)} agent runs, {report.get('minutes', 0)} minutes."]
    lines += ["", f"**Found or missed:** found. The nightly review (lead-loop --mode nightly, {part}) found every row in this PR."]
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
    t, b, d = body(rep, after_merge_commands())
    print(t)
    print("draft" if d else "ready")
    print(b)
