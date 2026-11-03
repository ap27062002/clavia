#!/usr/bin/env python3
"""Proves bugs.py and skills_todo.py work.

    python3 scripts/test_bugs.py

1. The good fixture slice passes bugs.py at stage start; once its similar misses are closed it passes stage closed.
2. merge keeps the judge's cells when a finder adds a place.
3. skills_todo.py add writes one todo row and one went-wrong row; check and ran pass and fail as they should.
4. Each planted fault, in a fresh temp copy, makes its check fire.
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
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
    r = subprocess.run(cmd, capture_output=True, text=True)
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
        subprocess.run([sys.executable, os.path.join(HERE, "bugs.py"), "merge", d, "--bug", "bug.reopen-missing"],
                       check=True, capture_output=True)
        text = open(os.path.join(d, SM)).read()
        if "judge: similar-judge-1" not in text or "| confirmed |" not in text or "| task.s.open |" not in text:
            bad.append("merge lost the judge's cells or the new place")
        print("merge keeps judged cells and adds the new place")

        # 3. skills_todo.py add, none, check, ran
        w = os.path.join(tmp, "work")
        shutil.copytree(work, w)
        os.makedirs(os.path.join(w, "slices", "slice.task-reopen"))
        r = subprocess.run(todo_cmd("add", "--work", w, "--slice", "slice.task-reopen", "--skill", "decide-cases",
                                    "--step", "S2 decider", "--what", "C12 ran before the judge",
                                    "--fix", "run C12 after the judge"), capture_output=True, text=True)
        if r.stdout.strip() != "todo.2":
            bad.append(f"add printed '{r.stdout.strip()}', want todo.2")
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
        code, got, out = fired(todo_cmd("check", "--work", wm))
        print(f"{'ok' if code == 0 else 'MISSED'}  an old fix-group row is checked against dev-loop's tests")
        if code != 0:
            bad.append(f"an old fix-group row should pass W2 and W4\n{out}")

        # planted fault (#800): a row naming todo.2 that does not match the strict "| todo.N |"
        # row shape (hand-pasted, reformatted) is invisible to add()'s own counter, which would
        # then pick todo.2 again and silently write a duplicate. add() must refuse instead.
        w4 = os.path.join(tmp, "work-dup-id")
        shutil.copytree(work, w4)
        os.makedirs(os.path.join(w4, "slices", "slice.task-reopen"))
        p4 = os.path.join(w4, "notes", "skills-todo.md")
        with open(p4, "a") as fh:
            fh.write("\n<!-- todo.2 reserved by hand, pending write -->\n")
        r = subprocess.run(todo_cmd("add", "--work", w4, "--slice", "slice.task-reopen", "--skill", "decide-cases",
                                     "--step", "S2 decider", "--what", "x", "--fix", "y"),
                            capture_output=True, text=True)
        ok = r.returncode != 0 and "todo.2" in (r.stdout + r.stderr)
        print(f"{'caught' if ok else 'MISSED'}  add refuses a duplicate id its own counter missed (planted fault)")
        if not ok:
            bad.append(f"add should have refused the todo.2 collision\n{r.stdout}{r.stderr}")
        text4 = open(p4).read()
        if text4.count("todo.2") != 1:
            bad.append(f"add must not have written a second todo.2 row after refusing\n{text4}")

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

        for name, (old, new, cid) in TODO_FAULTS.items():
            w2 = os.path.join(tmp, "w" + cid + "-" + str(abs(hash(name)) % 10 ** 6))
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
