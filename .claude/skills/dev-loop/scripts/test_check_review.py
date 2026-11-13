#!/usr/bin/env python3
"""Planted faults for check_review.py. Run: python3 test_check_review.py"""
import contextlib
import io
import json
import os
import subprocess
import sys
import tempfile
import time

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

RUNS_HEAD = "\n| changed file | goes through | run |\n|---|---|---|\n"
code, said = run("--slice-dir", slice_dir(SCREEN_TABLE + RUNS_HEAD + "| app/src/TaskList.tsx | the rename box, saved to the task | proof.task-rename |\n",
                                          states=in_words), "--changed", screen_file, "--frontend", "app")
assert code == 0, said
print("ok    a frontend PR with a browser run passes")

code, said = run("--slice-dir", slice_dir(GOOD + RUNS_HEAD + "| backend/flows/x.json | the delete call | row project-delete-blocked |\n"),
                 "--results", newest, "--changed", os.path.join("backend", "flows", "x.json"), "--frontend", "app", "--backend", "backend")
assert code == 0, said
print("ok    a PR that changes no frontend file needs no browser run")

# #224: folders.frontend may name more than one folder; a screen under the second one needs a browser run too
with tempfile.TemporaryDirectory() as two_roots:
    settings_file = os.path.join(two_roots, "product-book.json")
    with open(settings_file, "w") as fh:
        json.dump({"folders": {"frontend": ["app", "panes"]}}, fh)
    os.environ["PRODUCT_BOOK_SETTINGS"] = settings_file
    try:
        code, said = run("--slice-dir", slice_dir(GOOD), "--results", newest,
                         "--changed", os.path.join("panes", "HistoryPane.tsx"))
    finally:
        del os.environ["PRODUCT_BOOK_SETTINGS"]
assert code == 1 and "changes panes/ but no evidence.md has a browser run" in said, said
print("ok    planted #224: a screen under the second frontend folder needs a browser run")


# #327 and #313, on the Taskboard sample: a small repo with a code app folder and a no-code backend folder.
def taskboard():
    repo = tempfile.mkdtemp()
    files = {
        "app/src/labels/LabelPasteBox.tsx":
            "<input type=\"text\" onChange={e => setLabels(parseLabels(e.target.value))} />\n",
        "app/src/labels/parseLabels.ts": "export const parseLabels = (text) => text.split('\\n').map(s => s.trim())\n",
        "app/src/labels/parseLabels.test.ts": "expect(parseLabels('a\\nb')).toEqual(['a', 'b'])\n",
        "app/src/labels/saveLabel.ts": "export const saveLabel = (l) => callAutomation('label-crud', { ...l, color: l.color })\n",
        "app/src/people/AssigneePicker.tsx": "const people = await readAllPages('person')\n",
        "app/src/labels/LabelPicker.tsx": "const labels = await readFirstPage('label')\n",
        "app/src/data/readFirstPage.ts": "export const readFirstPage = (kind) => list(kind, { limit: 100 })\n",
        "app/src/data/readAllPages.ts": "export const readAllPages = (kind) => loopPages(kind)\n",
        "backend/entities/automations/label-crud_8.json": '{"id": "label-crud", "steps": [{"write": "label", "fields": ["name", "color"]}]}\n',
        "backend/entities/automations/label-import_3.json": '{"id": "label-import", "steps": [{"write": "label", "fields": ["name"]}]}\n',
        "backend/.nebula/sync.json": '{"label-crud": 8, "write": "label"}\n',
        "backend/entities/agents/label-helper_2.json": '{"id": "label-helper", "tools": ["list labels"]}\n',
        "app/src/labels/labelSchema.ts":"import { z } from 'zod'\nexport const Label = z.object({ name: z.string() })\n",
        "app/src/labels/labelHelp.ts": "// a label groups tasks so the board can show them by colour and name in every list\n",
        "app/package.json": '{"dependencies": {"zod": "3.22.0"}}\n',
        "app/package-lock.json": '{"packages": {"node_modules/zod": {"version": "3.22.0"}}}\n',
        "app/public/logo.png": b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR logo",
        "app/public/fonts/board.woff2": b"wOF2\0\x01\0\0 logo",
        # Output folders that .gitignore leaves out: built from the code, never changed by hand.
        ".gitignore": "coverage/\nstorybook-static/\n",
        "app/coverage/lcov-report/parseLabels.ts.html": "<td>parseLabels</td> readFirstPage\n",
        "app/storybook-static/main.js": "var a=readFirstPage('label');parseLabels(t)\n",
    }
    for path, text in files.items():
        os.makedirs(os.path.dirname(os.path.join(repo, path)), exist_ok=True)
        open(os.path.join(repo, path), "wb" if isinstance(text, bytes) else "w").write(text)
    subprocess.run(["git", "init", "-q", repo], check=True)
    subprocess.run(["git", "-C", repo, "add", "-A"], check=True)
    return repo


