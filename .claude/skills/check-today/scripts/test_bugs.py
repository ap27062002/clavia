#!/usr/bin/env python3
"""Proves bugs.py and skills_todo.py work.

    python3 scripts/test_bugs.py

1. The good fixture slice passes bugs.py at stage start; once its similar misses are closed it passes stage closed.
2. merge keeps the judge's cells when a finder adds a place.
3. skills_todo.py add writes one todo row and one went-wrong row, merges a repeat, and gives two branches
   different ids; check and ran pass and fail as they should.
4. Each planted fault, in a fresh temp copy, makes its check fire.
"""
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
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(FIX, "product-book.json")  # the Taskboard sample
SIM = os.path.join("similar", "bug.reopen-missing")
SM = os.path.join(SIM, "similar-misses.md")
CODE_ROW = "| t.03 | code | book is right: task.complete.r.cancel-reminder | n/a | n/a |"
REPORTED = ("| request | code | book is right: task.complete.r.cancel-reminder; "
            "missed by write-proofs: no proof reads the reminder after done | n/a | todo.1 |")

CLOSE = [  # what closes the fixture's similar misses
    (SM, "section 3 lists no states | todo | open |", "section 3 lists no states | n/a | rejected |"),
    (SM, "says nothing on reopen | todo | open |",
     "says nothing on reopen | chg.2026-01-20.task-reopen-book; gap: rule-differs:project.l.pinned-task; todo.1 | fixed |"),
    (SM, "| task.complete.r.cancel-reminder | todo | open |", "| task.complete.r.cancel-reminder | n/a | rejected |"),
]

# name -> (stage, [(file in the slice, old, new)], check id that must fire)
FAULTS = {
    "a bug slice with no bugs.md": ("start", [("bugs.md", "| id | step |", "| bug | step |")], "B2"),
    "a code bug that names no book row": (
        "start", [("bugs.md", "book is right: task.complete.r.cancel-reminder", "the code is wrong")], "B4"),
    "a code bug names a book row that does not exist": (
        "start", [("bugs.md", "book is right: task.complete.r.cancel-reminder", "book is right: task.complete.r.nope")],
        "B4"),
    "a book bug's why missed names no write-prd card, way or check": (
        "start", [("bugs.md", "write-prd action-page-writer:", "write-prd somebody:")], "B5"),
    "a book bug's book change is not in the book": (
        "start", [("bugs.md", "| chg.2026-01-20.task-reopen-book |", "| chg.2026-01-20.never-written |")], "B6"),
    "a book bug names no todo or proof that stops a repeat": (
        "start", [("bugs.md", "| todo.1 |", "| todo.99 |")], "B7"),
    "a feature slice names no book change": (
        "start", [("today.md", "slice_kind: bug\n", "slice_kind: feature\n")], "F1"),
    "a feature slice names a book change that is neither a note nor the first pass": (
        "start", [("today.md", "slice_kind: bug\n", "slice_kind: feature\nbook_change: chg.2026-01-20.never-written\n")],
        "F1"),
    "a feature slice says first-book-pass with no why": (
        "start", [("today.md", "slice_kind: bug\n", "slice_kind: feature\nbook_change: first-book-pass: rows\n")],
        "F1"),
    "a code bug a person reported says no line step let it through": (
        "start", [("bugs.md", CODE_ROW, CODE_ROW.replace("| t.03 |", "| request |"))], "B8"),
    "a reported code bug names a step that is not a skill": (
        "start", [("bugs.md", CODE_ROW, REPORTED.replace("write-proofs", "proof-maker"))], "B8"),
    "a reported code bug names no todo or proof that stops a repeat": (
        "start", [("bugs.md", CODE_ROW, REPORTED.replace("| todo.1 |", "| n/a |"))], "B8"),
    "a reported code bug starts no hunt for similar bugs": ("start", [("bugs.md", CODE_ROW, REPORTED)], "M1"),
    "two finders work from the same angle": (
        "start", [(os.path.join(SIM, "finder-c.md"), "angle: by code", "angle: by thing")], "M1"),
    "no finder walks the code": (
        "start", [(os.path.join(SIM, "finder-c.md"), "angle: by code", "angle: by step kind")], "M6"),
    "finders name the kind of miss in different words": (
        "start", [(os.path.join(SIM, "finder-c.md"), "kind_of_miss: a final state the book gives no way out of",
                   "kind_of_miss: something else entirely here")], "M1"),
    "a finder's place was left out of the merged list": (
        "start", [(SM, "| sm.03 | task.s.reminder-due |", "| sm.03 | task.s.reminder-due-x |")], "M2"),
    "the judge is one of the finders": ("start", [(SM, "judge: similar-judge-1", "judge: similar-finder-a")], "M3"),
    "a place is not judged": ("start", [(SM, "| confirmed |", "| todo |")], "M3"),
    "a place is rejected with no reason": (
        "start", [(SM, "rejected: a project has no done state at all", "rejected")], "M3"),
    "a finder names a place that is not a book id": (
        "start", [(os.path.join(SIM, "finder-c.md"), "| task.s.reminder-due |", "| task.s.nope |"),
                  (SM, "| task.s.reminder-due |", "| task.s.nope |")], "M5"),
    "a similar miss is left open at the end": ("closed", CLOSE[:2], "M4"),
    "a fixed similar miss names no gap row": (
        "closed", CLOSE[:1] + [(SM, "says nothing on reopen | todo | open |",
                                "says nothing on reopen | chg.2026-01-20.task-reopen-book; todo.1 | fixed |")] + CLOSE[2:],
        "M4"),
    "a fixed similar miss names a gap that is not in gaps.json": (
        "closed", CLOSE[:1] + [(SM, "says nothing on reopen | todo | open |",
                                "says nothing on reopen | chg.2026-01-20.task-reopen-book; gap: rule-differs:x; "
                                "todo.1 | fixed |")] + CLOSE[2:], "M4"),
    "a similar miss marked question names no book question": (
        "closed", CLOSE[:1] + [(SM, "says nothing on reopen | todo | open |",
                                "says nothing on reopen | q.nope | question |")] + CLOSE[2:], "M4"),
    "a rejected place is marked fixed": (
        "closed", [(SM, "section 3 lists no states | todo | open |",
                    "section 3 lists no states | chg.2026-01-20.task-reopen-book; gap: none: no code; todo.1 | fixed |")]
        + CLOSE[1:], "M4"),
}

