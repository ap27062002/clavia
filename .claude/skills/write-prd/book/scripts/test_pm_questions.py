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
    r = subprocess.run([sys.executable, SCRIPT, book, "--pm", pm], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout, r.stderr)
    return r


def count(text, name):
    for line in text.splitlines():
        if line.startswith(f"{name}:"):
            return int(line.split(":")[-1])
    return None


def main():
    tmp, book = copy_book()
    pm = os.path.join(tmp, "pm")
    try:
        # plant: a one-way door with a recommended key, and an answered question
        about = os.path.join(book, "part-1-work", "project", "00-about.md")
        edit(about, "door: one-way\nlevel: main\nwho: privacy owner",
             "door: one-way\nlevel: main\nrecommended: keep only the owner's id\nwho: privacy owner")
        edit(about, "default_if_no_answer: no, archive is final (today)\ndoor: two-way",
             "default_if_no_answer: wait\ndoor: one-way")
        front = os.path.join(book, "part-0-front", "goals-duties-cost.md")
        edit(front, "status: open\nanswer: none", "status: answered\nanswer: the customer's own contract")

        r = run(book, pm)
        check(r.returncode == 0, "script runs")
        check(not os.path.exists(pm), "planted: it writes no questions file for a person to copy answers from")
        items, titles = pm_questions.collect(book, pm)
        ids = [i["id"] for i in items]

        # q.remind-retry with its default and rule title, as the session card shows them
        check("q.remind-retry" in ids, "q.remind-retry is listed")
        q = next(i["q"] for i in items if i["id"] == "q.remind-retry")
        check(pm_questions.default_text(q) == "give up and mark the reminder failed", "q.remind-retry default")
        check(pm_questions.decides_text(q, titles) == "A failed email is not decided (task.remind.r.mail-fails)",
              "q.remind-retry rule title")
        restore = next(i["q"] for i in items if i["id"] == "q.project-restore")
        check(pm_questions.default_text(restore) == "we wait for your answer", "one-way wait default is plain words")

        # answered ones left out, doors counted
        check("q.archive-while-sending" not in ids, "a question the PM answered in the book is not listed")
        check("q.erase-law" not in ids, "answered question is not listed")
        doors = {i["id"]: i["door"] for i in items}
        check(doors["q.project-history-personal"] == doors["q.project-restore"] == "one-way"
              and doors["q.remind-retry"] == "two-way", "each question knows its door")
        open_before = count(r.stdout, "open questions")
        check(open_before == len(ids) and count(r.stdout, "one-way doors") >= 2, "stdout has the counts")

        # a saved answer counts as waiting, not open
        os.makedirs(pm)
        ap = os.path.join(pm, "answers.md")
        with open(ap, "w") as f:
            f.write(pm_questions.ANSWERS_START)
            f.write("| q.remind-retry | Ann Lee | 2026-10-19 | try again 3 times, then mark it failed |\n")
            f.write("|  | nobody | 2026-10-19 | a blank question id is ignored |\n")
        check(HEADER in pm_questions.ANSWERS_START, "answers.md starts with the exact header")
        r2 = run(book, pm)
        check(count(r2.stdout, "open questions") == open_before - 1, "open count goes down by one")
        check(count(r2.stdout, "answered, not yet carried into the book") == 1, "waiting count is 1")

        # answer_rows gives the right line number and skips blank ids
        rows = pm_questions.answer_rows(ap)
        with open(ap) as f:
            lines = f.read().splitlines()
        want = next(n for n, ln in enumerate(lines, 1) if ln.startswith("| q.remind-retry"))
        check(len(rows) == 1 and rows[0]["question"] == "q.remind-retry" and rows[0]["line"] == want
              and rows[0]["who"] == "Ann Lee", "answer_rows returns the row with its line number")

        # same input, same output
        check(run(book, pm).stdout == r2.stdout, "two runs give the same counts")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    # md.split_options, the one options reader: a separator inside [ ] or ( ) never splits, and never picks the
    # separator. A cell with ' | ' and ';' both outside brackets reads both ways (md.option_readings)
    import md
    for cell, want in (
            ("[keep the list [todo; done] as it is; drop the list]", [["keep the list [todo; done] as it is",
                                                                     "drop the list"]]),
            ("[keep the list [todo | done] as it is; drop the list]", [["keep the list [todo | done] as it is",
                                                                      "drop the list"]]),
            ("[a (p | q); b]", [["a (p | q)", "b"]]),
            ("[a; b (x; y)]", [["a", "b (x; y)"]]),
            ("show the a | b filter; hide the filter", [["show the a", "b filter; hide the filter"],
                                                        ["show the a | b filter", "hide the filter"]])):
        got = md.option_readings(cell)
        check(got == want, f"md.option_readings({cell!r}) is {want} (got {got})")
        check(md.split_options(cell) == want[0], f"md.split_options({cell!r}) is its first reading")

    if fails:
        print(f"{len(fails)} failed")
        sys.exit(1)
    print("all ok")


if __name__ == "__main__":
    main()
