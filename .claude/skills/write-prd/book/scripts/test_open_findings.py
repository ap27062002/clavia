"""Tests open_findings.py: after the last review round, each blocking finding still open is a question (#276).

Run: python3 test_open_findings.py      Exit code 1 when anything is wrong.
"""
import copy
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import open_findings  # noqa: E402
from parse import parse  # noqa: E402

BOOK = os.path.join(HERE, "fixtures", "sample-book")
SCRIPT = os.path.join(HERE, "open_findings.py")
FINDINGS = ("| id | page | kind | evidence (path \"quote\") | blocking |\n|---|---|---|---|---|\n")
OPEN = "## Open findings\n\n| finding | what | why left open |\n|---|---|---|\n"

fails = []


def check(ok, what):
    print(f"{'ok  ' if ok else 'FAIL'} {what}")
    if not ok:
        fails.append(what)


def review(rnd, findings=(), handed=(), keep=True):
    """A review folder: round-1.md to round-<rnd>.md, the last with these finding rows and Open findings rows."""
    d = tempfile.mkdtemp(prefix="open-findings-test-")
    for n in range(1, rnd):
        if keep:
            open(os.path.join(d, f"round-{n}.md"), "w").write(f"# Review round {n}\n")
    body = f"# Review round {rnd}\n\ntoday rows sampled: 30 of 40\n\n{FINDINGS}"
    body += "".join(f"| {fid} | {page} | missing | {ev} | {b} |\n" for fid, page, ev, b in findings)
    if handed:
        body += "\n" + OPEN + "".join(f"| {fid} | {what} | {why} |\n" for fid, what, why in handed)
    open(os.path.join(d, f"round-{rnd}.md"), "w").write(body)
    return d


