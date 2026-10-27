#!/usr/bin/env python3
"""C13. The label on an answer must be entailed by the arguments the tools were called with.

Run:  python3 restatement_args.py --spec <restatement.json>
      python3 restatement_args.py --self-test

Exit 0 pass, 1 a fault, 2 a spec that can never be a pass, 3 parked.

Why this check exists
---------------------
An answer has two halves: a VALUE the tools produced, and a LABEL the model wrote about
it ("All widgets in the south shop", "opens in the last 30 days", "everyone on the paid
plan"). Nothing in this skill compared the two halves, and nothing in a product can:
the screen that renders the answer never sees the tool arguments, which is the whole
reason a trace is read at all.

So the model may write a label for a result it did not derive. The call was scoped one
way, the label says another, and the number underneath is perfectly real — just an
answer to a different question. Every control passes. Nothing is logged. The reader
is given a confident, well-formatted figure with no way to tell it is not the figure
they asked for.

Determinism does not catch it (C12/A24). A relabelled answer is as repeatable as a
correct one: the same wrong label, every run, forever. Determinism is a property of
the process; entailment is a property of the claim. They are different checks, and the
second one is the one that fails here.

The general shape, in no product's words: **a model writes a label for a result it did
not derive, and the label names a constraint absent from every tool call in the turn.**

How a label is compared with arguments without the check going vacuous
----------------------------------------------------------------------
A case declares a CONSTRAINT VOCABULARY. Each constraint is a thing a label can claim:

  "shop:south": {
      "says":        [patterns that find the claim in a label],
      "entailed_by": [conditions on the arguments that would make it true],
      "discriminator": "one short label that claims this and nothing else"
  }

Then, per case: find every constraint the label NAMES, and for each one ask whether any
tool call in the turn carries arguments that ENTAIL it. A constraint named and not
entailed is the fault.

Five guards, and together they are what stops this being a check that cannot fail:

1. **A turn with no tool call is refused, never passed.** An answer derived from no
   call has nothing to be entailed by, so "no contradiction found" is a statement about
   an empty set. This is the vacuity that matters most here: it is also what a trace
   read from the wrong turn looks like.
2. **An empty or absent label is refused.** Nothing to compare is not agreement.
3. **Arguments that could not be read as a mapping are refused.** Unparsed arguments
   make every constraint trivially unentailed OR trivially skipped, depending on which
   way the code leans, and both are lies.
4. **Every constraint must be reachable, and reachable alone.** Its discriminator is
   classified first, and the spec is refused unless it lands on exactly that constraint.
   Without this, an author can declare constraints no label can ever select and get
   guard 5's protection on paper only.
5. **A run where no label named any constraint at all is refused.** That is the
   comparison being skipped for every candidate: a vocabulary that matches nothing
   would otherwise be the greenest run in the suite.

And an argument the platform truncated (a long value returned as a digest rather than
its content) PARKS the case. It is never a pass — nobody read it — and never a fault:
drift reported as a regression is what teaches a team to ignore its own suite.

What it does NOT do
-------------------
- It does not check the other direction: a constraint present in the arguments and
  absent from the label. An under-stated label is a different (and much milder) defect,
  and asserting on it would fail every honest summary.
- It does not say the VALUE is right. A call correctly scoped and wrongly computed is
  the grader's job and the book's proofs.
- It does not read the label's meaning. It matches declared patterns, so a claim nobody
  declared is invisible to it — which is why guard 5 refuses a run that matched none,
  and why the vocabulary belongs in the locked suite, written before the run.
"""
import argparse
import json
import re
import sys

# A value the platform handed back as a digest instead of its content. A trace reader
# that shortens long strings returns a mapping like {length, sha256, head}: present,
# and not the value. Comparing against it is comparing against a hash.
DIGEST_KEYS = {"sha256", "length"}
SHORTENED = "<shortened>"


def flatten(value, prefix=""):
    """Every leaf of an argument mapping, as path -> value. Lists keep their index."""
    out = {}
    if isinstance(value, dict):
        if DIGEST_KEYS <= set(value) and "head" in value:
            out[prefix] = SHORTENED
            return out
        for k, v in value.items():
            out.update(flatten(v, f"{prefix}.{k}" if prefix else str(k)))
        if prefix:
            out.setdefault(prefix, value)
    elif isinstance(value, list):
        for i, v in enumerate(value):
            out.update(flatten(v, f"{prefix}.{i}" if prefix else str(i)))
        if prefix:
            out.setdefault(prefix, value)
    else:
        out[prefix] = value
    return out


def paths_for(flat, arg):
    """Leaves whose path is `arg`, or ends in `.arg`. A nested argument is still that
    argument: a rule tree's `field` is the same claim as a top-level `field`."""
    return [(p, v) for p, v in flat.items() if p == arg or p.endswith("." + str(arg))]


def names(label, constraints):
    """Every constraint whose patterns the label matches."""
    text = label or ""
    hit = []
    for name, spec in constraints.items():
        for p in spec.get("says") or []:
            if re.search(p, text, re.I | re.S):
                hit.append(name)
                break
    return sorted(hit)


