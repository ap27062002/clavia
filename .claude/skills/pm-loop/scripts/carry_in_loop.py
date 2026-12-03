#!/usr/bin/env python3
"""The two script steps of carry-in-loop, the AI Factory loop that carries saved PM answers into the book.

    python3 carry_in_loop.py start [--size 5]   -> .loop/start.json
    python3 carry_in_loop.py finish             -> .loop/finish.json

Run from the app repo's root, on main's tip. The book and work folders come from product-book.json.

`start` takes the oldest saved answers on main that are not in the book yet (`carry_in.py start`).
It is `ready` only when some wait and no carry-in pull request is open. It asks GitHub (`gh pr
list`) for open pull requests whose branch starts with `carry-in/`. Branches are not enough: a repo
that squash-merges and keeps merged branches would look busy for ever. When GitHub cannot be
asked, `start` fails, so two pull requests never carry the same answers.

`finish` runs `carry_in.py check` on the batch `start` wrote, even when the agent already ran it.
Then it runs the book's `build.py` and `check.py --changed-since origin/main`. A crash of either
fails the step; a blocking line opens the pull request as a draft, since the app's PR check would
refuse it. It writes the pull request's title and text, so no agent writes them.

Every fault writes `{"error": ...}` and exits 1, so the loop fails loudly instead of ending as DONE.
"""
import argparse
import json
import os
import re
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
OUT = ".loop"


class Fault(Exception):
    pass


def folders():
    s = settings.load()
    book, work = s.get("folders.book") or "prd", s.get("folders.work") or "prd-work"
    return book, os.path.join(work, "pm")


def repo_name():
    """owner/name of origin, from its URL (https or ssh)."""
    url = subprocess.run(["git", "config", "remote.origin.url"], capture_output=True, text=True).stdout.strip()
    m = re.search(r"github\.com[:/]([^/]+/[^/]+?)(?:\.git)?$", url)
    if not m:
        raise Fault("origin is not a GitHub repo: %r" % url)
    return m.group(1)


def open_carry_in_prs():
    """Open pull requests whose branch starts with carry-in/. Fails closed: no answer means a fault."""
    r = subprocess.run(["gh", "pr", "list", "-R", repo_name(), "--state", "open", "--limit", "200",
                        "--json", "number,headRefName"], capture_output=True, text=True)
    if r.returncode != 0:
        raise Fault("could not list open pull requests: %s" % (r.stderr.strip()[:300] or r.returncode))
    try:
        prs = json.loads(r.stdout)
    except ValueError:
        raise Fault("gh pr list did not answer JSON: %r" % r.stdout[:200])
    return ["#%s %s" % (p["number"], p["headRefName"]) for p in prs if p["headRefName"].startswith(BRANCH)]


def start(size):
    book, pm = folders()
    busy = open_carry_in_prs()
    if busy:
        return {"ready": False, "why": "a carry-in pull request is open: %s" % ", ".join(busy)}
    # the oldest `size` answers, or all of them when fewer wait; the rest wait for the next run
    batch = carry_in.start(book, pm, size=size) or carry_in.start(book, pm, size=size, all_=True)
    if not batch:
        return {"ready": False, "why": "no saved answer waits to be carried in"}
    # the brief's last line tells a session to run `carry_in.py check`; here `finish` runs it
    brief = "\n".join(ln for ln in carry_in.brief(book, pm, batch).splitlines() if not ln.startswith("When done, run:"))
    return {"ready": True, "waiting": len(batch), "brief": brief,
            "running": next_questions.read_state(pm)["running"]}


def finish():
    book, pm = folders()
    try:
        with open(os.path.join(OUT, "start.json")) as fh:
            started = json.load(fh)
    except (OSError, ValueError):
        raise Fault("no .loop/start.json: start did not run")
    state = next_questions.read_state(pm)
    if not state["running"]:
        # the agent ran `check` itself, or cleared the batch: put back the one `start` wrote
        state["running"] = started.get("running")
        next_questions.write_state(pm, state)
    if not state["running"]:
        raise Fault("start.json holds no batch")
    res = carry_in.check(book, pm)
    b = subprocess.run([sys.executable, os.path.join(BOOK_SCRIPTS, "build.py"), book], capture_output=True, text=True)
    if b.returncode != 0:
        raise Fault("build.py failed: %s" % b.stderr.strip()[-300:])
    c = subprocess.run([sys.executable, os.path.join(BOOK_SCRIPTS, "check.py"), book, "--changed-since", "origin/main"],
                       capture_output=True, text=True)
    blocking = [ln for ln in c.stdout.splitlines() if re.match(r"^\S+ block [1-9]", ln)]
    if c.returncode not in (0, 1) or (c.returncode == 1 and not blocking):
        raise Fault("check.py failed: %s" % (c.stderr.strip()[-300:] or c.returncode))
    carried, returned, new = res["carried"], res["returned"], res["new_questions"]
    lines = ["Carries saved PM answers into the book. Made by carry-in-loop.", "",
             "Carried in (%d):" % len(carried)] + ["- %s" % q for q in carried]
    lines += ["", "Sent back to the PM (%d):" % len(returned)]
    lines += ["- %s: %s" % (q, v["reason"]) for q, v in returned.items()]
    lines += ["", "New questions, shown on the dashboard after the merge (%d):" % len(new)] + ["- %s" % q for q in new]
    if blocking:
        lines += ["", "Draft: the book check blocks on the pages this changes, so the app's PR check would refuse it. "
                  "Fix these lines, then mark it ready (%d):" % len(blocking)] + ["- %s" % x[:200] for x in blocking]
    title = "Carry in %d PM answers" % len(carried)
    return {"ready_for_pr": bool(carried or returned or new), "draft": "true" if blocking else "false",
            "carried": len(carried), "returned": len(returned), "new_questions": len(new), "blocking": len(blocking),
            "title": ("Draft, book check blocks: " if blocking else "") + title, "body": "\n".join(lines)}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("step", choices=["start", "finish"])
    ap.add_argument("--size", type=int, default=5)
    a = ap.parse_args(argv)
    code = 0
    try:
        out = start(a.size) if a.step == "start" else finish()
    except (Fault, carry_in.Refused) as e:
        out, code = {"ready": False, "ready_for_pr": False, "error": str(e)}, 1
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, a.step + ".json"), "w") as fh:
        json.dump(out, fh, indent=1)
    print(json.dumps(out, indent=1))
    return code


if __name__ == "__main__":
    sys.exit(main())
