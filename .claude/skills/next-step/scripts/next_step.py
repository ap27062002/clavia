#!/usr/bin/env python3
"""List the steps open to a person from health.json, or pick the step a command names; log each step that ran.

    python3 next_step.py pick --health <work>/doctor/<date>/health.json --log <work>/next-step/log.jsonl --run <run id> [--skip questions] [--groups engineering]
    python3 next_step.py pick --health ... --log ... --run ... --command "TB-12"
    python3 next_step.py log --log <work>/next-step/log.jsonl --run <run id> --step build --count 4 [--person]

`pick` prints JSON. `steps` is every step in STEPS whose number is not 0 and that is open to the
person's groups, in order; with no step left it is the one step `done`. A step that ran in this run
and left its number the same is stuck: it is left out and named. `waiting` says what waits on a
person or on the book.

`pick --command` picks by the command instead. A ticket key (`atlas.ticket_prefix`, like TB-12)
goes to the step for that ticket's status in the tracker read beside health.json. Other words get
`choices`: a new feature or something broken. Telling those apart is the agent's call, not a regex's.

`log` adds one line to the log. doctor-prd's make_health.py counts the lines a person took.
"""
import argparse
import datetime
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(SKILLS, "pm-loop", "scripts"))
import groups as _groups  # noqa: E402  (pm-loop's groups.py: the group names every app has)

PRODUCT, ENGINEERING = [(g,) for g in _groups.BUILT_IN]

NOT_CHECKED = "not checked"


def num(value):
    """An int count, or None for "not checked" and anything else."""
    return value if isinstance(value, int) and not isinstance(value, bool) else None


def status_count(h, key):
    """Tickets with this status key. 0 when the tracker read failed ("not checked")."""
    by_status = (h.get("sync") or {}).get("by_status")
    return num(by_status.get(key)) or 0 if isinstance(by_status, dict) else 0


def tracker_count(h):
    return 1 if (h.get("run") or {}).get("tracker_problem") else 0


def questions_count(h, groups=None):
    """Questions the session cards can show now. With the groups of the person running, only the
    ones those groups answer, so an engineer with no engineering question goes on to build. When
    pm-loop could not read them, the book's own count of open questions stands in."""
    pm = h.get("pm") or {}
    by_group = pm.get("ready_by_group")
    if groups and isinstance(by_group, dict):
        return sum(num(by_group.get(g)) or 0 for g in groups)
    ready = num(pm.get("ready_to_answer"))
    return ready if ready is not None else num(pm.get("questions_open")) or 0


def book_count(h):
    b = h.get("book") or {}
    if not num(b.get("things")):
        return 1
    block = num(b.get("check_block"))
    return 1 if block is None else block


def too_big_count(h):
    """Actions R39 lists as too big for one ticket (doctor-prd reads them from write-prd's levels.py)."""
    actions = (h.get("book") or {}).get("too_big_actions")
    return len(actions) if isinstance(actions, list) else 0


def gaps_count(h):
    gaps, unknown, sync = h.get("gaps") or {}, h.get("unknown") or {}, h.get("sync") or {}
    if not gaps.get("made_at"):
        return 1
    return (num(unknown.get("book_commits_since_scan")) or 0) + (num(sync.get("total")) or 0)


