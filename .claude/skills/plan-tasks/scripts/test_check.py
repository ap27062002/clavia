#!/usr/bin/env python3
"""Tests for plan-tasks: start.py and weigh.py count right, check.py passes the good fixture,
and check.py catches every planted fault.

    python3 <plugin>/skills/plan-tasks/scripts/test_check.py

Each fault is planted in a fresh temp copy of scripts/fixtures/. The test fails unless the named
check fires (and the run exits 1). A fault that slips through is a hole in check.py.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
FIX = os.path.join(HERE, "fixtures")
SLICE = os.path.join("slices", "slice.project-archive")


def copy():
    d = tempfile.mkdtemp(prefix="plan-tasks-")
    shutil.copytree(FIX, os.path.join(d, "fixtures"))
    return os.path.join(d, "fixtures", "sample-book"), os.path.join(d, "fixtures", SLICE)


def run(script, *args):
    p = run_script([sys.executable, os.path.join(HERE, script), *args], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def edit(path, old, new, count=1):
    t = open(path).read()
    if old not in t:
        raise AssertionError(f"plant failed: '{old[:60]}' not in {path}")
    open(path, "w").write(t.replace(old, new, count))


def fired(out, cid):
    m = re.search(rf"^{cid} block (\d+)", out, re.M)
    return bool(m and int(m.group(1)) > 0)


T = "tasks.md"
SMALL = "| none: one project, three tasks |"


def reading(s, rid, counts):
    """Write one evidence block, the line's record of a reading, into the slice's evidence/ folder."""
    os.makedirs(os.path.join(s, "evidence"), exist_ok=True)
    with open(os.path.join(s, "evidence", "plan-readings.md"), "a") as fh:
        fh.write(f"```evidence\nid: {rid}\ncounts: {counts}\nkind: stored\ntool: run_query_plan\n"
                 f"call: the archive read of project P1, on the test tenant's copy of the task table\n"
                 f"seen:\n  - 630108\nat: 2026-02-02T10:00:00Z\n```\n\n")


def drop_by_figure(counts, scale):
    def plant(b, s):
        edit(os.path.join(s, T), SMALL, f"| none: {scale} |")
        reading(s, "ev.archive-read.1", counts)
    return plant
RECHECK = "| task:recheck-archive-keeps-project |"
BUILD = "| backend | automation: Project CRUD |"
def moved_first(s):
    """The first weigh said 1 to 2; the plan now weighs 3 to 4."""
    p = os.path.join(s, "size-first.json")
    d = json.load(open(p))
    d["range"], d["rows to cover"] = [1, 2], 1
    json.dump(d, open(p, "w"))


def moved_no_why(b, s):
    moved_first(s)
    run("weigh.py", b, s)


def book_page(b):
    return os.path.join(b, "proofs.md")


def old_slice_proofs(s):
    """The slice proofs.md that write-proofs used to make. Nothing reads it any more."""
    with open(os.path.join(s, "proofs.md"), "w") as fh:
        fh.write("## 1. Proofs\n| id | rule | kind | oracle | setup | action | expected |\n|---|---|---|---|---|---|---|\n"
                 "| proof.old-only | project.archive~task.l.project | ripple | screen | x | y | z |\n")


def without_row(b, pid):
    line = [ln for ln in open(book_page(b)).read().splitlines() if ln.startswith(f"| {pid} ")][0]
    edit(book_page(b), line + "\n", "")


FAULTS = [
    # the one test store: the slice's proofs are the agreed rows of <book>/proofs.md
    ("a proof row of the slice is still draft", "P20",
     lambda b, s: edit(book_page(b), "| stored | agreed |", "| stored | draft |")),
    ("a rule the slice touches has no row in the book", "P20",
     lambda b, s: without_row(b, "proof.archive-stops-reminder")),
    ("a decision changes a rule's sentence in chg.md section 3, and its row was agreed for the old one", "P20",
     lambda b, s: edit(os.path.join(s, "chg.md"), "## 3. New and changed rows in full\n",
                       "## 3. New and changed rows in full\n\n#### project.archive.r.stop-reminders · Archive keeps "
                       "reminders\nArchiving a project keeps every reminder and sends it to the project owner instead.\n")),
    ("a task names a proof that only an old slice proofs.md holds", "P03",
     lambda b, s: (old_slice_proofs(s), edit(os.path.join(s, T), "| project.archive~task.l.project | "
                                            "proof.archive-keeps-project |", "| project.archive~task.l.project | proof.old-only |"))),
    # #5: a figure that drops work must say what it counted, and count what decides the cost
    ("a scale cell drops work on a bare figure, with no reading", "P19",
     lambda b, s: edit(os.path.join(s, T), SMALL, "| none: only 568 rows match the archive read |")),
    ("a scale cell cites a reading that counts what the read returned, not what it scanned", "P19",
     drop_by_figure("rows the archive read returned", "only 568 rows come back (ev.archive-read.1)")),
    ("an overhead is cited from a parent step's total, with its child's time inside it", "P19",
     drop_by_figure("total time of the batch step, the count step inside it", "the batch step has 1455 ms of "
                    "overhead (ev.archive-read.1)")),
    ("a scale cell cites a reading no evidence file holds", "P19",
     lambda b, s: edit(os.path.join(s, T), SMALL, "| none: the read scans 12 rows (ev.archive-read.9) |")),
    # (name, check that must fire, plant function)
    # e2e2.21: a data move task sat in a build brief (side backend), so S6 would send it before S7
    ("a data move task on side backend, not move", "P04", lambda b, s: as_move(s, side="backend")),
    # e2e2.8: a data move rewrote stored report picks with no question; the planner could not add one
    ("a data move task waits on no one-way question", "P10", lambda b, s: as_move(s)),
    ("a row has no task: the build task is gone", "P02",
     lambda b, s: edit(os.path.join(s, T), [ln for ln in open(os.path.join(s, T)).read().splitlines()
                                           if ln.startswith("| task:archive-cancels-every-reminder")][0] + "\n", "")),
    ("a task names no row and no proof", "P03",
     lambda b, s: edit(os.path.join(s, T), "| project.archive~task.l.project | proof.archive-keeps-project |",
                       "| none | none |")),
    ("a task has no UnifyApps Headless agent", "P04",
     lambda b, s: edit(os.path.join(s, T), "| automation | ua:automation-agent |", "| automation | someone |")),
    ("an automation task is given a page agent", "P04",
     lambda b, s: edit(os.path.join(s, T), "| automation | ua:automation-agent |",
                       "| automation | ua:code-app-agent |")),
    ("a backend task says it is frontend", "P04",
     lambda b, s: edit(os.path.join(s, T), BUILD, "| frontend | automation: Project CRUD |")),
    ("too many tasks: count above the range", "P07",
     lambda b, s: edit(os.path.join(s, T), "\n\n## 4. Rows that need no build", "\n" + "\n".join(
         f"| task:recheck-extra-{i} | re-check again | test | test: again {i} | project.archive~task.l.project | "
         f"proof.archive-keeps-project | task:archive-cancels-every-reminder | test | ua:test-author-agent | "
         f"none: small | none |" for i in range(3)) + "\n\n## 4. Rows that need no build")),
    ("the stated range is widened by hand", "P07",
     lambda b, s: edit(os.path.join(s, T), "| range | 3 to 4 |", "| range | 1 to 40 |")),
    ("the person never chose a depth and none is proposed", "P12",
     lambda b, s: edit(os.path.join(b, "part-0-front", "features.md"), "| part-1-work | full |",
                       "| part-1-work | unknown (q.feature-depth) |")),
    ("a test comes before the build it tests", "P10",
     lambda b, s: edit(os.path.join(s, T), "| proof.archive-stops-reminder | task:archive-cancels-every-reminder | test |",
                       "| proof.archive-stops-reminder | none | test |")),
    ("a task waits on a question that does not exist", "P10",
     lambda b, s: edit(os.path.join(s, T), "| none: one project, three tasks | none |",
                       "| none: one project, three tasks | q.no-such-question |")),
    ("a read limit is not handled", "P11",
     lambda b, s: edit(os.path.join(s, T), "| 200 | app:server/projects.py:18 | task | "
                       "task:archive-cancels-every-reminder |", "| 200 | app:server/projects.py:18 | task | todo |")),
    ("a task's scale is blank", "P11",
     lambda b, s: edit(os.path.join(s, T), "| none: one project, three tasks |", "| |")),
    ("the range was never weighed before the tasks", "P14",
     lambda b, s: os.remove(os.path.join(s, "size-first.json"))),
    # run.md: size-first.json did not say why the count moved
    ("the range moved since the first weigh and weigh.py was given no why", "P14", moved_no_why),
    ("a proof has no test task", "P05",
     lambda b, s: edit(os.path.join(s, T), "| proof.archive-keeps-project | task:", "| proof.archive-stops-reminder | task:")),
    ("a build task names no proof", "P05",
     lambda b, s: edit(os.path.join(s, T), "project.archive.r.stop-reminders | proof.archive-stops-reminder | none |",
                       "project.archive.r.stop-reminders | none | none |")),
    ("a test task names a row that is in no proof and not in the slice", "P03",
     lambda b, s: edit(os.path.join(s, T), "| project.archive~task.l.project | proof.archive-keeps-project |",
                       "| project.archive~task.l.project, project.archive.r.no-such-row | proof.archive-keeps-project |")),
    ("a stored proof is sent to the UI test author, who cannot make its setup", "P04",
     lambda b, s: edit(os.path.join(s, T), "| task:archive-cancels-every-reminder | test | ua:automation-agent |",
                       "| task:archive-cancels-every-reminder | test | ua:test-author-agent |")),
    ("a screen proof is sent to the automation agent", "P04",
     lambda b, s: edit(os.path.join(s, T), "| task:archive-cancels-every-reminder | test | ua:test-author-agent |",
                       "| task:archive-cancels-every-reminder | test | ua:automation-agent |")),
    # write-proofs joins oracle parts, and the joined cell was read as one unknown word
    ("a joined oracle 'stored, screen' with a stored setup goes only to the UI test author", "P04",
     lambda b, s: (edit(book_page(b), "| screen | agreed |", "| stored, screen | agreed |"),
                   edit(book_page(b), '"project P1 has 3 open tasks"',
                        '"project P1 has 3 open tasks, written straight to the store"'))),
    ("a screen proof whose setup needs a timer goes only to the UI test author", "P04",
     lambda b, s: edit(book_page(b), '"project P1 has 3 open tasks" | "actor.member archives P1 on screen.project-list"',
                       '"project P1 has 3 open tasks" | "actor.member archives P1 on screen.project-list, then '
                       'the reminder timer runs once"')),
    ("a proof has two test tasks on the same agent", "P04",
     lambda b, s: edit(os.path.join(s, T), "\n\n## 4. Rows that need no build",
                       "\n| task:recheck-archive-keeps-project-again | again | test | test: again | "
                       "project.archive~task.l.project | proof.archive-keeps-project | "
                       "task:archive-cancels-every-reminder | test | ua:test-author-agent | none: small | none |"
                       "\n\n## 4. Rows that need no build")),
    ("an oracle part that is not screen, stored, api or run", "P04",
     lambda b, s: edit(book_page(b), "| screen | agreed |", "| screen, eyes | agreed |")),
    ("a row in section 4 has no source", "P13",
     lambda b, s: edit(os.path.join(s, T), "| see project.archive.r.tasks-stay |", "| trust me |")),
    # #900: an id written from memory was never resolved against the code reader's inventory
    ("a section 2 inventory id that inventory.json does not have", "P06",
     lambda b, s: edit(os.path.join(s, T), "| project-crud |", "| project-delete |")),
    ("a section 2 inventory id of another kind (a thing id on an automation)", "P06",
     lambda b, s: edit(os.path.join(s, T), "| project-crud |", "| project |")),
    ("a section 2 source quote that is not in its file", "P06",
     lambda b, s: edit(os.path.join(s, T), '"limit=200"', '"limit=500"')),
    ("no inventory.json in the work folder", "P06",
     lambda b, s: os.remove(os.path.join(os.path.dirname(b), "inventory.json"))),
    ("a section 4 code quote that is not in its file", "P13",
     lambda b, s: edit(os.path.join(s, T), "| see project.archive.r.tasks-stay |",
                       '| app:server/projects.py "tasks move to the archive" |')),
    # #921: code read stood in for a run
    ("a section 4 row names no input that makes the code run", "P13",
     lambda b, s: edit(os.path.join(s, T), "| archive project P1, which has 3 open tasks |", "| |")),
    # #921: a tested helper was reinvented beside the one that already did the job
    ("a task makes a new helper and names no search", "P18",
     lambda b, s: edit(os.path.join(s, T), "not only the first 200 |",
                       "not only the first 200, through a new helper that pages the tasks |")),
    ("a new section 2 item names no search", "P18",
     lambda b, s: edit(os.path.join(s, T), "| project-crud |", "| new |")),
    ("a task's entity is not <kind>: <name>", "P06",
     lambda b, s: edit(os.path.join(s, T), "| test: archived project keeps its tasks |", "| the board |")),
    ("a task is too big for full depth", "P08",
     lambda b, s: edit(os.path.join(s, "cases.md"), "## 7. Other rows\nNone: no other rows.",
                       "## 7. Other rows\n| id | row kind | other end | book says | answer | reason | question | door "
                       "| source |\n|---|---|---|---|---|---|---|---|---|\n| project.archive.k.same-time | other | "
                       "same-time | q.archive-while-sending | block | x | none | two-way | see project.archive.k.same-time "
                       "|\n| project.archive.k.time | other | time | n/a | keep | x | none | two-way | see "
                       "project.archive.k.time |") or edit(os.path.join(s, T), "project.archive~task.s.reminder-due, "
                       "project.archive.r.stop-reminders | proof", "project.archive~task.s.reminder-due, "
                       "project.archive.r.stop-reminders, project.archive.k.same-time, project.archive.k.time | proof")),
    # #240: a tenant-only automation was marked new; once synced, the inventory has it by name
    ("an item is marked new, but the inventory has it by name", "P21",
     lambda b, s: edit(os.path.join(s, T), "| project-crud |", "| new, searched: archive_project in app:server/ |")),
    ("an AI agent item whose source is not its saved file", "P06",
     lambda b, s: ai_agent(s, source='app:server/projects.py "limit=200"')),
    ("an AI agent task given the automation agent", "P04",
     lambda b, s: (ai_agent(s), edit(os.path.join(s, T), "| ai agent | ua:agent-builder |",
                                     "| ai agent | ua:automation-agent |"))),
    ("two tasks build one row in the same file of one code app", "P09",
     lambda b, s: code_app(s, second="Projects.tsx")),
    ("an AI agent id that is only a piece of a path part ('ai' in ai_agent/agt-helper_3.json)", "P06",
     lambda b, s: ai_agent(s, iid="ai")),
    ("one row built twice in one file of a code app, when one task also names a second file", "P09",
     lambda b, s: code_app(s, second="Projects.tsx and <frontend>/src/pages/Board.tsx")),
    # #287: a stored lower-case name had a writer on one path only; the other writer of the table had no task
    ("an object change names no task for another automation that writes it", "P22", lambda b, s: task_key(s)),
    # P22 once passed when the writer's id was only mentioned in passing, with no 'writers:' part and no reason
    ("an object task only mentions the other writer, with no 'writers: <id> no change, <why>'", "P22",
     lambda b, s: task_key(s, "every task's name is kept in lower case too, for a unique key on lower-case name; "
                              "the task-import keeps working as it is")),
    ("an object task names the other writer as 'no change' with no why", "P22",
     lambda b, s: task_key(s, "every task's name is kept in lower case too, for a unique key on lower-case name; "
                              "writers: task-import no change")),
    # #287: a shared frontend function changed for one page broke an unrelated caller
    ("a code app task names no search for the callers of the code it changes", "P22",
     lambda b, s: code_app(s, callers="")),
    # #239: a rule of another feature the slice changes is not context: its draft row stops the step
    ("a draft row of another feature's rule the slice changes", "P20",
     lambda b, s: (draft_row(b), edit(os.path.join(s, "chg.md"), "changed: [project.archive.r.stop-reminders]",
                                      "changed: [project.archive.r.stop-reminders, label.delete.r.untag]"))),
    # #239: a rule the slice only cites still stops it when it is of the slice's own feature: that proofs step writes it
    ("a cited rule of the slice's own feature has no agreed row", "P20",
     lambda b, s: cite_rule(s, "task.create.r.project-active")),
]


# ---------------------------------------------------------------- #240 and #239: shapes real work has

ITEMS_HEAD = "| entity | layer | why it is touched | source | inventory id |\n|---|---|---|---|---|\n"
TEST_NEEDS = "| proof.archive-stops-reminder | task:archive-cancels-every-reminder | test |"


def add_build(s, item, tasks):
    """Adds one section 2 item and its build tasks, makes the stop-reminders test wait for them, and weighs again."""
    edit(os.path.join(s, T), ITEMS_HEAD, ITEMS_HEAD + item + "\n")
    edit(os.path.join(s, T), "\n\n## 4. Rows that need no build",
         "\n" + "\n".join(tasks) + "\n\n## 4. Rows that need no build")
    ids = ", ".join(["task:archive-cancels-every-reminder"] + [ln.split(" | ")[0][2:] for ln in tasks])
    edit(os.path.join(s, T), TEST_NEEDS, f"| proof.archive-stops-reminder | {ids} | test |")
    os.remove(os.path.join(s, "size-first.json"))
    run("weigh.py", os.path.join(os.path.dirname(os.path.dirname(s)), "sample-book"), s)


def ai_agent(s, source='app:entities/ai_agent/agt-helper_3.json "stop when"', iid="agt-helper"):
    """An AI agent whose instructions must say an archive stops reminders: kind ai-agent, layer ai agent."""
    folder = os.path.join(os.path.dirname(os.path.dirname(s)), "sample-src", "entities", "ai_agent")
    os.makedirs(folder, exist_ok=True)
    with open(os.path.join(folder, "agt-helper_3.json"), "w") as fh:
        fh.write('{"instructions": "Reminders go out every day. They stop when a task is done."}\n')
    add_build(s, f"| ai-agent: Taskboard helper | ai agent | its instructions do not say an archive stops reminders | "
                 f"{source} | {iid} |",
              ["| task:helper-says-archive-stops-reminders | the helper's instructions say an archive stops every "
               "reminder of the project | backend | ai-agent: Taskboard helper | project.archive.r.stop-reminders | "
               "proof.archive-stops-reminder | none | ai agent | ua:agent-builder | none: one instruction text | none |"])


def code_app(s, second="Board.tsx", callers="; callers: TaskList in <frontend>/src: 2, both in this slice"):
    """Two tasks build one row in two files of one code app. Each names the search it ran for its callers (P22)."""
    add_build(s, '| code-app: Taskboard app | page | the list and the board show only the first 200 tasks | '
                 'app:server/projects.py "limit=200" | app |',
              [f"| task:{name.split('.')[0].lower()}-{i}-shows-every-task | in <frontend>/src/pages/{name}, every "
               f"task of the project shows{callers} | frontend | code-app: Taskboard app | project.archive.r.stop-reminders | "
               f"proof.archive-stops-reminder | none | page | ua:code-app-agent | paging: 200 a page | none |"
               for i, name in enumerate(("Projects.tsx", second))])


def task_key(s, cell="every task's name is kept in lower case too, for a unique key on lower-case name"):
    """#287: the object task adds a stored lower-case name. Project CRUD writes tasks and is in section 2.
    A second writer, Task import, is in the inventory only."""
    inv_p = os.path.join(os.path.dirname(os.path.dirname(s)), "inventory.json")
    inv = json.load(open(inv_p))
    inv["automations"].append({"id": "task-import", "name": "Task import", "version": 1, "writes": ["tasks"],
                               "reads": [], "source": 'app:server/projects.py "def create_project("'})
    json.dump(inv, open(inv_p, "w"), indent=1)
    add_build(s, '| object: task | object | a unique key on lower-case name needs a stored lower-case name | '
                 'app:server/projects.py "open tasks keep their project_id" | task |',
              [f"| task:task-keeps-lower-name | {cell} | backend | object: task | project.archive.r.stop-reminders "
               f"| proof.archive-stops-reminder | none | object | ua:fde-agent | none: one field | none |"])


def draft_row(b):
    """A draft proof row for label.delete.r.untag, a rule of feat.labels."""
    edit(os.path.join(b, "proofs.md"), "\n\n## Screen states",
         '\n| proof.untag-clears | label.delete.r.untag | "task T1 has label L1" | "actor.member deletes L1" | '
         '"screen: T1 shows no label; fail if: T1 still shows L1" | screen | draft | not run | none yet | '
         'n/a: written from the book |\n\n## Screen states')


def edge_at_small(b, rule="task.create.r.project-active"):
    """The rule is at level edge, and its feature feat.tasks is built at depth small: edge is not open."""
    edit(os.path.join(b, "part-1-work", "feature-tasks.md"), "depth: full", "depth: small")
    edit(os.path.join(b, "part-1-work", "task", "create.md"), f"id: {rule}\n", f"id: {rule}\nlevel: edge\n")


def cite_rule(s, rule):
    """The ripple row cites a rule it does not change, as context: 'see <rule>' in its reason."""
    edit(os.path.join(s, "cases.md"), "| tasks keep their project after an archive |",
         f"| tasks keep their project after an archive; the same holds for labels, see {rule} |")


MOVE_FROM = "| automation | ua:automation-agent | paging"


def as_move(s, side="move", waits="none"):
    """The build task becomes a data move (layer data move), on the given side, waiting on the given question."""
    path = os.path.join(s, T)
    lines = open(path).read().splitlines(keepends=True)
    for i, ln in enumerate(lines):
        if ln.startswith("| task:archive-cancels-every-reminder |"):
            ln = ln.replace(MOVE_FROM, "| data move | ua:automation-agent | paging").replace("| backend |", f"| {side} |")
            lines[i] = ln.rstrip("\n").rsplit("|", 2)[0] + f"| {waits} |\n"
    open(path, "w").write("".join(lines))


ONE_WAY_Q = ("---\nslice: slice.project-archive\n---\n\n## q.project-archive-old-reminders\n\n```question\n"
             "id: q.project-archive-old-reminders\ndoor: one-way\nstatus: open\n```\n")


def main():
    fails = []
    # 1. the good fixture passes, with the fresh review
    b, s = copy()
    code, out = run("check.py", b, s, "--final")
    if code != 0:
        fails.append("good fixture does not pass:\n" + out)
    # 2. start.py counts the rows, proofs and limits on a copy with no tasks.md
    b, s = copy()
    os.remove(os.path.join(s, T))
    os.remove(os.path.join(s, "size-first.json"))
    code, out = run("start.py", b, s, "--planner", "p1")
    t = open(os.path.join(s, T)).read() if os.path.exists(os.path.join(s, T)) else ""
    if code != 0 or "| rows to cover | 3 |" not in t or "| proofs | 2 |" not in t or "| 200 | app:server" not in t:
        fails.append("start.py did not write the counts 3 rows, 2 proofs and the 200 limit:\n" + out)
    code, out = run("start.py", b, s, "--planner", "p1")
    if code == 0:
        fails.append("start.py overwrote a tasks.md that exists")
    # 2b. #233: with no proofs page, or a draft row, start.py writes nothing and names the proofs step,
    #     instead of a tasks.md that P05 and P20 then block
    for name, plant in (("no proofs page", lambda b: os.remove(book_page(b))),
                        ("a draft row", lambda b: edit(book_page(b), "| stored | agreed |", "| stored | draft |"))):
        b, s = copy()
        os.remove(os.path.join(s, T))
        plant(b)
        code, out = run("start.py", b, s, "--planner", "p1")
        if code == 0 or "proofs step" not in out or os.path.exists(os.path.join(s, T)):
            fails.append(f"start.py with {name} must write nothing and name the proofs step:\n" + out)
        else:
            print(f"ok: start.py stops with {name} and names the proofs step")
    # 3. weigh.py works out the range, and keeps the first range
    b, s = copy()
    os.remove(os.path.join(s, "size-first.json"))
    edit(os.path.join(s, T), "| range | 3 to 4 |", "| range | 9 to 99 |")
    code, out = run("weigh.py", b, s)
    if code != 0 or "| range | 3 to 4 |" not in open(os.path.join(s, T)).read() \
            or not os.path.exists(os.path.join(s, "size-first.json")):
        fails.append("weigh.py did not write range 3 to 4 and size-first.json:\n" + out)
    # 4. weigh.py stops when no depth is known
    b, s = copy()
    edit(os.path.join(b, "part-0-front", "features.md"), "| part-1-work | full |",
         "| part-1-work | unknown (q.feature-depth) |")
    code, out = run("weigh.py", b, s)
    if code == 0 or "ask the person" not in out:
        fails.append("weigh.py did not stop on an open depth:\n" + out)
    # 5. P15 blocks with --final when the review sent the plan back
    b, s = copy()
    edit(os.path.join(s, "tasks-review.md"), "verdict: pass", "verdict: send-back")
    code, out = run("check.py", b, s, "--final")
    if code == 0 or not fired(out, "P15"):
        fails.append("P15 did not fire on a send-back review:\n" + out)
    code, out = run("check.py", b, s)
    if code != 0:
        fails.append("without --final, a send-back review must only report:\n" + out)
    # 5b. P15 blocks with --final when tasks.md changed after the review judged it (#903): same task
    #     count and range, so only the judged: hash can see it
    b, s = copy()
    with open(os.path.join(s, T), "a") as f:
        f.write("\nA line the planner added after the size check passed.\n")
    code, out = run("check.py", b, s, "--final")
    if code == 0 or not fired(out, "P15") or "changed after the review" not in out:
        fails.append("P15 did not fire on a tasks.md edited after its review:\n" + out)
    # 5c. #233: the skill_version stamp the card writes last, after the size check, is not a change the
    #     review missed
    b, s = copy()
    sys.path.append(os.path.join(os.path.dirname(os.path.dirname(HERE)), "check-today", "scripts"))
    import skill_version
    skill_version.stamp(os.path.join(s, T), "git:1234567 files:89abcdef")
    code, out = run("check.py", b, s, "--final")
    if code != 0:
        fails.append("the skill_version stamp on tasks.md after the review must not make P15 fire:\n" + out)
    else:
        print("ok: a stamp on tasks.md after the review passes P15")
    # 6. a ripple proof locks an old rule that is not a row of the slice; the test task that names
    #    the proof may name that rule (P03), and P05 then finds the rule in the task's rows
    b, s = copy()
    edit(book_page(b), "| proof.archive-keeps-project | project.archive~task.l.project |",
         "| proof.archive-keeps-project | project.archive.r.tasks-stay |")
    edit(os.path.join(s, T), "| project.archive~task.l.project | proof.archive-keeps-project |",
         "| project.archive~task.l.project, project.archive.r.tasks-stay | proof.archive-keeps-project |")
    code, out = run("check.py", b, s)
    if code != 0:
        fails.append("a test task naming its ripple proof's old rule must pass P03 and P05:\n" + out)
    else:
        print("ok: a ripple proof's old rule is accepted on the task that names the proof")
    # 6b. #211: must pass: the slice reaches a rule of an action the book marks removed, and no row proves it.
    #     The book keeps that rule only for its history, so P20 asks no row of it.
    b, s = copy()
    edit(os.path.join(b, "part-1-work", "project", "create.md"), "status: draft\n", "status: removed\n")
    cite_rule(s, "project.create.r.name-required")
    code, out = run("check.py", b, s)
    if fired(out, "P20") or "project.create.r.name-required" in out:
        fails.append("P20 must ask no row of a rule the book marks removed:\n" + out)
    else:
        print("ok: P20 asks no row of a rule of a removed action")
    b, s = copy()
    cite_rule(s, "project.create.r.name-required")
    code, out = run("check.py", b, s)
    if not fired(out, "P20"):
        fails.append("P20 must still ask a row of the same rule while its action is live:\n" + out)
    # 7. a depth marked '(default ...)' in features.md is only proposed (R02), not chosen
    b, s = copy()
    edit(os.path.join(b, "part-0-front", "features.md"), "| part-1-work | full |", "| part-1-work | full (default 1) |")
    code, out = run("weigh.py", b, s)
    code2, out2 = run("check.py", b, s)
    if "(proposed)" not in out or not re.search(r"^R02 report 1", out2, re.M):
        fails.append("a '(default ...)' depth must be proposed, not chosen:\n" + out + out2)
    else:
        print("ok: a '(default ...)' depth is proposed")
    # 8. the one rule that picks a test agent splits a joined oracle cell
    sys.path.append(HERE)
    from common import test_agents
    cases = [(("screen", "", ""), ["ua:test-author-agent"]),
             (("api, stored, screen", "", ""), ["ua:automation-agent", "ua:test-author-agent"]),
             (("screen, api", "", ""), ["ua:automation-agent", "ua:test-author-agent"]),
             (("stored", "", ""), ["ua:automation-agent"]),
             (("screen", "Dev's run waits at step 1", "the walk worker runs"),
              ["ua:automation-agent", "ua:test-author-agent"]),
             (("", "", ""), ["ua:test-author-agent"])]
    for args, want in cases:
        if test_agents(*args) != want:
            fails.append(f"test_agents{args} gave {test_agents(*args)}, not {want}")
    # 9. must pass: a joined oracle 'screen, api' (the screen reads, the api reads back) split into two
    #    test tasks, one per agent. weigh.py widens the range by one for that proof.
    b, s = copy()
    edit(book_page(b), "| screen | agreed |", "| screen, api | agreed |")
    edit(os.path.join(s, T), "\n\n## 4. Rows that need no build",
         "\n| task:recheck-archive-keeps-project-api | a test run reads the archived project's tasks back from the "
         "api and sees each still names it | test | test: archived project keeps its tasks, api read-back | "
         "project.archive~task.l.project | proof.archive-keeps-project | task:archive-cancels-every-reminder | "
         "test | ua:automation-agent | none: one project, three tasks | none |\n\n## 4. Rows that need no build")
    os.remove(os.path.join(s, "size-first.json"))
    code, out = run("weigh.py", b, s)
    code2, out2 = run("check.py", b, s)
    if code != 0 or "range 3 to 5" not in out or code2 != 0:
        fails.append("a 'screen, api' proof split into one task per agent must pass:\n" + out + out2)
    else:
        print("ok: a joined 'screen, api' oracle split into one test task per agent passes")
    # 10. must pass: the same proof with one automation agent task (the screen part only reads what the api returns)
    b, s = copy()
    edit(book_page(b), "| screen | agreed |", "| screen, api | agreed |")
    edit(os.path.join(s, T), "| task:archive-cancels-every-reminder | test | ua:test-author-agent |",
         "| task:archive-cancels-every-reminder | test | ua:automation-agent |")
    os.remove(os.path.join(s, "size-first.json"))
    run("weigh.py", b, s)
    code, out = run("check.py", b, s)
    if code != 0:
        fails.append("a 'screen, api' proof with one automation agent task must pass:\n" + out)
    else:
        print("ok: a joined 'screen, api' oracle on one automation agent task passes")
    # 12. must pass: a data move on side move that waits on a one-way question from questions.md (S3)
    b, s = copy()
    as_move(s, waits="q.project-archive-old-reminders")
    open(os.path.join(s, "questions.md"), "w").write(ONE_WAY_Q)
    code, out = run("check.py", b, s)
    if fired(out, "P10") or fired(out, "P04"):
        fails.append("a data move on side move waiting on a one-way question must pass P04 and P10:\n" + out)
    else:
        print("ok: a data move on side move waits on a one-way question")
    # 13. a size checker that sends the slice back to an earlier step blocks with --final and names the step
    b, s = copy()
    edit(os.path.join(s, "tasks-review.md"), "verdict: pass", "verdict: pass\ngoes_to: make-decisions")
    code, out = run("check.py", b, s, "--final")
    if code == 0 or "make-decisions" not in out:
        fails.append("P15 must name the step a goes_to finding sends the slice to:\n" + out)
    else:
        print("ok: a goes_to finding sends the slice back to make-decisions")
    # 18. #8: a review round's finding that rests on a figure cites the reading that settles it; the round
    #     records its cost; an older round's renamed file still counts
    ROUND1 = "tasks-review-round-1.md"
    FIG = "- task:archive-cancels-every-reminder: the call fan-out is 16 to 56% of the budget"
    for name, line, want_pass, drop_cost in [
            ("a round-1 send-back on a bare figure", FIG, False, False),
            ("a round-1 send-back whose figure cites its reading", FIG + " (ev.archive-read.1)", True, False),
            ("a review round with no cost", None, False, True)]:
        b, s = copy()
        if line:
            shutil.copy(os.path.join(s, "tasks-review.md"), os.path.join(s, ROUND1))
            edit(os.path.join(s, ROUND1), "None: nothing to send back.", line)
            reading(s, "ev.archive-read.1", "milliseconds of call fan-out, own time, on the pinned run of project P1")
        if drop_cost:
            edit(os.path.join(s, "tasks-review.md"), "cost: 1 reader run, 41000 tokens, 14 minutes\n", "")
        code, out = run("check.py", b, s, "--final")
        if (code == 0) != want_pass:
            fails.append(f"P15 {name}: exit {code}, want {'pass' if want_pass else 'fail'}\n" + out)
        else:
            print(f"ok: P15 {'passes' if want_pass else 'refuses'} {name}")
    # 14. e2e2.22: a book decision that only shares a row with the slice brings none of its other rows
    b, s = copy()
    dp = os.path.join(b, "decisions", "dec.2026-01-15.reminder-once.md")
    edit(dp, "changes: [task.remind.r.send-once]", "changes: [task.remind.r.send-once, project.archive.r.stop-reminders]")
    sys.path.append(HERE)
    from common import parse, rows_to_cover
    got = rows_to_cover(parse(b), b, s)["rows"]
    if "task.remind.r.send-once" in got:
        fails.append("a book decision that only shares a row pulled in its other row task.remind.r.send-once")
    else:
        print("ok: a book decision that only shares one row brings no other rows")
    # 15. must pass: the range moved and weigh.py --why kept the counts that moved and why
    b, s = copy()
    moved_first(s)
    run("weigh.py", b, s, "--why", "the review found the reminder worker as a second build item")
    code, out = run("check.py", b, s)
    mv = json.load(open(os.path.join(s, "size-first.json"))).get("moves", [])
    if code != 0 or not mv or mv[-1].get("changed", {}).get("rows to cover") != [1, 3] or not mv[-1].get("why"):
        fails.append("weigh.py --why must keep the move, the counts that moved and why, and pass P14:\n" + out + str(mv))
    else:
        print("ok: weigh.py --why keeps which counts moved and why")
    # 16. must pass: a code quote in section 4 that is in its file, a new helper and a new item that name
    #     their search
    b, s = copy()
    edit(os.path.join(s, T), "| see project.archive.r.tasks-stay |",
         '| app:server/projects.py "open tasks keep their project_id" |')
    edit(os.path.join(s, T), "not only the first 200 |", "not only the first 200, through a new helper that pages "
         "the tasks (searched: def page_ in app:server/) |")
    edit(os.path.join(s, T), "| project-crud |", "| new, searched: archive_project in app:server/ |")
    inv_p = os.path.join(os.path.dirname(b), "inventory.json")
    inv = json.load(open(inv_p))
    inv["automations"] = []
    json.dump(inv, open(inv_p, "w"))
    code, out = run("check.py", b, s)
    if code != 0:
        fails.append("a resolving code quote, and a new helper and item that name their search, must pass:\n" + out)
    else:
        print("ok: a resolving code quote, and a new helper and item that name their search, pass")
    # 17. #5 must pass: a figure cited with a reading of what the read scans, and an overhead from a step's own time
    for counts, scale in [("task rows the archive read examines, from its query plan",
                           "the read examines 12 task rows (ev.archive-read.1)"),
                          ("own time of the batch step, the count step's time taken out",
                           "the batch step's own overhead is 160 ms (ev.archive-read.1)")]:
        b, s = copy()
        drop_by_figure(counts, scale)(b, s)
        code, out = run("check.py", b, s)
        if code != 0:
            fails.append(f"a figure with a reading that counts '{counts}' must pass:\n" + out)
        else:
            print(f"ok: a figure whose reading counts '{counts}' passes")
    # 19. #240: an AI agent's instructions are a task (kind ai-agent, layer ai agent, ua:agent-builder), and
    #     two tasks may build one row in two files of one code app
    for name, plant in [("an AI agent task", ai_agent), ("one row built in two files of one code app", code_app)]:
        b, s = copy()
        plant(s)
        code, out = run("check.py", b, s)
        if code != 0:
            fails.append(f"{name} must pass:\n" + out)
        else:
            print(f"ok: {name} passes")
    # 20. #239: a rule of another feature the slice only cites is context: no proof row needed, R05 reports it
    b, s = copy()
    cite_rule(s, "label.delete.r.untag")
    code, out = run("check.py", b, s)
    if code != 0 or "R05 report 1 label.delete.r.untag: a rule of feat.labels, which the slice only cites" not in out:
        fails.append("another feature's rule cited as context must pass P20, and R05 must report it:\n" + out)
    else:
        print("ok: another feature's rule cited as context passes P20; R05 reports it")
    # 21. #239: P20 names the feature that owns a rule with no row, not the slice's feature
    b, s = copy()
    edit(os.path.join(s, "chg.md"), "changed: [project.archive.r.stop-reminders]",
         "changed: [project.archive.r.stop-reminders, label.delete.r.untag]")
    code, out = run("check.py", b, s)
    if "label.delete.r.untag: no agreed row; run the proofs step for feat.labels" not in out:
        fails.append("P20 must name feat.labels, the feature of label.delete.r.untag:\n" + out)
    else:
        print("ok: P20 names the feature that owns the rule")
    # 22. #239: a decision chg.md names but another slice made brings none of its other rows; an old one with no
    #     slice: key still counts as the slice's own
    for home, want in [("slice: slice.other\n", False), ("", True)]:
        b, s = copy()
        dp = os.path.join(b, "decisions", "dec.2026-01-15.reminder-once.md")
        edit(dp, "answers: []", f"{home}answers: []")
        edit(os.path.join(s, "chg.md"), "decisions: []", "decisions: [dec.2026-01-15.reminder-once]")
        got = "task.remind.r.send-once" in rows_to_cover(parse(b), b, s)["rows"]
        if got != want:
            fails.append(f"a named decision with '{home.strip() or 'no slice key'}' brought task.remind.r.send-once: "
                         f"{got}, want {want}")
        else:
            print(f"ok: a named decision with {home.strip() or 'no slice key'} "
                  f"{'brings' if want else 'brings none of'} its rows")
    # 23. #239: a draft row of another feature's rule the slice only cites stops nothing; R05 reports the rule
    b, s = copy()
    cite_rule(s, "label.delete.r.untag")
    draft_row(b)
    code, out = run("check.py", b, s)
    if code != 0 or "R05 report 1 label.delete.r.untag: a rule of feat.labels, which the slice only cites" not in out:
        fails.append("a draft row of another feature's cited rule must not stop P20, and R05 must report it:\n" + out)
    else:
        print("ok: a draft row of another feature's cited rule stops nothing; R05 reports the rule")
    # 24. #239: that draft row stops P20 once the slice changes the rule, and P20 names the rule's own feature
    b, s = copy()
    draft_row(b)
    edit(os.path.join(s, "chg.md"), "changed: [project.archive.r.stop-reminders]",
         "changed: [project.archive.r.stop-reminders, label.delete.r.untag]")
    code, out = run("check.py", b, s)
    if "proof.untag-clears: still draft; run the proofs step for feat.labels" not in out:
        fails.append("P20 must name feat.labels for the draft row of label.delete.r.untag:\n" + out)
    else:
        print("ok: P20 names the feature of a draft row's rule")
    # 25. #239: a rule at a level its feature has not opened gets no row from the proofs step, so P20 does not
    #     stop; R05 reports it. The same rule at an open level stops P20 (planted fault above).
    b, s = copy()
    cite_rule(s, "task.create.r.project-active")
    edge_at_small(b)
    code, out = run("check.py", b, s)
    if fired(out, "P20") or ("R05 report 1 task.create.r.project-active: level edge, which feat.tasks has not "
                             "opened at its depth") not in out:
        fails.append("an edge rule at depth small must not stop P20, and R05 must report it:\n" + out)
    else:
        print("ok: a rule at a level not open yet stops nothing; R05 reports it")
    # 26. #240: P06 never tells the planner to run sync_items.py for a kind sync_items.py refuses (a record)
    sync_dir = os.path.join(os.path.dirname(os.path.dirname(HERE)), "dev-loop", "scripts")
    reads = run_script([sys.executable, "-c", "import sys; sys.path.insert(0, sys.argv[1]); import sync_items; "
                            "print(' '.join(sorted(sync_items.VALID_KINDS)))", sync_dir],
                           capture_output=True, text=True).stdout.split()
    b, s = copy()
    add_build(s, '| record: old reminders | data move | old reminders must be cancelled | '
                 'app:server/projects.py "limit=200" | reminder-rows |',
              ["| task:move-old-reminders | old reminders of archived projects are cancelled | move | "
               "record: old reminders | project.archive.r.stop-reminders | proof.archive-stops-reminder | none | "
               "data move | ua:fde-agent | none: one-off | none |"])
    code, out = run("check.py", b, s)
    p06 = "\n".join(ln for ln in out.splitlines() if "record: old reminders names inventory id" in ln)
    if not reads or "record" in reads or not p06 or "--only record:" in p06 or "Sync before quoting" not in p06:
        fails.append(f"P06 must point a record (sync_items.py reads {reads}) to 'Sync before quoting', "
                     f"not to sync_items.py --only record:\n" + out)
    else:
        print("ok: P06 points to 'Sync before quoting', never to sync_items.py for a kind it refuses")
    # 27. #240: the layers, kinds and agents are typed in one place, common.py. start.py writes them into
    #     tasks.md; SKILL.md, the agent cards and the template only point to them
    b, s = copy()
    os.remove(os.path.join(s, T))
    run("start.py", b, s, "--planner", "p1")
    t = open(os.path.join(s, T)).read() if os.path.exists(os.path.join(s, T)) else ""
    copies = [f for f in [os.path.join("..", "SKILL.md"), os.path.join("..", "templates", "tasks.md")] +
              [os.path.join("..", "agents", a) for a in os.listdir(os.path.join(HERE, "..", "agents"))]
              if re.search(r"ua:(?:fde-agent|agent-builder|app-agent)\b", open(os.path.join(HERE, f)).read())]
    if "ai agent (backend): ai-agent ua:agent-builder" not in t or copies:
        fails.append(f"start.py must write the kinds note, and no page may type the pairs (typed in {copies})")
    else:
        print("ok: start.py writes the layers, kinds and agents; no page types them by hand")
    # 11a. a rule with an open question has no row yet: R04 reports it as waiting, P20 does not block
    b, s = copy()
    edit(os.path.join(b, "part-1-work", "project", "archive.md"), "states: [task.s.reminder-due]\nstatus: today",
         "states: [task.s.reminder-due]\nstatus: unknown")
    without_row(b, "proof.archive-stops-reminder")
    code, out = run("check.py", b, s)
    if fired(out, "P20") or "R04 report 1 project.archive.r.stop-reminders: waiting on q.archive-while-sending" not in out:
        fails.append("a rule with status unknown must be reported by R04, and must not fire P20:\n" + out)
    else:
        print("ok: a rule waiting on a question is reported by R04, not blocked by P20")
    # 28. #287: an object change that names its other writer, and a code app task that names its callers' search,
    #     pass P22; the same plans without them fail it (planted faults above)
    b, s = copy()
    task_key(s, "every task's name is kept in lower case too, for a unique key on lower-case name; "
                "writers: task-import no change, it only sets done on the tasks it finds, never the name")
    code, out = run("check.py", b, s)
    b2, s2 = copy()
    code_app(s2)
    code2, out2 = run("check.py", b2, s2)
    if fired(out, "P22") or fired(out2, "P22") or "P22 block 0" not in out:
        fails.append("an object change that names its other writer, and code app tasks that name their callers' "
                     "search, must pass P22:\n" + out + out2)
    else:
        print("ok: an object change naming its other writers, and code app tasks naming their callers, pass P22")
    # 11. every planted fault is caught
    for name, cid, plant in FAULTS:
        b, s = copy()
        plant(b, s)
        code, out = run("check.py", b, s)
        if code == 0 or not fired(out, cid):
            fails.append(f"planted fault not caught by {cid}: {name}\n{out}")
        else:
            print(f"caught by {cid}: {name}")
    if fails:
        print("\nFAIL")
        for f in fails:
            print("-", f)
        sys.exit(1)
    print(f"\nPASS: good fixture passes, start.py and weigh.py count right, P15 works, "
          f"{len(FAULTS)} planted faults caught")


if __name__ == "__main__":
    main()