TODO_FAULTS = {  # name -> (old, new, check id) in work/notes/skills-todo.md
    "a skill-todo line is left open": ("| fixed: the checker is the reader |", "| open |", "W1"),
    "a fixed line names a fault that is in no test": (
        "| fixed: the checker is the reader |", "| fixed: a fault " + "nobody planted |", "W2"),
    "a line is marked not fixing with no why": ("| fixed: the checker is the reader |", "| not fixing |", "W3"),
    "a line names a skill that is not a line skill": ("| check-today | S1 checker |", "| checks | S1 checker |", "W4"),
    "a row is written with a cell missing, so the row reader drops it": (
        "| K1 refuses a checker who is the reader | fixed: the checker is the reader |",
        "| fixed: the checker is the reader |", "W4"),
    "a cell holds a bare |, so the row has a cell too many": (
        "the reader also checked its own claims", "the reader | also checked its own claims", "W4"),
    "the todo table header was renamed, so no row is read": (
        "| id | slice | skill | step | what | smallest fix | status |",
        "| id | slice | skill | step | what | smallest fix | state |", "W0"),
}


def sub(path, old, new):
    with open(path) as fh:
        text = fh.read()
    assert old in text, f"fixture changed: '{old}' not in {path}"
    with open(path, "w") as fh:
        fh.write(text.replace(old, new, 1))


def fired(cmd):
    r = run_script(cmd, capture_output=True, text=True)
    got = {ln.split()[0] for ln in r.stdout.splitlines()
           if len(ln.split()) > 2 and ln.split()[1] == "block" and ln.split()[2] != "0"}
    return r.returncode, got, r.stdout + r.stderr


def bugs_cmd(d, work, stage):
    return [sys.executable, os.path.join(HERE, "bugs.py"), "check", d, "--book", os.path.join(FIX, "sample-book"),
            "--work", work, "--stage", stage]


