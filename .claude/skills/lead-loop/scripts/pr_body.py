#!/usr/bin/env python3
"""N7 of the nightly run: the PR title and body, from the night's report.json.

    python3 pr_body.py --book <book> --report <work>/nightly/<date>/report.json

Line 1: the title, "Nightly review: <feature>, <date>". pick_feature.py reads that shape back to
know when each feature was last reviewed, so a squash merge keeps the record.
Line 2: draft or ready. Then the body. Any failed step makes it a draft and goes at the top.
A report that lost its date or feature is not a clean night: it is a draft.
Every written finding is listed, biggest fix first, with what goes wrong for a person.
Kept items (a root note left in place on purpose) are listed as "kept" lines;
they never make a draft. The commands in nightly.after_merge are listed under "After merge, run".
Every count in report.json's `counts` is printed under "Every count", by its own name, so a count a
step writes reaches the PR with no change here and no hand edit. Records a test row's cleanup left on
the test tenant (`leaked`, from all_rows.py record) are listed under "Left on the test tenant".
The body always ends with a "**Found or missed:** found." line, so the app's PR check
(improve-loop's pr_answer.py) passes: the night's own review found every row it writes.

The CLI also reads N3's book review next to the report: the line
"today rows sampled: <read> of <total>" in review-facts.md (when N3 split pass 4 off), else in
review.md. A missing review, a missing line, or fewer rows than the floor (at least 20%, and at
least 30, or every row when there are fewer) is a failed step, so the PR is a draft. The two numbers
go into the counts as `today_rows_read` and `today_rows_total`.
It also counts the lessons the night added to <book>/data/lessons.json (N6, the rows skills_todo.py
writes), from git: the rows on this branch and not on the default branch, as `skills_todo_added`.
"""
import argparse
import importlib.util
import json
import math
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def after_merge_commands():
    spec = importlib.util.spec_from_file_location("pb_settings", os.path.join(HERE, "..", "..", "..", "scripts", "settings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    got = mod.load().get("nightly.after_merge") or []
    return [g for g in got if isinstance(g, str) and g.strip()]


SAMPLED = re.compile(r"^\W*today rows sampled\W*(\d+)\s+of\s+(\d+)", re.I | re.M)


def review_failure(night_dir, counts=None):
    """The N3 failure for the night's book review, or None when it met the reading floor.
    The rows it read and the total go into counts, when given."""
    for name in ("review-facts.md", "review.md"):
        path = os.path.join(night_dir, name)
        if os.path.isfile(path):
            break
    else:
        return {"step": "N3", "what": f"no book review in {night_dir} (review.md or review-facts.md)"}
    with open(path, encoding="utf-8") as fh:
        m = SAMPLED.search(fh.read())
    if not m:
        return {"step": "N3", "what": f"{name} has no line 'today rows sampled: <read> of <total>'"}
    read, total = int(m.group(1)), int(m.group(2))
    if counts is not None:
        counts.update(today_rows_read=read, today_rows_total=total)
    floor = max(math.ceil(total * 0.2), min(30, total))
    if read >= floor:
        return None
    return {"step": "N3", "what": f"the book review read {read} of {total} today rows; the floor is {floor} "
                                  f"(at least 20%, and at least 30). Missed by {floor - read}"}


ROW_LINE = re.compile(r'^([+-])\{"(?!kind": )')   # data.py writes one row per line; its first line names the kind


def skills_todo_added(book):
    """Lessons the night added to <book>/data/lessons.json: row lines on this branch, less the ones it
    removed, against the default branch. A changed row is one line out and one in, so it adds none.
    None when git cannot say."""
    lessons = os.path.join("data", "lessons.json")

    def git(*a):
        return subprocess.run(["git", *a], cwd=book, capture_output=True, text=True, errors="replace")

    if not os.path.isdir(book) or git("rev-parse", "--git-dir").returncode != 0:
        return None
    head = git("symbolic-ref", "--short", "refs/remotes/origin/HEAD").stdout.strip() or "origin/main"
    diff = git("diff", "-U0", f"{head}...HEAD", "--", lessons)
    if diff.returncode != 0:
        return None
    signs = [m.group(1) for m in map(ROW_LINE.match, diff.stdout.splitlines()) if m]
    return max(0, signs.count("+") - signs.count("-"))


def findings_lines(found):
    """Each written finding, large fixes first: its id, what goes wrong for a person, what it touches."""
    if not found:
        return []
    out = [f"**Findings, biggest fix first** ({len(found)})", ""]
    for size in ("large", "medium", "small"):
        mine = [f for f in found if f.get("fix_size") == size]
        if mine:
            out += [f"{size.capitalize()} ({len(mine)}):"]
            out += [f"- {f.get('id', '?')} ({f.get('route', '?')}): {f.get('user_impact', '')} "
                    f"Touches: {', '.join(f.get('touches') or [])}." for f in mine]
            out += [""]
    return out


def body(report, after_merge=None):
    c = report.get("counts") or {}
    date = report.get("date") or "unknown"
    feature = report.get("feature") or "unknown"
    title = f"Nightly review: {feature}, {date}"
    failures = report.get("failures") or []
    draft = bool(failures) or bool(report.get("draft")) or "unknown" in (date, feature) or "counts" not in report
    lines = []
    if failures:
        lines += ["**Failed steps**", ""] + [f"- step {f.get('step', '?')}: {f.get('what', '')}" for f in failures] + [""]
    code_rows, confirmed = c.get("gap_rows", 0), c.get("confirmed_gaps", 0)
    lines += [f"**{code_rows + confirmed}** new gap rows · **{c.get('book_questions', 0)}** new book questions · "
              f"**{c.get('findings_closed', 0)}** findings closed · **{c.get('cleanup_commits', 0)}** cleanup commits",
              "", f"Feature reviewed: `{feature}` ({report.get('part') or 'unknown'}), "
              f"{len(report.get('pages') or [])} book pages holding {report.get('rules', 'an unknown number of')} rules, "
              f"and the code they name.", ""]
    if "rows_pass" in c:
        lines += [f"Proof rows run: **{c['rows_pass']}** pass · **{c.get('rows_fail', 0)}** fail · "
                  f"**{c.get('rows_not_run', 0)}** not run · **{c.get('rows_waiting', 0)}** waiting (draft). "
                  f"Each row is in `proof-runs/{date}.md`; each failed row is a `bug` line in the findings.", ""]
    if "confirmed_gaps" in c:
        lines += [f"Gap rows: **{code_rows}** from the code review, **{confirmed}** of **{c.get('new_candidates', 0)}** "
                  f"new candidates confirmed, **{c.get('dropped_candidates', 0)}** dropped.", ""]
        if c.get("candidates_left"):
            lines += [f"**{c['candidates_left']}** new gap candidates left unchecked — run scan-gaps to confirm.", ""]
    elif c.get("new_candidates"):
        lines += [f"**{c['new_candidates']}** new gap candidates — run scan-gaps to confirm.", ""]
    if c.get("not_in_book"):
        lines += [f"Not in the book: **{c['not_in_book']}** things the code does that the book never named, "
                  f"now in the book as `today` rows or questions.", ""]
    lines += findings_lines(report.get("findings") or [])
    leaked = report.get("leaked") or []
    if leaked:
        lines += [f"**Left on the test tenant** ({len(leaked)}): a test row's cleanup did not remove these. "
                  "Remove each one by its saved ids.", ""]
        lines += [f"- {l.get('row', '?')} ({l.get('ticket') or 'no ticket'}): {l.get('leak', '')}" for l in leaked] + [""]
    kept = report.get("kept") or []
    if kept:
        lines += [f"**Kept, as expected**: {c.get('notes_kept', 0)} root notes. "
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
        lines += ["**Seen, not written**", ""]
        lines += [f"- {n.get('id', '?')}: {n.get('why', '')}"
                  + (f" · {n['code_does']} ({n.get('source', '')})" if n.get("code_does") else "")
                  + (f" · severity: {n['severity']}" if n.get("severity") else "")
                  + (f" · impact: {n['user_impact']}" if n.get("user_impact") else "") for n in nw] + [""]
    if c:
        lines += ["**Every count**", "", " · ".join(f"`{k}` {v}" for k, v in sorted(c.items())), ""]
    lines += [f"Cost: {report.get('agent_runs', 0)} agent runs, {report.get('minutes', 0)} minutes."]
    lines += ["", f"**Found or missed:** found. The nightly review (lead-loop --mode nightly, {feature}) found every row in this PR."]
    return title, "\n".join(lines), draft


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True, help="the book whose data/lessons.json holds the lessons the night wrote")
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
    counts = rep["counts"] if isinstance(rep.get("counts"), dict) else {}
    missed = review_failure(os.path.dirname(os.path.abspath(a.report)), counts)
    if missed:
        rep["failures"] = (rep.get("failures") or []) + [missed]
    added = skills_todo_added(a.book)
    if added is not None and "counts" in rep:
        counts["skills_todo_added"] = added
    t, b, d = body(rep, after_merge_commands())
    print(t)
    print("draft" if d else "ready")
    print(b)
