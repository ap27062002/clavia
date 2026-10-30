"""Journeys: the words the journey checks use, the J checks, and two commands for the journey writer.

Run:  python3 journeys.py list <book> [--inventory <inventory.json>]
      python3 journeys.py check <book> [--inventory <inventory.json>]

`list` prints each important reader with its build inputs, change inputs and next steps, and every
start pair (X starts R). It never picks steps: an agent writes journeys.md by hand (agents/journey-writer.md).
`check` prints the J lines, the same functions check.py runs. Exit code 1 when a J count is above 0.

This file is the one home of the words below. check.py imports them; it never copies them.
Every word is decided from front matter and the actors table only, never from the words of a rule or title.
- Actor kind: the `type` column of actors.md. `person`, `role` and `attacker` are people; any other type is not.
- Started by a non-person: in the "starts actions" cell of a non-person actor, or a `started_from`
  that starts with `timer.`, or (with an inventory) a `started_from` that is an inventory automation.
- Change: verb delete, archive, merge, move or restore; or started by a non-person; or it has `undoes`.
- Build: any other action.
- Input of R: an action X (not R) in R's `started_by`, or that writes a thing in R's `reads`: X's own thing,
  or the thing of a field in X's `writes_fields` (a field id is `<thing>.f.<field>`). An unsubscribe that
  belongs to the send record but sets a suppression field is an input of the next send.
- Reader: an action with 2 or more inputs. Important reader: a reader started by a non-person, or
  whose verb is delete, archive or merge.
- Next steps of R: the actions whose `started_by` holds R.
- Window: 8 steps in a row in one journey.
- Interruption of R: a build input of R, then a change input of R, then R, in that order inside one window.
  A reader with no build input, or no change input, cannot be interrupted: R36 lists it, and J3 skips it.
- Seen step: an action whose `verb` is `read`. It is where a person sees what the actions before it did,
  so J8 asks every read action to run in some journey, after one of its seen inputs when it has any.
  Seen inputs are its inputs plus every other action that writes its own thing (a page that shows a
  record must come after something that changed that record). Only J8 uses them: counting the own thing
  for every reader made almost every action a reader.
- Part of an action: the `part-<n>-<menu area>` folder its page sits in. Real chain bugs cross parts (a form
  fill in one part starts a campaign in another), so `list` marks inputs from another part, and J7 asks for a
  journey that runs an action from every part.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from parse import parse, ids_in  # noqa: E402

PEOPLE = {"person", "role", "attacker"}
CHANGE_VERBS = {"delete", "archive", "merge", "move", "restore"}
IMPORTANT_VERBS = {"delete", "archive", "merge"}
WINDOW = 8
J_CHECKS = [("J1", "every journey step names a defined action page that is not removed"),
            ("J2", "every journey step has a 'must be seen' cell and a 'wait' cell"),
            ("J3", "every important reader with a build input and a change input has an interruption in journeys.md "
                   "(a build input, then a change input, then the reader, inside 8 steps)"),
            ("J4", "every start pair (X in R's started_by) is run back to back in some journey: X, then R"),
            ("J5", "every undoes names a defined action page"),
            ("J6", "every reads entry is a defined thing"),
            ("J7", "at least one journey runs an action from every part of the book that has action pages "
                   "(the main flow, end to end)"),
            ("J8", "every read action runs in some journey, after one of its inputs when it has any "
                   "(a person sees what the steps before it did)"),
            ("J9", "every live action page runs in at least one journey (an action no story runs is never tested)")]
J_REPORTS = [("R35", "action pages with no reads key (J3 runs with what is there)"),
             ("R36", "important readers with no build input or no change input (they cannot be interrupted: "
                     "run the inputs they have, then the reader)"),
             ("R37", "the book has no journeys page yet (J1 to J4 and J7 to J9 check nothing until journeys.md exists)")]


def live_actions(B):
    return {a: x for a, x in B["actions"].items() if x.get("status") != "removed"}


def non_person_starts(B, inventory=None):
    """Action ids started by a non-person: a timer, a system, an outside service."""
    acts = live_actions(B)
    out = set()
    for r in B["actors"].values():
        if r.get("type", "").strip() not in PEOPLE:
            out |= {i for i in ids_in(r.get("starts actions", "")) if i in acts}
    autos = set()
    for au in (inventory or {}).get("automations", []):
        autos |= {au.get("id"), au.get("name")} - {None}
    for a, x in acts.items():
        if any(s.startswith("timer.") or s in autos for s in x["started_from"]):
            out.add(a)
    return out


def is_change(B, a, np):
    x = B["actions"][a]
    return x.get("verb") in CHANGE_VERBS or a in np or bool(x.get("undoes"))


def things_written(y):
    """The things an action writes: its own thing, and the thing of each field in its writes_fields."""
    out = {y.get("thing")}
    for f in y.get("writes_fields") or []:
        if ".f." in f:
            out.add(f.split(".f.")[0])
    return out


def inputs(B, r):
    """The actions R decides from: those that start it, and those that write a thing it reads."""
    acts = live_actions(B)
    x = acts[r]
    reads = set(x["reads"])
    return sorted(a for a, y in acts.items()
                  if a != r and (a in x["started_by"] or things_written(y) & reads))


def next_steps(B, r):
    return sorted(a for a, y in live_actions(B).items() if r in y["started_by"])


def start_pairs(B):
    acts = live_actions(B)
    return sorted((x, r) for r, y in acts.items() for x in y["started_by"] if x in acts)


def important_readers(B, inventory=None):
    """{reader: {"builds": [...], "changes": [...], "next": [...], "why": ...}} for every important reader."""
    np = non_person_starts(B, inventory)
    out = {}
    for r, x in sorted(live_actions(B).items()):
        ins = inputs(B, r)
        if len(ins) < 2:
            continue
        why = "started by a non-person" if r in np else (f"verb {x.get('verb')}" if x.get("verb") in IMPORTANT_VERBS else "")
        if not why:
            continue
        out[r] = {"builds": [a for a in ins if not is_change(B, a, np)],
                  "changes": [a for a in ins if is_change(B, a, np)],
                  "next": next_steps(B, r), "why": why}
    return out


def has_interruption(steps, r, builds, changes):
    """A build input of R, then a change input of R, then R, in that order inside one window."""
    acts = [s["action"] for s in steps]
    for k, a in enumerate(acts):
        if a != r:
            continue
        lo = max(0, k - WINDOW + 1)
        for j in range(lo + 1, k):
            if acts[j] in changes and any(acts[i] in builds for i in range(lo, j)):
                return True
    return False


# ---- the J checks. Each takes the parsed book (and the inventory) and returns failing items.

def j1(B, inventory=None):
    acts = live_actions(B)
    return [f"{j['id']} step {s['n']} names {s['action'] or 'no action'}, which is not a live action page"
            for j in B["journeys"] for s in j["steps"] if s["action"] not in acts]


def j2(B, inventory=None):
    bad = []
    for j in B["journeys"]:
        for s in j["steps"]:
            for c in ("must be seen", "wait"):
                if s[c] in ("", "-", "n/a"):
                    bad.append(f"{j['id']} step {s['n']} has no '{c}' cell")
    return bad


def j3(B, inventory=None):
    if not B["journeys_page"]:
        return []
    bad = []
    for r, d in important_readers(B, inventory).items():
        if d["builds"] and d["changes"] and not any(has_interruption(j["steps"], r, d["builds"], d["changes"]) for j in B["journeys"]):
            bad.append(f"{r} is never interrupted: no journey runs one of {', '.join(d['builds'])}, then one of "
                       f"{', '.join(d['changes'])}, then {r}, inside {WINDOW} steps")
    return bad


def j4(B, inventory=None):
    if not B["journeys_page"]:
        return []
    ran = {(a["action"], b["action"]) for j in B["journeys"] for a, b in zip(j["steps"], j["steps"][1:])}
    return [f"{r} is started by {x}, and no journey runs {x} then {r} back to back"
            for x, r in start_pairs(B) if (x, r) not in ran]


def j5(B, inventory=None):
    return [f"{a} undoes {x['undoes']}, which is not an action page" for a, x in sorted(B["actions"].items())
            if x.get("undoes") and x["undoes"] not in B["actions"]]


def j6(B, inventory=None):
    return [f"{a} reads {t}, which is not a thing" for a, x in sorted(B["actions"].items())
            for t in x["reads"] if t not in B["things"]]


def part_of(B, a):
    """The part folder an action page sits in, or '' for a page outside the parts."""
    top = B["actions"][a]["rel"].split("/")[0]
    return top if top.startswith("part-") else ""


def j7(B, inventory=None):
    if not B["journeys_page"]:
        return []
    parts = {part_of(B, a) for a in live_actions(B)} - {""}
    if len(parts) < 2:
        return []
    acts = live_actions(B)
    best, best_parts = None, set()
    for j in B["journeys"]:
        seen = {part_of(B, s["action"]) for s in j["steps"] if s["action"] in acts} - {""}
        if len(seen) > len(best_parts):
            best, best_parts = j["id"], seen
    missing = sorted(parts - best_parts)
    if not missing:
        return []
    return [f"no journey runs an action from every part; the widest ({best or 'none'}) has no action from "
            f"{', '.join(missing)}"]


def seen_inputs(B, r):
    """A read action's inputs, plus the other actions that write its own thing (not other read actions)."""
    acts = live_actions(B)
    own = acts[r].get("thing")
    return sorted(set(inputs(B, r)) | {a for a, y in acts.items()
                                         if a != r and y.get("thing") == own and y.get("verb") != "read"})