def review(repo, evidence, changed, rows=()):
    argv = ["--slice-dir", slice_dir(evidence, states=no_key), "--root", repo, "--frontend", "app", "--backend", "backend",
            "--results", results(rows or [("project-delete-blocked", "pass"), ("project-delete-still-works", "pass")])]
    for path in changed:
        argv += ["--changed", path]
    return run(*argv)


repo = taskboard()
PASTE = ["app/src/labels/LabelPasteBox.tsx", "app/src/labels/parseLabels.ts", "app/src/labels/parseLabels.test.ts"]
PASTE_SIBLINGS = "siblings: `parseLabels`\n"
unit_only = GOOD + "PASS   parseLabels.test.ts  label.paste.r.one-per-line\n" + PASTE_SIBLINGS
code, said = review(repo, unit_only, PASTE)
assert code == 1 and "app/src/labels/parseLabels.ts: the PR changes it, but no evidence.md has" in said, said
assert "LabelPasteBox.tsx: the PR changes it" in said and "parseLabels.test.ts: the PR" not in said, said
print("ok    planted #327: a parser proved only by its unit test, with no run through the real input, is refused")

unit_named = unit_only + RUNS_HEAD + ("| app/src/labels/parseLabels.ts | the paste box | row parseLabels.test.ts |\n"
                                      "| app/src/labels/LabelPasteBox.tsx | the paste box | row parseLabels.test.ts |\n")
code, said = review(repo, unit_named, PASTE)
assert code == 1 and "run `row parseLabels.test.ts` is no run of the real app" in said, said
print("ok    planted #327: naming the unit test as the run is refused; a unit test is no run of the real app")

PASTE_SCREEN = """
| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| proof.label-paste-column | /labels | screen: 3 labels | 3 labels | pass | atlas:TB-21/1 |
"""
real_control = GOOD + PASTE_SCREEN + PASTE_SIBLINGS + RUNS_HEAD + (
    "| app/src/labels/parseLabels.ts | a 3-line column pasted into the real paste box | proof.label-paste-column |\n"
    "| app/src/labels/LabelPasteBox.tsx | a 3-line column pasted into the real paste box | proof.label-paste-column |\n")
code, said = review(repo, real_control, PASTE)
assert code == 0, said
print("ok    planted #327: a browser run through the real paste box lets the parser change pass")

no_way = real_control.replace("| a 3-line column pasted into the real paste box | proof.label-paste-column |\n", "|  | proof.label-paste-column |\n", 1)
code, said = review(repo, no_way, PASTE)
assert code == 1 and "`goes through` is empty" in said, said
print("ok    planted #327: a run row that names no real control or store is refused")

