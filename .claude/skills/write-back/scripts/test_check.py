#!/usr/bin/env python3
"""Proves write-back's scripts work and that check.py catches each planted fault.

    python3 scripts/test_check.py

1. Copies write-prd's sample book and its code (never edited) into a temp folder, then lays
   fixtures/before/ on top: the slice files of steps S1 to S8, a gap list, a stand-in skill.
2. Runs start.py, then lays fixtures/agent-work/ on top and makes the rule edit the rule-updater
   agent would make, then runs recheck.py and finish.py. check.py must then pass.
3. Plants one fault per check in a fresh copy of that good state. check.py must catch each one.
4. Runs start.py on the state before the agents, with a row that is draft, not run, a fail, or a pass with no
   evidence file, and with a rule that has no row: start.py must stop, or leave the rule as it is.
The slice's proofs are its rows in the book's proofs.md; the results are their `last run` cells.
The templates must also have the shape check.py wants.
Exit code 1 when anything is wrong.
"""
import contextlib
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "fixtures", "product-book.json")  # Taskboard, not a real app
sys.path.insert(0, HERE)
from common import (BOOK_SCRIPTS, BUGS_HEADER, FINISH_WRITES, GAP_SCRIPTS, START_FILE, fully_proven,  # noqa: E402
                    book_check as common_book_check,
                    gap_rows, load_json, load_module, md, prove, read, save_json, write)
import apply_rules  # noqa: E402
import merge_parts  # noqa: E402
from recheck import listed  # noqa: E402

check = load_module("wb_check", os.path.join(HERE, "check.py"))  # write-prd also has a check.py

FIX = os.path.join(HERE, "fixtures")
SKILL = os.path.dirname(HERE)
SLICE = "sample-book-work/slices/slice.add-and-remind"
CHG = "chg.2026-01-21.remind-once"
REMIND = "sample-book/part-1-work/task/remind.md"
BEFORE_RULE = '''status: decided
decision: dec.2026-01-15.reminder-once
questions: []
examples: [task.remind.x.sent-once]
proofs: []
sources:
  - app:server/reminders.py "sent"'''
AFTER_RULE = '''status: today
decision: dec.2026-01-15.reminder-once
questions: []
examples: [task.remind.x.sent-once]
proofs: [proof.remind-once, proof.remind-retry-once]
sources:
  - app:server/automations/send-reminders_3.json "marks the reminder sent in the same write"'''

failures = []


def say(ok, msg):
    print(("ok   " if ok else "FAIL ") + msg)
    if not ok:
        failures.append(msg)


def overlay(src, dest, tmp):
    for d, _, names in os.walk(src):
        for n in names:
            rel = os.path.relpath(os.path.join(d, n), src)
            write(os.path.join(dest, rel), read(os.path.join(d, n)).replace("{TMP}", tmp))


def replace(path, old, new):
    t = read(path)
    if old not in t:
        raise SystemExit(f"test setup: text not found in {path}: {old[:60]}")
    write(path, t.replace(old, new, 1))


