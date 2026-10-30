#!/usr/bin/env python3
"""dev-loop review: do the committed results still agree with the newest result?

    python3 <plugin>/skills/dev-loop/scripts/check_review.py --slice-dir <dir> [--slice-dir <dir> ...] \
        [--results <work>/test-runs/latest/results.json] [--thread <pr thread .txt>] [--changed <file> ...]

The fresh reviewer judges the diff against the book rule. It never looked at how the committed
files stand next to the newest run, so after merge a note still said FAIL after the checks
passed, a re-run posted in the PR thread never reached a file, and a script ran on one laptop
only. This checks four things and names each one it finds:

  1. Each `evidence.md` holds at least one result: a `run_tests.py` table line
     (`PASS   <row id>  <rule>`) or a row of the screen table (`| row | address | expected |
     seen | result | attachment |`). A note with no result says nothing anyone can check.
  2. Each of those lines agrees with the newest run (`--results`, `run_tests.py`'s own
     results.json) for every row that run has.
  3. Each result the PR thread states (`--thread`, the text of `gh pr view <n> --comments`) is
     in a committed note with the same result. The thread's LAST line for a row counts, so a
     FAIL then a re-run PASS is a PASS. A correction written only in prose is not found here:
     the reviewer still reads the thread for those.
  4. No changed script (`--changed`) has a default path in the home folder (`~/...`,
     `/Users/...`, `/home/...`): it runs only on its author's machine.
And: two committed notes (or two lines in one note) never give one row two results. One
`evidence.md` per ticket is the one current standing.

Exit 1 when any check finds something. Exit 2 on a missing file.
"""
import argparse
import json
import os
import re
import sys

RESULT_LINE = re.compile(r"\b(PASS|FAIL|ERROR)\s{2,}([\w.\-]+)")
HOME_PATH = re.compile(r"""["']((?:~/|/Users/|/home/|[A-Za-z]:\\\\Users\\\\)[^"']*)["']""")
SCRIPT_ENDINGS = (".py", ".sh", ".bash", ".zsh", ".js", ".mjs", ".cjs", ".ts", ".rb")


def result_lines(text):
    """[(row id, status), ...] in the order the text gives them."""
    return [(m.group(2), m.group(1).lower()) for m in RESULT_LINE.finditer(text)]


def screen_results(text):
    """[(row id, status), ...] from the screen table's rows (`check_ui_evidence.py`'s shape)."""
    out = []
    for line in text.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 6 and cells[4].lower() in ("pass", "fail"):
            out.append((cells[0], cells[4].lower()))
    return out


def check(slice_dirs, results=None, thread=None, changed=()):
    problems, committed = [], {}
    for d in slice_dirs:
        path = os.path.join(d, "evidence.md")
        text = open(path, encoding="utf-8").read()
        lines = result_lines(text) + screen_results(text)
        if not lines:
            problems.append(f"{path}: no result; copy run_tests.py's table lines or the screen table into it")
        for row, status in lines:
            seen = committed.setdefault(row, {})
            seen[status] = path
    for row, statuses in committed.items():
        if len(statuses) > 1:
            where = ", ".join(f"{s.upper()} in {p}" for s, p in sorted(statuses.items()))
            problems.append(f"{row}: committed notes disagree ({where}); keep one current standing per row")

    if results:
        newest = {r["id"]: r["status"] for r in json.load(open(results, encoding="utf-8")).get("results", [])}
        for row, statuses in committed.items():
            for status, path in statuses.items():
                if row in newest and newest[row] != status:
                    problems.append(f"{path}: {row} says {status.upper()}, the newest run ({results}) says "
                                    f"{newest[row].upper()}")

    if thread:
        last = dict(result_lines(open(thread, encoding="utf-8").read()))
        for row, status in last.items():
            if status not in committed.get(row, {}):
                problems.append(f"{row}: the PR thread's last word is {status.upper()}, but no committed note says so")

    for path in changed:
        if not path.endswith(SCRIPT_ENDINGS) or not os.path.isfile(path):
            continue
        for n, line in enumerate(open(path, encoding="utf-8", errors="ignore"), 1):
            m = HOME_PATH.search(line)
            if m:
                problems.append(f"{path}:{n}: default path {m.group(1)} is outside the repo; "
                                "use a repo-relative path or a setting")
    return problems


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--slice-dir", action="append", default=[], required=True)
    ap.add_argument("--results")
    ap.add_argument("--thread")
    ap.add_argument("--changed", action="append", default=[])
    a = ap.parse_args(argv)
    for path in [os.path.join(d, "evidence.md") for d in a.slice_dir] + [p for p in (a.results, a.thread) if p]:
        if not os.path.isfile(path):
            print(f"check_review: no file {path}", file=sys.stderr)
            return 2
    problems = check(a.slice_dir, a.results, a.thread, a.changed)
    for p in problems:
        print(f"FAIL  {p}")
    print(f"check_review: {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