def j8(B, inventory=None):
    if not B["journeys_page"]:
        return []
    bad = []
    for r, x in sorted(live_actions(B).items()):
        if x.get("verb") != "read":
            continue
        ins = set(seen_inputs(B, r))
        runs = [[st["action"] for st in j["steps"]] for j in B["journeys"]]
        if not any(r in steps for steps in runs):
            bad.append(f"{r} is a read action that no journey runs")
        elif ins and not any(a in ins for steps in runs for i, a in enumerate(steps) if r in steps[i + 1:]):
            bad.append(f"{r} never runs after one of its inputs ({', '.join(sorted(ins))})")
    return bad


def j9(B, inventory=None):
    if not B["journeys_page"]:
        return []
    used = {st["action"] for j in B["journeys"] for st in j["steps"]}
    return [f"{a} runs in no journey" for a in sorted(live_actions(B)) if a not in used]


def r35(B, inventory=None):
    return sorted(a for a, x in live_actions(B).items() if not x.get("has_reads"))


def r36(B, inventory=None):
    return [f"{r} has no {'build' if not d['builds'] else 'change'} input: "
            f"{', '.join(d['builds'] + d['changes'])}"
            for r, d in important_readers(B, inventory).items() if not d["builds"] or not d["changes"]]


def r37(B, inventory=None):
    return [] if B["journeys_page"] else ["journeys.md: the book has no journeys page yet"]