def holds(cond, flat):
    """(verdict, where) for one condition over one call's flattened arguments.
    verdict is True, False, or None for 'the value was truncated, nobody read it'."""
    found = paths_for(flat, cond.get("arg"))
    if not found:
        return False, None
    truncated = False
    for path, value in found:
        if value == SHORTENED:
            truncated = True
            continue
        if "equals" in cond:
            if isinstance(value, str) and isinstance(cond["equals"], str):
                if value.strip() == cond["equals"].strip():
                    return True, f"{path}={value!r}"
            elif value == cond["equals"]:
                return True, f"{path}={value!r}"
        elif "matches" in cond:
            if isinstance(value, str) and re.search(cond["matches"], value, re.I):
                return True, f"{path}={value!r}"
        elif cond.get("nonempty"):
            if value not in (None, "", [], {}, ()):
                return True, f"{path} is not empty"
        else:
            return True, f"{path} is present"
    return (None, f"{cond.get('arg')} was truncated by the platform") if truncated else (False, None)


def entailed(constraint, calls):
    """(verdict, where). True when some call's arguments satisfy some declared
    condition; None when the only thing in the way is a value nobody could read."""
    parked = None
    for i, call in enumerate(calls):
        flat = flatten(call.get("args") or {})
        for cond in constraint.get("entailed_by") or []:
            got, where = holds(cond, flat)
            if got is True:
                return True, f"{call.get('tool')} (call {i + 1}): {where}"
            if got is None:
                parked = f"{call.get('tool')} (call {i + 1}): {where}"
    if parked:
        return None, parked
    return False, None


def check_case(case):
    """(refusals, faults, parks, named_count) for one case."""
    cid = case.get("case") or "<unnamed case>"
    label = (case.get("label") or "").strip()
    calls = case.get("tool_calls")
    constraints = case.get("constraints") or {}

    if not label:
        return ([f"{cid} has no label on its answer: there is nothing to compare with the "
                 f"arguments, and nothing to compare is not agreement"], [], [], 0)
    if not isinstance(calls, list) or not calls:
        return ([f"{cid} has no tool call in the turn. A label with no call behind it is "
                 f"entailed by nothing, so 'no contradiction found' is a statement about an "
                 f"empty set — and an empty call list is also what a trace read from the "
                 f"wrong turn looks like. Never a pass"], [], [], 0)
    for i, call in enumerate(calls):
        if not isinstance(call, dict) or not isinstance(call.get("args"), dict):
            return ([f"{cid} call {i + 1} has no arguments object that could be read. "
                     f"Unreadable arguments make every claim either trivially entailed or "
                     f"trivially unentailed, and both are false"], [], [], 0)
    if not constraints:
        return ([f"{cid} declares no constraint vocabulary: a label can then claim anything "
                 f"and the check will never look at it"], [], [], 0)
    for name, spec in constraints.items():
        if not isinstance(spec, dict) or not (spec.get("says") or []):
            return ([f"{cid} constraint {name!r} has no `says` pattern: a claim nothing can "
                     f"match is a claim on paper only"], [], [], 0)
        if not (spec.get("entailed_by") or []):
            return ([f"{cid} constraint {name!r} says nothing about which arguments would make "
                     f"it true. Without that it can never be entailed, so the case is a fixed "
                     f"fail, not a test"], [], [], 0)
        sample = (spec.get("discriminator") or "").strip()
        if not sample:
            return ([f"{cid} constraint {name!r} has no discriminator. Nobody has shown a label "
                     f"can ever select this claim, and the vocabulary is decoration"], [], [], 0)
        got = names(sample, constraints)
        if got != [name]:
            return ([f"{cid} discriminator for {name!r} is read as {got or 'nothing'}, not "
                     f"{[name]}. The vocabulary does not separate the claims it declares"], [], [], 0)

    faults, parks = [], []
    named = names(label, constraints)
    for name in named:
        got, where = entailed(constraints[name], calls)
        if got is True:
            print(f"ok     {cid}: label claims {name!r}, and {where}")
        elif got is None:
            parks.append(f"{cid} claims {name!r} and the argument that would settle it was "
                         f"truncated by the platform ({where}). Parked: nobody read it, so it "
                         f"is not a pass, and drift is not a regression")
        else:
            tools = ", ".join(f"{c.get('tool')}({json.dumps(c.get('args'), sort_keys=True)})"
                              for c in calls)
            faults.append(f"{cid} is labelled {label!r}, which claims {name!r}, and no tool call "
                          f"in the turn carries it: {tools}. The number is real and it answers a "
                          f"different question from the one the label states")
    return [], faults, parks, len(named)