def py(script, *args):
    r = run_script([sys.executable, os.path.join(HERE, script)] + list(args), capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def counts(tmp, draft=False):
    res = check.run(os.path.join(tmp, "sample-book"), os.path.join(tmp, SLICE), draft=draft, root=tmp)
    return {k: len(r["items"]) for k, r in res.items() if r["blocking"]}, res


PAGE = "sample-book/proofs.md"
EVIDENCE = os.path.join(SLICE, "evidence/remind-once-2.txt")


def make_before(tmp):
    """The state before write-back: the book, the code, and the slice files of S1 to S8."""
    shutil.copytree(os.path.join(BOOK_SCRIPTS, "fixtures", "sample-book"), os.path.join(tmp, "sample-book"))
    shutil.copytree(os.path.join(BOOK_SCRIPTS, "fixtures", "sample-src"), os.path.join(tmp, "sample-src"))
    overlay(os.path.join(FIX, "before"), tmp, tmp)
    book, sdir, gaps = (os.path.join(tmp, x) for x in ("sample-book", SLICE, "sample-book-work/gaps"))
    run_script([sys.executable, os.path.join(GAP_SCRIPTS, "join.py"), gaps], capture_output=True)
    run_script([sys.executable, os.path.join(BOOK_SCRIPTS, "build.py"), book], capture_output=True)
    return book, sdir, gaps


def set_row(tmp, pid, **cells):
    """Change cells of a row of the book's proofs page, by column name (prove's set_cells)."""
    prove.set_cells(os.path.join(tmp, PAGE), {pid: {k.replace("_", " "): v for k, v in cells.items()}})


def make_good(tmp):
    book, sdir, gaps = make_before(tmp)

    # step 1: start.py
    code, out = py("start.py", book, sdir, "--root", tmp)
    say(code == 0, f"start.py runs ({out.strip().splitlines()[-1] if out.strip() else 'no output'})")
    note = os.path.join(book, "changes", "open", CHG + ".md")
    say(os.path.isfile(note), "start.py wrote the change note in changes/open/")
    say("changed: [task.remind, task.remind.r.send-once]" in read(note), "the note's change block names the rule")
    wb = read(os.path.join(sdir, "write-back.md"))
    say("| task.remind.r.send-once | proof.remind-once | decided | todo |" in wb, "start.py lists the rule to move")
    say("proof.remind-once failed in an earlier round, then passed at its last run" in wb,
        "start.py words a failed proof by its last run")
    say("| bug.remind-retry-twice |" in wb and "| fail:proof.remind-once |" in wb,
        "start.py lists the bug and the proof that failed in a round")
    say("## 2. Rows" in read(note) and "| task.remind | changed |" in read(note),
        "start.py made a full change note around chg.md's change block")
    say("| rule-differs:task.remind.r.send-once |" in wb and "missing-action:task.edit" not in wb,
        "start.py lists only the gap the passed proof fixes")
    say(f"| proof.remind-once | {FINISH_WRITES} |" in wb,
        "start.py leaves the reason cell to finish.py, not 'todo' (e2e2.3: finish.py refused its own cells)")
    say(wb.count("bug.remind-sent-twice-round-1") == 0 and wb.count("| fail:proof.remind-once |") == 1,
        "a bug in bugs.md and in a fail row is listed once, as fail:<proof> (e2e2.13)")
    say("skill_version: git:" in wb, "start.py stamps write-back.md with the skill version")
    code, out = py("finish.py", book, sdir)
    say(code == 1 and "refused" in out, "finish.py refuses while cells say todo")

    # step 2: what the agents write
    overlay(os.path.join(FIX, "agent-work"), tmp, tmp)
    replace(os.path.join(tmp, REMIND), BEFORE_RULE, AFTER_RULE)
    replace(note, "added: []", "added: [proof.remind-retry-once]")
    replace(note, "now runs in code: status today, code source, proof proof.remind-once |\n",
            "now runs in code: status today, code source, proof proof.remind-once |\n"
            "| proof.remind-retry-once | added | proofs.md | a new draft row, from bug.remind-retry-twice |\n")

    # steps 3 to 5
    code, out = py("recheck.py", book, sdir)
    say(code == 0 and "0 new" in out, f"recheck.py finds the recheck row already answered ({out.strip()})")
    # #337: a known-faults.json in the shape before 2026-11 (a list of items, not a count). check.py <book> says
    # what to run and exits 2; finish.py once stopped with a traceback
    known = os.path.join(book, "known-faults.json")
    write(known, '{"K06": ["old item"]}\n')
    code, out = py("finish.py", book, sdir, "--date", "2026-01-21", "--root", tmp)
    say(code == 2 and "Traceback" not in out and "known-faults.json" in out and "upgrade_book.py" in out,
        f"PLANTED FAULT: finish.py on an old-shape known-faults.json says to run upgrade_book.py and exits 2 "
        f"(exit {code}: {out.strip()[-200:]})")
    os.remove(known)
    code, out = py("finish.py", book, sdir, "--date", "2026-01-21", "--root", tmp)
    say(code == 0, "finish.py moves the note and the slice check passes")
    if code:
        print(out)
    say(os.path.isfile(os.path.join(book, "changes", "done", CHG + ".md")), "the change note is in changes/done/")
    g = {r["id"]: r for r in load_json(os.path.join(gaps, "gaps.json"))["rows"]}
    say(g["rule-differs:task.remind.r.send-once"]["status"] == "dropped" and
        g["missing-action:task.edit"]["status"] == "confirmed", "the fixed gap is dropped and the other stays")
    say(CHG in read(os.path.join(book, "CHANGES.md")), "CHANGES.md has the line")
    say("| proof.remind-once | fixed: proof.remind-once (chg.2026-01-21.remind-once) |" in read(os.path.join(sdir, "write-back.md")),
        "finish.py wrote the reason cell it owns")
    say("Proofs passed: proof.remind-once." in read(os.path.join(book, "CHANGES.md")),
        "the CHANGES.md line lists the proofs whose last run passed")


def plant_as_built(tmp):
    """An as-built book that was hand-copied before the code reader ran again: it cites the old version."""
    ab = os.path.join(tmp, "sample-book-as-built")
    shutil.copytree(os.path.join(tmp, "sample-book"), ab)
    replace(os.path.join(ab, "part-1-work/task/remind.md"), "send-reminders_3.json \"", "send-reminders_2.json \"")
    replace(os.path.join(tmp, SLICE, "write-back.md"), "as_built: none", f"as_built: {ab}")
    replace(os.path.join(tmp, SLICE, "write-back.md"), "None: no as-built book yet",
            "| folder | reader run at | owners run | result |\n|---|---|---|---|\n"
            "| part-1-work/task | 2026-01-21T10:00:00Z | action-page-writer | copied by hand |")


def gap_reopen(tmp):
    p = os.path.join(tmp, "sample-book-work/gaps/gaps.json")
    data = load_json(p)
    for r in data["rows"]:
        if r["id"] == "rule-differs:task.remind.r.send-once":
            r["status"], r["reason"] = "confirmed", ""
    save_json(p, data)


def note_back_to_open(tmp):
    book = os.path.join(tmp, "sample-book")
    shutil.move(os.path.join(book, "changes", "done", CHG + ".md"), os.path.join(book, "changes", "open", CHG + ".md"))


def old_proof_reused(tmp):
    replace(os.path.join(tmp, SLICE, "write-back.md"), "| proof | proof.remind-retry-once |", "| proof | proof.remind-once |")


WB = os.path.join(SLICE, "write-back.md")
RESULTS = os.path.join(SLICE, "proof-results.md")
RUN_PASS = "pass 2026-01-21 " + EVIDENCE


def release_md(tmp, keys):
    write(os.path.join(tmp, SLICE, "release.md"), "---\nslice: slice.add-and-remind\nstatus: ready\n" + keys + "---\n")


def old_proof_column(tmp):
    """The book's proofs page still uses the old column name 'proves (row ids)' (LINE.md says 'proves')."""
    p = os.path.join(tmp, PAGE)
    write(p, read(p).replace("| id | proves | setup |", "| id | proves (row ids) | setup |"))
BUGS = os.path.join(SLICE, "bugs.md")
BOOK_BUG = "bug.label-delete-leaves-tag"
FINDERS = [("a", "by thing", [("label.l.scope-task", "a label scope may name a task id inside a list")]),
           ("b", "by link kind", [("task.l.labels", "label ids sit inside the tags list, not in a column")]),
           ("c", "by code", [("task.l.labels", "delete clears a column, not a list item"),
                                  ("task.l.project", "a project id that may sit in a saved view")])]
KIND = "a link kept inside a list with no rule for delete"
SIMILAR_ROWS = [
    ("sm.01", "label.l.scope-task", "similar-finder-a", "rejected: the scope is a plain field, not a list",
     "part-2-labels/label/00-about.md label.l.scope-task", "n/a", "rejected"),
    ("sm.02", "task.l.labels", "similar-finder-b, similar-finder-c", "confirmed",
     "part-1-work/task/00-about.md task.l.labels says clear label.delete.r.untag",
     "chg.2026-01-20.task-edit; gap: none: the code already takes the tag off; proof.remind-once", "fixed"),
    ("sm.03", "task.l.project", "similar-finder-c", "rejected: project_id is a foreign key column",
     "part-1-work/task/00-about.md task.l.project", "n/a", "rejected"),
]


def plant_book_bug(t, open_row=False):
    """A book bug with its change note, why missed, stop repeat, 3 finders and a judged similar-misses list.
    With open_row, one confirmed place is still open."""
    sdir = os.path.join(t, SLICE)
    p = os.path.join(t, BUGS)
    write(p, read(p).rstrip("\n") + "\n" + f"| {BOOK_BUG} | S1 | deleting a label left its id in the task's tags list | "
          "request | book | write-prd thing-page-writer: it wrote the tags link with no rule for an id kept in a list | "
          "chg.2026-01-20.task-edit | proof.remind-once |\n")
    folder = os.path.join(sdir, "similar", BOOK_BUG)
    for name, angle, places in FINDERS:
        rows = "".join(f"| {pl} | {why} |\n" for pl, why in places)
        write(os.path.join(folder, f"finder-{name}.md"),
              f"---\nslice: slice.add-and-remind\nbug: {BOOK_BUG}\nfinder: similar-finder-{name}\nangle: {angle}\n"
              f"kind_of_miss: {KIND}\n---\n\n# Places where the same miss can hide\n\n"
              f"| place | why it may be the same miss |\n|---|---|\n{rows}")
    rows = "".join(f"| {i} | {pl} | {by} | same miss | {res} | {ev} | {be} | "
                   f"{'open' if open_row and i == 'sm.02' else st} |\n" for i, pl, by, res, ev, be, st in SIMILAR_ROWS)
    write(os.path.join(folder, "similar-misses.md"),
          f"---\nslice: slice.add-and-remind\nbug: {BOOK_BUG}\nkind_of_miss: {KIND}\n"
          f"finders: [similar-finder-a, similar-finder-b, similar-finder-c]\njudge: similar-judge-1\n---\n\n"
          f"# Similar misses for {BOOK_BUG}\n\n| id | place | found by | why | result | evidence | becomes | status |\n"
          f"|---|---|---|---|---|---|---|---|\n{rows}")
    # section 2 needs a row for the new bug (WB03)
    replace(os.path.join(t, WB), "| fail:proof.remind-once |",
            f"| {BOOK_BUG} | deleting a label left its id in the task's tags list | check | WB03 | "
            "skills/write-back/scripts/check.py | skills/write-back/scripts/test_check.py |\n| fail:proof.remind-once |")


TASK_EDIT = "sample-book/changes/open/chg.2026-01-20.task-edit.md"


def book_bug_becomes_rule(t, in_note=True):
    """The book bug becomes a rule that was in the book at start. Allowed only when its own book change added it."""
    plant_book_bug(t)
    replace(os.path.join(t, WB), f"| {BOOK_BUG} | deleting a label left its id in the task's tags list | check | WB03 | "
            "skills/write-back/scripts/check.py | skills/write-back/scripts/test_check.py |",
            f"| {BOOK_BUG} | deleting a label left its id in the task's tags list | rule | task.remind.r.send-once | "
            "part-1-work/task/remind.md | n/a: proof.remind-once proves it |")
    if in_note:
        replace(os.path.join(t, TASK_EDIT), "added: [task.edit, task.edit.r.due-moves-reminder]",
                "added: [task.edit, task.edit.r.due-moves-reminder, task.remind.r.send-once]")


def drop_line(path, text):
    write(path, "".join(ln for ln in read(path).splitlines(keepends=True) if text not in ln))


PM_QUOTE = 'pm:answers.md "one reminder per task, never two"'


def pm_confirmed(t, keep=False):
    """The PM confirmed the rule before the build: start.py saw a pm: quote on it."""
    p = os.path.join(t, SLICE, START_FILE)
    data = load_json(p)
    data["pm_sources"] = {"task.remind.r.send-once": [PM_QUOTE]}
    with open(p, "w") as fh:
        json.dump(data, fh, indent=1)
    if keep:
        replace(os.path.join(t, REMIND), '"marks the reminder sent in the same write"',
                '"marks the reminder sent in the same write"\n  - ' + PM_QUOTE)


def exit_code(tmp):
    with contextlib.redirect_stdout(io.StringIO()):
        return check.main([os.path.join(tmp, "sample-book"), os.path.join(tmp, SLICE), "--root", tmp])


CHG_MD = os.path.join(SLICE, "chg.md")
OLD_SENTENCE = ("**When** the reminder job runs and a task passes task.c.can-remind, **the system shall** send one email "
                "to its person and mark the reminder sent, so the task never gets a second one.")
NEW_SENTENCE = ("**When** the reminder job runs and a task passes task.c.can-remind, **the system shall** send one email "
                "to its person and mark the reminder sent in the same write, so the task never gets a second one.")


def chg_section3(t):
    """chg.md section 3 holds a newer sentence for the rule than the book page (the second run: 7 items)."""
    p = os.path.join(t, CHG_MD)
    write(p, read(p).rstrip("\n") + "\n\n## 3. New and changed rows in full\n\n### part-1-work/task/remind.md, 2. Rules\n\n"
          "#### task.remind.r.send-once · One reminder per task\n" + NEW_SENTENCE + "\n")


def made_up_moved(t):
    """A made-up run (no real build) still moved a book rule to today (the second run moved 46)."""
    release_md(t, "made_up: yes\nbackend_refreshed: no\n")


def made_up_right(t):
    release_md(t, "made_up: yes\nbackend_refreshed: no\n")
    replace(os.path.join(t, REMIND), "status: today\ndecision: dec.2026-01-15", "status: decided\ndecision: dec.2026-01-15")
    replace(os.path.join(t, WB), "| task.remind.r.send-once | proof.remind-once | decided | today |",
            "| task.remind.r.send-once | proof.remind-once | decided | not moved: made up run |")


PROPOSED_OLD = "| check | WB03 | skills/write-back/scripts/check.py | skills/write-back/scripts/test_check.py |"


# check id -> (what the fault is, how to plant it[, text one failing item must hold])
def list_known_fault(t, room=0):
    """Plants WB08's fault (a rule with no example), then lists each check it fails in the book's known-faults.json
    at its count plus `room`, the way the skill copy lists old faults a skills update brings."""
    FAULTS["WB08"][1](t)
    book = os.path.join(t, "sample-book")
    res = common_book_check.run(book, None)
    known = {k: len(r["items"]) + room for k, r in res.items() if r["blocking"] and r["items"] and not r.get("skipped")}
    assert known, "the WB08 fault fails no book check"
    common_book_check.save_known(book, known)


FAULTS = {
    "WB00": ("write-back.md section 4 has the wrong header",
             lambda t: replace(os.path.join(t, WB), "| row | changed | result | note |", "| row | result | note |")),
    "WB01": ("the rule a passed proof names is left decided",
             lambda t: replace(os.path.join(t, REMIND), "status: today\ndecision: dec.2026-01-15", "status: decided\ndecision: dec.2026-01-15")),
    "WB02": ("the rule cites an older automation version",
             lambda t: replace(os.path.join(t, REMIND), "send-reminders_3.json \"", "send-reminders_2.json \"")),
    "WB03": ("a bug becomes only a note",
             lambda t: replace(os.path.join(t, WB), "| check | WB03 |", "| note | WB03 |")),
    "WB04": ("a bug's proof is the old proof, not a new one", old_proof_reused),
    "WB02c": ("a rule the PM confirmed became today and lost its pm: quote", pm_confirmed),
    "WB05": ("the change note is still in changes/open/", note_back_to_open),
    "WB06": ("the fixed gap is still open in gaps.json", gap_reopen),
    "WB07": ("a recheck row was never re-read",
             lambda t: replace(os.path.join(t, WB), "| task.c.can-remind | task.remind.r.send-once | ok |", "| task.c.other | task.remind.r.send-once | ok |")),
    "WB08": ("the book's own check fails (a rule with no example)",
             lambda t: replace(os.path.join(t, REMIND), "examples: [task.remind.x.sent-once]\nproofs: [proof.remind-once", "examples: []\nproofs: [proof.remind-once")),
    "WB09": ("the as-built book was copied by hand and cites the old version", plant_as_built),
    "WB04b": ("the bug converter agreed its own new proof row",
              lambda t: set_row(t, "proof.remind-retry-once", status="agreed"), "draft"),
    "WB04d": ("a bug's new proof claims a run it never had",
              lambda t: set_row(t, "proof.remind-retry-once", last_run=RUN_PASS), "has a last run"),
    "WB02b": ("release.md says the released automations were not put into backend/",
              lambda t: release_md(t, "backend_refreshed: no\n")),
    "WB03c": ("the book's proofs page uses the old column 'proves (row ids)', so the bug's new proof is no row",
              old_proof_column, "is not a row"),
    "WB01c": ("a proof's last run is a fail, and the rule is today anyway",
              lambda t: set_row(t, "proof.remind-once", last_run="fail 2026-01-21 " + EVIDENCE), "did not all pass"),
    "WB01d": ("a proof's last run is a pass whose evidence file is not there",
              lambda t: os.remove(os.path.join(t, EVIDENCE)), "no evidence"),
    "WB06c": ("a gap is closed for a proof whose last run is a fail",
              lambda t: set_row(t, "proof.remind-once", last_run="fail 2026-01-21 " + EVIDENCE), "did not pass"),
    "WB04c": ("a book bug becomes an old rule its own book change did not add",
              lambda t: book_bug_becomes_rule(t, in_note=False), BOOK_BUG),
    "WB11": ("a bug with no class",
             lambda t: replace(os.path.join(t, BUGS), "| code | book is right: task.remind.r.send-once | n/a | n/a |\n| bug.remind-sent",
                               "|  | book is right: task.remind.r.send-once | n/a | n/a |\n| bug.remind-sent"), "B3 "),
    "WB11b": ("a code bug names a book row that does not exist",
              lambda t: replace(os.path.join(t, BUGS), "book is right: task.remind.r.send-once | n/a | n/a |\n| bug.remind-sent",
                                "book is right: task.remind.r.send-twice | n/a | n/a |\n| bug.remind-sent"), "B4 "),
    "WB11c": ("a book bug whose similar-misses list has an open row",
              lambda t: plant_book_bug(t, open_row=True), "M4 "),
    "WB11d": ("a book bug that names no change note",
              lambda t: [plant_book_bug(t), replace(os.path.join(t, BUGS), "| chg.2026-01-20.task-edit |", "| todo |")], "B6 "),
    "WB12": ("a failed proof whose bug has no row in bugs.md",
             lambda t: drop_line(os.path.join(t, BUGS), "| bug.remind-sent-twice-round-1 |"), "bug.remind-sent-twice-round-1"),
    "WB01b": ("a made-up run moved a book rule to today", made_up_moved, "made-up run moved it"),
    "WB03b": ("a check proposed for a skill that does not exist",
              lambda t: replace(os.path.join(t, WB), PROPOSED_OLD, "| check | WB03 | proposed: no-such-skill | proposed: no-such-skill |"),
              "names no skill"),
    "WB06b": ("the gap's reason cell was never written by finish.py",
              lambda t: replace(os.path.join(t, WB), "| fixed: proof.remind-once (chg.2026-01-21.remind-once) |",
                                f"| {FINISH_WRITES} |"), "reason written"),
    "WB13": ("chg.md section 3 has newer rule text that never reached the book page", chg_section3, "older text"),
    "WB12b": ("a fail row with no bug cell",
              lambda t: replace(os.path.join(t, RESULTS), "| bug: bug.remind-sent-twice-round-1: two reminders went out for task T1 |",
                                "| none |"), "no 'bug: bug.<slug>"),
}


def start_run(tmp, plant):
    """Plant one change in the state before write-back, run start.py. (exit code, output, write-back.md or '')."""
    book, sdir, _ = make_before(tmp)
    plant(tmp)
    code, out = py("start.py", book, sdir, "--root", tmp)
    wb = os.path.join(sdir, "write-back.md")
    return code, out, read(wb) if os.path.isfile(wb) else ""


def start_tests():
    flip = "| task.remind.r.send-once | proof.remind-once |"
    cases = [
        ("a row of the slice that is still draft stops start.py and names the proofs step",
         lambda t: set_row(t, "proof.remind-once", status="draft"),
         lambda c, o, w: c == 1 and "proof.remind-once is still draft. Run the proofs step for feat." in o and not w),
        ("a rule of the slice with no agreed row stops start.py",
         lambda t: write(os.path.join(t, PAGE), "\n".join(ln for ln in read(os.path.join(t, PAGE)).splitlines()
                                                      if not ln.startswith("| proof.remind-once"))),
         lambda c, o, w: c == 1 and "task.remind.r.send-once has no agreed proof row. Run the proofs step for feat." in o and not w),
        ("a row with no run stops start.py and names record_runs.py",
         lambda t: set_row(t, "proof.remind-once", last_run="not run"),
         lambda c, o, w: c == 1 and "record_runs.py" in o and not w),
        ("a pass with no evidence file stops start.py",
         lambda t: os.remove(os.path.join(t, EVIDENCE)),
         lambda c, o, w: c == 1 and "no evidence" in o and not w),
        ("a last run that is a fail: the rule stays as it is and the proof is a bug to convert",
         lambda t: set_row(t, "proof.remind-once", last_run="fail 2026-01-21 " + EVIDENCE),
         lambda c, o, w: c == 0 and flip not in w and "| fail:proof.remind-once |" in w and "failed at its last run" in w),
        ("a rule whose question is open gets no row and start.py only says it waits",
         lambda t: [replace(os.path.join(t, REMIND), "status: decided\ndecision: dec.2026-01-15", "status: unknown\ndecision: dec.2026-01-15"),
                    replace(os.path.join(t, REMIND), "questions: []\nexamples: [task.remind.x.sent-once]", "questions: [q.remind-retry]\nexamples: [task.remind.x.sent-once]"),
                    write(os.path.join(t, PAGE), "\n".join(ln for ln in read(os.path.join(t, PAGE)).splitlines() if not ln.startswith("| proof.remind-once")))],
         lambda c, o, w: c == 0 and "waiting on q.remind-retry: task.remind.r.send-once" in o and flip not in w),
        ("a good state starts and lists the rule to move",
         lambda t: None, lambda c, o, w: c == 0 and flip in w),
    ]
    for name, plant, test in cases:
        tmp = tempfile.mkdtemp(prefix="write-back-start-")
        try:
            code, out, wb = start_run(tmp, plant)
            say(test(code, out, wb), f"start.py: {name} (exit {code}: {out.strip().splitlines()[-1] if out.strip() else ''})")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)


