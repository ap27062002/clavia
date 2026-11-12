#!/usr/bin/env python3
"""dev-loop review: do the committed results still agree with the newest result?

    python3 <plugin>/skills/dev-loop/scripts/check_review.py --slice-dir <dir> [--slice-dir <dir> ...] \
        [--results <work>/test-runs/latest/results.json] [--thread <pr thread .txt>] [--changed <file> ...]

The fresh reviewer judges the diff against the book rule. It never looked at how the committed
files stand next to the newest run, so after merge a note still said FAIL after the checks
passed, a re-run posted in the PR thread never reached a file, and a script ran on one laptop
only. This checks these things and names each one it finds:

  1. Each `evidence.md` holds at least one result: a `run_tests.py` table line
     (`PASS   <row id>  <rule>`) or a row of the screen table (`| row | address | expected |
     seen | result | attachment |`). A note with no result says nothing anyone can check. An AI agent
     ticket has neither: its results are in `agent-test-results.md`, next to the note.
  2. Each of those lines agrees with the newest run (`--results`, `run_tests.py`'s own
     results.json) for every row that run has.
  3. Each result the PR thread states (`--thread`, the text of `gh pr view <n> --comments`) is
     in a committed note with the same result. The thread's LAST line for a row counts, so a
     FAIL then a re-run PASS is a PASS. A correction written only in prose is not found here:
     the reviewer still reads the thread for those.
  4. No changed script (`--changed`) has a default path in the home folder (`~/...`,
     `/Users/...`, `/home/...`): it runs only on its author's machine.
  5. Each changed file that keys on another package's internal names (class names, data
     attributes, markers in its built files) says so on one line:
     `other-package-names: <package> <name> [<name> ...]`. A test file in the repo must name the
     package and every one of those names, and read the installed package (`node_modules`,
     `require.resolve`, `importlib`, ...). Without it, a package update removes a name and the
     workaround stops working with no error, which looks like a bug in the app.
  6. Each `evidence.md` has a state table with a `first use` row, whatever the ticket changed (the table
     `check_ui_evidence.py` reads). A guard needs a test before its key exists, and a backend guard or an
     AI agent has no browser run to show it. `none: <why>` says it has no such key. A guard once cancelled
     the first message of every chat for a week, because it was only ever tested on a later message.
     `first` and `second` must each be a run that exists:
       - `row <id>` is a test row. It must have a pass, here or in the newest run, on any ticket.
       - a ticket with no screen table has no other kind of run. For a backend guard each cell is a test row;
         for an agent it is the id of a case in `suites.md`: the first message of a new conversation, and a
         later one. So a name no run has is refused.
       - a ticket with a screen table may describe a browser run in words, and `seen` says what it showed. A
         script cannot check those words: the fresh reviewer does.
  7. A PR that changes a file in the frontend folder (`--frontend`, else `folders.frontend` in
     product-book.json) has at least one browser run (a pass or a fail in a screen table). And no
     screen row anywhere is `blocked`: a browser check that could not run waits in Dev Blocked until it
     runs. Without this, a screen change whose browser check could not start merged with no one having
     seen it.
And: two committed notes (or two lines in one note) never give one row two results. One
`evidence.md` per ticket is the one current standing.

Exit 1 when any check finds something. Exit 2 on a missing file.
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(1, os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(
    os.path.realpath(__file__))))), "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)
from check_ui_evidence import cell, run_id, screen_runs, state_faults, state_rows, state_run  # noqa: E402
import md  # noqa: E402  (write-prd, put on the path by check_ui_evidence)

RESULT_LINE = re.compile(r"\b(PASS|FAIL|ERROR)\s{2,}([\w.\-]+)")
HOME_PATH = re.compile(r"""["']((?:~/|/Users/|/home/|[A-Za-z]:\\\\Users\\\\)[^"']*)["']""")
SCRIPT_ENDINGS = (".py", ".sh", ".bash", ".zsh", ".js", ".mjs", ".cjs", ".ts", ".rb")
OTHER_NAMES = re.compile(r"other-package-names:(.*)")
COMMENT_ENDS = {"*/", "-->", "#}", "%>"}
READS_INSTALLED = ("node_modules", "require.resolve", "import.meta.resolve", "createRequire",
                   "importlib", "site-packages", "pkg_resources")
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".venv", "venv", "__pycache__"}
TEST_NAME = re.compile(r"(^test_|[._-](test|spec)\.|_test\.)")


def other_package_names(path):
    """[(line number, package, [names])] for each `other-package-names:` line in a file."""
    out = []
    for n, line in enumerate(open(path, encoding="utf-8", errors="ignore"), 1):
        m = OTHER_NAMES.search(line)
        words = [w for w in m.group(1).split() if w not in COMMENT_ENDS] if m else []
        if len(words) >= 2:
            out.append((n, words[0], words[1:]))
    return out


def test_files(root):
    for top, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if TEST_NAME.search(f):
                yield os.path.join(top, f)


def has_names_test(root, package, names, skip):
    """True when one test file names the package and every name and reads the installed package."""
    for path in test_files(root):
        if os.path.abspath(path) == os.path.abspath(skip):
            continue
        text = open(path, encoding="utf-8", errors="ignore").read()
        if package in text and all(n in text for n in names) and any(r in text for r in READS_INSTALLED):
            return True
    return False


def result_lines(text):
    """[(row id, status), ...] in the order the text gives them."""
    return [(m.group(2), m.group(1).lower()) for m in RESULT_LINE.finditer(text)]


def screen_results(text):
    """[(row id, status), ...] from the screen table's rows (the table `check_ui_evidence.py` reads; `row` is a proof id)."""
    runs = [(cell(r, "row"), cell(r, "result").lower()) for r in screen_runs(text)]
    return [run for run in runs if run[1] in ("pass", "fail")]


