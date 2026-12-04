#!/usr/bin/env python3
"""The two script steps of carry-in-loop, the AI Factory loop that carries saved PM answers into the book.

    python3 carry_in_loop.py ticket --pr <link>                 the ticket's title and text, as JSON
    python3 carry_in_loop.py start [--ticket <file>] [--size 15]  -> .loop/start.json
    python3 carry_in_loop.py finish                             -> .loop/finish.json

`ticket` runs in pm-loop's `paste`, on the answers branch. Its text names carry-in-loop, so the
router picks this loop, and lists every question and answer to carry in.

Run from the app repo's root, on main's tip. The book and work folders come from product-book.json.

`start` takes the saved answers on main that are not in the book yet (`carry_in.py start`): the
ones the ticket lists, or with no ticket the oldest. It fails while a listed answer is not on main
(its answers pull request is not merged) or a carry-in pull request is open, so the router runs the
ticket again later. It asks GitHub (`gh pr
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
LIST_HEAD = "Questions to carry in"
MAX = 15  # answers one run carries: about 3.5 minutes each, inside the carry step's 60 minutes


class Fault(Exception):
    pass


def folders():
    s = settings.load()
    book, work = s.get("folders.book") or "prd", s.get("folders.work") or "prd-work"
    return book, os.path.join(work, "pm")


def repo_name():
    """owner/name of the app repo: `app.repo` in product-book.json, else read from `app.repo_file_url`.
    Never from origin's address: in AI Factory's sandbox origin is a local gateway, not github.com."""
    s = settings.load()
    name = s.get("app.repo")
    if not name:
        m = re.search(r"github\.com/([^/]+/[^/]+)", s.get("app.repo_file_url") or "")
        name = m.group(1) if m else None
    if not name or not re.fullmatch(r"[\w.-]+/[\w.-]+", name):
        raise Fault("set app.repo (owner/name, like unify-apps/taskboard) in product-book.json")
    return name


def loop_name():
    """The loop's name on AI Factory, which the ticket must say in full: the router matches names whole."""
    return "%s-carry-in-loop" % (settings.load().get("app.slug") or "app")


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


def ticket_ids(path):
    """The question ids a carry-in ticket lists, from the file of text the router passes in; [] for no ticket."""
    if not path or not os.path.isfile(path):
        return []
    with open(path, encoding="utf-8") as fh:
        return ticket_ids_from(fh.read())


def ticket_ids_from(text):
    """The question ids under the ticket's "Questions to carry in" line."""
    part = text.split(LIST_HEAD, 1)[1] if LIST_HEAD in text else ""
    return sorted(set(re.findall(r"^\s*[-*]\s*`?(q\.[\w.-]+)", part, re.M)))


def start(size, ticket=None):
    book, pm = folders()
    busy = open_carry_in_prs()
    if busy:
        # a fault, not "nothing to do": the router puts the ticket back in its queue and runs it again later
        raise Fault("a carry-in pull request is open: %s. Merge it first" % ", ".join(busy))
    only = ticket_ids(ticket) or None
    if only:
        items, _ = next_questions.all_items(book, pm)
        unsaved = sorted(i["id"] for i in items if i["id"] in only and not i["row"])
        if unsaved:
            raise Fault("the answers for %s are not on main yet. Merge the answers pull request first"
                        % ", ".join(unsaved))
    # the oldest `size` answers, or all of them when fewer wait; the rest wait for the next run
    batch = (carry_in.start(book, pm, size=size, only=only) or
             carry_in.start(book, pm, size=size, all_=True, only=only))
    if not batch:
        return {"ready": False, "why": why_nothing(book, pm, only)}
    # the brief's last line tells a session to run `carry_in.py check`; here `finish` runs it
    brief = "\n".join(ln for ln in carry_in.brief(book, pm, batch).splitlines() if not ln.startswith("When done, run:"))
    return {"ready": True, "waiting": len(batch), "brief": brief,
            "running": next_questions.read_state(pm)["running"]}


def person(by):
    """The name alone, without a note a row may carry: "Ana Diaz (Atlas TB-9 reply, ...)" is "Ana Diaz"."""
    return (by or "").split(" (")[0].split(",")[0].strip() or "unknown"


def why_nothing(book, pm, only):
    """Why a run has no answer to carry in: each listed question is verified, or was sent back to the PM."""
    if not only:
        return "no saved answer waits to be carried in"
    state = next_questions.read_state(pm)
    items, _ = next_questions.all_items(book, pm)
    back = sorted(i["id"] for i in items if i["id"] in only and next_questions.is_returned(i, state))
    done = sorted(set(only) - {i["id"] for i in items})
    parts = []
    if back:
        parts.append("sent back to the PM, waiting for a new answer on the dashboard: " + ", ".join(back))
    if done:
        parts.append("verified already: " + ", ".join(done))
    return "; ".join(parts) or "no listed answer waits to be carried in"


def ticket_text(pr):
    """The title and text of the ticket that starts carry-in-loop for the answers saved on this branch."""
    book, pm = folders()
    items, _ = next_questions.all_items(book, pm)
    state = next_questions.read_state(pm)
    # an answer sent back to the PM waits for their next answer, so it is not on the ticket
    rows = sorted((i for i in items if i["row"] and not next_questions.is_returned(i, state)),
                  key=lambda i: (i["row"]["date"], i["id"]))
    if not rows:
        raise Fault("no saved answer waits to be carried in on this branch")
    who = sorted({person(i["row"]["by"]) for i in rows})
    lines = ["Run this ticket with %s." % loop_name(), "",
             "%s carries the saved PM answers below into the book, checks them, and opens one pull "
             "request. Each question then goes from answered to verified." % loop_name(),
             "The answers are saved by this pull request: %s. Merge it before this ticket runs." % pr, "",
             LIST_HEAD + " (%d)" % len(rows)]
    lines += ['- %s: "%s" (%s, %s)' % (i["id"], i["row"]["answer"], person(i["row"]["by"]), i["row"]["date"]) for i in rows]
    return {"title": "Carry in PM answers from %s, %s" % (", ".join(who), rows[-1]["row"]["date"]),
            "text": "\n".join(lines), "count": len(rows)}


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
    ap.add_argument("step", choices=["start", "finish", "ticket"])
    ap.add_argument("--size", type=int, default=MAX)
    ap.add_argument("--ticket", help="start: the file holding the ticket text the router passed in")
    ap.add_argument("--pr", help="ticket: the answers pull request's link")
    a = ap.parse_args(argv)
    code = 0
    try:
        if a.step == "ticket":
            out = ticket_text(a.pr or "")
            print(json.dumps(out, indent=1))
            return 0
        out = start(a.size, a.ticket) if a.step == "start" else finish()
    except (Fault, carry_in.Refused) as e:
        out, code = {"ready": False, "ready_for_pr": False, "error": str(e)}, 1
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, a.step + ".json"), "w") as fh:
        json.dump(out, fh, indent=1)
    print(json.dumps(out, indent=1))
    return code


if __name__ == "__main__":
    sys.exit(main())
