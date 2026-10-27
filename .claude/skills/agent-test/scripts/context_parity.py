#!/usr/bin/env python3
"""C15. Compare the context the real caller builds with the context the suite tests with.

    python3 context_parity.py --spec <context-parity.json>
    python3 context_parity.py --self-test

The general fault this exists for, in words that name no product:

    An agent is almost never asked a question on its own. Something calls it -- a panel,
    a page, a service, a scheduled job -- and that caller puts a bag of runtime context
    on the conversation before the question runs: who is asking, which tenant, which
    record is open, which mode the screen is in. The model reads that bag, and the tools
    read it too.

    A suite writes that bag by hand. So the suite tests the context its AUTHOR believed
    the caller sends, and the only thing that proves is that the agent behaves well on
    the author's belief. When the caller sends LESS than the author believed, every case
    passes and the product is broken: the agent is answering on facts it will never be
    given.

    Nothing catches it. The trace is consistent, the arguments are well formed, the
    answers are right, and the suite is green -- because the harness and the defect agree
    with each other. It takes a person opening the product and typing a sentence.

So the rule this check enforces is one sentence: **the suite may not write a context; it
may only use one the caller produced.** The caller's own construction is captured once,
per entry point, by running or reading the caller -- never by retyping it -- and every
case names the capture it used. A case with a hand-written bag is a fault even when its
keys happen to be right today, because the next key the caller stops sending will not be
noticed either.

The check runs in two directions, and both matter:

  1. **Caller to suite.** Every key the caller builds for an entry point is exercised by
     at least one case. A key the caller sends and no case ever carries is an untested
     input -- the direction that hides a context the agent silently ignores.
  2. **Suite to caller.** Every key a case carries is one the caller really builds for
     that entry point. A key only the suite sends is a fiction: the agent is being taught
     on a fact it will never receive, which is the direction that caused this check to
     exist.

What is also asserted:

  3. every capture says HOW it was captured (`captured_by`) and WHEN (`captured_at`) --
     a capture with no provenance is a hand-written bag with a better name;
  4. every capture names the entry point it belongs to, and every case names one capture
     that exists;
  5. a key whose VALUE differs between the capture and the case is fine (ids differ per
     tenant and per run), but a key whose presence differs is not;
  6. an entry point the caller has and no case covers at all is a fault, so adding a new
     screen or trigger to the caller cannot quietly go untested.

What is PARKED, never failed: a capture the spec marks `partial`, with a reason -- an
entry point that could not be driven in this run. A partial capture is evidence the
capture was incomplete, not evidence the caller changed, and failing it would teach a
team to ignore its own suite. Parked entry points are named and the check reads not-run.

A deliberate difference is declared, never left implicit: `allowed_extra_keys` on a case,
each with a reason, is how a suite legitimately carries a key the caller does not build
(a future key being tried out). The same written-exception rule C1 uses for an undeclared
tool and C10 uses for an excluded value.

No model call is needed: both sides are already captured, so this runs with no turn.

Exit 0 when the two sides agree, 1 on a disagreement, 2 on a spec that cannot be read or
that holds no capture at all, 3 when nothing failed and something is parked.
"""
import argparse
import json
import sys

PARK = "partial"


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def keys_of(bag):
    """The key SET of a context bag. Values are ignored on purpose: an id differs per
    tenant and per run, and a check that compared values would fail every honest run."""
    return set(bag or {})


def compare(spec):
    """Return (problems, parked). Each problem is one sentence naming what disagreed."""
    problems, parked = [], []

    captures = spec.get("captures")
    if not isinstance(captures, list) or not captures:
        return (["the spec holds no captures, so nothing was read from the caller"], parked)
    cases = spec.get("cases")
    if not isinstance(cases, list) or not cases:
        return (["the spec holds no cases, so nothing was tested"], parked)

    by_entry = {}
    for i, cap in enumerate(captures):
        entry = cap.get("entry_point")
        if not entry:
            problems.append(f"capture {i} names no entry_point, so no case can refer to it")
            continue
        if entry in by_entry:
            problems.append(f"entry point {entry!r} is captured twice, so a case cannot say which it used")
            continue
        if not cap.get("captured_by"):
            problems.append(f"capture {entry!r} does not say how it was captured; a bag with no provenance is a hand-written bag")
        if not cap.get("captured_at"):
            problems.append(f"capture {entry!r} does not say when it was captured, so staleness cannot be judged")
        if not isinstance(cap.get("context"), dict):
            problems.append(f"capture {entry!r} carries no context object")
            continue
        by_entry[entry] = cap
        if cap.get("state") == PARK:
            parked.append(f"{entry}: {cap.get('reason') or 'marked partial with no reason'}")

    covered = set()
    for case in cases:
        cid = case.get("id") or "<unnamed case>"
        entry = case.get("entry_point")
        if entry not in by_entry:
            problems.append(f"case {cid} names entry point {entry!r}, which no capture holds")
            continue
        cap = by_entry[entry]
        covered.add(entry)

        if case.get("context_written_by_hand") is True:
            problems.append(f"case {cid} writes its own context; a suite may only use one the caller produced")
            continue
        if cap.get("state") == PARK:
            # Nothing to compare against: the capture itself is incomplete.
            continue

        want = keys_of(cap["context"])
        got = keys_of(case.get("context"))
        allowed = set((case.get("allowed_extra_keys") or {}))
        for k in sorted(want - got):
            problems.append(f"case {cid}: the caller builds {k!r} at {entry} and the case does not carry it")
        for k in sorted(got - want - allowed):
            problems.append(f"case {cid}: the case carries {k!r} and the caller never builds it at {entry}")
        for k in sorted((got - want) & allowed):
            if not (case.get("allowed_extra_keys") or {}).get(k):
                problems.append(f"case {cid}: {k!r} is allowed as extra with no reason given")

    for entry, cap in by_entry.items():
        if entry in covered:
            continue
        if cap.get("state") == PARK:
            continue
        problems.append(f"entry point {entry!r} is one the caller has and no case covers")

    return problems, parked


