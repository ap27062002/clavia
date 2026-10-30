"""Score a book's journeys against known bugs, and against chance.

Run:  python3 score_journeys.py <book> <bugs.json> [--shuffles 30] [--seed 1]

Use it when a team has real bugs (a QA sheet, a bug tracker) and wants to know whether the journeys
in journeys.md would have run into them. It never changes the book.

bugs.json is a list of bugs. Each bug names, in order, the book actions that must happen for it to show:
  [{"id": "<bug id>", "sequence": ["<action id>", ...], "what": "<one line>", "status": "Fail"}]
A bug with an empty sequence is skipped and counted as "not in the book". A bug whose `status` is `Pass`
is not a bug and is left out. Bugs with the same sequence are counted once (a QA sheet often has one
failure in several rows); the ids that share it are listed.

A bug is caught when one journey runs all its actions:
- in order: the actions appear in the bug's order (other steps may sit between them);
- any order: the actions all appear in the journey.
One journey, because state carries forward inside a story (a campaign turned on in step 2 is still on in
step 20); two journeys are two separate runs.

In order is also counted inside 25 and inside 8 steps: the closer the steps, the surer the catch.

Two baselines, each scored the same way, averaged over --shuffles runs with a fixed --seed:
- shuffle: the same steps, shuffled and cut into journeys of the same lengths;
- walk: walks along the book's own feeds (X starts R, or R reads X's thing), cut to the same lengths,
  with no judgement. This is the fair one: a result means something only when it is well above the walk.

Bugs are grouped by size: 1 action, 2 actions, 3 or more actions (deep).
The last block lists each missed bug and why: an action no journey runs, its actions are split across
journeys, or they are in one journey in another order.
"""
import argparse
import json
import os
import random
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from parse import parse  # noqa: E402

GROUPS = [("1 action", lambda n: n == 1), ("2 actions", lambda n: n == 2), ("3 or more (deep)", lambda n: n >= 3)]
WINDOWS = [None, 25, 8]   # None: anywhere in the journey


def span(steps, seq):
    """Fewest steps from the first to the last action that hold seq in order, or None."""
    best = None
    for i, s in enumerate(steps):
        if s != seq[0]:
            continue
        k, j = 1, i + 1
        while k < len(seq) and j < len(steps):
            if steps[j] == seq[k]:
                k += 1
            j += 1
        if k == len(seq):
            best = j - i if best is None else min(best, j - i)
    return best


def in_order(steps, seq, window=None):
    if len(seq) == 1:
        return seq[0] in steps
    w = span(steps, seq)
    return w is not None and (window is None or w <= window)


def caught(journeys, seq, order, window=None):
    if order:
        return any(in_order(j, seq, window) for j in journeys)
    return any(set(seq) <= set(j) for j in journeys)


def count(journeys, bugs, order, window=None):
    return {name: sum(caught(journeys, b["sequence"], order, window) for b in bugs if test(len(b["sequence"])))
            for name, test in GROUPS}


def feeds(B):
    """{action: [actions it feeds]}: X feeds R when X starts R, or R reads X's thing."""
    acts = {a: x for a, x in B["actions"].items() if x.get("status") != "removed"}
    out = {a: [] for a in acts}
    for r, x in acts.items():
        for a, y in acts.items():
            if a != r and (a in x.get("started_by", []) or y.get("thing") in x.get("reads", [])):
                out[a].append(r)
    return {a: sorted(v) for a, v in out.items()}


def baselines(B, journeys, bugs, shuffles, seed):
    """{"shuffle": {...}, "walk": {...}}, each {order: {group: average count}} for order True and False."""
    rnd = random.Random(seed)
    lengths = [len(j) for j in journeys]
    steps = [s for j in journeys for s in j]
    nxt = feeds(B)
    starts = sorted(nxt)
    out = {k: {o: {name: 0.0 for name, _ in GROUPS} for o in (True, False)} for k in ("shuffle", "walk")}
    for _ in range(shuffles):
        rnd.shuffle(steps)
        cut, i = [], 0
        for n in lengths:
            cut.append(steps[i:i + n])
            i += n
        walks = []
        for n in lengths:
            w = [rnd.choice(starts)]
            while len(w) < n:
                options = nxt.get(w[-1]) or starts
                w.append(rnd.choice(options))
            walks.append(w)
        for name, js in (("shuffle", cut), ("walk", walks)):
            for o in (True, False):
                for g, c in count(js, bugs, o).items():
                    out[name][o][g] += c / shuffles
    return out


