#!/usr/bin/env python3
"""Tests check.py: the clean fixture must pass, and each planted fault must be caught.

    python3 scripts/test_check.py

Copies scripts/fixtures/ to a temp folder. Builds review.md, checks it is clean.
Checks 3 page facts: a slice with no bugs.md, an open similar miss, a skill with no went-wrong row.
Then, for each blocking check, plants one fault in a fresh copy and fails unless that check fires.
The slice's proofs are rows of fixtures/book/proofs.md; the scripts run from the fixture root, as the repo root.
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
SID = "slice.project-archive-reminders"


def root_of(slice_dir):
    """<root>/book-work/slices/<slice-id> -> <root>, the folder that holds the book: evidence paths are from it."""
    return os.path.dirname(os.path.dirname(os.path.dirname(slice_dir)))


def run(script, slice_dir):
    p = run_script([sys.executable, os.path.join(HERE, script), slice_dir], capture_output=True, text=True,
                       cwd=root_of(slice_dir))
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


def page_of(d):
    """The book's proofs page, where the slice's proofs are rows."""
    return os.path.join(root_of(d), "book", "proofs.md")


def new_row(pid, rule, last="not run", status="agreed"):
    return (f'| {pid} | {rule} | "a setup" | "actor.member opens screen.task-board" | "stored: the history row still '
            f'shows the project name; fail if: it shows no name" | stored | {status} | {last} | none yet | '
            'n/a: written from the book |\n')


def add_row(d, row):
    write(page_of(d), open(page_of(d)).read().rstrip("\n") + "\n" + row)


def add_after_prove(d, listed_at_start=False):
    """write-back (S9) adds a row after prove (S8) ran, so it is not run yet."""
    add_row(d, new_row("proof.archive-name-in-history", "project.archive.r.keep-tasks"))
    ids = ["proof.archive-stops-reminder", "proof.archive-keeps-tasks", "proof.remind-once-still"]
    if listed_at_start:
        ids.append("proof.archive-name-in-history")
    write(os.path.join(d, "write-back-start.json"), '{"proofs": ' + str(ids).replace("'", '"') + "}")


def add_decision_finding(d):
    """make-decisions' open_finding.py hands a finding to the person after round 2."""
    p = os.path.join(d, "decisions-review.md")
    old = open(p).read() if os.path.isfile(p) else "---\nslice: x\n---\n"
    write(p, old.rstrip("\n") + "\n\n## Open findings\n| finding | what | why left open |\n|---|---|---|\n"
          "| rv2.01 | the report pick keeps old setups | the owner must choose |\n")


def last_run(d, pid, cell):
    """Change the `last run` cell of one row of the book's proofs page."""
    lines = open(page_of(d)).read().split("\n")
    for i, ln in enumerate(lines):
        if ln.startswith(f"| {pid} |"):
            cells = ln.split(" | ")
            cells[7] = cell
            lines[i] = " | ".join(cells)
    write(page_of(d), "\n".join(lines))


def set_not_run(d):
    last_run(d, "proof.archive-keeps-tasks", "not run")


def set_status(d, pid, status):
    lines = open(page_of(d)).read().split("\n")
    for i, ln in enumerate(lines):
        if ln.startswith(f"| {pid} |"):
            lines[i] = ln.replace("| agreed |", f"| {status} |")
    write(page_of(d), "\n".join(lines))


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


def add_unknown_rule(d):
    """The change touches a rule the book marks unknown, which waits on a question (nothing can prove it yet)."""
    page = os.path.join(root_of(d), "book", "part-1-work", "project", "archive.md")
    write(page, open(page).read().rstrip("\n") + "\n\n```rule\nid: project.archive.r.restore\nears: event\nstatus: unknown\n"
          "questions: [q.project-archive-delete-old-reminders]\n```\n")
    edit(os.path.join(d, "chg.md"), "changed: [project.archive.r.stop-reminders]",
         "changed: [project.archive.r.stop-reminders, project.archive.r.restore]")


def no_rules_no_rows(d):
    """The slice reaches no rule, and the book has no row for it."""
    page = page_of(d)
    write(page, "".join(ln for ln in open(page).read().splitlines(True) if not ln.startswith("| proof.")))
    edit(os.path.join(d, "chg.md"), "added: [project.archive.r.check-before-send]\nchanged: [project.archive.r.stop-reminders]",
         "added: []\nchanged: []")
    p = os.path.join(d, "cases.md")
    write(p, re.sub(r"(?:project|task)\.(?:archive|remind)\.r\.[a-z-]+", "n/a", open(p).read()))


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


