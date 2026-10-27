#!/usr/bin/env python3
"""Tests check.py: the clean fixture must pass, and each planted fault must be caught.

    python3 scripts/test_check.py

Copies scripts/fixtures/ to a temp folder. Builds review.md, checks it is clean.
Checks 3 page facts: a slice with no bugs.md, an open similar miss, a skill with no went-wrong row.
Then, for each blocking check, plants one fault in a fresh copy and fails unless that check fires.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIX = os.path.join(HERE, "fixtures")
SID = "slice.project-archive-reminders"


def run(script, slice_dir):
    p = subprocess.run([sys.executable, os.path.join(HERE, script), slice_dir], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def counts(out):
    return {m.group(1): int(m.group(2)) for m in re.finditer(r"^(\w+) (?:block|report) (\d+)", out, re.M)}


def edit(path, old, new):
    t = open(path).read()
    assert old in t, f"fault text not found in {path}: {old[:50]}"
    open(path, "w").write(t.replace(old, new, 1))


def fresh(tmp, name):
    root = os.path.join(tmp, name)
    shutil.copytree(FIX, root)
    return os.path.join(root, "book-work", "slices", SID)


def write(path, text):
    with open(path, "w") as fh:
        fh.write(text)


def questions_none(d, tail="None: no one-way doors\n"):
    """questions.md with no question; the two one-way case rows go too."""
    write(os.path.join(d, "questions.md"), f"---\nslice: {SID}\nkind: questions\n---\n\n# Questions\n\n{tail}")
    p = os.path.join(d, "cases.md")
    write(p, "".join(ln for ln in open(p).read().splitlines(True) if "| one-way |" not in ln))


NEW_PROOF = ("| proof.archive-name-in-history | project.archive.r.keep-tasks | new | "
             "the history row still shows the project name |\n")


def add_after_prove(d, listed_at_start=False):
    """write-back (S9) adds a proof to proofs.md after prove (S8) ran."""
    p = os.path.join(d, "proofs.md")
    write(p, open(p).read().rstrip("\n") + "\n" + NEW_PROOF)
    ids = ["proof.archive-stops-reminder", "proof.archive-keeps-tasks", "proof.remind-once-still"]
    if listed_at_start:
        ids.append("proof.archive-name-in-history")
    write(os.path.join(d, "write-back-start.json"), '{"proofs": ' + str(ids).replace("'", '"') + "}")


OPEN_FINDING = ("\n## 6. Open findings\n| finding | what | why left open |\n|---|---|---|\n"
                "| pr3.02 | a read cut short refuses | cannot be set up from outside the tenant |\n")


def add_decision_finding(d):
    """make-decisions' open_finding.py hands a finding to the person after round 2."""
    p = os.path.join(d, "decisions-review.md")
    old = open(p).read() if os.path.isfile(p) else "---\nslice: x\n---\n"
    write(p, old.rstrip("\n") + "\n\n## Open findings\n| finding | what | why left open |\n|---|---|---|\n"
          "| rv2.01 | the report pick keeps old setups | the owner must choose |\n")


def add_open_finding(d):
    p = os.path.join(d, "proofs.md")
    write(p, open(p).read().rstrip("\n") + "\n" + OPEN_FINDING)


def set_not_run(d):
    edit(os.path.join(d, "proof-results.md"),
         "| proof.archive-keeps-tasks | 1 | pass | evidence/r1-proof.archive-keeps-tasks.md |",
         "| proof.archive-keeps-tasks | 1 | not-run | none |")


SIMILAR = os.path.join("similar", "bug.reminder-after-archive", "similar-misses.md")


def open_similar(d):
    """The judge confirmed a similar miss, but nobody fixed it yet."""
    edit(os.path.join(d, SIMILAR), "todo.1 | fixed |", "todo.1 | open |")


def hide_open_similar(d):
    """review.md built with an open similar miss, then the line that says so was cut by hand."""
    open_similar(d)
    run("build_review.py", d)
    p = os.path.join(d, "review.md")
    write(p, "".join(ln for ln in open(p).read().splitlines(True) if "still open.**" not in ln))


def no_bugs_md(d):
    """A feature slice: no bugs.md and no similar misses."""
    os.remove(os.path.join(d, "bugs.md"))
    shutil.rmtree(os.path.join(d, "similar"))


WAITING = ("\n## 5. Waiting proofs\n| id | rule | kind | expected | waits on |\n|---|---|---|---|---|\n"
           "| proof.old-reminders-kept-unsent | project.archive.r.keep-tasks | new | the 1,240 queued reminders stay unsent | "
           "{q} |\n")


