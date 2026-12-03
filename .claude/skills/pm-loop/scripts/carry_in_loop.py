#!/usr/bin/env python3
"""The two script steps of carry-in-loop, the AI Factory loop that carries saved PM answers into the book.

    python3 carry_in_loop.py start [--size 10]   -> .loop/start.json
    python3 carry_in_loop.py finish --run <id>   -> .loop/finish.json

Run from the app repo's root. The book and work folders come from product-book.json.

`start` takes the saved answers on main that are not in the book yet (`carry_in.py start`). It is
`ready` only when some wait and no other carry-in pull request is open: a branch `carry-in/*` on
origin that main does not hold. Otherwise it says why, and the loop ends in about a minute. A run
that finds nothing to do is not a fault, so a ticket filed early or twice does no harm.

`finish` runs `carry_in.py check` while the batch is still running, then the book's `build.py` and
`check.py --changed-since origin/main`. It writes the pull request's title and text, and the ticket
comment, from those results, so no agent writes them. A blocking line does not stop the pull request:
a book often has old ones on the pages an answer touches, so the text lists them for the reviewer.
"""
import argparse
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
import carry_in  # noqa: E402
import next_questions  # noqa: E402
import settings  # noqa: E402

BOOK_SCRIPTS = os.path.join(HERE, "..", "..", "write-prd", "book", "scripts")
BRANCH = "carry-in/"


def folders():
    s = settings.load()
    book, work = s.get("folders.book") or "prd", s.get("folders.work") or "prd-work"
    return book, os.path.join(work, "pm")


def git(*args):
    r = subprocess.run(["git", *args], capture_output=True, text=True)
    return r.returncode, r.stdout.strip()


def open_carry_in_branches():
    """carry-in/* branches on origin whose last commit main does not hold yet."""
    code, out = git("ls-remote", "--heads", "origin", BRANCH + "*")
    if code != 0:
        return []
    left = []
    for line in out.splitlines():
        sha, ref = line.split("\t")
        name = ref[len("refs/heads/"):]
        git("fetch", "-q", "origin", name)
        if git("merge-base", "--is-ancestor", sha, "origin/main")[0] != 0:
            left.append(name)
    return left


def start(size):
    book, pm = folders()
    busy = open_carry_in_branches()
    if busy:
        return {"ready": False, "why": "another carry-in pull request is open: %s" % ", ".join(busy)}
    # the oldest `size` answers, or all of them when fewer wait; the rest wait for the next run
    batch = carry_in.start(book, pm, size=size) or carry_in.start(book, pm, size=size, all_=True)
    if not batch:
        return {"ready": False, "why": "no saved answer waits to be carried in"}
    return {"ready": True, "waiting": len(batch), "brief": carry_in.brief(book, pm, batch)}


def finish(run):
    book, pm = folders()
    state = next_questions.read_state(pm)
    res = carry_in.check(book, pm) if state["running"] else {"carried": [], "returned": {}, "new_questions": []}
    subprocess.run([sys.executable, os.path.join(BOOK_SCRIPTS, "build.py"), book], capture_output=True)
    r = subprocess.run([sys.executable, os.path.join(BOOK_SCRIPTS, "check.py"), book, "--changed-since", "origin/main"],
                       capture_output=True, text=True)
    blocking = [ln for ln in r.stdout.splitlines() if " block " in ln and not ln.split(" block ")[1].startswith("0")]
    carried, returned, new = res["carried"], res["returned"], res["new_questions"]
    lines = ["Carries saved PM answers into the book. Made by carry-in-loop.", "",
             "Carried in (%d):" % len(carried)] + ["- %s" % q for q in carried]
    lines += ["", "Sent back to the PM (%d):" % len(returned)]
    lines += ["- %s: %s" % (q, v["reason"]) for q, v in returned.items()]
    lines += ["", "New questions, shown on the dashboard after the merge (%d):" % len(new)] + ["- %s" % q for q in new]
    if blocking:
        lines += ["", "Book check blocking lines on the pages this changes, old ones too (%d):" % len(blocking)] + ["- %s" % b[:200] for b in blocking]
    comment = ("Carried in %d answers, sent back %d, found %d new questions. Pull request on branch %s%s."
               % (len(carried), len(returned), len(new), BRANCH, run))
    return {"ready_for_pr": bool(carried or returned or new), "carried": len(carried),
            "returned": len(returned), "new_questions": len(new), "blocking": len(blocking),
            "title": "Carry in %d PM answers" % len(carried), "body": "\n".join(lines), "comment": comment}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("step", choices=["start", "finish"])
    ap.add_argument("--size", type=int, default=10)
    ap.add_argument("--run", default="", help="the loop run id, for the branch name in the ticket comment")
    a = ap.parse_args(argv)
    try:
        out = start(a.size) if a.step == "start" else finish(a.run)
    except carry_in.Refused as e:
        out = {"ready": False, "ready_for_pr": False, "why": str(e)}
    os.makedirs(".loop", exist_ok=True)
    with open(os.path.join(".loop", a.step + ".json"), "w") as fh:
        json.dump(out, fh, indent=1)
    print(json.dumps(out, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