# changes that must pass every blocking check, text the built page must then hold, and the report counts check.py must give
MUST_PASS = [
    ("no one-way door: questions.md says 'None: no one-way doors'", questions_none, ["None open."], {}),
    ("a row that is not run is accepted; the page says not ready, and R06 lists it (no block)", set_not_run,
     ["Ready to go live: **no**", "1 proof not run", "4 proofs: 2 pass, 1 fail, 1 not run"], {"R06": 1}),
    ("a row write-back added after prove is listed, not counted", add_after_prove,
     ["added after prove, run next slice", "proof.archive-name-in-history", "4 proofs: 3 pass, 1 fail, 0 not run"],
     {"R05": 1, "R06": 0}),
    ("a row the write-back list holds at its start and that is not run is a not-run row, not an added one",
     lambda d: add_after_prove(d, listed_at_start=True), ["5 proofs: 3 pass, 1 fail, 1 not run"], {"R05": 0, "R06": 1}),
    ("an open decision finding (decisions-review.md) is shown in section 1", add_decision_finding,
     ["rv2.01", "1 open review finding"], {"R07": 1}),
    ("a one-way row may name two questions, split by '; '",
     lambda d: edit(os.path.join(d, "cases.md"), "| q.project-archive-delete-old-reminders | one-way |",
                    "| q.project-archive-delete-old-reminders; q.task-reminder-after-archive | one-way |"), [], {}),
    ("the Ready line shows the release status", lambda d: None, ["release status: draft)"], {}),
    ("a rule that waits on an open question needs no row; the page says waiting on it, and R08 lists it (e2e2.2)",
     add_unknown_rule,
     ["not ready, waiting on: q.project-archive-delete-old-reminders", "1 rule waiting on a question",
      "| project.archive.r.restore | q.project-archive-delete-old-reminders |"], {"R08": 1}),
    ("a draft row, and the rule it leaves with no agreed row, wait on the proofs step (no block)",
     lambda d: set_status(d, "proof.archive-keeps-tasks", "draft"),
     ["waiting on: q.project-archive-delete-old-reminders, the proofs step", "2 rules or rows waiting on the proofs step",
      "| project.archive.r.keep-tasks | the proofs step |", "| proof.archive-keeps-tasks | the proofs step |"], {"R08": 2}),
    ("files stamped by two skill versions: the page says the skills changed", skills_changed,
     ["**The skills changed during this slice: 2 versions.**", "| today.md | git:aaaa111 files:11111111 |"], {}),
    ("'book says' as a sentence is shown whole, and an 'unchanged' reason is not a change (e2e2.35)", free_text_book_says,
     ["0 case rows changed from what the book says", "2 case rows kept"], {}),
    ("an undo step that names a section points at release.md (e2e2.35)", undo_names_a_section,
     ["as in release.md section 4."], {}),
    ("a row's last run shows as its result, with the evidence path from the repo root", lambda d: None,
     ["| proof.archive-stops-reminder | project.archive.r.check-before-send, project.archive.r.stop-reminders | "
      "stored: T-9 has 0 reminder rows sent; api: the mail log shows 0 emails to the member in 10 minutes; fail if: "
      "an email reaches the member | pass | `book-work/slices/slice.project-archive-reminders/evidence/"
      "r2-proof.archive-stops-reminder.md` |"], {"R01": 1}),
]