def add_waiting(d, q="q.project-archive-delete-old-reminders"):
    """write-proofs (S4) wrote a proof that waits on an open one-way question (proofs.md section 5)."""
    p = os.path.join(d, "proofs.md")
    write(p, open(p).read().rstrip("\n") + "\n" + WAITING.format(q=q))


def waiting_but_answered(d):
    """The waiting proof's question is now answered, yet the proof still has no result."""
    add_waiting(d, "q.task-reminder-after-archive")


def stamp(d, name, value):
    p = os.path.join(d, name)
    text = open(p).read()
    write(p, text.replace("---\n", f"---\nskill_version: {value}\n", 1))


def skills_changed(d):
    """S1 ran on older skills than S7 (the second end-to-end run)."""
    stamp(d, "today.md", "git:aaaa111 files:11111111")
    stamp(d, "release.md", "git:bbbb222 files:22222222")


def free_text_book_says(d):
    """cases.md 'book says' holds a sentence, and a reason says unchanged (e2e2.35)."""
    edit(os.path.join(d, "cases.md"), "| reminder.l.task | keep | clear | an archived project must send nothing |",
         "| reminder.l.task | the reminder stays on the task | clear | an archived project must send nothing |")
    edit(os.path.join(d, "cases.md"), "| task.l.project | keep | keep | tasks keep their project id |",
         "| task.l.project | keeps | keep | unchanged: tasks keep their project id |")


def undo_names_a_section(d):
    edit(os.path.join(d, "release.md"), "2. Run proof.remind-once-still to see reminders go out again.",
         "2. Run proof.remind-once-still to see reminders go out again, as in section 4.")


# changes that must pass every blocking check, and text the built page must then hold
MUST_PASS = [
    ("no one-way door: questions.md says 'None: no one-way doors'", questions_none, ["None open."]),
    ("a not-run proof is accepted; the page says not ready", set_not_run,
     ["Ready to go live: **no**", "1 proof not run"]),
    ("a proof write-back added after prove is listed, not counted", add_after_prove,
     ["added after prove, run next slice", "proof.archive-name-in-history"]),
    ("an open proof finding is shown in section 1", add_open_finding, ["pr3.02", "1 open review finding"]),
    ("an open decision finding (decisions-review.md) is shown in section 1", add_decision_finding,
     ["rv2.01", "1 open review finding"]),
    ("a one-way row may name two questions, split by '; '",
     lambda d: edit(os.path.join(d, "cases.md"), "| q.project-archive-delete-old-reminders | one-way |",
                    "| q.project-archive-delete-old-reminders; q.task-reminder-after-archive | one-way |"), []),
    ("the Ready line shows the release status", lambda d: None, ["release status: draft)"]),
    ("a proof waiting on an open one-way question needs no result; the page says waiting on it (e2e2.2)", add_waiting,
     ["not ready, waiting on: q.project-archive-delete-old-reminders", "waiting on q.project-archive-delete-old-reminders",
      "1 proof waiting on a question"]),
    ("files stamped by two skill versions: the page says the skills changed", skills_changed,
     ["**The skills changed during this slice: 2 versions.**", "| today.md | git:aaaa111 files:11111111 |"]),
    ("'book says' as a sentence is shown whole, and an 'unchanged' reason is not a change (e2e2.35)", free_text_book_says,
     ["0 case rows changed from what the book says", "2 case rows kept"]),
    ("an undo step that names a section points at release.md (e2e2.35)", undo_names_a_section,
     ["as in release.md section 4."]),
    ("a round 2 pass after a round 1 fail counts as pass", lambda d: None,
     ["| proof.archive-stops-reminder | project.archive.r.check-before-send | a task due now in an archived project "
      "gets no email in 10 minutes | pass |"]),
]