# One row per step, in the order they are tried. `needs_book` steps wait while the book step
# has work left: no slice starts before the book is ready (LINE.md, "Before the line").
# `for`: the groups the step is open to (pm-loop groups.py); None is anyone. Questions are open to
# every group because each question names its own group (`who:`), and questions_count counts only
# the person's. `status`: the ticket status the step works on, so a ticket key finds its step.
STEPS = [
    {"step": "tracker", "count": tracker_count, "person": True, "needs_book": False, "for": None,
     "skill": "atlas:login", "stage": "sign in to the tracker, or fix the atlas.* key the problem names",
     "why": "the tracker could not be read"},
    {"step": "questions", "count": questions_count, "person": True, "needs_book": False, "for": None,
     "skill": "pm-loop", "stage": "session",
     "why": "questions only a person can answer"},
    {"step": "verify", "count": lambda h: num((h.get("pm") or {}).get("answered_waiting")) or 0,
     "person": False, "needs_book": False, "for": None,
     "skill": "pm-loop", "stage": "carry-in-loop: file a 'Carry in PM answers' ticket on AI Factory's board, "
                                 "or run its two scripts and the carry card by hand (loop/carry-in-loop.md)",
     "why": "answered questions not verified yet: their answers are saved but not carried into the book"},
    {"step": "edge", "count": lambda h: len((h.get("pm") or {}).get("features_ready_for_edge") or []),
     "person": True, "needs_book": False, "for": None,
     "skill": "write-prd", "stage": "for each feature in pm.features_ready_for_edge, ask once; on yes, open_edge.py",
     "why": "features at depth small whose main questions are all answered: open their edge questions and tickets?"},
    {"step": "book", "count": book_count, "person": False, "needs_book": False, "for": None,
     "skill": "write-prd", "stage": "the start that fits the repo (its 'Pick your start' table)",
     "why": "the book is missing or its check has blocking lines"},
    {"step": "split", "count": too_big_count, "person": False, "needs_book": True, "for": None,
     "skill": "write-prd", "stage": "Way 3, one change note per action in book.too_big_actions: split it into "
                                    "one action per trigger, then a fresh reviewer",
     "why": "actions with more main rules than one ticket may reach (check R39): split, each trigger gets its own slice"},
    {"step": "proofs", "count": lambda h: len((h.get("proofs") or {}).get("features_to_write") or []),
     "person": False, "needs_book": True, "for": None,
     "skill": "write-proofs", "stage": "once per feature in proofs.features_to_write: its proof writer writes the rows, "
                                       "a fresh reviewer tries to break them, feature_proofs.py agrees them",
     "why": "features whose main questions are all answered and that have rules with no proof row"},
    {"step": "gaps", "count": gaps_count, "person": False, "needs_book": True, "for": None,
     "skill": "lead-loop", "stage": "--mode now",
     "why": "gaps not scanned since the book changed, or tickets out of step with the book"},
    {"step": "build", "count": lambda h: status_count(h, "dev-todo"), "person": False, "needs_book": True,
     "for": ENGINEERING, "status": "dev-todo",
     "skill": "dev-loop", "stage": "pick --module <name>, then build, test, review (batch mode)",
     "why": "tickets in Dev Todo"},
    {"step": "check", "count": lambda h: status_count(h, "in-qa"), "person": False, "needs_book": True,
     "for": ENGINEERING, "status": "in-qa",
     "skill": "dev-loop", "stage": "qa",
     "why": "tickets in In QA"},
]
STEP_NAMES = [s["step"] for s in STEPS]
# What runs when no step is left. Accepting Done work is the product group's; anyone else gets the page.
DONE = {"step": "done", "count": 0, "person": False, "needs_book": False, "for": PRODUCT, "status": "done",
        "skill": "pm-loop", "stage": "review-done, then doctor-prd's steps 6 to 9: jobs, page, check, publish",
        "why": "accept the work that reached Done, then show the app's health"}
PAGE_ONLY = {**DONE, "skill": "doctor-prd", "stage": "steps 6 to 9: jobs, page, check, publish",
             "why": "show the app's health"}

# Statuses where the ticket waits on a person, not on an agent.
WAITS_ON_PERSON = {"dev-review": "pull requests to review and merge",
                   "dev-blocked": "tickets blocked, each with its reason",
                   "awaiting-pm": "tickets in PM Todo wait on the PM"}

# What words in a command can mean. Which one they mean is the agent's call.
WORD_CHOICES = [
    {"choice": "feature", "means": "a new app or a new feature", "step": "book", "skill": "write-prd",
     "stage": "Way 3 (a feature) with these words, then pm-loop add-feature's gate; lead-loop's sync files its tickets"},
    {"choice": "bug", "means": "something that is broken", "step": "build", "skill": "dev-loop",
     "stage": "write it as a Dev Todo ticket through sync_atlas.py ticket; the build step picks it up"},
]


def read_log(path, run):
    """The log lines of one run, oldest first."""
    if not os.path.isfile(path):
        return []
    out = []
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            row = json.loads(line)
            if row.get("run") == run:
                out.append(row)
    return out


def is_stuck(step, count, lines):
    """The step ran in this run and its number did not move."""
    last = [l for l in lines if l.get("step") == step]
    return bool(last) and last[-1].get("count") == count


def waiting(h):
    out = []
    problem = (h.get("run") or {}).get("tracker_problem")
    if problem:
        out.append(f"ticket counts not checked: {problem}")
    out += [f"{status_count(h, key)} {what}" for key, what in WAITS_ON_PERSON.items() if status_count(h, key)]
    return out


def open_to(s, groups):
    """With no groups, every step is open, as before groups existed."""
    return not groups or s["for"] is None or bool(set(groups) & set(s["for"]))


def entry(s, count):
    return {k: s[k] for k in ("step", "why", "skill", "stage", "person")} | {"count": count}


def pick(h, lines=(), skip=(), groups=None):
    """Every step open to `groups` (pm-loop `groups.py`) whose number is not 0, in STEPS order."""
    steps, stuck, wait, book_left = [], [], waiting(h), False
    for s in STEPS:
        if not open_to(s, groups):
            continue
        count = questions_count(h, groups) if s["step"] == "questions" else s["count"](h)
        if s["step"] == "book":
            book_left = count > 0
        if count <= 0:
            continue
        if s["step"] in skip:
            wait.append(f"{count} {s['why']} (you said not now)")
        elif s["needs_book"] and book_left:
            wait.append(f"{count} {s['why']}, once the book is ready")
        elif is_stuck(s["step"], count, lines):
            stuck.append({"step": s["step"], "count": count})
        else:
            steps.append(entry(s, count))
    if book_left:
        wait.insert(0, "the book is not ready, so no slice starts")
    if not steps:
        steps = [entry(DONE if open_to(DONE, groups) else PAGE_ONLY, 0)]
    return {"steps": steps, "stuck": stuck, "waiting": wait}