CHECKS = {"J1": j1, "J2": j2, "J3": j3, "J4": j4, "J5": j5, "J6": j6, "J7": j7, "J8": j8, "J9": j9, "R35": r35, "R36": r36, "R37": r37}


def run(B, inventory=None):
    """{check id: {name, blocking, items}}, in the shape check.py prints."""
    out = {}
    for cid, name in J_CHECKS + J_REPORTS:
        out[cid] = {"name": name, "blocking": cid.startswith("J"), "items": CHECKS[cid](B, inventory)}
    return out


def show_list(B, inventory=None):
    readers = important_readers(B, inventory)
    print(f"important readers: {len(readers)}")
    def named(r, xs):
        # an input from another part is marked: chain bugs that cross parts are the ones journeys miss
        return ", ".join(x if part_of(B, x) == part_of(B, r) else f"{x} (from {part_of(B, x) or 'outside the parts'})"
                         for x in xs)

    for r, d in readers.items():
        print(f"{r} ({d['why']})")
        print(f"  builds: {named(r, d['builds']) or 'none: run a change, then the reader'}")
        print(f"  changes: {named(r, d['changes']) or 'none: run a build, then the reader'}")
        print(f"  next steps: {', '.join(d['next']) or 'none'}")
    pairs = start_pairs(B)
    print(f"start pairs: {len(pairs)}")
    for x, r in pairs:
        print(f"  {x} starts {r}")


def main(argv=None):
    ap = argparse.ArgumentParser(description="List what journeys must cover, or check journeys.md.")
    ap.add_argument("command", choices=["list", "check"])
    ap.add_argument("book", help="the book folder")
    ap.add_argument("--inventory", help="inventory.json made by a code reader")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    inv = None
    if a.inventory:
        with open(a.inventory) as f:
            inv = json.load(f)
    B = parse(os.path.abspath(a.book))
    if a.command == "list":
        show_list(B, inv)
        return 0
    res = run(B, inv)
    for cid, r in res.items():
        ids = " ".join(str(i).split()[0] for i in r["items"][:5])
        print(f"{cid} {'block' if r['blocking'] else 'report'} {len(r['items'])} {ids}".rstrip())
        for it in r["items"]:
            print(f"    {it}")
    return 1 if any(r["blocking"] and r["items"] for r in res.values()) else 0


if __name__ == "__main__":
    sys.exit(main())