# each fault: (check id that must fire, what it plants, function(slice_dir), rebuild review.md after?)
FAULTS = [
    ("P01", "questions.md is missing (make-decisions must always write it)",
     lambda d: os.remove(os.path.join(d, "questions.md")), True),
    ("P01", "questions.md has no question and no None line", lambda d: questions_none(d, ""), True),
    ("P03", "a result that is not pass, fail or not-run",
     lambda d: edit(os.path.join(d, "proof-results.md"), "| proof.archive-keeps-tasks | 1 | pass |",
                    "| proof.archive-keeps-tasks | 1 | skipped |"), True),
    ("P03", "a proof that was in proofs.md when write-back started has no result",
     lambda d: add_after_prove(d, listed_at_start=True), True),
    ("P06", "an open proof finding is not in the first section of review.md", add_open_finding, False),
    ("P03", "a waiting proof whose question is now answered has no result", waiting_but_answered, True),
    ("P03", "a waiting proof that names no question", lambda d: add_waiting(d, "none"), True),
    ("P06", "an open decision finding is not in the first section of review.md", add_decision_finding, False),
    ("P12", "release.md has no run log section (LINE.md: '## 5. Run log')",
     lambda d: edit(os.path.join(d, "release.md"), "## 5. Run log", "## 5. Runs, in time order"), True),
    ("P12", "release.md status is not draft or ready",
     lambda d: edit(os.path.join(d, "release.md"), "status: draft", "status: done"), True),
    ("P01", "tasks.md is missing", lambda d: os.remove(os.path.join(d, "tasks.md")), True),
    ("P02", "today.md is from another slice",
     lambda d: edit(os.path.join(d, "today.md"), f"slice: {SID}", "slice: slice.project-delete"), True),
    ("P03", "a proof has no result",
     lambda d: edit(os.path.join(d, "proof-results.md"),
                    "| proof.archive-keeps-tasks | 1 | pass | evidence/r1-proof.archive-keeps-tasks.md | ripple | "
                    "project.archive.r.keep-tasks | none |\n", ""),
     True),
    ("P04", "a result's evidence file does not exist",
     lambda d: os.remove(os.path.join(d, "evidence", "r1-proof.archive-keeps-tasks.md")), True),
    ("P04", "a result not in proofs.md whose kind is not ripple",
     lambda d: edit(os.path.join(d, "proof-results.md"), "| proof.remind-skips-done-task | 1 | pass | "
                    "evidence/r1-proof.remind-skips-done-task.md | ripple |",
                    "| proof.remind-skips-done-task | 1 | pass | evidence/r1-proof.remind-skips-done-task.md | new |"),
     True),
    ("P05", "a one-way row names two questions and the second is not in questions.md",
     lambda d: edit(os.path.join(d, "cases.md"), "| q.project-archive-delete-old-reminders | one-way |",
                    "| q.project-archive-delete-old-reminders; q.project-archive-forgotten | one-way |"), True),
    ("P05", "a one-way case row names a question not in questions.md",
     lambda d: edit(os.path.join(d, "cases.md"), "| q.project-archive-delete-old-reminders | one-way |",
                    "| q.project-archive-forgotten | one-way |"), True),
    ("P06", "review.md puts the open one-way door below what changed",
     lambda d: edit(os.path.join(d, "review.md"), "## 1. Open one-way doors", "## 0. Notes\n\nSee below.\n\n"
                    "## 1. Open one-way doors"), False),
    ("P07", "chg.md names a decision that does not exist",
     lambda d: edit(os.path.join(d, "chg.md"), "decisions: [dec.2026-01-20.archive-checks-before-send]",
                    "decisions: [dec.2026-01-20.archive-checks-before-send, dec.2026-01-19.never-made]"), True),
    ("P08", "a proof points at a rule the book does not have",
     lambda d: edit(os.path.join(d, "proofs.md"), "| project.archive.r.keep-tasks |",
                    "| project.archive.r.keeps-every-task |"), True),
    ("P08", "an old proof from the book points at a rule the book does not have",
     lambda d: edit(os.path.join(d, "proof-results.md"), "| task.remind.r.skip-done |", "| task.remind.r.skip-closed |"),
     True),
    ("P09", "release.md has no undo steps",
     lambda d: edit(os.path.join(d, "release.md"),
                    "1. Deploy Reminder job version 6 again.\n2. Run proof.remind-once-still to see reminders go "
                    "out again.\n", "Ask the team.\n"), True),
    ("P10", "the summary makes up a number",
     lambda d: edit(os.path.join(d, "summary.md"), "got 2 emails", "got 37 emails"), True),
    ("P11", "review.md was edited by hand",
     lambda d: edit(os.path.join(d, "review.md"), "| fail |", "| pass |"), False),
    ("P13", "a similar miss is still open at review",  open_similar, True),
    ("P13", "a bug has no class (code or book)",
     lambda d: edit(os.path.join(d, "bugs.md"), "| code | book is right:", "|  | book is right:"), True),
    ("P13", "a book bug's why missed names no write-prd card, way or check",
     lambda d: edit(os.path.join(d, "bugs.md"), "write-prd action-page-writer:", "write-prd somebody:"), True),
    ("P13", "a book bug names a book change that is not in the book",
     lambda d: edit(os.path.join(d, "bugs.md"), "| chg.2026-01-19.archive-reminders-book |",
                    "| chg.2026-01-19.never-written |"), True),
    ("P06", "review.md hides an open similar miss from the first section", hide_open_similar, False),
    ("P14", "a skill is missing from went-wrong.md",
     lambda d: edit(os.path.join(d, "went-wrong.md"), "| prove | - | none |\n", ""), True),
    ("P14", "a went-wrong row names a todo that is not in skills-todo",
     lambda d: edit(os.path.join(d, "went-wrong.md"), "| todo.2 |", "| todo.9 |"), True),
    ("P12", "release.md has no watch section",
     lambda d: edit(os.path.join(d, "release.md"), "## 4. Watch after release", "## 4. Notes"), True),
]


