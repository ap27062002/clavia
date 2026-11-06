#!/usr/bin/env python3
"""Planted faults for check_review.py. Run: python3 test_check_review.py"""
import contextlib
import io
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_review  # noqa: E402


FIRST_USE = """
| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the id of the last request | row guard-first-message | row guard-later-message | not cancelled | pass |
"""


def slice_dir(evidence, states=FIRST_USE):
    d = tempfile.mkdtemp()
    open(os.path.join(d, "evidence.md"), "w").write(evidence + states)
    return d


def results(rows):
    path = os.path.join(tempfile.mkdtemp(), "results.json")
    json.dump({"mode": "draft", "results": [{"id": i, "status": s} for i, s in rows]}, open(path, "w"))
    return path


def text_file(name, text):
    path = os.path.join(tempfile.mkdtemp(), name)
    open(path, "w").write(text)
    return path


def run(*argv):
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        code = check_review.main(list(argv))
    return code, out.getvalue()


GOOD = """# Evidence: TB-12
PASS   project-delete-blocked  project.delete.r.not-empty
PASS   project-delete-still-works  project.delete.r.empty
"""
newest = results([("project-delete-blocked", "pass"), ("project-delete-still-works", "pass")])

code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest)
assert code == 0, said
print("ok    evidence that matches the newest run passes")

stale = GOOD.replace("PASS   project-delete-blocked", "FAIL   project-delete-blocked")
code, said = run("--slice-dir", slice_dir(stale), "--results", newest)
assert code == 1 and "project-delete-blocked" in said and "newest run" in said, said
print("ok    planted: a committed note saying FAIL next to a newer PASS fails")

code, said = run("--slice-dir", slice_dir("# Evidence: TB-12\nAll good, tested by hand.\n"), "--results", newest)
assert code == 1 and "no result" in said, said
print("ok    planted: a note that names no result fails")

thread = text_file("thread.txt", "reviewer: FAIL   project-delete-blocked\n"
                                 "author: fixed, re-ran:\nPASS   project-delete-blocked  project.delete.r.not-empty\n"
                                 "author: also PASS   task-move-keeps-labels\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest, "--thread", thread)
assert code == 1 and "task-move-keeps-labels" in said and "thread" in said, said
assert "project-delete-blocked" not in said, said
print("ok    planted: a result stated only in the PR thread fails; the thread's last word on a row counts")

script = text_file("seed_tasks.py", 'import os\nOUT = os.environ.get("OUT", "~/taskboard-runs")\n')
code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest, "--changed", script)
assert code == 1 and "seed_tasks.py:2" in said and "outside the repo" in said, said
print("ok    planted: a committed script with a home-folder default path fails")

clean = text_file("seed_tasks.py", 'import os\nOUT = os.environ.get("OUT", "work/test-runs")\n')
code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest, "--changed", clean, "--changed", text_file("notes.md", "see ~/x\n"))
assert code == 0, said
print("ok    a repo-relative default passes, and a non-script file is not read")

other = slice_dir("# Evidence: TB-13\nFAIL   project-delete-still-works  project.delete.r.empty\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--slice-dir", other)
assert code == 1 and "project-delete-still-works" in said and "disagree" in said, said
print("ok    planted: two committed notes giving one row two results fail")

UI = """# Evidence: TB-14
| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr1 | /projects/P1 | Project deleted | Project deleted | pass | atlas:TB-14/1 |
"""
code, said = run("--slice-dir", slice_dir(UI))
assert code == 0, said
code, said = run("--slice-dir", slice_dir(UI), "--slice-dir", slice_dir(UI.replace("| pass |", "| fail |")))
assert code == 1 and "sr1" in said, said
print("ok    a UI-only note's screen table counts as its result")

# A workaround keyed on another package's own names needs a test that reads the installed package.
repo = tempfile.mkdtemp()
os.makedirs(os.path.join(repo, "src"))
menu = os.path.join(repo, "src", "menuScope.ts")
open(menu, "w").write("// other-package-names: taskboard-ui tb-popover tb-menu-list */\n"
                      "const MARKERS = ['tb-popover', 'tb-menu-list'];\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--changed", menu, "--root", repo)
assert code == 1 and "menuScope.ts:1" in said and "taskboard-ui" in said and "installed" in said, said
print("ok    planted: a workaround on another package's names with no test of the installed package fails")

names_test = os.path.join(repo, "src", "menuScope.test.ts")
open(names_test, "w").write("// checks MARKERS only\nexpect(['tb-popover', 'tb-menu-list']).toContain('tb-popover')\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--changed", menu, "--root", repo)
assert code == 1 and "menuScope.ts:1" in said, said
print("ok    planted: a test that never reads the installed package does not count")

open(names_test, "w").write("const dist = readFileSync('node_modules/taskboard-ui/dist/index.js', 'utf8')\n"
                            "expect(dist).toContain('tb-popover')\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--changed", menu, "--root", repo)
assert code == 1 and "tb-menu-list" in said, said
print("ok    planted: a test that checks only some of the names does not count")

open(names_test, "w").write("const dist = readFileSync('node_modules/taskboard-ui/dist/index.js', 'utf8')\n"
                            "for (const m of ['tb-popover', 'tb-menu-list']) expect(dist).toContain(m)\n")
code, said = run("--slice-dir", slice_dir(GOOD), "--changed", menu, "--root", repo)
assert code == 0, said
print("ok    a test that reads the installed package and names every marker passes")


# #111: a backend guard has no browser run, so the first use is checked from the note every ticket has.
code, said = run("--slice-dir", slice_dir(GOOD, states=""), "--results", newest)
assert code == 1 and "first use: evidence.md's state table has no row" in said, said
print("ok    planted: a ticket with no first use row is refused, whatever it changed")

later_only = FIRST_USE.replace("row guard-first-message", "")
code, said = run("--slice-dir", slice_dir(GOOD, states=later_only), "--results", newest)
assert code == 1 and "only one run recorded" in said, said
print("ok    planted: a guard that needs a non-empty id, tested only on a later message, is reported as missing a first case")

no_key = "\n| state | what | first | second | seen | result |\n|---|---|---|---|---|---|\n| first use | none: this change reads no key | | | | |\n"
code, said = run("--slice-dir", slice_dir(GOOD, states=no_key), "--results", newest)
assert code == 0, said
print("ok    a ticket that reads no such key says so")

print("all check_review tests passed")
