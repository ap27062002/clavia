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
| first use | the id of the last request | row project-delete-blocked | row project-delete-still-works | not cancelled | pass |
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
IN_WORDS = """
| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the task id | first comment, no id yet | second comment, id set | both saved | pass |
"""
code, said = run("--slice-dir", slice_dir(UI, states=IN_WORDS))
assert code == 0, said
code, said = run("--slice-dir", slice_dir(UI, states=IN_WORDS), "--slice-dir", slice_dir(UI.replace("| pass |", "| fail |"), states=IN_WORDS))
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

later_only = FIRST_USE.replace("row project-delete-blocked", "")
code, said = run("--slice-dir", slice_dir(GOOD, states=later_only), "--results", newest)
assert code == 1 and "only one run recorded" in said, said
print("ok    planted: a guard that needs a non-empty id, tested only on a later message, is reported as missing a first case")

no_key = "\n| state | what | first | second | seen | result |\n|---|---|---|---|---|---|\n| first use | none: this change reads no key | | | | |\n"
code, said = run("--slice-dir", slice_dir(GOOD, states=no_key), "--results", newest)
assert code == 0, said
print("ok    a ticket that reads no such key says so")


HEAD = "\n| state | what | first | second | seen | result |\n|---|---|---|---|---|---|\n"
SCREEN_TABLE = """
| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| proof.task-rename | /tasks | screen: Renamed | Renamed | pass | none |
"""

made_up = HEAD + "| first use | the id of the last request | zzz | qqq | not cancelled | pass |\n"
code, said = run("--slice-dir", slice_dir(GOOD, states=made_up), "--results", newest)
assert code == 1 and "first `zzz` is no run" in said and "second `qqq` is no run" in said, said
print("ok    planted: first and second that name rows no result holds are refused")

code, said = run("--slice-dir", slice_dir(GOOD, states=made_up))
assert code == 1 and "first `zzz` is no run" in said, said
print("ok    planted: and with no newest run to read, the note's own rows are the only runs")

code, said = run("--slice-dir", slice_dir(GOOD, states=FIRST_USE))
assert code == 0, said
print("ok    two test rows the note itself holds with a pass are runs")

bare = FIRST_USE.replace("row project-delete", "project-delete")
code, said = run("--slice-dir", slice_dir(GOOD, states=bare), "--results", newest)
assert code == 0, said
print("ok    a test row's id with no `row` in front is the same run")

failed = results([("project-delete-blocked", "fail"), ("project-delete-still-works", "pass")])
code, said = run("--slice-dir", slice_dir(GOOD, states=FIRST_USE), "--results", failed)
assert code == 1 and "first `row project-delete-blocked` says FAIL" in said, said
print("ok    planted: a first use row that names a test row which failed is refused")

in_words = HEAD + "| first use | the task id | first comment, no id yet | second comment, id set | both saved | pass |\n"
code, said = run("--slice-dir", slice_dir(SCREEN_TABLE, states=in_words))
assert code == 0, said
print("ok    a ticket with a browser run may describe its runs in words")

code, said = run("--slice-dir", slice_dir(GOOD, states=in_words), "--results", newest)
assert code == 1 and "is no run" in said, said
print("ok    planted: a ticket with no browser run may not")

named_wrong = in_words.replace("first comment, no id yet", "row zzz")
code, said = run("--slice-dir", slice_dir(SCREEN_TABLE, states=named_wrong))
assert code == 1 and "first `row zzz` is no run" in said, said
print("ok    planted: `row <id>` is checked on a ticket with a browser run too")

agent = slice_dir("PASS   agent-suite  agent.answer.r.grounded\n",
                  states=HEAD + "| first use | the conversation id | case.first-message | case.later-message | both answered | pass |\n")
open(os.path.join(agent, "suites.md"), "w").write(
    "| id | check | kind | ask | expect | bar |\n|---|---|---|---|---|---|\n"
    "| case.first-message | C2 | grounding | hello | answers | 1 of 1 |\n"
    "| case.later-message | C2 | grounding | and then | answers | 1 of 1 |\n")
code, said = run("--slice-dir", agent)
assert code == 0, said
print("ok    an agent ticket's first use names two cases of its suites.md")

open(os.path.join(agent, "suites.md"), "w").write(
    "| id | check | kind | ask | expect | bar |\n|---|---|---|---|---|---|\n| case.other | C2 | grounding | hello | answers | 1 of 1 |\n")
code, said = run("--slice-dir", agent)
assert code == 1 and "first `case.first-message` is no run" in said, said
print("ok    planted: a case its suites.md does not hold is refused")

same_run = HEAD + "| first use | the id | project-delete-blocked | row project-delete-blocked | not cancelled | pass |\n"
code, said = run("--slice-dir", slice_dir(GOOD, states=same_run), "--results", newest)
assert code == 1 and "only one run" in said, said
print("ok    planted: one test row named twice, once with `row` in front, is one run")

