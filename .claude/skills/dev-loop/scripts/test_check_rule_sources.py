#!/usr/bin/env python3
"""Planted faults for check_rule_sources.py. Run: python3 test_check_rule_sources.py"""
import contextlib
import io
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check_rule_sources  # noqa: E402

FIX = os.path.join(os.path.dirname(os.path.dirname(HERE)), "make-decisions", "scripts", "fixtures")
BOOK = os.path.join(FIX, "book")
DECISIONS = os.path.join(FIX, "slice.project-archive-reminders", "decisions")


def rules_file(text):
    path = os.path.join(tempfile.mkdtemp(), "rules-in-code.md")
    open(path, "w").write(text)
    return path


def run(text):
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        code = check_rule_sources.main(["--rules", rules_file(text), "--book", BOOK, "--decisions", DECISIONS])
    return code, out.getvalue()


TABLE = "| code | what it does | source |\n|---|---|---|\n"
GOOD = TABLE + (
    "| server/projects.py:40 | refuses a project with no name | project.create.r.name-required |\n"
    "| server/archive.py:12 | the archive dialog says how many reminders it cancels | "
    "dec.2026-10-18.archive-dialog-count; project.archive.r.stop-reminders |\n")

code, said = run(GOOD)
assert code == 0, said
print("ok    every rule names a book rule or a decision: passes")

code, said = run("# Rules in code\nNone: the diff only renames a label\n")
assert code == 0, said
print("ok    a diff with no rule says None and passes")

code, said = run(TABLE + "| server/archive.py:30 | refuses to archive a project with more than 500 tasks | none |\n")
assert code == 1 and "S3" in said and "500 tasks" in said, said
print("ok    planted: a cap no one asked for (source none) fails")

code, said = run(TABLE + "| server/archive.py:31 | an archive of over 100 tasks waits for a manager's approval | |\n")
assert code == 1 and "S3" in said, said
print("ok    planted: an approval step with a blank source fails")

code, said = run(TABLE + "| server/archive.py:32 | a person may send 20 messages a minute | agent |\n")
assert code == 1 and "S3" in said, said
print("ok    planted: a rate limit whose source is the agent fails")

code, said = run(TABLE + "| server/archive.py:33 | caps a project at 50 tasks | project.r.max-tasks |\n")
assert code == 1 and "S4" in said and "project.r.max-tasks" in said, said
print("ok    planted: a source id the book does not define fails")

code, said = run(TABLE + "| server/archive.py:34 | caps a project at 50 tasks | dec.2026-10-18.task-cap |\n")
assert code == 1 and "S4" in said and "no page" in said, said
print("ok    planted: a decision id with no decision page fails")

code, said = run(TABLE + "|  | refuses an empty name | project.create.r.name-required |\n")
assert code == 1 and "S2" in said, said
print("ok    planted: a row that does not name the code fails")

code, said = run("# Rules in code\nThe reviewer looked and it was fine.\n")
assert code == 1 and "S1" in said, said
print("ok    planted: a file with no table and no None line fails")

code, said = run(TABLE + "| server/archive.py:35 | caps a project at 50 tasks | project |\n")
assert code == 1 and "S4" in said and "thing id" in said, said
print("ok    planted: a thing id as the source of a cap fails (it names no rule)")

code, said = run(TABLE + "| server/archive.py:36 | caps a project at 50 tasks | q.project-archive-dialog |\n")
assert code == 1 and "S4" in said, said
print("ok    planted: an open question as the source fails")

code, said = run(TABLE + "| server/archive.py:37 | refuses an archive of more than 500 tasks | "
                         "dec.2026-10-18.archive-dialog-count |\n")
assert code == 1 and "S5" in said and "more than 500" in said, said
print("ok    planted: a limit backed only by an agent's decision fails")

person = tempfile.mkdtemp()
page = open(os.path.join(DECISIONS, "dec.2026-10-18.archive-dialog-count.md")).read()
open(os.path.join(person, "dec.2026-10-18.archive-cap.md"), "w").write(
    page.replace("decided_by: make-decisions agent", "decided_by: person: Priya (PM), 2026-10-19"))
out = io.StringIO()
with contextlib.redirect_stdout(out):
    code = check_rule_sources.main(["--rules", rules_file(TABLE + "| server/archive.py:38 | refuses an archive of "
                                    "more than 500 tasks | dec.2026-10-18.archive-cap |\n"),
                                    "--book", BOOK, "--decisions", person])
assert code == 0, out.getvalue()
print("ok    a limit a person decided passes")

# the sample book's Targets table holds target.remind-on-time: a target asks for a number the code keeps
SAMPLE = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts", "fixtures", "sample-book")
out = io.StringIO()
with contextlib.redirect_stdout(out):
    code = check_rule_sources.main(["--rules", rules_file(TABLE + "| server/reminders.py:9 | sends a due reminder at "
                                    "most 5 minutes late | target.remind-on-time |\n"), "--book", SAMPLE])
assert code == 0, out.getvalue()
print("ok    a book target as the source of a time limit passes")

code, said = run(TABLE)
assert code == 1 and "S1" in said and "no rows" in said, said
print("ok    planted: a table with no rows and no None line fails")

code, said = run(TABLE + "| server/projects.py:41 | refuses when `name == '' || name == null` | "
                         "project.create.r.name-required |\n")
assert code == 0, said
print("ok    a || inside backticks stays in one cell")

print("PASS")