def why_missed(journeys, seq):
    used = {s for j in journeys for s in j}
    absent = [a for a in seq if a not in used]
    if absent:
        return f"no journey runs {', '.join(absent)}"
    if not caught(journeys, seq, order=False):
        return "its actions are split across journeys"
    return "in one journey, but not in this order"


def score(book, bugs, shuffles=30, seed=1):
    """{journeys, steps, totals, in_order, in_order_25, in_order_8, any_order, baselines, missed, not_in_book,
    passed, shared, unknown_ids}. Bugs are counted once per distinct sequence; Pass rows are left out."""
    B = parse(book)
    journeys = [[s["action"] for s in j["steps"]] for j in B["journeys"]]
    known = set(B["actions"])
    passed = [b["id"] for b in bugs if str(b.get("status", "")).lower() == "pass"]
    live = [b for b in bugs if str(b.get("status", "")).lower() != "pass"]
    unknown = sorted({a for b in live for a in b.get("sequence", []) if a not in known})
    usable, shared = [], {}
    for b in live:
        seq = b.get("sequence") or []
        if not seq or not all(a in known for a in seq):
            continue
        key = tuple(seq)
        if key in shared:
            shared[key].append(b["id"])
            continue
        shared[key] = [b["id"]]
        usable.append(b)
    return {
        "journeys": len(journeys), "steps": sum(map(len, journeys)),
        "totals": {name: sum(test(len(b["sequence"])) for b in usable) for name, test in GROUPS},
        "in_order": count(journeys, usable, True),
        "in_order_25": count(journeys, usable, True, 25),
        "in_order_8": count(journeys, usable, True, 8),
        "any_order": count(journeys, usable, False),
        "baselines": baselines(B, journeys, usable, shuffles, seed),
        "missed": [(b["id"], why_missed(journeys, b["sequence"])) for b in usable
                   if not caught(journeys, b["sequence"], True)],
        "not_in_book": [b["id"] for b in live if not b.get("sequence")],
        "passed": passed,
        "shared": {ids[0]: ids[1:] for ids in shared.values() if len(ids) > 1},
        "unknown_ids": unknown,
    }


def main(argv=None):
    ap = argparse.ArgumentParser(description="Score journeys.md against known bugs and against chance.")
    ap.add_argument("book")
    ap.add_argument("bugs")
    ap.add_argument("--shuffles", type=int, default=30)
    ap.add_argument("--seed", type=int, default=1)
    a = ap.parse_args(argv)
    with open(a.bugs) as f:
        bugs = json.load(f)
    r = score(os.path.abspath(a.book), bugs, a.shuffles, a.seed)
    print(f"journeys {r['journeys']}, steps {r['steps']}; each distinct failing bug counted once")
    w, sh = r["baselines"]["walk"], r["baselines"]["shuffle"]
    print(f"{'bugs':<18} {'count':>5} {'in order':>9} {'in 25':>6} {'in 8':>5} {'walk':>6} {'shuffle':>8} "
          f"{'any order':>10} {'walk':>6}")
    for name, _ in GROUPS:
        print(f"{name:<18} {r['totals'][name]:>5} {r['in_order'][name]:>9} {r['in_order_25'][name]:>6} "
              f"{r['in_order_8'][name]:>5} {w[True][name]:>6.1f} {sh[True][name]:>8.1f} "
              f"{r['any_order'][name]:>10} {w[False][name]:>6.1f}")
    if r["passed"]:
        print(f"left out, status Pass: {len(r['passed'])}: {', '.join(r['passed'])}")
    for first, others in r["shared"].items():
        print(f"counted once: {first} has the same sequence as {', '.join(others)}")
    if r["not_in_book"]:
        print(f"not in the book (empty sequence): {len(r['not_in_book'])}: {', '.join(r['not_in_book'])}")
    if r["unknown_ids"]:
        print(f"skipped, names an action the book does not have: {', '.join(r['unknown_ids'])}")
    print("missed (in order):")
    for bid, why in r["missed"]:
        print(f"  {bid}: {why}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