# each fault: (check id that must fire, what it plants, function(slice_dir), rebuild review.md after?)
FAULTS = [
    ("P01", "questions.md is missing (make-decisions must always write it)",
     lambda d: os.remove(os.path.join(d, "questions.md")), True),
    ("P01", "questions.md has no question and no None line", lambda d: questions_none(d, ""), True),
    ("P03", "a row's last run is not 'not run' or '<pass or fail> <date> <evidence>'",
     lambda d: last_run(d, "proof.archive-keeps-tasks", "passed yesterday"), True),
    ("P03", "a row's last run is a pass with a date and no evidence",
     lambda d: last_run(d, "proof.archive-keeps-tasks", "pass 2026-01-22"), True),
    ("P03", "the slice reaches no rule and has no agreed row", no_rules_no_rows, True),
    ("P06", "an open decision finding is not in the first section of review.md", add_decision_finding, False),
    ("P12", "release.md has no run log section (LINE.md: '## 5. Run log')",
     lambda d: edit(os.path.join(d, "release.md"), "## 5. Run log", "## 5. Runs, in time order"), True),
    ("P12", "release.md status is not draft or ready",
     lambda d: edit(os.path.join(d, "release.md"), "status: draft", "status: done"), True),
    ("P01", "tasks.md is missing", lambda d: os.remove(os.path.join(d, "tasks.md")), True),
    ("P02", "today.md is from another slice",
     lambda d: edit(os.path.join(d, "today.md"), f"slice: {SID}", "slice: slice.project-delete"), True),
    ("P04", "a pass whose evidence file does not exist",
     lambda d: os.remove(os.path.join(d, "evidence", "r1-proof.archive-keeps-tasks.md")), True),
    ("P04", "a fail whose evidence file does not exist",
     lambda d: os.remove(os.path.join(d, "evidence", "r1-proof.remind-once-still.md")), True),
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
    ("P08", "chg.md changes a row the book does not have",
     lambda d: edit(os.path.join(d, "chg.md"), "changed: [project.archive.r.stop-reminders]",
                    "changed: [project.archive.r.stop-reminders, project.archive.r.never-written]"), True),
    ("P09", "release.md has no undo steps",
     lambda d: edit(os.path.join(d, "release.md"),
                    "1. Deploy Reminder job version 6 again.\n2. Run proof.remind-once-still to see reminders go "
                    "out again.\n", "Ask the team.\n"), True),
    ("P10", "the summary makes up a number",
     lambda d: edit(os.path.join(d, "summary.md"), "got 2 emails", "got 37 emails"), True),
    ("P11", "review.md was edited by hand",
     lambda d: edit(os.path.join(d, "review.md"), "| fail |", "| pass |"), False),
    ("P11", "a row's last run changed in the book after review.md was built",
     lambda d: last_run(d, "proof.remind-once-still", "pass 2026-01-23 book-work/slices/slice.project-archive-reminders/"
                        "evidence/r1-proof.remind-once-still.md"), False),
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
        if "proof.remind-skips-done-task" not in sec6 or "proof.archive-stops-reminder" in sec6:
            failures.append("clean fixture: only the rows that prove rules the slice reaches belong in section 6")
        else:
            print("ok    a row that proves only a rule the slice reaches shows in section 6")
        # #233: the build stamps summary.md itself, so the card's last stamp (review-notes.md) leaves P11 at 0
        st = fresh(tmp, "stamped")
        run("build_review.py", st)
        write(os.path.join(st, "review-notes.md"), f"---\nslice: {SID}\nstatus: done\n---\n\n# Review notes\n")
        sys.path.append(os.path.join(os.path.dirname(os.path.dirname(HERE)), "check-today", "scripts"))
        import skill_version
        skill_version.stamp(os.path.join(st, "review-notes.md"), skill_version.now())
        code, out = run("check.py", st)
        if not skill_version.read_stamp(os.path.join(st, "summary.md")) or counts(out).get("P11"):
            failures.append("build_review.py must stamp summary.md, and the card's stamp of review-notes.md "
                            "after the build must leave P11 at 0:\n" + out)
        else:
            print("ok    build_review.py stamps summary.md; a stamp after the build leaves P11 at 0")
        # e2e2.16: no book next to the slice and no --book: stop, never build from 0 decisions
        lone = os.path.join(tmp, "lone", SID)
        shutil.copytree(d, lone)
        code, out = run("build_review.py", lone)
        if code != 2 or "book not found" not in out:
            failures.append(f"build_review.py with no book must stop with exit 2, got {code}: {out}")
        else:
            print("ok    build_review.py stops when the book cannot be found")
        if c.get("R01") != 1 or c.get("R04") != 1 or c.get("R06") != 0:
            failures.append(f"clean fixture: expected R01 1 (the failed row), R04 1 and R06 0, "
                            f"got {c.get('R01')}, {c.get('R04')} and {c.get('R06')}")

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

        # section 10 names the question's recommended option, not its default (a one-way default is wait)
        d = fresh(tmp, "recommended")
        qp = os.path.join(d, "questions.md")
        edit(qp, "default_if_no_answer: keep them unsent", "recommended: keep them unsent\ndefault_if_no_answer: wait")
        run("build_review.py", d)
        page = open(os.path.join(d, "review.md")).read()
        if "pick one of [delete them; keep them unsent]. Recommended: keep them unsent." not in page:
            failures.append("page: section 10 must name the recommended option, not the default 'wait'")
        else:
            print("ok    page: section 10 names the recommended option, not the default")

        for n, (what, plant, want, reports) in enumerate(MUST_PASS):
            d = fresh(tmp, f"pass-{n:02d}")
            plant(d)
            run("build_review.py", d)
            code, out = run("check.py", d)
            page = open(os.path.join(d, "review.md")).read()
            lost = [w for w in want if w not in page]
            wrong = {k: (counts(out).get(k), v) for k, v in reports.items() if counts(out).get(k) != v}
            if code != 0 or lost or wrong:
                failures.append(f"must pass: {what} (exit {code}, page lacks {lost}, report counts (got, want) {wrong})\n{out}")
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
