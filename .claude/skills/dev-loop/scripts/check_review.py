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
     seen | backend call | result | attachment |`). A note with no result says nothing anyone can check. An AI agent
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
  8. Each code file the PR changes (`--changed`, in the frontend or backend folder, not a test file) has a
     row in a table `| changed file | goes through | run |` in an `evidence.md`. `run` names a run of the
     real app: a screen row with a pass, a test row with a pass in the newest run (`row <id>`, so
     `--results` is needed), or an agent case of `suites.md`. A unit test is none of these, so it never
     proves a change alone. An agent case counts only when its check passed in agent-test's last round.
     `none: <why>` is for a file no run can reach, and its why has at least 4 words. `goes through` is
     filled on every row, `none:` rows too. A parser once passed its unit
     tests while the real one-line input turned line breaks into spaces before the parser saw them, and a
     save passed its unit test while the store refused the new key it added.
     The script checks only that some passing run exists. That the run really went through the changed file,
     from the real control to the real store (`goes through`), is the fresh reviewer's check, not this one.
     So is whether a `none:` is true.
  9. Each `evidence.md` line that starts with `siblings:` (lower case, at the very start of the line) is a
     regular expression. This script runs it over every file git tracks in the frontend and backend folders
     (tests, notes, binary files and package files left out), for at most SEARCH_SECONDS. It must find at
     least one file the PR changes, every code file the PR changes must be found by one search, and every
     other file a search finds is changed by the PR too or has a row in a table `| sibling | why no change |`.
     A changed image or font has no text to find, and a package or lock file (PACKAGE_FILES) changes no
     shared code, so these two need a run row (8) but no search. A fix
     once went only to the operators the bug report named, and another once matched one field name while
     a sibling control drew the same box keyed on another name. Both shipped with the bug still live.
     The script checks every file the search finds is answered. The agent picks the search, so whether it
     is the right one, the shared piece the change touches, is the fresh reviewer's check.
And: two committed notes (or two lines in one note) never give one row two results. One
`evidence.md` per ticket is the one current standing.

Exit 1 when any check finds something. Exit 2 on a missing file.
"""
import argparse
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(1, os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(
    os.path.realpath(__file__))))), "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)
from check_ui_evidence import cell, run_id, screen_runs, squeeze, state_faults, state_rows, state_run  # noqa: E402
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
TEST_DIRS = {"__tests__", "tests", "test"}
NOTE_ENDINGS = (".md",)
SIBLINGS_LINE = re.compile(r"^siblings:[ \t]*(.*?)[ \t]*$", re.M)
SEARCH_SECONDS = 20
REASON_WORDS = 4  # the bar decide-cases sets for a why (C12, H05)
# A package manager's own files. A change to one bumps or adds a package, and changes no shared code of the app.
PACKAGE_FILES = {"package.json", "package-lock.json", "npm-shrinkwrap.json", "yarn.lock", "pnpm-lock.yaml", "bun.lockb",
                 "requirements.txt", "Pipfile", "Pipfile.lock", "poetry.lock", "uv.lock", "go.mod", "go.sum",
                 "Cargo.toml", "Cargo.lock", "Gemfile", "Gemfile.lock", "composer.json", "composer.lock",
                 "pubspec.yaml", "pubspec.lock", "Podfile", "Podfile.lock", "Package.resolved", "gradle.lockfile"}
SEARCH = """
import json, os, re, sys
a = json.load(sys.stdin)
rx = re.compile(a["pattern"])
print(json.dumps([p for p in a["paths"]
                  if rx.search(open(os.path.join(a["root"], p), encoding="utf-8", errors="ignore").read())]))
"""


def at(root, path):
    return path if os.path.isabs(path) else os.path.join(root, path)


def rel(path, root):
    """A changed path as the repo root sees it."""
    return os.path.normpath(os.path.relpath(path, root) if os.path.isabs(path) else path)


def is_test(path):
    parts = os.path.normpath(path).split(os.sep)
    return bool(TEST_NAME.search(parts[-1])) or any(p in TEST_DIRS for p in parts[:-1])


def is_code(path, folders):
    """A file a run goes through: in the frontend or backend folder, not a test, a note or a dot folder."""
    parts = os.path.normpath(path).split(os.sep)
    return (any(in_folder(path, f) for f in folders) and not is_test(path)
            and not path.endswith(NOTE_ENDINGS) and not any(p.startswith(".") for p in parts[:-1]))


def searched(root, path):
    """True for a file a siblings search reads, and so must find when the PR changes it: a code file with text in it,
    not a package manager's file. An image or a font has no text to find. A version bump changes no shared code, so
    the files that import the package do not have to change with it."""
    full = os.path.join(root, path)
    if os.path.basename(path) in PACKAGE_FILES or not os.path.isfile(full):
        return False
    with open(full, "rb") as f:
        return b"\0" not in f.read(8000)  # git's own test for a binary file


def tracked_files(root, folders):
    """The files git tracks in the folders, or None when the root is not in a git repo. Output folders (coverage,
    built bundles) are left out by .gitignore, so no skip list is needed."""
    out = subprocess.run(["git", "-C", root, "ls-files", "-z", "--", *folders], capture_output=True)
    if out.returncode:
        return None
    return [os.path.normpath(p) for p in out.stdout.decode("utf-8", errors="replace").split("\0") if p]


def search(pattern, root, paths):
    """The paths whose text the regular expression finds, or None when it runs over SEARCH_SECONDS. Python's regular
    expressions have no time limit, and one like `(\\w+\\s?)+\\(` takes minutes on one line of words, so it runs in its
    own process."""
    try:
        out = subprocess.run([sys.executable, "-I", "-c", SEARCH], input=json.dumps(
            {"pattern": pattern, "root": root, "paths": paths}), capture_output=True, text=True,
            timeout=SEARCH_SECONDS, check=True)
    except subprocess.TimeoutExpired:
        return None
    return set(json.loads(out.stdout))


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
    """{case id: its check} for the cases in a slice's `suites.md` (agent-test), the runs an agent ticket has."""
    path = os.path.join(slice_dir, "suites.md")
    if not os.path.isfile(path):
        return {}
    text = open(path, encoding="utf-8").read()
    return {cell(r, "id"): cell(r, "check") for tb in md.tables(text) if "id" in tb["header"] and "ask" in tb["header"]
            for r in tb["rows"]}


def passed_cases(slice_dir):
    """The ids of the `suites.md` cases whose check passed: every row of that check in its last round says pass."""
    path = os.path.join(slice_dir, "agent-test-results.md")
    if not os.path.isfile(path):
        return set()
    rounds = {}
    for r in table_rows(open(path, encoding="utf-8").read(), "check", "round", "result"):
        n = cell(r, "round")
        rounds.setdefault(cell(r, "check"), {}).setdefault(int(n) if n.isdigit() else 0, []).append(cell(r, "result").lower())
    passed = {check for check, by in rounds.items() if all(result == "pass" for result in by[max(by)])}
    return {case for case, check in suite_cases(slice_dir).items() if check in passed}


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


def table_rows(text, *columns):
    return [r for tb in md.tables(text) if all(c in tb["header"] for c in columns) for r in tb["rows"]]


def run_faults(notes, code, newest, has_results):
    """A changed code file with no run of the real app behind it: see 8 at the top of this file."""
    rows = {}
    for _, text in notes:
        for r in table_rows(text, "changed file", "run"):
            rows.setdefault(rel(cell(r, "changed file"), "."), []).append(r)
    screen_passes = {row for _, text in notes for row, status in screen_results(text) if status == "pass"}
    cases = {c for d, _ in notes for c in suite_cases(d)}
    passed = {c for d, _ in notes for c in passed_cases(d)}
    faults = []
    for path in code:
        if path not in rows:
            faults.append(f"{path}: the PR changes it, but no evidence.md has a `| changed file | goes through | run |` "
                          "row for it. Name the screen row or the test row (`row <id>`) that ran through it in the real "
                          "app, or none: <why>. A unit test of the file alone is no such run")
        for r in rows.get(path, []):
            run = squeeze(cell(r, "run"))
            if not cell(r, "goes through"):
                faults.append(f"{path}: `goes through` is empty; name the real control that feeds the change and the "
                              "real store that keeps what it makes")
            if run.lower().startswith("none:"):
                if len(run[len("none:"):].split()) < REASON_WORDS:
                    faults.append(f"{path}: `none:` needs its reason, in at least {REASON_WORDS} words: why no run of "
                                  "the real app can reach this file")
                continue
            row_id = run_id(run)
            if row_id in screen_passes or row_id in passed or newest.get(row_id) == "pass":
                continue
            if row_id in cases:
                faults.append(f"{path}: run `{run}` is an agent case that did not pass in agent-test's last round; "
                              "a failed run goes back to the build")
            elif row_id in newest:
                faults.append(f"{path}: run `{run}` says {newest[row_id].upper()}; a failed run goes back to the build")
            elif not has_results:
                faults.append(f"{path}: run `{run}` is no screen row with a pass, and no --results was given to find a "
                              "test row in. Pass the newest run's results.json")
            else:
                faults.append(f"{path}: run `{run}` is no run of the real app. Name a screen row with a pass, or a test "
                              "row of the newest run (`row <id>`). A unit test is not one")
    return faults


def sibling_faults(notes, code, changed, root, folders):
    """A file that does the same job as a changed file and was left as it was: see 9 at the top of this file."""
    there = [p for p in code if searched(root, p)]
    searches = [(m.group(1).strip("`").strip(), d) for d, text in notes for m in SIBLINGS_LINE.finditer(text)]
    if not there:
        return []
    if not searches:
        return [f"{there[0]}: the PR changes code but no evidence.md has a `siblings: <search>` line. Search for the "
                "shared piece the change touches (a function, a control, a field name), so every other use of it is "
                "checked too"]
    tracked = tracked_files(root, folders)
    if tracked is None:
        return [f"{root}: not in a git repo; the siblings searches read only the files git tracks. Run review from "
                "the app repo"]
    answered = {rel(cell(r, "sibling"), "."): cell(r, "why no change")
                for _, text in notes for r in table_rows(text, "sibling", "why no change")}
    files = sorted(p for p in set(tracked) | set(there) if is_code(p, folders) and searched(root, p))
    faults, found, unanswered = [], set(), {}
    for pattern, d in searches:
        if not pattern:
            faults.append(f"{d}/evidence.md: a `siblings:` line has no search")
            continue
        try:
            re.compile(pattern)
        except re.error as e:
            faults.append(f"{d}/evidence.md: siblings `{pattern}` is not a regular expression ({e})")
            continue
        hits = search(pattern, root, files)
        if hits is None:
            faults.append(f"{d}/evidence.md: siblings `{pattern}` ran over {SEARCH_SECONDS} s and was stopped. Search "
                          "for the plain name of the shared piece, with no repeat inside a repeat like `(\\w+)+`")
            continue
        if not hits & set(there):
            faults.append(f"siblings `{pattern}` finds none of the files the PR changes; search for the shared piece "
                          "the change touches")
        found |= hits
        for p in sorted(hits - changed):
            if not answered.get(p):
                unanswered.setdefault(p, pattern)
    for p, pattern in sorted(unanswered.items()):
        faults.append(f"{p}: siblings `{pattern}` finds it, but the PR does not change it and no "
                      "`| sibling | why no change |` row says why. Fix it the same way, or say why it needs no change")
    for p in there:
        if p not in found:
            faults.append(f"{p}: no siblings search finds it; add one for the shared piece it changes")
    return faults


def check(slice_dirs, results=None, thread=None, changed=(), root=".", frontend=None, backend=None):
    problems, committed, browser_runs, notes = [], {}, 0, []
    newest = {r["id"]: r["status"] for r in json.load(open(results, encoding="utf-8")).get("results", [])} if results else {}
    for d in slice_dirs:
        path = os.path.join(d, "evidence.md")
        text = open(path, encoding="utf-8").read()
        notes.append((d, text))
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

    # folders.frontend may name more than one folder (#224): a change under any of them needs a browser run
    fronts = [os.path.normpath(f) for f in ([frontend] if isinstance(frontend, str) else frontend or [])]
    screens = [(p, f) for p in changed for f in fronts if in_folder(p, f)]
    if screens and not browser_runs:
        problems.append(f"{screens[0][0]}: the PR changes {screens[0][1]}/ but no evidence.md has a browser run; run the "
                        "screen rows. A row that cannot run is written as blocked, with why, and the PR waits in Dev Blocked")

    folders = fronts + ([os.path.normpath(backend)] if backend else [])
    moved = {rel(p, root) for p in changed}
    code = sorted(p for p in moved if is_code(p, folders))
    problems += run_faults(notes, code, newest, bool(results))
    problems += sibling_faults(notes, code, moved, root, folders)

    for path in changed:
        if not path.endswith(SCRIPT_ENDINGS) or not os.path.isfile(at(root, path)):
            continue
        for n, line in enumerate(open(at(root, path), encoding="utf-8", errors="ignore"), 1):
            m = HOME_PATH.search(line)
            if m:
                problems.append(f"{path}:{n}: default path {m.group(1)} is outside the repo; "
                                "use a repo-relative path or a setting")

    for path in changed:
        if not os.path.isfile(at(root, path)):
            continue
        for n, package, names in other_package_names(at(root, path)):
            if not has_names_test(root, package, names, at(root, path)):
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
    ap.add_argument("--backend", help="the backend folder (default: folders.backend in product-book.json)")
    a = ap.parse_args(argv)
    for path in [os.path.join(d, "evidence.md") for d in a.slice_dir] + [p for p in (a.results, a.thread) if p]:
        if not os.path.isfile(path):
            print(f"check_review: no file {path}", file=sys.stderr)
            return 2
    frontend = a.frontend or settings.load().folder_names("frontend")
    backend = a.backend or settings.load().get("folders.backend")
    problems = check(a.slice_dir, a.results, a.thread, a.changed, a.root, frontend, backend)
    for p in problems:
        print(f"FAIL  {p}")
    print(f"check_review: {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