STORE = ["app/src/labels/saveLabel.ts"]
FORM_SCREEN = PASTE_SCREEN.replace("proof.label-paste-column", "proof.label-form-opens")
unit_store = GOOD + FORM_SCREEN + "siblings: saveLabel|label-crud\n" + RUNS_HEAD + "| app/src/labels/saveLabel.ts | the label form | row saveLabel.test.ts |\n"
code, said = review(repo, unit_store, STORE)
assert code == 1 and "run `row saveLabel.test.ts` is no run of the real app" in said, said
print("ok    planted #327: a save that adds a key, proved only by a unit test of its shape, is refused")

real_save = unit_store.replace("row saveLabel.test.ts", "row label-save-keeps-color")
code, said = review(repo, real_save, STORE, rows=[("project-delete-blocked", "pass"), ("label-save-keeps-color", "fail")])
assert code == 1 and "run `row label-save-keeps-color` says FAIL" in said, said
code, said = review(repo, real_save, STORE, rows=[("project-delete-blocked", "pass"), ("label-save-keeps-color", "pass")])
assert code == 1 and "label-crud_8.json: siblings `saveLabel|label-crud` finds it" in said, said
answered = real_save + ("\n| sibling | why no change |\n|---|---|\n| backend/entities/automations/label-crud_8.json | "
                        "the store the save goes to; row label-save-keeps-color saves through it |\n")
code, said = review(repo, answered, STORE, rows=[("project-delete-blocked", "pass"), ("label-save-keeps-color", "pass")])
assert code == 0, said
print("ok    planted #327: a test row that saves through the real store passes, and only once it passes")

code, said = run("--slice-dir", slice_dir(answered, states=no_key), "--root", repo, "--frontend", "app",
                 "--backend", "backend", "--changed", STORE[0])
assert code == 1 and "no --results was given" in said, said
print("ok    planted #327: a test row counts only when the newest run is there to find it in")

NO_CODE = ["backend/entities/automations/label-crud_8.json"]
code, said = review(repo, GOOD + "siblings: \"write\": \"label\"\n" + RUNS_HEAD +
                    "| backend/entities/automations/label-crud_8.json | the label-crud call | row label-save-keeps-color |\n",
                    NO_CODE, rows=[("project-delete-blocked", "pass"), ("label-save-keeps-color", "pass")])
assert code == 1 and "label-import_3.json: siblings" in said and "sync.json" not in said, said
print("ok    planted #313: in a no-code backend, another automation that writes the same object must be answered")

# #313: two pickers built on the same one-page read. The fix moves one of them off it.
PICKER = ["app/src/people/AssigneePicker.tsx"]
PICKER_RUN = (PASTE_SCREEN.replace("| proof.label-paste-column | /labels | screen: 3 labels | 3 labels |",
                                   "| proof.assignee-picker-all | /tasks/T1 | screen: Person 120 | Person 120 |")
              + "| proof.label-picker-all | /tasks/T1 | screen: Label 120 | Label 120 | pass | atlas:TB-22/2 |\n" + RUNS_HEAD
              + "| app/src/people/AssigneePicker.tsx | the assignee picker, 120 people | proof.assignee-picker-all |\n")
code, said = review(repo, GOOD + PICKER_RUN, PICKER)
assert code == 1 and "no evidence.md has a `siblings: <search>` line" in said, said
print("ok    planted #313: a fix with no siblings search is refused")

code, said = review(repo, GOOD + PICKER_RUN + "siblings: readFirstPage|readAllPages\n", PICKER)
assert code == 1 and "app/src/labels/LabelPicker.tsx: siblings `readFirstPage|readAllPages` finds it" in said, said
assert "app/src/data/readFirstPage.ts: siblings" in said and "readAllPages.ts: siblings" in said, said
print("ok    planted #313: a search for the shared read finds the sibling picker the fix left alone")

code, said = review(repo, GOOD + PICKER_RUN + "siblings: zzz-not-in-any-file\n", PICKER)
assert code == 1 and "finds none of the files the PR changes" in said and "AssigneePicker.tsx: no siblings search finds it" in said, said
print("ok    planted #313: a search that finds none of the changed files is refused")

