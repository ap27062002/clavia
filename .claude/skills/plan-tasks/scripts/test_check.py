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
FIX = os.path.join(HERE, "fixtures")
SLICE = os.path.join("slices", "slice.project-archive")


def copy():
    d = tempfile.mkdtemp(prefix="plan-tasks-")
    shutil.copytree(FIX, os.path.join(d, "fixtures"))
    return os.path.join(d, "fixtures", "sample-book"), os.path.join(d, "fixtures", SLICE)


def run(script, *args):
    p = subprocess.run([sys.executable, os.path.join(HERE, script), *args], capture_output=True, text=True)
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
]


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