def main():
    start_tests()
    # templates have the shape check.py wants
    for name in ("write-back.md",):
        bad = check.wb_shape(read(os.path.join(SKILL, "templates", name)), draft=True)
        say(not bad, f"template {name} has the right shape {bad[:2] if bad else ''}")
    heads = [tb["header"] for tb in md.tables(read(os.path.join(SKILL, "templates", "bugs.md")))]
    say(heads == [BUGS_HEADER], "template bugs.md has check-today's BUGS_HEADER")

    # e2e2.4: start.py with no --gaps and no <book>-work/gaps crashed in gap_rows
    say(gap_rows(None) == [], "gap_rows(None) gives no rows, no TypeError")
    # e2e2.11: a rule with one passed proof and one failed proof is not proven, so its gap stays open
    say(fully_proven({"proof.a": ["x.y.r.z"], "proof.b": ["x.y.r.z"]}, {"proof.a": "pass", "proof.b": "fail"}) == {},
        "a rule is proven only when every proof of it that ran passed")
    say(fully_proven({"proof.a": ["x.y.r.z"], "proof.b": ["x.y.r.z"]}, {"proof.a": "pass", "proof.b": "no evidence"}) == {},
        "a pass with no evidence is not a pass, and it stops the rule")
    say(fully_proven({"proof.a": ["x.y.r.z"], "proof.b": ["x.y.r.z"]}, {"proof.a": "pass", "proof.b": "not run"})
        == {"x.y.r.z": ["proof.a"]}, "a proof that has not run does not stop the rule")
    # e2e2.17: a touched first column re-reads every id in its re-read cell, one row each
    with tempfile.TemporaryDirectory() as tb:
        write(os.path.join(tb, "generated", "recheck.md"),
              "| changed | when | re-read |\n|---|---|---|\n"
              "| email.c.in-use | when this condition changes | email.delete.r.in-use, email.lifecycle.r.active-campaign-blocks |\n")
        got = listed(tb, {"email.c.in-use"})
        say(("email.lifecycle.r.active-campaign-blocks", "email.c.in-use") in got and
            ("email.delete.r.in-use", "email.c.in-use") in got and ("email.c.in-use", "email.c.in-use") not in got,
            f"recheck lists one row per re-read id, row first, changed second {got}")
    # e2e2.14: each agent writes its own part file; merge_parts.py joins them
    with tempfile.TemporaryDirectory() as ts:
        write(os.path.join(ts, "write-back.md"), read(os.path.join(SKILL, "templates", "write-back.md")))
        write(os.path.join(ts, "write-back-parts", "2-bugs.md"),
              "| bug | what | becomes | new id | where | test |\n|---|---|---|---|---|---|\n"
              "| bug.x | a thing | proof | proof.x | proofs.md | n/a: a proof is its own test |\n"
              "| bug.remind-retry-twice | changed what | proof | proof.y | proofs.md | n/a: a proof is its own test |\n")
        code = merge_parts.main([ts])
        merged = read(os.path.join(ts, "write-back.md"))
        say(code == 0 and "| bug.x | a thing |" in merged and "| task.remind.r.send-once | proof.remind-once |" in merged
            and "changed what" in merged and "a second reminder went out" not in merged,
            "merge_parts.py puts the bug part into section 2 by id and keeps section 1")
    # apply_rules keeps the ```rule block and the row's status and source
    with tempfile.TemporaryDirectory() as tb:
        write(os.path.join(tb, "book", "p.md"), "#### a.b.r.c · T\nold sentence\n\n```rule\nid: a.b.r.c\nstatus: today\n```\n\n"
              "| id | link | answer | status | source |\n|---|---|---|---|---|\n| a.b~d.l.e | d.l.e | keep | today | app:x.py \"y\" |\n")
        write(os.path.join(tb, "s", "chg.md"), "---\nslice: s\n---\n\n## 3. New and changed rows in full\n\n#### a.b.r.c · T\nnew sentence\n\n"
              "| id | link | answer | status | source |\n|---|---|---|---|---|\n| a.b~d.l.e | d.l.e | block | decided | see a.b.r.c |\n")
        items = apply_rules.wanted(read(os.path.join(tb, "s", "chg.md")))
        apply_rules.apply(os.path.join(tb, "book"), items)
        page = read(os.path.join(tb, "book", "p.md"))
        say("new sentence" in page and "status: today" in page and "| a.b~d.l.e | d.l.e | block | today | app:x.py \"y\"" in page
            and not apply_rules.not_in_book(os.path.join(tb, "book"), items),
            "apply_rules writes the sentence and the answer, keeps the block, the status and the source")

    good = tempfile.mkdtemp(prefix="write-back-good-")
    try:
        make_good(good)
        n, res = counts(good)
        dirty = {k: v for k, v in n.items() if v}
        say(not dirty, f"the good state passes every blocking check {dirty if dirty else ''}")
        # an app repo: the book's folder has no skills/, and finish.py passes no --repo
        say(not os.path.exists(os.path.join(good, "skills")) and n.get("WB03") == 0,
            "PLANTED FAULT: a check row's paths start at <plugin> (the folder that holds skills/), "
            "not at the book's folder, so a book with no skills/ beside it passes WB03")
        if dirty:
            check.show({k: res[k] for k in dirty}, full=True)
        say(os.path.isfile(os.path.join(good, SLICE, START_FILE)), "start.py kept the start snapshot")

        for cid, (what, plant, *want) in FAULTS.items():
            tmp = tempfile.mkdtemp(prefix=f"write-back-{cid}-")
            try:
                shutil.rmtree(tmp)
                shutil.copytree(good, tmp, symlinks=True)
                # paths inside the copy still point at the good folder; point them at the copy
                for rel in (WB, "sample-book-work/gaps/candidates.json", "sample-book-work/gaps/gaps.json"):
                    p = os.path.join(tmp, rel)
                    write(p, read(p).replace(good, tmp))
                plant(tmp)
                n, res = counts(tmp)
                hit = n.get(cid[:4], 0) > 0 and (not want or any(want[0] in i for i in res[cid[:4]]["items"]))
                code = exit_code(tmp)
                say(hit and code == 1, f"{cid[:4]} catches: {what} (count {n.get(cid[:4], 0)}, exit {code})")
            finally:
                shutil.rmtree(tmp, ignore_errors=True)
        # cases that must NOT block
        def variant(name, plant, test):
            tmp = tempfile.mkdtemp(prefix="write-back-ok-")
            try:
                shutil.rmtree(tmp)
                shutil.copytree(good, tmp, symlinks=True)
                for rel in (WB, "sample-book-work/gaps/candidates.json", "sample-book-work/gaps/gaps.json"):
                    p = os.path.join(tmp, rel)
                    write(p, read(p).replace(good, tmp))
                plant(tmp)
                n, res = counts(tmp)
                say(test(n, res), name + ("" if test(n, res) else f" {n} {[res[k]['items'][:2] for k in n if n[k]]}"))
            finally:
                shutil.rmtree(tmp, ignore_errors=True)

        variant("a new draft proof that has not run does not block WB04 and is listed in R4", lambda t: None,
                lambda n, res: n.get("WB04") == 0 and res["R4"]["items"] == ["proof.remind-retry-once"])
        variant("a made-up run that leaves the rule as it was passes WB01, and WB02 only reports",
                made_up_right, lambda n, res: n.get("WB01") == 0 and "WB02" not in n)
        variant("a check proposed for a skill the run may not edit passes WB03 and is listed in R2 (e2e2.7)",
                lambda t: replace(os.path.join(t, WB), PROPOSED_OLD, "| check | P17 | proposed: prove | proposed: prove |"),
                lambda n, res: n.get("WB03") == 0 and any("proposed: prove" in i for i in res["R2"]["items"]))
        variant("apply_rules.py writes chg.md section 3 into the book, and WB13 then passes (e2e2.10)",
                lambda t: [chg_section3(t), run_script([sys.executable, os.path.join(HERE, "apply_rules.py"),
                                                            os.path.join(t, "sample-book"), os.path.join(t, SLICE)],
                                                           capture_output=True)],
                lambda n, res: n.get("WB13") == 0 and n.get("WB08") == 0)
        variant("a book bug with its change note, stop repeat and a closed similar-misses list passes WB11",
                plant_book_bug, lambda n, res: n.get("WB11") == 0 and n.get("WB03") == 0)
        variant("a book bug may become the rule its own book change added (WB04 passes)",
                book_bug_becomes_rule, lambda n, res: n.get("WB04") == 0 and n.get("WB03") == 0 and n.get("WB11") == 0)
        variant("a rule the PM confirmed keeps its pm: quote beside the code quote (WB02 passes)",
                lambda t: pm_confirmed(t, keep=True), lambda n, res: n.get("WB02") == 0)
        variant("a book fault the book's known-faults.json lists at its count warns, as check.py <book> judges it, so "
                "WB08 passes (#268: finish refused a slice for old faults none of its own)",
                list_known_fault, lambda n, res: n.get("WB08") == 0)
        variant("PLANTED FAULT: one fault past the known-faults.json count still blocks WB08",
                lambda t: list_known_fault(t, room=-1), lambda n, res: n.get("WB08", 0) > 0)
        variant("backend_refreshed: yes in release.md passes WB02",
                lambda t: release_md(t, "backend_refreshed: yes 2026-01-21 10:00\n"),
                lambda n, res: n.get("WB02") == 0)
    finally:
        shutil.rmtree(good, ignore_errors=True)

    print(f"\n{len(failures)} failures")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