def ticket_key_shape():
    """The app's ticket key shape: `atlas.ticket_prefix`, else any CAPS-NUMBER key (as improve-loop reads one)."""
    sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
    import settings
    prefix = settings.load().get("atlas.ticket_prefix")
    return re.compile(r"%s-\d+" % re.escape(prefix) if prefix else r"[A-Z]{2,10}-\d+", re.I)


def read_tickets(health_path):
    """(tickets, problem) from the tracker read beside health.json, with doctor-prd's reader and
    dev-loop's status reader: each ticket as (key, status key)."""
    def load(name, path):
        spec = importlib.util.spec_from_file_location(name, path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return mod
    count_sync = load("doctor_prd_count_sync", os.path.join(SKILLS, "doctor-prd", "scripts", "count_sync.py"))
    atlas = load("dev_loop_atlas_common", os.path.join(SKILLS, "dev-loop", "scripts", "atlas_common.py"))
    issues, _, problem = count_sync.read_tracker(os.path.join(os.path.dirname(os.path.abspath(health_path)), "tracker.json"))
    if issues is None:
        return None, problem
    return {i.get("key", "").upper(): atlas.ticket_status_key(i) for i in issues}, None


def route_ticket(h, key, tickets, problem=None):
    """The step for one ticket, from its status. `tickets`: key -> status key, or None when the read failed."""
    out, rows = {"command": key, "ticket": key}, {s["step"]: s for s in STEPS}
    if tickets is None:
        return out | entry(rows["tracker"], 1) | {"why": f"the tracker could not be read, so {key} has no status: {problem}"}
    status = tickets.get(key)
    if status is None:
        return out | {"step": None, "why": f"{key} is not in the tracker read beside health.json. Check the key; "
                                            "a ticket made after that read shows once doctor-prd runs again."}
    row = next((s for s in STEPS + [DONE] if s.get("status") == status), None)
    if row is None:
        if status.startswith("unknown:"):
            why = f"{key} has status '{status[8:]}', which atlas.statuses in product-book.json does not name"
        else:
            why = f"{key} is {status}: {WAITS_ON_PERSON.get(status, 'no step works on this status')}"
        return out | {"status": status, "step": None, "why": why}
    if row["needs_book"] and book_count(h):
        return out | {"status": status} | entry(rows["book"], book_count(h)) | {
            "why": f"{key} is {status}, but no slice starts before the book is ready"}
    return out | {"status": status} | entry(row, 1)


def route_command(h, command, health_path):
    command = command.strip()
    if ticket_key_shape().fullmatch(command):
        key = command.upper()
        tickets, problem = read_tickets(health_path)
        return route_ticket(h, key, tickets, problem)
    no_book = not num((h.get("book") or {}).get("things"))
    choices = [dict(c) for c in WORD_CHOICES]
    if no_book:
        choices[0]["stage"] = choices[0]["stage"].replace("Way 3 (a feature)", "Way 2 (no book yet)")
    return {"command": command, "choices": choices}


def add_line(path, run, step, count, person, at=None):
    row = {"run": run, "at": at or datetime.datetime.now().isoformat(timespec="seconds"),
           "step": step, "count": count, "person": person}
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "a", encoding="utf-8") as fh:
        fh.write(json.dumps(row) + "\n")
    return row


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("pick")
    p.add_argument("--health", required=True)
    p.add_argument("--log", required=True)
    p.add_argument("--run", required=True)
    p.add_argument("--skip", default="", help="step names, split by commas, that the person said 'not now' to")
    p.add_argument("--groups", default="", help="the groups of the person running, split by commas")
    p.add_argument("--command", default="", help="the words or ticket key after /next-step; picks by them, no list")
    lg = sub.add_parser("log")
    lg.add_argument("--log", required=True)
    lg.add_argument("--run", required=True)
    lg.add_argument("--step", required=True, choices=STEP_NAMES + ["start", "done"])
    lg.add_argument("--count", type=int, required=True)
    lg.add_argument("--person", action="store_true", help="the step needed the person")
    a = ap.parse_args(argv)
    if a.cmd == "pick":
        with open(a.health, encoding="utf-8") as fh:
            health = json.load(fh)
        skip = [s for s in a.skip.split(",") if s]
        unknown = [s for s in skip if s not in STEP_NAMES]
        if unknown:
            sys.exit(f"pick: no step named {', '.join(unknown)}; steps are {', '.join(STEP_NAMES)}")
        groups = [g.strip() for g in a.groups.split(",") if g.strip()] or None
        if a.command.strip():
            print(json.dumps(route_command(health, a.command, a.health), indent=1))
        else:
            print(json.dumps(pick(health, read_log(a.log, a.run), skip, groups), indent=1))
    else:
        print(json.dumps(add_line(a.log, a.run, a.step, a.count, a.person)))


if __name__ == "__main__":
    main()