def blocked_runs(text):
    """[(row id, why), ...] for each screen row whose browser check could not run."""
    return [(cell(r, "row"), " ".join(cell(r, "seen").split())) for r in screen_runs(text)
            if cell(r, "result").lower() == "blocked"]


def in_folder(path, folder):
    rel = os.path.normpath(os.path.relpath(path) if os.path.isabs(path) else path)
    return rel == folder or rel.startswith(folder + os.sep)


def suite_cases(slice_dir):
    """The ids of the cases in a slice's `suites.md` (agent-test), the runs an agent ticket has."""
    path = os.path.join(slice_dir, "suites.md")
    if not os.path.isfile(path):
        return set()
    text = open(path, encoding="utf-8").read()
    return {cell(r, "id") for tb in md.tables(text) if "id" in tb["header"] and "ask" in tb["header"] for r in tb["rows"]}


def agent_test_ran(slice_dir):
    """True when a slice's `agent-test-results.md` holds a pass or a fail. An AI agent ticket's results live
    there, not in `evidence.md`. Whether they are good is agent-test's `check.py`."""
    path = os.path.join(slice_dir, "agent-test-results.md")
    if not os.path.isfile(path):
        return False
    text = open(path, encoding="utf-8").read()
    return any(cell(r, "result").lower() in ("pass", "fail")
               for tb in md.tables(text) if "check" in tb["header"] and "result" in tb["header"] for r in tb["rows"])


def first_use_run_faults(slice_dir, text, newest):
    """A `first use` row that names a run no one can find: see 6 at the top of this file."""
    results = {**dict(result_lines(text) + screen_results(text)), **newest}
    cases, has_screen_table = suite_cases(slice_dir), bool(screen_runs(text))
    faults = []
    for r in state_rows(text):
        what = cell(r, "what")
        if cell(r, "state").lower() != "first use" or not what or what.lower().startswith("none:"):
            continue
        for column in ("first", "second"):
            run = state_run(r, column)
            row_id = run_id(run)
            if not run or (has_screen_table and row_id == run):
                continue
            if row_id in cases:
                continue
            if row_id not in results:
                faults.append(f"first use {what}: {column} `{run}` is no run: no test row has that id with a result. "
                              "Name a test row as `row <id>`, and run it")
            elif results[row_id] != "pass":
                faults.append(f"first use {what}: {column} `{run}` says {results[row_id].upper()}; "
                              "a failed state goes back to the build")
    return faults


