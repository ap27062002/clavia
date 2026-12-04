#!/usr/bin/env python3
"""The PR check: a PR that changes code names its slice, ticks its path, and carries that path's files.

    python3 <plugin>/skills/dev-loop/scripts/check_pr_slice.py --body-file body.md --files-file files.txt [--author <login>] [--branch <name>] [--base origin/main]

Every bug and every feature enters the line through a slice (LINE.md, "One way in"). A PR that
does slice work must show it. Slice work is a change to `<backend>/`, `<frontend>/`, the test rows
in `tests/automations/`, or a gap row closed in `<book>/data/gaps.json`. The last two count because
a fix made straight on the tenant changes no exported file: PR #1298 of the first app changed only
a test file and the gap list. A gap list change that closes no open row, such as a review adding new
rows, is not slice work. Neither is a row lead-loop's close_done.py closed: its ticket's own PR did
the work, and the row's reason says so ("fixed: <ticket key> (<date>)"). When the list on the base
cannot be read, any change to it counts. Such a PR must:
  1. name each slice it serves (`slice.<thing>-<slug>`, in "Book ids"),
  2. tick exactly one path, `- [x] short` or `- [x] full` (one PR is never mixed: batch_plan.py),
  3. commit, in `<work>/slices/<slice-id>/`, the files that path writes (size_slice.FILES_BY_PATH),
  4. for `short`, carry `size.json` whose decision is `short`. `full` needs no size.json: doing
     the full line on a short-sized slice is allowed, the other way round never is.

Prints each problem, then the one honest way past it for a PR the book does not record (a person
who read the whole diff merges past the check), and exits 1, or prints what it checked and exits 0. It skips the PRs
pr_answer.py skips (a bot, the skills copy, a PR that changes only .claude/), and a PR that
changes no code.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
PLUGIN = os.path.dirname(SKILLS)
sys.path.insert(0, os.path.join(PLUGIN, "scripts"))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
import data  # noqa: E402  (write-prd: the one reader of <book>/data/)
import settings  # noqa: E402
from size_slice import FILES_BY_PATH  # noqa: E402

# By file path: improve-loop's scripts folder has its own common.py, which would hide make-decisions'.
_spec = importlib.util.spec_from_file_location(
    "pr_answer", os.path.join(SKILLS, "improve-loop", "scripts", "pr_answer.py"))
pr_answer = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(pr_answer)

SLICE_ID = re.compile(r"\bslice\.[a-z0-9][a-z0-9-]*[a-z0-9]")
TICK = re.compile(r"^\s*[-*]\s*\[[xX]\]\s*\**\s*(short|full)\b", re.I | re.M)
CODE_FOLDERS = ("backend", "frontend")
TESTS_FOLDER = "tests/automations/"
OPEN_STATUSES = ("candidate", "confirmed")
CLOSED_BY_TICKET = re.compile(r"^fixed: [A-Z][A-Z0-9]*-\d+ \(\d{4}-\d{2}-\d{2}\)$")

HOW = ("Add this to the PR description, with one box ticked:\n"
       "  ## Slice path\n"
       "  - [ ] **short**: size_slice.py said short; S1 and the code finder ran (today.md, chg.md, size.json, finders/code.md)\n"
       "  - [ ] **full**: S1 to S5 ran (today.md, chg.md, cases.md)")

# A change the book never records, such as styling only, has no slice. Such a PR is not written up as one.
MERGE_PAST = ("If this PR changes nothing the book records, such as styling only, leave the body as it is. "
              "A person who read the whole diff may merge past this check.")


def closes_a_gap_row(book, base):
    """True when a row open on `base` is closed or gone in the working copy of `<book>/data/gaps.json`, other than by
    close_done.py, or when either list cannot be read. A list that did not exist on `base` closes nothing."""
    gaps = data.path(book, "gaps")
    try:
        start = subprocess.run(["git", "merge-base", base, "HEAD"], capture_output=True, text=True, check=True).stdout.strip()
        if subprocess.run(["git", "cat-file", "-e", f"{start}:{gaps}"], capture_output=True).returncode != 0:
            # the list is new in this PR (a book's one-time move to data/): no row of it was open on base, so it
            # closes none. Before this, the move's own PR read as slice work and a required check refused it.
            return False
        before = subprocess.run(["git", "show", f"{start}:{gaps}"], capture_output=True, text=True, check=True).stdout
        old_rows = json.loads(before)["rows"]
        new_rows = {r["id"]: r for r in data.load(book, "gaps")}
        for row in old_rows:
            new = new_rows.get(row["id"])
            if row.get("status") not in OPEN_STATUSES:
                continue
            if new is None or (new.get("status") not in OPEN_STATUSES and not CLOSED_BY_TICKET.match(new.get("reason") or "")):
                return True
        return False
    except (OSError, ValueError, KeyError, TypeError, AttributeError, subprocess.CalledProcessError, data.DataError):
        return True


def check(body, files, folders, base="origin/main"):
    """(problems, notes). `folders` maps backend, frontend, work and book to repo-relative paths."""
    def names(v):   # folders.frontend may name more than one folder (#224)
        return v if isinstance(v, list) else ([v] if v else [])
    prefixes = [f.rstrip("/") + "/" for k in CODE_FOLDERS for f in names(folders.get(k))] + [TESTS_FOLDER]
    gaps = data.path(folders["book"], "gaps")
    work = [f for f in files if any(f.startswith(p) for p in prefixes)
            or (f == gaps and closes_a_gap_row(folders["book"], base))]
    if not work:
        return [], ["changes no code or test rows and closes no gap row: no slice needed"]
    problems, notes = [], [f"does slice work in {len(work)} file(s), e.g. {work[0]}"]
    slices = sorted(set(SLICE_ID.findall(body or "")))
    ticks = sorted({t.lower() for t in TICK.findall(body or "")})
    if not slices:
        problems.append("names no slice. List each slice id (slice.<thing>-<slug>) under Book ids.")
    if len(ticks) != 1:
        problems.append(f"ticks {len(ticks)} paths ({', '.join(ticks) or 'none'}); tick exactly one.\n{HOW}")
    if problems:
        return problems, notes
    path = ticks[0]
    for sid in slices:
        folder = os.path.join(folders["work"], "slices", sid)
        missing = [f for f in FILES_BY_PATH[path] if not os.path.isfile(os.path.join(folder, f))]
        if missing:
            problems.append(f"{sid}: the {path} path's files are not committed in {folder}/: "
                            f"{', '.join(missing)}")
            continue
        if path == "short":
            decision = json.load(open(os.path.join(folder, "size.json"))).get("decision")
            if decision != "short":
                problems.append(f"{sid}: ticked short, but size_slice.py said {decision!r} "
                                f"({folder}/size.json). Run S1 to S5, then tick full.")
                continue
        notes.append(f"{sid}: {path} path, files present")
    return problems, notes


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--body-file", required=True)
    ap.add_argument("--files-file", required=True, help="one changed file path per line")
    ap.add_argument("--author", default="")
    ap.add_argument("--branch", default="")
    ap.add_argument("--base", default="origin/main", help="the branch the PR merges into")
    args = ap.parse_args()

    body = open(args.body_file, encoding="utf-8").read()
    files = [x.strip() for x in open(args.files_file, encoding="utf-8") if x.strip()]
    why = pr_answer.skip_reason(args.author, files, args.branch)
    if why:
        print(f"skipped: {why}")
        return 0
    s = settings.load(required=True)
    folders = {k: s.get("folders." + k) for k in CODE_FOLDERS + ("work", "book")}
    problems, notes = check(body, files, folders, args.base)
    for n in notes:
        print(n)
    if problems:
        print("\nThis PR does not show its slice path:")
        for p in problems:
            print(f"- {p}")
        print(f"\n{MERGE_PAST}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