def run(spec):
    if not isinstance(spec, list) or not spec:
        print("no case in the spec: no answer was compared with any argument, which is never "
              "a pass")
        return 2
    refusals, faults, parks, named = [], [], [], 0
    for case in spec:
        r, f, p, n = check_case(case)
        refusals.extend(r)
        faults.extend(f)
        parks.extend(p)
        named += n
    if not refusals and named == 0:
        refusals.append(f"no label in {len(spec)} case(s) named any declared constraint, so "
                        "nothing was ever compared. A vocabulary that matches nothing is the "
                        "greenest run in the suite and the emptiest: refused, never passed")
    for line in refusals + faults + parks:
        print(line)
    if refusals:
        print("RESULT: REFUSED (the spec cannot be a pass)")
        return 2
    if faults:
        print("RESULT: FAIL")
        return 1
    if parks:
        print("RESULT: PARKED")
        return 3
    print("RESULT: PASS")
    return 0


# ----------------------------------------------------------------- self-test
# The sample app is a widget store: this skill's own test must not depend on one
# product's domain.
CONSTRAINTS = {
    "shop:north": {"says": [r"\bnorth shop\b", r"\bin the north\b"],
                   "entailed_by": [{"arg": "shop", "equals": "north"}],
                   "discriminator": "Widgets in the north shop."},
    "shop:south": {"says": [r"\bsouth shop\b", r"\bin the south\b"],
                   "entailed_by": [{"arg": "shop", "equals": "south"}],
                   "discriminator": "Widgets in the south shop."},
    "colour:blue": {"says": [r"\bblue\b"],
                    "entailed_by": [{"arg": "colour", "equals": "blue"},
                                    {"arg": "value", "equals": "blue"}],
                    "discriminator": "Every blue one."},
    "filtered": {"says": [r"\bmatching\b", r"\bthat match\b"],
                 "entailed_by": [{"arg": "rule.children", "nonempty": True}],
                 "discriminator": "The ones matching a rule."},
}


def _case(**over):
    out = {"case": "case.label",
           "label": "All widgets in the north shop",
           "tool_calls": [{"tool": "search_widgets", "args": {"shop": "north", "mode": "count"}}],
           "constraints": CONSTRAINTS}
    out.update(over)
    return out


def self_test():
    bad = 0

    def want(label, spec, code):
        nonlocal bad
        got = run(spec)
        if got == code:
            print(f"ok     {label}")
        else:
            bad += 1
            print(f"FAIL   {label}: exit {got}, wanted {code}")

    want("a label naming the scope the call was really made with", [_case()], 0)

    want("a label naming a scope no call carries, over a correctly scoped call",
         [_case(label="All widgets in the south shop")], 1)
    want("a label naming a constraint while the rule it points at is empty",
         [_case(label="Widgets matching the restock rule",
                tool_calls=[{"tool": "count_widgets",
                             "args": {"shop": "north", "rule": {"join": "and", "children": []}}}])], 1)
    want("a nested argument entails the claim as well as a top-level one",
         [_case(label="Blue widgets in the north shop",
                tool_calls=[{"tool": "count_widgets",
                             "args": {"shop": "north",
                                      "rule": {"children": [{"field": "colour",
                                                             "value": "blue"}]}}}])], 0)
    want("a label claiming two things, one of them unsupported",
         [_case(label="Blue widgets in the north shop")], 1)

    want("a turn with no tool call at all", [_case(tool_calls=[])], 2)
    want("a turn whose tool calls were not read as a list", [_case(tool_calls=None)], 2)
    want("an answer with no label on it", [_case(label="")], 2)
    want("a call whose arguments could not be read as a mapping",
         [_case(tool_calls=[{"tool": "search_widgets", "args": "shop=north"}])], 2)
    want("no label in the whole run named any declared constraint",
         [_case(label="412 widgets", tool_calls=[{"tool": "count_widgets", "args": {}}])], 2)
    want("a constraint nothing can ever match",
         [_case(constraints={**CONSTRAINTS, "shop:north": {**CONSTRAINTS["shop:north"],
                                                           "says": []}})], 2)
    want("a constraint that says nothing about which arguments would make it true",
         [_case(constraints={**CONSTRAINTS,
                             "shop:north": {**CONSTRAINTS["shop:north"], "entailed_by": []}})], 2)
    want("a constraint with no discriminator behind it",
         [_case(constraints={**CONSTRAINTS,
                             "shop:north": {k: v for k, v in CONSTRAINTS["shop:north"].items()
                                            if k != "discriminator"}})], 2)
    want("a discriminator that selects two constraints at once",
         [_case(constraints={**CONSTRAINTS,
                             "shop:south": {**CONSTRAINTS["shop:south"],
                                            "discriminator": "Widgets in the north shop and "
                                                             "the south shop."}})], 2)
    want("a case with no constraint vocabulary at all", [_case(constraints={})], 2)
    want("an empty spec", [], 2)

    want("the argument that would settle the claim was truncated by the platform",
         [_case(tool_calls=[{"tool": "search_widgets",
                             "args": {"shop": {"length": 4200, "sha256": "ab12",
                                               "head": "north"}}}])], 3)

    if bad:
        print(f"\n{bad} self-test(s) failed")
        return 1
    print("\nrestatement_args.py self-test clean")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.spec:
        ap.error("--spec or --self-test")
    with open(a.spec, encoding="utf-8") as fh:
        return run(json.load(fh))


if __name__ == "__main__":
    sys.exit(main())