both = ["app/src/people/AssigneePicker.tsx", "app/src/labels/LabelPicker.tsx"]
fixed = (GOOD + PICKER_RUN + "| app/src/labels/LabelPicker.tsx | the label picker, 120 labels | proof.label-picker-all |\n"
         "siblings: readFirstPage|readAllPages\n"
         "\n| sibling | why no change |\n|---|---|\n"
         "| app/src/data/readFirstPage.ts | the read itself; the fix moves its callers off it |\n"
         "| app/src/data/readAllPages.ts | the read the fix moves to, unchanged |\n")
code, said = review(repo, fixed, both)
assert code == 0, said
print("ok    planted #313: notes that fix both pickers and answer the rest pass")

code, said = review(repo, fixed.replace("siblings: readFirstPage|readAllPages", "siblings: readFirstPage("), both)
assert code == 1 and "is not a regular expression" in said, said
print("ok    planted #313: a search that is not a regular expression is refused")

code, said = review(repo, GOOD, ["app/src/gone.tsx", "book/rules.md", "app/README.md"])
assert code == 1 and "app/src/gone.tsx: the PR changes it" in said, said
assert "book/rules.md" not in said and "README" not in said and "siblings" not in said, said
print("ok    a deleted code file still needs its run, but no search; book pages and notes are not code")

# The fresh review of #332 proved these faults, each on the Taskboard sample.

# 1. A binary file has no text to search, so a siblings search can never find it.
LOGO = ["app/public/logo.png"]
logo_run = GOOD + FORM_SCREEN + RUNS_HEAD + "| app/public/logo.png | the board header, drawn on /labels | proof.label-form-opens |\n"
code, said = review(repo, logo_run + "siblings: logo\\.png\n\n| sibling | why no change |\n|---|---|\n"
                    "| app/src/labels/LabelPicker.tsx | it does not draw the logo at all |\n", LOGO)
assert code == 0, said
code, said = review(repo, logo_run, LOGO + ["app/public/fonts/board.woff2"])
assert code == 1 and "board.woff2: the PR changes it" in said and "siblings" not in said, said
print("ok    planted: a changed image or font needs its run row, but no siblings search")

# 2. A search with nested repeats can run for minutes. It is stopped, and the review says why.
check_review.SEARCH_SECONDS = 2
started = time.time()
code, said = review(repo, fixed.replace("siblings: readFirstPage|readAllPages",
                                        "siblings: readFirstPage|readAllPages\nsiblings: (\\w+\\s?)+\\("), both)
check_review.SEARCH_SECONDS = 20
assert time.time() - started < 15, f"took {time.time() - started:.0f} s"
assert code == 1 and "ran over 2 s and was stopped" in said, said
print("ok    planted: a search that runs too long is stopped and refused, and review does not freeze")

# 3. Output folders (.gitignore) are built from the code: a search reads only files git tracks.
code, said = review(repo, real_control, PASTE)
assert code == 0 and "coverage" not in said, said
code, said = review(repo, fixed, both)
assert code == 0 and "storybook-static" not in said, said
print("ok    planted: coverage and storybook output that .gitignore leaves out are never siblings")

# 4. `none:` takes a reason, and `goes through` is still filled.
NONE_HEAD = GOOD + PASTE_SCREEN + PASTE_SIBLINGS + RUNS_HEAD + (
    "| app/src/labels/LabelPasteBox.tsx | a 3-line column pasted into the real paste box | proof.label-paste-column |\n")
code, said = review(repo, NONE_HEAD + "| app/src/labels/parseLabels.ts | | none: x |\n", PASTE)
assert code == 1 and "`none:` needs its reason" in said and "`goes through` is empty" in said, said
code, said = review(repo, NONE_HEAD + "| app/src/labels/parseLabels.ts | the paste box | none: no run |\n", PASTE)
assert code == 1 and "`none:` needs its reason" in said, said
code, said = review(repo, NONE_HEAD + "| app/src/labels/parseLabels.ts | the paste box, then the label list | "
                    "none: the screen run above already reaches it |\n", PASTE)
