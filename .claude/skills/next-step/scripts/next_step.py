#!/usr/bin/env python3
"""Pick the app's next step from health.json, and log each step that ran.

    python3 next_step.py pick --health <work>/doctor/<date>/health.json --log <work>/next-step/log.jsonl --run <run id> [--skip questions] [--groups engineering]
    python3 next_step.py log --log <work>/next-step/log.jsonl --run <run id> --step build --count 4 [--person]

`pick` walks STEPS from the top and prints the first step whose number is not 0, as JSON. A step
that ran in this run and left its number the same is stuck: it is skipped and named. With no
step left it prints step `done`, and what still waits on a person.

`log` adds one line to the log. doctor-prd's make_health.py counts the lines a person took.
"""
import argparse
import datetime
import json
import os
import sys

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


def gaps_count(h):
    gaps, unknown, sync = h.get("gaps") or {}, h.get("unknown") or {}, h.get("sync") or {}
    if not gaps.get("made_at"):
        return 1
    return (num(unknown.get("book_commits_since_scan")) or 0) + (num(sync.get("total")) or 0)


# One row per step, in the order they are tried. `needs_book` steps wait while the book step
# has work left: no slice starts before the book is ready (LINE.md, "Before the line").
STEPS = [
    {"step": "tracker", "count": tracker_count, "person": True, "needs_book": False,
     "skill": "atlas:login", "stage": "sign in to the tracker, or fix the atlas.* key the problem names",
     "why": "the tracker could not be read"},
    {"step": "questions", "count": questions_count, "person": True, "needs_book": False,
     "skill": "pm-loop", "stage": "session",
     "why": "questions only a person can answer"},
    {"step": "edge", "count": lambda h: len((h.get("pm") or {}).get("features_ready_for_edge") or []),
     "person": True, "needs_book": False,
     "skill": "write-prd", "stage": "for each feature in pm.features_ready_for_edge, ask once; on yes, open_edge.py",
     "why": "features whose main part is built and has no open main question: open their edge questions and tickets?"},
    {"step": "book", "count": book_count, "person": False, "needs_book": False,
     "skill": "write-prd", "stage": "the start that fits the repo (its 'Pick your start' table)",
     "why": "the book is missing or its check has blocking lines"},
    {"step": "gaps", "count": gaps_count, "person": False, "needs_book": True,
     "skill": "lead-loop", "stage": "--mode now",
     "why": "gaps not scanned since the book changed, or tickets out of step with the book"},
    {"step": "design", "count": lambda h: status_count(h, "design-todo"), "person": False, "needs_book": True,
     "skill": "design-loop", "stage": "start, spec, review for each Design Todo ticket",
     "why": "tickets in Design Todo"},
    {"step": "build", "count": lambda h: status_count(h, "dev-todo"), "person": False, "needs_book": True,
     "skill": "dev-loop", "stage": "pick --module <name>, then build, test, review (batch mode)",
     "why": "tickets in Dev Todo"},
    {"step": "check", "count": lambda h: status_count(h, "in-qa"), "person": False, "needs_book": True,
     "skill": "dev-loop", "stage": "qa",
     "why": "tickets in In QA"},
]
STEP_NAMES = [s["step"] for s in STEPS]

# Statuses where the ticket waits on a person, not on an agent.
WAITS_ON_PERSON = {"dev-review": "pull requests to review and merge",
                   "dev-blocked": "tickets blocked, each with its reason",
                   "design-review": "designs a designer must look at"}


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


def waiting(h, skipped=()):
    out = []
    problem = (h.get("run") or {}).get("tracker_problem")
    if problem:
        out.append(f"ticket counts not checked: {problem}")
    out += [f"{status_count(h, key)} {what}" for key, what in WAITS_ON_PERSON.items() if status_count(h, key)]
    awaiting = status_count(h, "awaiting-pm")
    if awaiting:
        out.append(f"{awaiting} tickets wait on a product answer")
    for s in skipped:
        out.append(f"{s['count']} {s['why']} (you said not now)")
    return out


def pick(h, lines=(), skip=(), groups=None):
    """`groups`: the groups of the person running (pm-loop `groups.py`); the questions step counts theirs only."""
    stuck, skipped, book_left = [], [], False
    for s in STEPS:
        count = questions_count(h, groups) if s["step"] == "questions" else s["count"](h)
        if s["step"] == "book":
            book_left = count > 0
        if count <= 0:
            continue
        if s["step"] in skip:
            skipped.append({"count": count, "why": s["why"]})
            continue
        if s["needs_book"] and book_left:
            continue
        if is_stuck(s["step"], count, lines):
            stuck.append({"step": s["step"], "count": count})
            continue
        return {"step": s["step"], "count": count, "why": s["why"], "skill": s["skill"],
                "stage": s["stage"], "person": s["person"], "stuck": stuck}
    done = {"step": "done", "count": 0, "skill": "pm-loop", "stage": "review-done, then doctor-prd's page",
            "person": False, "stuck": stuck, "waiting": waiting(h, skipped)}
    if book_left:
        done["waiting"].insert(0, "the book is not ready, so no slice starts")
    return done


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
        print(json.dumps(pick(health, read_log(a.log, a.run), skip, groups), indent=1))
    else:
        print(json.dumps(add_line(a.log, a.run, a.step, a.count, a.person)))


if __name__ == "__main__":
    main()