def main():
    B0 = parse(BOOK)   # as it is: q.remind-retry is door: two-way
    B = copy.deepcopy(B0)
    B["questions"]["q.remind-retry"]["door"] = "one-way"   # the hand-off writes the question one-way (#276)
    remind = ("r3.04", "task/remind.md", 'app:server/reminders.py "not decided"', "blocking: yes")
    handed = ("r3.04", "q.remind-retry: the job's answer to a refused email", "only the owner can pick a retry")

    # --- planted (#276, the owner chose: always wait): the handed question is two-way, so a ticket on its rule
    # would build the default; it must be one-way
    faults, _ = open_findings.check(BOOK, review(3, [remind], [handed]), B0)
    check(any("q.remind-retry has door 'two-way'" in f and "always door: one-way" in f for f in faults),
          f"planted: a two-way question for a finding left after round 3 is a fault ({faults})")

    # --- pass: round 3, the finding is q.remind-retry (one-way), which blocks task.remind.r.mail-fails (unknown, names it)
    faults, out = open_findings.check(BOOK, review(3, [remind], [handed]), B)
    check(not faults and out == ["r3.04 (q.remind-retry): only the owner can pick a retry"],
          f"pass: a round-3 finding handed as an open question that blocks an unknown rule ({faults})")

    # --- pass: a clean last round, nothing to hand
    faults, out = open_findings.check(BOOK, review(2, [("r2.01", "task/remind.md", "wording", "no")]), B)
    check(not faults and not out, f"pass: round 2 with only a finding that does not block ({faults})")

    # --- planted (#276): round 3 leaves a blocking finding with no hand-off; before, no script read the review
    faults, _ = open_findings.check(BOOK, review(3, [remind]), B)
    check(any("r3.04 is still open" in f and "questions:" in f for f in faults),
          f"planted: a round-3 blocking finding with no Open findings row is a fault ({faults})")

    # --- planted: the hand-off names no question
    faults, _ = open_findings.check(BOOK, review(3, [remind], [("r3.04", "the owner decides", "too big")]), B)
    check(any("names no q. id" in f for f in faults), f"planted: an Open findings row with no q. id ({faults})")

    # --- planted: the question is not in the book
    faults, _ = open_findings.check(BOOK, review(3, [remind], [("r3.04", "q.remind-forever: retry", "big")]), B)
    check(any("q.remind-forever, which is not a question" in f for f in faults),
          f"planted: an Open findings row whose question is not in the book ({faults})")

    # --- planted: the question is already answered, so it holds nothing back
    faults, _ = open_findings.check(BOOK, review(3, [remind], [("r3.04", "q.archive-while-sending: x", "y")]), B)
    check(any("q.archive-while-sending is answered" in f for f in faults),
          f"planted: an answered question is no hand-off ({faults})")

    # --- planted: the blocked rule stayed decided, and does not name the question back
    B2 = copy.deepcopy(B)
    B2["rules"]["task.remind.r.mail-fails"]["status"] = "decided"
    B2["rules"]["task.remind.r.mail-fails"]["questions"] = "[]"
    faults, _ = open_findings.check(BOOK, review(3, [remind], [handed]), B2)
    check(any("status is 'decided'; set it to unknown" in f for f in faults)
          and any("does not name q.remind-retry" in f for f in faults),
          f"planted: the rule a handed question blocks is not unknown and does not name it ({faults})")

    # --- planted: the question blocks nothing
    B3 = copy.deepcopy(B)
    B3["questions"]["q.remind-retry"]["blocks"] = "[]"
    faults, _ = open_findings.check(BOOK, review(3, [remind], [handed]), B3)
    check(any("blocks no rule" in f for f in faults), f"planted: a question that blocks no rule ({faults})")

    # --- the rounds rule is review_rounds.py's: a hand-off in round 2, a missing earlier round, a round 4
    faults, _ = open_findings.check(BOOK, review(2, [remind], [handed]), B)
    check(any("only round 3 may do that" in f for f in faults), f"rounds: a hand-off in round 2 is a fault ({faults})")
    faults, _ = open_findings.check(BOOK, review(3, keep=False), B)
    check(any("round-2.md is missing" in f for f in faults), f"rounds: round 3 with no round-2.md ({faults})")
    faults, _ = open_findings.check(BOOK, review(4), B)
    check(any("at most 3 rounds" in f for f in faults), f"rounds: a round 4 is a fault ({faults})")
    faults, _ = open_findings.check(BOOK, tempfile.mkdtemp(), B)
    check(faults and "no review/round-<n>.md" in faults[0], "an empty review folder is a fault")

    # --- other app kinds: a chat app's question on message delete and a game's question on a score cap, both
    # one-way and each blocking its unknown rule, are both a hand-off
    other = {"questions": {"q.delete-for-everyone": {"blocks": "[message.delete.r.for-everyone]", "door": "one-way",
                                                     "status": "open"},
                           "q.score-cap": {"blocks": "[score.add.r.cap]", "door": "one-way", "status": "open"}},
             "rules": {"message.delete.r.for-everyone": {"status": "unknown", "questions": "[q.delete-for-everyone]"},
                       "score.add.r.cap": {"status": "unknown", "questions": "[q.score-cap]"}}}
    rows = [("r3.01", "message/delete.md", "x", "yes"), ("r3.02", "score/add.md", "y", "blocking: yes")]
    faults, out = open_findings.check(BOOK, review(3, rows, [("r3.01", "q.delete-for-everyone: who sees it", "law"),
                                                             ("r3.02", "q.score-cap: the cap", "a game call")]), other)
    check(not faults and len(out) == 2, f"pass: a chat app's and a game's hand-offs ({faults})")

    # --- the command line: exit 1 with the fault, exit 0 when clean
    d = review(3, [remind])
    r = subprocess.run([sys.executable, SCRIPT, BOOK, "--review", d], capture_output=True, text=True)
    check(r.returncode == 1 and "fault: round-3.md: blocking finding r3.04 is still open" in r.stdout,
          f"cli: exit 1 and the fault ({r.returncode}: {r.stdout[-200:]} {r.stderr[-300:]})")
    shutil.rmtree(d)
    d = review(3, [remind], [handed])
    tmp = tempfile.mkdtemp(prefix="open-findings-book-")
    book = os.path.join(tmp, "sample-book")
    shutil.copytree(BOOK, book)
    page = os.path.join(book, "part-1-work", "task", "remind.md")
    text = open(page).read()
    assert "id: q.remind-retry\nblocks: [task.remind.r.mail-fails]" in text and "door: two-way" in text
    head, tail = text.split("id: q.remind-retry", 1)
    open(page, "w").write(head + "id: q.remind-retry" + tail.replace("door: two-way", "door: one-way", 1))
    r = subprocess.run([sys.executable, SCRIPT, book, "--review", d], capture_output=True, text=True)
    check(r.returncode == 0 and "handed to the person: r3.04 (q.remind-retry)" in r.stdout,
          f"cli: exit 0 and the hand-off ({r.returncode}: {r.stdout[-200:]} {r.stderr[-300:]})")
    shutil.rmtree(tmp)

    if fails:
        print(f"\n{len(fails)} failed")
        return 1
    print("\nopen_findings.py: all checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