def self_test():
    cap = lambda e, ctx, **x: dict(entry_point=e, context=ctx, captured_by="ran the caller", captured_at="2026-01-01", **x)  # noqa: E731
    case = lambda i, e, ctx, **x: dict(id=i, entry_point=e, context=ctx, **x)  # noqa: E731
    detail = {"tenant": "t1", "screen": "item", "record_kind": "widget", "record_id": "w1"}
    listing = {"tenant": "t1", "screen": "catalogue"}

    base_caps = [cap("item page", detail), cap("catalogue page", listing)]
    cases = [
        ("a case using each capture whole passes",
         {"captures": base_caps,
          "cases": [case("a", "item page", dict(detail)), case("b", "catalogue page", dict(listing))]}, False),
        ("a case missing a key the caller builds fails",
         {"captures": base_caps,
          "cases": [case("a", "item page", {"tenant": "t1", "screen": "item"}),
                    case("b", "catalogue page", dict(listing))]}, True),
        ("a case carrying a key the caller never builds fails",
         {"captures": base_caps,
          "cases": [case("a", "item page", dict(detail, locale="en")), case("b", "catalogue page", dict(listing))]}, True),
        ("an extra key declared with a reason passes",
         {"captures": base_caps,
          "cases": [case("a", "item page", dict(detail, locale="en"), allowed_extra_keys={"locale": "being trialled"}),
                    case("b", "catalogue page", dict(listing))]}, False),
        ("an extra key declared with no reason fails",
         {"captures": base_caps,
          "cases": [case("a", "item page", dict(detail, locale="en"), allowed_extra_keys={"locale": ""}),
                    case("b", "catalogue page", dict(listing))]}, True),
        ("a hand-written context fails even when its keys are right",
         {"captures": base_caps,
          "cases": [case("a", "item page", dict(detail), context_written_by_hand=True),
                    case("b", "catalogue page", dict(listing))]}, True),
        ("an entry point with no case at all fails",
         {"captures": base_caps, "cases": [case("a", "item page", dict(detail))]}, True),
        ("a capture with no provenance fails",
         {"captures": [dict(entry_point="item page", context=detail, captured_at="2026-01-01")],
          "cases": [case("a", "item page", dict(detail))]}, True),
        ("a case naming an entry point nothing captured fails",
         {"captures": [cap("item page", detail)],
          "cases": [case("a", "basket page", dict(detail))]}, True),
        ("differing VALUES on the same keys pass, because ids differ per run",
         {"captures": base_caps,
          "cases": [case("a", "item page", {"tenant": "t9", "screen": "item", "record_kind": "widget", "record_id": "w7"}),
                    case("b", "catalogue page", {"tenant": "t9", "screen": "catalogue"})]}, False),
        ("a partial capture is parked, not failed",
         {"captures": [cap("item page", detail), cap("catalogue page", listing, state=PARK, reason="could not be driven")],
          "cases": [case("a", "item page", dict(detail))]}, False),
        ("no captures at all fails",
         {"captures": [], "cases": [case("a", "item page", dict(detail))]}, True),
    ]
    bad = 0
    for label, spec, must_fail in cases:
        problems, _ = compare(spec)
        got = bool(problems)
        if got != must_fail:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — expected {'a fault' if must_fail else 'a pass'}, got {problems}")
        else:
            print(f"ok: {label}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.spec:
        ap.error("--spec <context-parity.json>, or --self-test")
    try:
        spec = load(a.spec)
    except (OSError, ValueError) as e:
        print(f"cannot read: {e}")
        return 2
    problems, parked = compare(spec)
    for p in problems:
        print("FAIL:", p)
    # A spec with nothing in it is not a disagreement; it is a spec that cannot be run,
    # and the two must not share an exit code -- a team that sees 1 for both learns to
    # read a missing capture as a regression and then to ignore both.
    if any(p.startswith("the spec holds no") for p in problems):
        print("RESULT: UNRUNNABLE (the spec holds nothing to compare)")
        return 2
    for p in parked:
        print("PARKED:", p)
    if problems:
        print(f"RESULT: FAIL ({len(problems)} disagreement(s) between the caller and the suite)")
        return 1
    if parked:
        print(f"RESULT: NOT-RUN ({len(parked)} entry point(s) parked)")
        return 3
    print("RESULT: PASS (every case uses a context the caller really builds, and every key is covered)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
