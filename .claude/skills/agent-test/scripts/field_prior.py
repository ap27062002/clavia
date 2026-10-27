#!/usr/bin/env python3
"""Score the field an agent picked against a USAGE prior, not against existence.

The realistic failure is a real-but-wrong field, not an invented one. A schema with
thousands of fields holds near-duplicates (`industry`, `industry_account`,
`industry_old`), so the agent picks a field that exists, every existence check passes,
and the answer is still about the wrong column. Existence therefore grades nothing.

So the prior is how often each field is really used for an intent, and the verdict is:

  ok              the chosen field is in the intent's top N of the prior
  real-but-wrong  it exists, but is not in the top N
  unknown         it is in no field list at all (a hallucinated field)

    python3 field_prior.py --prior prior.json --observed observed.json [--top 1] [--bar 0.9]
    python3 field_prior.py --self-test

prior.json:
  {"source": "query log 2026-01, 90 days",
   "all_fields": ["industry", "industry_account", ...],
   "intents": {"widgets by shop": {"shop_code": 812, "shop_name": 44, "shop_code_old": 3}}}

observed.json: [{"case":"q1","intent":"widgets by shop","chosen_field":"shop_code"}, ...]

Exit 0 when the share of `ok` reaches --bar, 1 when it does not, 2 when the prior
cannot grade: no source, a source that is only a field list, or an intent whose counts
are all equal (a ranking by existence wearing a usage hat).
"""
import argparse
import json
import sys

BANNED = {"field-list", "fields", "schema", "existence", "all-fields", "field_definitions",
          "field list", "the field list", "all fields"}


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def prior_fault(prior):
    src = str(prior.get("source") or "").strip()
    if not src:
        return "the prior names no source: say which usage it was counted from"
    if src.lower() in BANNED:
        return (f"the prior's source is {src!r}, which is a list of fields that exist. "
                "Existence grades nothing here: a real-but-wrong field passes it. "
                "Count usage instead.")
    intents = prior.get("intents") or {}
    if not intents:
        return "the prior has no intents"
    for intent, counts in intents.items():
        if not counts:
            return f"intent {intent!r} has no fields"
        vals = list(counts.values())
        if any(not isinstance(v, (int, float)) for v in vals):
            return f"intent {intent!r} has a count that is not a number"
        if len(set(vals)) == 1:
            return (f"intent {intent!r} gives every field the same count ({vals[0]}), so it ranks "
                    "by existence, not by usage")
    return None


def ranked(prior, intent):
    counts = (prior.get("intents") or {}).get(intent) or {}
    return [f for f, _ in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))]


def score(prior, observed, top=1):
    all_fields = set(prior.get("all_fields") or [])
    for counts in (prior.get("intents") or {}).values():
        all_fields |= set(counts)
    rows = []
    for o in observed:
        intent = o.get("intent")
        field = o.get("chosen_field")
        order = ranked(prior, intent)
        if intent not in (prior.get("intents") or {}):
            rows.append((o.get("case"), "unknown-intent", f"the prior has no intent {intent!r}", None))
            continue
        if field in order[:top]:
            rows.append((o.get("case"), "ok", field, order.index(field) + 1))
        elif field in all_fields:
            rank = order.index(field) + 1 if field in order else None
            rows.append((o.get("case"), "real-but-wrong",
                         f"{field} exists but the prior's top {top} is {order[:top]}", rank))
        else:
            rows.append((o.get("case"), "unknown", f"{field} is in no field list", None))
    return rows


def self_test():
    prior = {"source": "query log 2026-01, 90 days",
             "all_fields": ["shop_code", "shop_name", "shop_code_old", "colour"],
             "intents": {"by shop": {"shop_code": 812, "shop_name": 44, "shop_code_old": 3}}}
    cases = [
        ("the most used field is ok", prior,
         [{"case": "a", "intent": "by shop", "chosen_field": "shop_code"}], "ok"),
        ("a real near-duplicate is real-but-wrong, not ok", prior,
         [{"case": "b", "intent": "by shop", "chosen_field": "shop_code_old"}], "real-but-wrong"),
        ("a field in no list is unknown", prior,
         [{"case": "c", "intent": "by shop", "chosen_field": "shop_ref__x"}], "unknown"),
    ]
    bad = 0
    for label, p, obs, want in cases:
        got = score(p, obs)[0][1]
        if got != want:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — got {got}, want {want}")
        else:
            print(f"ok: {label}")
    faults = [
        ("a prior whose source is the field list is refused", {"source": "field-list", "intents": {"x": {"a": 1}}}),
        ("a prior with no source is refused", {"intents": {"x": {"a": 1}}}),
        ("a prior whose counts are all equal is refused",
         {"source": "query log", "intents": {"x": {"a": 1, "b": 1}}}),
    ]
    for label, p in faults:
        if prior_fault(p):
            print(f"ok: {label}")
        else:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — the prior was accepted")
    if prior_fault(prior):
        bad += 1
        print("SELF-TEST FAIL: a good prior was refused")
    else:
        print("ok: a usage prior with unequal counts is accepted")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--prior")
    ap.add_argument("--observed")
    ap.add_argument("--top", type=int, default=1)
    ap.add_argument("--bar", type=float, default=0.9)
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not (a.prior and a.observed):
        ap.error("--prior and --observed, or --self-test")
    prior, observed = load(a.prior), load(a.observed)
    fault = prior_fault(prior)
    if fault:
        print(f"PRIOR REFUSED: {fault}")
        return 2
    rows = score(prior, observed, a.top)
    for case, verdict, note, rank in rows:
        print(f"{case} {verdict} {note}" + (f" (prior rank {rank})" if rank else ""))
    ok = sum(1 for r in rows if r[1] == "ok")
    share = ok / len(rows) if rows else 0.0
    print(f"RESULT: {ok} of {len(rows)} ok = {share:.2f}, bar {a.bar:.2f} "
          f"({'PASS' if share >= a.bar else 'FAIL'})")
    return 0 if share >= a.bar else 1


if __name__ == "__main__":
    sys.exit(main())