def check(slice_dirs, results=None, thread=None, changed=(), root=".", frontend=None):
    problems, committed, browser_runs = [], {}, 0
    newest = {r["id"]: r["status"] for r in json.load(open(results, encoding="utf-8")).get("results", [])} if results else {}
    for d in slice_dirs:
        path = os.path.join(d, "evidence.md")
        text = open(path, encoding="utf-8").read()
        lines = result_lines(text) + screen_results(text)
        browser_runs += len(screen_results(text))
        for row, why in blocked_runs(text):
            problems.append(f"{path}: {row}: the browser check is blocked ({why or 'no reason given'}); "
                            "the PR waits in Dev Blocked until it runs")
        if not lines and not agent_test_ran(d):
            problems.append(f"{path}: no result; copy run_tests.py's table lines or the screen table into it, or run "
                            "agent-test for an AI agent. A ticket with none of these has run nothing: add a test row")
        problems += [f"{path}: {fault}" for fault in state_faults(text, states=("first use",))]
        problems += [f"{path}: {fault}" for fault in first_use_run_faults(d, text, newest)]
        for row, status in lines:
            seen = committed.setdefault(row, {})
            seen[status] = path
    for row, statuses in committed.items():
        if len(statuses) > 1:
            where = ", ".join(f"{s.upper()} in {p}" for s, p in sorted(statuses.items()))
            problems.append(f"{row}: committed notes disagree ({where}); keep one current standing per row")

    if results:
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

    folder = os.path.normpath(frontend) if frontend else None
    screens = [p for p in changed if folder and in_folder(p, folder)]
    if screens and not browser_runs:
        problems.append(f"{screens[0]}: the PR changes {folder}/ but no evidence.md has a browser run; run the "
                        "screen rows. A row that cannot run is written as blocked, with why, and the PR waits in Dev Blocked")

    for path in changed:
        if not path.endswith(SCRIPT_ENDINGS) or not os.path.isfile(path):
            continue
        for n, line in enumerate(open(path, encoding="utf-8", errors="ignore"), 1):
            m = HOME_PATH.search(line)
            if m:
                problems.append(f"{path}:{n}: default path {m.group(1)} is outside the repo; "
                                "use a repo-relative path or a setting")

    for path in changed:
        if not os.path.isfile(path):
            continue
        for n, package, names in other_package_names(path):
            if not has_names_test(root, package, names, path):
                problems.append(f"{path}:{n}: keys on {package}'s own names ({', '.join(names)}) but no test "
                                f"reads the installed {package} and checks each name is still there")
    return problems


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--slice-dir", action="append", default=[], required=True)
    ap.add_argument("--results")
    ap.add_argument("--thread")
    ap.add_argument("--changed", action="append", default=[])
    ap.add_argument("--root", default=".", help="repo root searched for tests (default: here)")
    ap.add_argument("--frontend", help="the frontend folder (default: folders.frontend in product-book.json)")
    a = ap.parse_args(argv)
    for path in [os.path.join(d, "evidence.md") for d in a.slice_dir] + [p for p in (a.results, a.thread) if p]:
        if not os.path.isfile(path):
            print(f"check_review: no file {path}", file=sys.stderr)
            return 2
    frontend = a.frontend or settings.load().get("folders.frontend")
    problems = check(a.slice_dir, a.results, a.thread, a.changed, a.root, frontend)
    for p in problems:
        print(f"FAIL  {p}")
    print(f"check_review: {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