def todo_cmd(*args):
    return [sys.executable, os.path.join(HERE, "skills_todo.py")] + list(args)


def main():
    bad = []
    tmp = tempfile.mkdtemp()
    work = os.path.join(FIX, "work")
    n = 0
    try:
        def fresh(edits):
            nonlocal n
            n += 1
            d = os.path.join(tmp, f"s{n}")
            shutil.copytree(os.path.join(FIX, "slice"), d)
            for f, o, w in edits:
                sub(os.path.join(d, f), o, w)
            return d

        # 1. good slice: start passes; closed fails until closed, then passes
        for stage, edits, want in (("start", [], 0), ("closed", [], 1), ("closed", CLOSE, 0)):
            code, got, out = fired(bugs_cmd(fresh(edits), work, stage))
            print(f"good fixture, stage {stage}{', closed' if edits else ''}: exit {code}")
            if code != want:
                bad.append(f"good fixture stage {stage}: exit {code}, want {want}\n{out}")

        # 1b. a feature slice whose rows came with the first book pass passes F1.
        # It can name no change note, because that pass writes none, and
        # check-today may not write one either (see bugs.first_pass_recorded).
        ok_first_pass = [("today.md", "slice_kind: bug\n",
                          "slice_kind: feature\nbook_change: first-book-pass: the first pass wrote these rows\n")]
        # F1 alone, not the exit code: the fixture is a bug slice, so its chg.md
        # adds rows and F2 fires whatever F1 says.
        code, got, out = fired(bugs_cmd(fresh(ok_first_pass), work, "start"))
        print(f"feature slice, rows from the first book pass: F1 {'fired' if 'F1' in got else 'silent'}")
        if "F1" in got:
            bad.append(f"first-book-pass feature slice should pass F1\n{out}")

        # 1c. a reported code bug with a closed hunt passes, and its fixed places need no change note
        d = fresh([("bugs.md", CODE_ROW, REPORTED)] + CLOSE)
        shutil.copytree(os.path.join(d, SIM), os.path.join(d, "similar", "bug.reminder-after-done"))
        sub(os.path.join(d, "similar", "bug.reminder-after-done", "similar-misses.md"),
            "chg.2026-01-20.task-reopen-book; gap:", "gap:")
        code, got, out = fired(bugs_cmd(d, work, "closed"))
        print(f"reported code bug, hunt closed with no change note: exit {code}")
        if code != 0:
            bad.append(f"a reported code bug with a closed hunt should pass stage closed\n{out}")

        # 2. merge keeps judged cells
        d = fresh([])
        with open(os.path.join(d, SIM, "finder-c.md"), "a") as fh:
            fh.write("| task.s.open | an open task has no way to be put on hold |\n")
        run_script([sys.executable, os.path.join(HERE, "bugs.py"), "merge", d, "--bug", "bug.reopen-missing"],
                       check=True, capture_output=True)
        text = open(os.path.join(d, SM)).read()
        if "judge: similar-judge-1" not in text or "| confirmed |" not in text or "| task.s.open |" not in text:
            bad.append("merge lost the judge's cells or the new place")
        print("merge keeps judged cells and adds the new place")

        # 3. skills_todo.py add, none, check, ran
        w = os.path.join(tmp, "work")
        shutil.copytree(work, w)
        os.makedirs(os.path.join(w, "slices", "slice.task-reopen"))
        def add(wd, slice_id, what, skill="decide-cases"):
            r = subprocess.run(todo_cmd("add", "--work", wd, "--slice", slice_id, "--skill", skill,
                                        "--step", "S2 decider", "--what", what, "--fix", "run C12 after the judge"),
                               capture_output=True, text=True)
            return r.returncode, r.stdout.strip(), r.stderr

        def todo_lines(wd):
            return [ln for ln in open(os.path.join(wd, "notes", "skills-todo.md")) if ln.startswith("| todo.")]

        _, tid, _ = add(w, "slice.task-reopen", "C12 ran before the judge")
        if not re.fullmatch(r"todo\.\d{6}", tid):
            bad.append(f"add printed '{tid}', want todo.<6 digits>")

        # planted fault: the same skill, step and what again is a repeat, not a second row
        os.makedirs(os.path.join(w, "slices", "slice.task-move"))
        _, again, _ = add(w, "slice.task-move", "C12 ran before the judge")
        add(w, "slice.task-move", "C12 ran before the judge")
        rows = [ln for ln in todo_lines(w) if "C12 ran before the judge" in ln]
        went = open(os.path.join(w, "slices", "slice.task-move", "went-wrong.md")).read()
        ok = again == tid and len(rows) == 1 and "| slice.task-reopen; slice.task-move |" in rows[0] and tid in went
        print(f"{'caught' if ok else 'MISSED'}  add  a repeat line keeps one row and adds the new slice to it")
        if not ok:
            bad.append(f"a repeat add should give {tid} with both slices in one row, got {again}\n{rows}\n{went}")

        # planted fault: two branches add a line each to the same file; their merge must not hold one id twice
        branch_ids = []
        for b, what in (("a", "C12 ran before the judge on a branch"), ("b", "C09 read the wrong door words")):
            wb = os.path.join(tmp, f"work-branch-{b}")
            shutil.copytree(work, wb)
            branch_ids.append(add(wb, "gaps", what)[1])
        ok = branch_ids[0] != branch_ids[1]
        print(f"{'caught' if ok else 'MISSED'}  add  two branches adding from the same file pick different ids")
        if not ok:
            bad.append(f"two branches picked the same id {branch_ids}")

        # a saved prompt can be named as the source of a miss; a made-up skill name still cannot
        code, pid, err = add(w, "gaps", "the nightly prompt never says which feature it reviewed",
                             skill="prompt:nightly-review")
        refused, _, _ = add(w, "gaps", "x", skill="scheduled-task")
        code2, got, out = fired(todo_cmd("check", "--work", w))
        ok = code == 0 and re.fullmatch(r"todo\.\d{6}", pid) and refused != 0 and "W4" not in got
        print(f"{'ok' if ok else 'MISSED'}  add  prompt:<name> is a source; a bare 'scheduled-task' is refused")
        if not ok:
            bad.append(f"prompt source: add exit {code} '{pid}' {err}, bare name exit {refused}\n{out}")

        subprocess.run(todo_cmd("none", "--work", w, "--slice", "slice.task-reopen", "--skill", "check-today"),
                       check=True)
        code, got, out = fired(todo_cmd("check", "--work", w))
        if code != 1 or "W1" not in got:
            bad.append(f"check after add should fire W1\n{out}")
        sd = os.path.join(w, "slices", "slice.task-reopen")
        code, got, out = fired(todo_cmd("ran", sd, "--skills", "check-today,decide-cases", "--work", w))
        if code != 0:
            bad.append(f"ran should pass with rows for both skills\n{out}")
        code, got, out = fired(todo_cmd("ran", sd, "--skills", "check-today,decide-cases,prove", "--work", w))
        ok = code == 1 and "W5" in got
        print(f"{'caught' if ok else 'MISSED'}  W5   a skill that ran left no went-wrong row")
        if not ok:
            bad.append(f"W5 did not fire\n{out}")
        code, got, out = fired(todo_cmd("check", "--work", work))
        if code != 0:
            bad.append(f"fixture skills-todo should pass\n{out}")

        # an old row may name fix-group, which moved into dev-loop: its fault is found in dev-loop's tests
        wm = os.path.join(tmp, "work-moved")
        shutil.copytree(work, wm)
        with open(os.path.join(wm, "notes", "skills-todo.md"), "a") as fh:
            fh.write("| todo.2 | slice.task-reopen | fix-group | sync | a dropped row was synced | skip dropped rows "
                     "| fixed: a dropped gap row never appears in any slice's group |\n")
            fh.write("| todo.3 | slice.task-rename | design-loop | spec | a state had no row | list every state "
                     "| not fixing: the designer step was removed |\n")
        code, got, out = fired(todo_cmd("check", "--work", wm))
        print(f"{'ok' if code == 0 else 'MISSED'}  old fix-group and design-loop rows pass, checked against dev-loop")
        if code != 0:
            bad.append(f"old fix-group and design-loop rows should pass W2 and W4\n{out}")

        # planted fault (#800): an id written by hand in a shape no table reader sees (a note, a reformatted
        # row) must still never be picked again by add.
        probe = os.path.join(tmp, "work-probe")
        shutil.copytree(work, probe)
        os.makedirs(os.path.join(probe, "slices", "slice.task-reopen"))
        _, would, _ = add(probe, "slice.task-reopen", "x")
        w4 = os.path.join(tmp, "work-dup-id")
        shutil.copytree(work, w4)
        os.makedirs(os.path.join(w4, "slices", "slice.task-reopen"))
        p4 = os.path.join(w4, "notes", "skills-todo.md")
        with open(p4, "a") as fh:
            fh.write(f"\n<!-- {would} reserved by hand, pending write -->\n")
        _, picked, _ = add(w4, "slice.task-reopen", "x")
        ok = picked != would and open(p4).read().count(would) == 1
        print(f"{'caught' if ok else 'MISSED'}  add skips an id written by hand outside the table (planted fault)")
        if not ok:
            bad.append(f"add picked {picked}; {would} was already written by hand\n{open(p4).read()}")

        # a line improve-loop filed as an issue ("-> #<n>") does not block; the same line unfiled does
        filed = os.path.join(tmp, "work-filed")
        shutil.copytree(work, filed)
        sub(os.path.join(filed, "notes", "skills-todo.md"),
            "| K1 refuses a checker who is the reader | fixed: the checker is the reader |",
            "| K1 refuses a checker who is the reader -> #12 | open |")
        code, got, out = fired(todo_cmd("check", "--work", filed))
        print(f"{'ok' if code == 0 else 'MISSED'}  W1   an open line filed upstream (-> #12) does not block")
        if code != 0:
            bad.append(f"an open line filed as an issue should not block\n{out}")

        # a | written as \| inside a cell is one cell, as md.split_row reads it, so W4 stays silent
        esc = os.path.join(tmp, "work-escaped")
        shutil.copytree(work, esc)
        sub(os.path.join(esc, "notes", "skills-todo.md"),
            "the reader also checked its own claims", "the reader \\| the checker were one agent")
        code, got, out = fired(todo_cmd("check", "--work", esc))
        print(f"{'ok' if code == 0 else 'MISSED'}  W4   a \\| inside a cell is not a cell too many")
        if code != 0:
            bad.append(f"an escaped pipe should not count as a cell\n{out}")

        # 4. planted faults
        for name, (stage, edits, cid) in FAULTS.items():
            code, got, out = fired(bugs_cmd(fresh(edits), work, stage))
            ok = code == 1 and cid in got
            print(f"{'caught' if ok else 'MISSED'}  {cid:4} {name}  (fired: {', '.join(sorted(got))})")
            if not ok:
                bad.append(f"{name}: {cid} did not fire\n{out}")
        code, got, out = fired(todo_cmd("check", "--work", os.path.join(tmp, "no-such-work")))
        ok = code == 1 and "W0" in got
        print(f"{'caught' if ok else 'MISSED'}  W0   the work folder does not exist at all")
        if not ok:
            bad.append(f"W0 did not fire for a missing work folder\n{out}")

        for n, (name, (old, new, cid)) in enumerate(TODO_FAULTS.items()):
            w2 = os.path.join(tmp, f"w{cid}-{n}")
            shutil.copytree(work, w2)
            sub(os.path.join(w2, "notes", "skills-todo.md"), old, new)
            code, got, out = fired(todo_cmd("check", "--work", w2))
            ok = code == 1 and cid in got
            print(f"{'caught' if ok else 'MISSED'}  {cid:4} {name}  (fired: {', '.join(sorted(got))})")
            if not ok:
                bad.append(f"{name}: {cid} did not fire\n{out}")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if bad:
        print("\nFAIL")
        for b in bad:
            print(" -", b)
        sys.exit(1)
    print(f"\nok: good fixture passes, {len(FAULTS) + len(TODO_FAULTS) + 1} planted faults caught")


if __name__ == "__main__":
    main()
