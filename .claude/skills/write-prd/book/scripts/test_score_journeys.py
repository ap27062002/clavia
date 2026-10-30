"""Proves score_journeys.py counts bugs right on the sample book.

The sample book has 2 journeys:
  1: project.create, task.create, task.remind, label.delete, task.create, project.archive, task.remind, task.create
  2: project.create, task.create, task.complete, task.remind
The planted bugs below each test one rule: in order, any order only, split across journeys, a single
action, an empty sequence, an action the book does not have, a Pass row (left out), and a repeated
sequence (counted once). In-order catches are also counted inside 25 and 8 steps. Both baselines (shuffle
and walk) must be the same on two runs with one seed, and never above what a journey set could hold.

Run: python3 test_score_journeys.py      Exit code 1 when anything is wrong.
"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import score_journeys as S  # noqa: E402

BOOK = os.path.join(HERE, "fixtures", "sample-book")
BUGS = [
    {"id": "b.in-order", "sequence": ["task.create", "project.archive", "task.remind"]},
    {"id": "b.any-order-only", "sequence": ["task.complete", "task.create", "task.remind"]},
    {"id": "b.split", "sequence": ["label.delete", "task.complete"]},
    {"id": "b.single", "sequence": ["label.delete"]},
    {"id": "b.not-in-book", "sequence": []},
    {"id": "b.unknown", "sequence": ["task.create", "label.restore", "task.remind"]},
    {"id": "b.passed", "status": "Pass", "sequence": ["project.create", "task.complete", "task.remind"]},
    {"id": "b.repeat", "status": "Fail", "sequence": ["task.create", "project.archive", "task.remind"]},
    {"id": "b.far", "sequence": ["project.create", "task.remind", "task.create"]},
]


def main():
    errs = []
    r = S.score(BOOK, BUGS)
    want = {
        "totals": {"1 action": 1, "2 actions": 1, "3 or more (deep)": 3},
        "in_order": {"1 action": 1, "2 actions": 0, "3 or more (deep)": 2},
        "in_order_8": {"1 action": 1, "2 actions": 0, "3 or more (deep)": 2},
        "any_order": {"1 action": 1, "2 actions": 0, "3 or more (deep)": 3},
    }
    for key, value in want.items():
        if r[key] != value:
            errs.append(f"{key}: got {r[key]}, want {value}")
    missed = dict(r["missed"])
    if missed.get("b.any-order-only") != "in one journey, but not in this order":
        errs.append(f"b.any-order-only reason: {missed.get('b.any-order-only')}")
    if missed.get("b.split") != "its actions are split across journeys":
        errs.append(f"b.split reason: {missed.get('b.split')}")
    if set(missed) != {"b.any-order-only", "b.split"}:
        errs.append(f"missed list: {sorted(missed)}")
    if r["not_in_book"] != ["b.not-in-book"]:
        errs.append(f"not_in_book: {r['not_in_book']}")
    if r["passed"] != ["b.passed"]:
        errs.append(f"passed: {r['passed']}")
    if r["shared"] != {"b.in-order": ["b.repeat"]}:
        errs.append(f"shared: {r['shared']}")
    if r["unknown_ids"] != ["label.restore"]:
        errs.append(f"unknown_ids: {r['unknown_ids']}")
    if S.score(BOOK, BUGS)["baselines"] != r["baselines"]:
        errs.append("a baseline differs between two runs with the same seed")
    for base in ("shuffle", "walk"):
        for order in (True, False):
            for name, total in r["totals"].items():
                v = r["baselines"][base][order][name]
                if not 0 <= v <= total:
                    errs.append(f"{base} {name} (order {order}) is {v}, outside 0..{total}")
    # b.far: project.create, task.remind, task.create sit in order inside journey 1 (steps 1, 3, 5)
    if S.span(["project.create", "x", "task.remind", "y", "task.create"], ["project.create", "task.remind", "task.create"]) != 5:
        errs.append("span of an in-order match is wrong")
    if S.in_order(["a"] + ["x"] * 30 + ["b", "c"], ["a", "b", "c"], 25):
        errs.append("a match 33 steps long counted inside 25 steps")
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump(BUGS, f)
    p = subprocess.run([sys.executable, os.path.join(HERE, "score_journeys.py"), BOOK, f.name],
                       capture_output=True, text=True)
    os.unlink(f.name)
    if p.returncode != 0 or "3 or more (deep)" not in p.stdout or "b.split: its actions are split" not in p.stdout:
        errs.append(f"command line run failed or printed the wrong lines:\n{p.stdout}{p.stderr}")
    if errs:
        print("FAILED")
        for e in errs:
            print(" -", e)
        return 1
    print("ok: score_journeys.py counts in-order, any-order, split and missing bugs, and the baselines are steady")
    return 0


if __name__ == "__main__":
    sys.exit(main())
