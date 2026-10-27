#!/usr/bin/env python3
"""Round-trip a rule: render it to English, regenerate it, compare the filter SETS.

Take a real stored rule, have the agent say it in English, have it build a rule from
that English, and compare. The comparison is a set comparison, because order, index
numbers and value order are not part of the rule's meaning — and because comparing the
prose of the two renderings would compare nothing at all.

    python3 roundtrip.py before.json after.json
    python3 roundtrip.py --self-test

Each file is a filter set: {"match":"ALL","filters":[{"field":"shop","operator":"is",
"values":["north"]}, ...]} — or the bare list of filters. `index` is ignored. A filter
written twice counts once: a rule is a set.

Exit 0 when the sets are equal, 1 when they differ (it prints what was added and
dropped), 2 on a file it cannot read.
"""
import argparse
import json
import sys


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def filters_of(doc):
    if isinstance(doc, list):
        return doc, None
    return doc.get("filters") or [], doc.get("match")


def key(f):
    """One filter as a comparable value. index and key order are dropped; values are a set."""
    extra = {k: v for k, v in f.items() if k not in ("field", "operator", "values", "index")}
    return (str(f.get("field") or ""), str(f.get("operator") or ""),
            tuple(sorted(str(v) for v in (f.get("values") or []))),
            json.dumps(extra, sort_keys=True))


def say(k):
    field, op, values, extra = k
    s = f"{field} {op} {list(values)}"
    return s + (f" {extra}" if extra not in ("{}", "") else "")


def compare(before, after):
    bf, bmatch = filters_of(before)
    af, amatch = filters_of(after)
    b, a = {key(f) for f in bf}, {key(f) for f in af}
    problems = []
    if bmatch != amatch:
        problems.append(f"match changed: {bmatch} -> {amatch}")
    for k in sorted(a - b):
        problems.append(f"added: {say(k)}")
    for k in sorted(b - a):
        problems.append(f"dropped: {say(k)}")
    return problems


def self_test():
    f = lambda i, field, op, vals, **x: dict(index=i, field=field, operator=op, values=vals, **x)  # noqa: E731
    base = {"match": "ALL", "filters": [f(1, "shop", "is", ["north"]), f(2, "stock", "greater than", ["0"])]}
    cases = [
        ("the same filters in another order are equal",
         {"match": "ALL", "filters": [f(1, "stock", "greater than", ["0"]), f(2, "shop", "is", ["north"])]}, False),
        ("different index numbers are equal",
         {"match": "ALL", "filters": [f(7, "shop", "is", ["north"]), f(9, "stock", "greater than", ["0"])]}, False),
        ("value order does not matter",
         {"match": "ALL", "filters": [f(1, "shop", "is", ["north"]), f(2, "stock", "greater than", ["0"])]}, False),
        ("a dropped filter differs",
         {"match": "ALL", "filters": [f(1, "shop", "is", ["north"])]}, True),
        ("an added filter differs",
         {"match": "ALL", "filters": base["filters"] + [f(3, "colour", "is", ["blue"])]}, True),
        ("a changed operator differs",
         {"match": "ALL", "filters": [f(1, "shop", "is", ["north"]), f(2, "stock", "at least", ["0"])]}, True),
        ("a changed value differs",
         {"match": "ALL", "filters": [f(1, "shop", "is", ["south"]), f(2, "stock", "greater than", ["0"])]}, True),
        ("a changed match differs",
         {"match": "ANY", "filters": base["filters"]}, True),
        ("a repeated filter is still the same set",
         {"match": "ALL", "filters": base["filters"] + [f(3, "shop", "is", ["north"])]}, False),
        ("a dropped time window differs",
         {"match": "ALL", "filters": [f(1, "shop", "is", ["north"]),
                                      f(2, "stock", "greater than", ["0"], window={"days": 30})]}, True),
    ]
    bad = 0
    for label, after, must_differ in cases:
        got = bool(compare(base, after))
        if got != must_differ:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — expected {'differ' if must_differ else 'equal'}")
        else:
            print(f"ok: {label}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="*")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if len(a.files) != 2:
        ap.error("two files: before.json after.json, or --self-test")
    try:
        before, after = load(a.files[0]), load(a.files[1])
    except (OSError, ValueError) as e:
        print(f"cannot read: {e}")
        return 2
    problems = compare(before, after)
    for p in problems:
        print("FAIL:", p)
    print("RESULT: PASS (the filter sets are equal)" if not problems
          else f"RESULT: FAIL ({len(problems)} difference(s))")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