assert code == 0, said
print("ok    planted: `none: x` is refused, and a `none:` row still names what it goes through")

# 5. An agent case counts as the run only when its check passed in agent-test's last round.
AGENT = "backend/entities/agents/label-helper_2.json"
agent_slice = slice_dir("# Evidence: TB-23\n" + RUNS_HEAD + f"| {AGENT} | the chat box, then label-crud | c1 |\n"
                        "siblings: label-helper\n", states=no_key)
open(os.path.join(agent_slice, "suites.md"), "w").write(
    "| id | check | kind | ask | expect | bar |\n|---|---|---|---|---|---|\n| c1 | C2 | grounding | add 3 labels | 3 labels | 1 of 1 |\n")


def agent_review(rows):
    open(os.path.join(agent_slice, "agent-test-results.md"), "w").write("## 2. Results\n\n" + RESULTS_HEAD + rows)
    return run("--slice-dir", agent_slice, "--root", repo, "--frontend", "app", "--backend", "backend", "--changed", AGENT)


code, said = agent_review("| C2 | suite-a | 1 | fail | 1 of 1 | 0 of 1 | evidence/c2.md | bug: bug.paste: one label |\n")
assert code == 1 and "run `c1` is an agent case that did not pass" in said, said
code, said = agent_review("| C2 | suite-a | 1 | pass | 1 of 1 | 1 of 1 | evidence/c2.md | none |\n"
                          "| C2 | suite-a | 2 | fail | 1 of 1 | 0 of 1 | evidence/c2-2.md | bug: bug.paste: one label |\n")
assert code == 1 and "run `c1` is an agent case that did not pass" in said, said
code, said = agent_review("| C2 | suite-a | 1 | pass | 1 of 1 | 1 of 1 | evidence/c2.md | none |\n")
assert code == 0, said
print("ok    planted: a failed agent case is no run, nor one that passed only in an older round")

# 6. A version bump changes no shared code, so the files that import the package are not siblings.
BUMP = ["app/package.json", "app/package-lock.json"]
bump = GOOD + FORM_SCREEN + RUNS_HEAD + ("| app/package.json | the label form, which checks names with zod | proof.label-form-opens |\n"
                                        "| app/package-lock.json | the label form, which checks names with zod | proof.label-form-opens |\n")
code, said = review(repo, bump + "siblings: zod\n", BUMP)
assert code == 0, said
code, said = review(repo, bump, BUMP)
assert code == 0, said
code, said = review(repo, GOOD + FORM_SCREEN, BUMP)
assert code == 1 and "app/package.json: the PR changes it" in said and "siblings" not in said, said
code, said = review(repo, bump + "| app/src/labels/labelSchema.ts | the label form | proof.label-form-opens |\n"
                    "siblings: z\\.object\n", BUMP + ["app/src/labels/labelSchema.ts"])
assert code == 0, said
print("ok    planted: a package or lock file needs a run row but no siblings search, and is never a sibling")

# 7. Only a line that starts with lower-case `siblings:` is a search. A sentence in the notes is not.
prose = real_control.replace(PASTE_SIBLINGS, PASTE_SIBLINGS + "Siblings: none, the parser has one caller.\n"
                             "- siblings: (the list above is the search)\n")
code, said = review(repo, prose, PASTE)
assert code == 0, said
code, said = review(repo, real_control.replace(PASTE_SIBLINGS, "Siblings: parseLabels\n"), PASTE)
assert code == 1 and "no evidence.md has a `siblings: <search>` line" in said, said
print("ok    planted: a sentence that starts with Siblings: is prose, not a search")

print("all check_review tests passed")