def main():
    tmp = tempfile.mkdtemp(prefix="review-pack-test-")
    failures = []
    try:
        d = fresh(tmp, "clean")
        run("build_review.py", d)
        code, out = run("check.py", d)
        c = counts(out)
        blocking = [k for k in c if k.startswith("P")]
        if code != 0 or any(c[k] for k in blocking):
            failures.append("clean fixture does not pass:\n" + out)
        else:
            print(f"ok    clean fixture passes ({len(blocking)} blocking checks at 0)")
        sec6 = open(os.path.join(d, "review.md")).read().split("## 6.")[1].split("## 7.")[0]
        if "proof.remind-skips-done-task" not in sec6:
            failures.append("clean fixture: the old proof found only in proof-results.md is not in section 6")
        else:
            print("ok    an old proof found only in proof-results.md shows in section 6")
        # e2e2.16: no book next to the slice and no --book: stop, never build from 0 decisions
        lone = os.path.join(tmp, "lone", SID)
        shutil.copytree(d, lone)
        code, out = run("build_review.py", lone)
        if code != 2 or "book not found" not in out:
            failures.append(f"build_review.py with no book must stop with exit 2, got {code}: {out}")
        else:
            print("ok    build_review.py stops when the book cannot be found")
        if c.get("R01") != 1 or c.get("R04") != 1:
            failures.append(f"clean fixture: expected R01 1 (round 2 pass replaces round 1 fail) and R04 1, "
                            f"got {c.get('R01')} and {c.get('R04')}")

        # pages that must say a fact, whatever the checks say
        for k, (what, plant, want) in enumerate([
            ("a slice with no bugs.md says so in section 1", no_bugs_md, ["No bugs in this slice"]),
            ("an open similar miss makes the page say not ready, in section 1", open_similar,
             ["1 similar miss still open, release status", "**1 similar miss still open.**",
              "Similar misses: 3 found, 0 fixed, 0 a question, 2 rejected, 1 still open"]),
            ("a skill with no went-wrong row is named on the page",
             lambda d: edit(os.path.join(d, "went-wrong.md"), "| prove | - | none |\n", ""),
             ["Skills with no row: prove.", "1 skill with no went-wrong row"]),
        ]):
            d = fresh(tmp, f"page-{k:02d}")
            plant(d)
            run("build_review.py", d)
            page = open(os.path.join(d, "review.md")).read()
            top = page.split("## 2.")[0]
            lost = [w for w in want if w not in top]
            if lost:
                failures.append(f"page: {what} (lacks {lost})")
            else:
                print(f"ok    page: {what}")

        for n, (what, plant, want) in enumerate(MUST_PASS):
            d = fresh(tmp, f"pass-{n:02d}")
            plant(d)
            run("build_review.py", d)
            code, out = run("check.py", d)
            page = open(os.path.join(d, "review.md")).read()
            lost = [w for w in want if w not in page]
            if code != 0 or lost:
                failures.append(f"must pass: {what} (exit {code}, page lacks {lost})\n{out}")
            else:
                print(f"ok    passes: {what}")

        covered = set()
        for n, (cid, what, plant, rebuild) in enumerate(FAULTS):
            d = fresh(tmp, f"{n:02d}-{cid}")
            run("build_review.py", d)
            plant(d)
            if rebuild:
                run("build_review.py", d)
            code, out = run("check.py", d)
            got = counts(out).get(cid, 0)
            if code == 1 and got > 0:
                covered.add(cid)
                print(f"ok    {cid} caught: {what}")
            else:
                failures.append(f"{cid} missed: {what} (exit {code}, count {got})\n{out}")
        missing = sorted(set(blocking) - covered)
        if missing:
            failures.append("blocking checks with no planted fault: " + ", ".join(missing))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    if failures:
        print("\nFAIL")
        for f in failures:
            print("- " + f)
        sys.exit(1)
    print(f"\nPASS: clean fixture passes; {len(MUST_PASS)} changes that must pass do; "
          f"{len(FAULTS)} planted faults, {len(FAULTS)} caught.")


if __name__ == "__main__":
    main()
