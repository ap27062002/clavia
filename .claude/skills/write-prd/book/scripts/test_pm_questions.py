"""Tests pm_questions.py on a temp copy of fixtures/sample-book.

Run: python3 test_pm_questions.py      Exit code 1 when anything is wrong.
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import pm_questions  # noqa: E402

FIX = os.path.join(HERE, "fixtures")
SCRIPT = os.path.join(HERE, "pm_questions.py")
HEADER = "| question | who | date | answer |\n|---|---|---|---|"

fails = []


def check(ok, what):
    if ok:
        print(f"ok   {what}")
    else:
        print(f"FAIL {what}")
        fails.append(what)


def copy_book():
    tmp = tempfile.mkdtemp()
    dst = os.path.join(tmp, "fixtures")
    shutil.copytree(FIX, dst)   # copy sample-src too, so the sources still resolve
    return tmp, os.path.join(dst, "sample-book")


def edit(path, old, new):
    with open(path) as f:
        t = f.read()
    assert old in t, f"{old!r} not in {path}"
    with open(path, "w") as f:
        f.write(t.replace(old, new, 1))


def run(book, pm):
    r = subprocess.run([sys.executable, SCRIPT, book, "--out", pm], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout, r.stderr)
    with open(os.path.join(pm, "questions.md")) as f:
        return r, f.read()


def count(text, name):
    for line in text.splitlines():
        if line.startswith(f"- {name}:"):
            return int(line.split(":")[-1])
    return None


def main():
    tmp, book = copy_book()
    pm = os.path.join(tmp, "pm")
    try:
        # plant: a one-way door with a recommended key, and an answered question
        about = os.path.join(book, "part-1-work", "project", "00-about.md")
        edit(about, "door: one-way\nwho: privacy owner",
             "door: one-way\nrecommended: keep only the owner's id\nwho: privacy owner")
        edit(about, "default_if_no_answer: no, archive is final (today)\ndoor: two-way",
             "default_if_no_answer: wait\ndoor: one-way")
        front = os.path.join(book, "part-0-front", "goals-duties-cost.md")
        edit(front, "status: open\nanswer: none", "status: answered\nanswer: the customer's own contract")

        r, q1 = run(book, pm)
        check(r.returncode == 0, "script runs")
        check("questions:" in r.stdout and "answers:" in r.stdout and "open questions:" in r.stdout,
              "stdout has the counts and the two paths")

        # q.remind-retry with its options, default and rule title
        i = q1.find("(q.remind-retry)")
        block = q1[i:i + 900]
        check(i >= 0, "q.remind-retry is listed")
        check(all(o in block for o in ("- try again at the next run, a few times",
                                       "- give up and mark the reminder failed",
                                       "- keep it due forever (today, by accident)")), "q.remind-retry options listed")
        check("If you say nothing: give up and mark the reminder failed" in block, "q.remind-retry default listed")
        check("This decides: A failed email is not decided (task.remind.r.mail-fails)" in block,
              "q.remind-retry rule title listed")
        check("`| q.remind-retry | <your name> | <yyyy-mm-dd> | <your answer> |`" in block, "answer line listed")

        # one-way before two-way
        one = [q1.find("(q.project-history-personal)"), q1.find("(q.project-restore)")]
        two = [q1.find(f"({x})") for x in ("q.remind-retry", "q.label-scope-archived", "q.label-source")]
        check("(q.archive-while-sending)" not in q1, "a question the PM answered in the book is not listed")
        check(all(x >= 0 for x in one + two) and max(one) < min(two), "one-way doors come before two-way ones")
        check(q1.find("## Choices that cannot be undone") < q1.find("## Choices we can change later"),
              "one-way section first")
        check("- keep only the owner's id (recommended)" in q1, "recommended option is marked")
        i = q1.find("(q.project-restore)")
        check("If you say nothing: we wait for your answer" in q1[i:i + 600], "one-way wait default is plain words")

        # answered ones left out
        check("q.erase-law" not in q1, "answered question is not listed")

        # answers.md made with the exact header
        ap = os.path.join(pm, "answers.md")
        with open(ap) as f:
            a1 = f.read()
        check(HEADER in a1, "answers.md has the exact header")

        # a second run does not overwrite answers.md
        with open(ap, "a") as f:
            f.write("| q.remind-retry | Ann Lee | 2026-10-19 | try again 3 times, then mark it failed |\n")
            f.write("|  | nobody | 2026-10-19 | a blank question id is ignored |\n")
        open_before = count(q1, "Open questions")
        r, q2 = run(book, pm)
        with open(ap) as f:
            a2 = f.read()
        check("Ann Lee" in a2 and a2.startswith(a1), "second run keeps answers.md")

        # the answered row moves to the last section and lowers the open count
        last = q2[q2.find("## Answered, not yet carried into the book"):]
        check("q.remind-retry" in last and "Ann Lee" in last and "2026-10-19" in last
              and "try again 3 times" in last, "answer row shown in 'Answered, not yet carried'")
        body = q2[:q2.find("## Answered, not yet carried into the book")]
        check("(q.remind-retry)" not in body, "answered row no longer listed as open")
        check(count(q2, "Open questions") == open_before - 1, "open count goes down by one")
        check(count(q2, "Answered, not yet carried into the book") == 1, "waiting count is 1")

        # answer_rows gives the right line number and skips blank ids
        rows = pm_questions.answer_rows(ap)
        lines = a2.splitlines()
        want = next(n for n, ln in enumerate(lines, 1) if ln.startswith("| q.remind-retry"))
        check(len(rows) == 1 and rows[0]["question"] == "q.remind-retry" and rows[0]["line"] == want
              and rows[0]["who"] == "Ann Lee", "answer_rows returns the row with its line number")

        # same input, same output
        r, q3 = run(book, pm)
        check(q2 == q3, "two runs give the same questions.md")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    if fails:
        print(f"{len(fails)} failed")
        sys.exit(1)
    print("all ok")


if __name__ == "__main__":
    main()