words_like_row = HEAD + "| first use | the id | row hidden before the id | row shown after the id | both right | pass |\n"
code, said = run("--slice-dir", slice_dir(SCREEN_TABLE, states=words_like_row))
assert code == 0, said
print("ok    planted: browser words that start with `row` are words, not a test row's id")

code, said = run("--slice-dir", slice_dir(GOOD, states=words_like_row), "--results", newest)
assert code == 1 and "is no run" in said, said
print("ok    planted: on a ticket with no browser run those words are still no run")

RESULTS_HEAD = "| check | suite | round | result | bar | measured | evidence | bug |\n|---|---|---|---|---|---|---|---|\n"
agent_only = slice_dir("# Evidence: TB-12\n", states=HEAD + "| first use | the conversation id | case.first-message | case.later-message | both answered | pass |\n")
open(os.path.join(agent_only, "suites.md"), "w").write(
    "| id | check | kind | ask | expect | bar |\n|---|---|---|---|---|---|\n"
    "| case.first-message | C2 | grounding | hello | answers | 1 of 1 |\n"
    "| case.later-message | C2 | grounding | and then | answers | 1 of 1 |\n")
open(os.path.join(agent_only, "agent-test-results.md"), "w").write(
    "## 2. Results\n\n" + RESULTS_HEAD + "| C2 | suite-a | 1 | todo | 1 of 1 | | | |\n")
code, said = run("--slice-dir", agent_only)
assert code == 1 and "no result" in said and "agent-test" in said, said
print("ok    planted: an agent ticket whose agent-test has run nothing has no result, and the message names the way on")

open(os.path.join(agent_only, "agent-test-results.md"), "w").write(
    "## 2. Results\n\n" + RESULTS_HEAD + "| C2 | suite-a | 1 | pass | 1 of 1 | 1 of 1 | evidence/c2.md | |\n")
code, said = run("--slice-dir", agent_only)
assert code == 0, said
print("ok    planted: an agent ticket with only suites.md and agent-test results needs no test line")

# A state row has six columns too, so a reader by position took its `seen` for a result.
state_only = HEAD + "| first use | the id | row a | row b | pass | pass |\n"
code, said = run("--slice-dir", slice_dir("# Evidence: TB-12\nNo run yet.\n", states=state_only))
assert code == 1 and "no result; copy" in said, said
print("ok    planted: a state row whose seen says pass is not a test result")

two = [slice_dir(GOOD, states=HEAD + "| first use | a key | row project-delete-blocked | row project-delete-still-works | pass | pass |\n"),
       slice_dir(GOOD, states=HEAD + "| first use | a key | row project-delete-blocked | row project-delete-still-works | fail | pass |\n")]
code, said = run("--slice-dir", two[0], "--slice-dir", two[1])
assert code == 0, said
print("ok    planted: two tickets' state rows never read as one row with two results")

code, said = run("--slice-dir", slice_dir(SCREEN_TABLE, states=FIRST_USE.replace("row project-delete-blocked", "none")
                                          .replace("row project-delete-still-works", "the id is set")))
assert code == 0, said
print("ok    a browser run's first may say none: the key has no value yet")

code, said = run("--slice-dir", slice_dir(GOOD, states=FIRST_USE.replace("row project-delete-blocked", "none")), "--results", newest)
assert code == 1 and "first `none` is no run" in said and "only one run" not in said, said
print("ok    planted: on a ticket with no browser run, `none` is refused for the true reason")

print("all check_review tests passed")

# #249: a frontend change whose browser check could not start must not reach review as done.
BLOCKED_UI = """# Evidence: TB-15
| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| proof.task-rename | - | screen: Renamed | cannot start: the dev server refused the sign-in | blocked | none |
"""
screen_file = os.path.join("app", "src", "TaskList.tsx")
code, said = run("--slice-dir", slice_dir(BLOCKED_UI, states=no_key), "--changed", screen_file, "--frontend", "app")
assert code == 1 and "proof.task-rename: the browser check is blocked (cannot start" in said and "Dev Blocked" in said, said
print("ok    planted: review refuses a frontend PR whose browser check could not start")

code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest, "--changed", screen_file, "--frontend", "app")
assert code == 1 and "changes app/ but no evidence.md has a browser run" in said, said
print("ok    planted: review refuses a frontend PR with no browser run and no blocked note")

code, said = run("--slice-dir", slice_dir(SCREEN_TABLE, states=in_words), "--changed", screen_file, "--frontend", "app")
assert code == 0, said
print("ok    a frontend PR with a browser run passes")

code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest, "--changed", os.path.join("backend", "flows", "x.json"), "--frontend", "app")
assert code == 0, said
print("ok    a PR that changes no frontend file needs no browser run")
