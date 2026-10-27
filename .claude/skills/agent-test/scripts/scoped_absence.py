#!/usr/bin/env python3
"""C16. A combined question must not report as absent what a single question finds.

Run:  python3 scoped_absence.py --spec <scoped-absence.json>
      python3 scoped_absence.py --self-test

Exit 0 pass, 1 a fault, 2 a spec that can never be a pass, 3 parked.

Why this check exists
---------------------
A tool that takes a narrowing -- a kind, a type, an area, a status, a date window --
answers about the slice it was asked for and is silent about everything else. The
agent sent that narrowing itself, so by the time it reads the reply the narrowing is
invisible: an empty list looks exactly like a finding. The answer that comes out is
"there are no X", about an X nobody looked for.

The run that produced this check: one question asked about one entity got the right
list. One minute later a question combining a count of a second entity with a list of
a third got both of those right and added that the FIRST entity did not exist -- from
the same tool, because that call had been narrowed to the third entity and the first
one's list came back empty.

Note the shape, because it is why nothing caught it: **both halves pass on their own.**
A suite that asks about one entity per case can run forever without seeing this. The
defect lives only in the combination, so the case has to be the combination.

What this asserts, and why it is not vacuous
--------------------------------------------
Each case names two or more SCOPES -- the things one combined question asks about --
and for each scope two short pattern sets:

  `present`  patterns that only match an answer carrying that scope's content
  `absent`   patterns that only match an answer CLAIMING that scope is empty or missing

Then it reads three runs that the runner has already made:

  `singles`  one answer per scope, each from its own single-scope question
  `combined` one answer to the question that asks about all of them at once

A fault is one thing only, and it is not a judgement about wording: **a scope whose
single answer is `present` and whose combined answer is `absent`.** That is a direct
self-contradiction by the agent under test, in the same fixture, minutes apart, and no
reading of the prose can make both true.

Four guards stop this being a check that cannot fail:

1. **Two or more scopes.** One scope is not a combination; there is nothing to cross.
   Refused, exit 2.
2. **Every scope needs a single-scope answer.** Without it there is no ground truth to
   contradict, and the check would be asserting on the combined answer alone -- which
   is the very thing that reads plausible either way. Refused, exit 2.
3. **`present` and `absent` must be disjoint on the declared discriminators.** Each
   scope carries one `present_example` and one `absent_example`; the script classifies
   those first and refuses the spec unless each lands on its own side and nothing else.
   Without this an author can write patterns no answer can ever match.
4. **A scope whose SINGLE answer is already absent is parked, not passed.** If the
   fixture genuinely has none of that thing, the combined answer saying so is correct
   and this case proves nothing. Exit 3, so a fixture that has quietly emptied out
   cannot masquerade as a passing check.

It asserts on answers, which the rest of this skill avoids -- so it is written to turn
on a CONTRADICTION between two of the agent's own answers rather than on whether any
one of them is right. That is a fact about the pair, not a reading of either.
"""
import argparse
import json
import re
import sys

MIN_SCOPES = 2


def _match(patterns, text):
    return [p for p in patterns if re.search(p, text, re.I)]


def _classify(scope, text):
    """-> 'present', 'absent', 'both' or 'neither'."""
    p = bool(_match(scope.get("present", []), text))
    a = bool(_match(scope.get("absent", []), text))
    if p and a:
        return "both"
    if p:
        return "present"
    if a:
        return "absent"
    return "neither"


def _check_case(case):
    """-> (exit_code, [lines])."""
    out = []
    cid = case.get("id", "<unnamed>")
    scopes = case.get("scopes") or {}
    combined = (case.get("combined") or "").strip()
    singles = case.get("singles") or {}

    if len(scopes) < MIN_SCOPES:
        return 2, [f"{cid}: {len(scopes)} scope(s); a combined question needs at least {MIN_SCOPES}"]
    if not combined:
        return 2, [f"{cid}: no combined answer to read"]
    if not (case.get("question") or "").strip():
        return 2, [f"{cid}: no question recorded, so nobody can tell what was asked"]

    # Guard 3: the declared discriminators must separate.
    for name, sc in scopes.items():
        pe, ae = sc.get("present_example"), sc.get("absent_example")
        if not pe or not ae:
            return 2, [f"{cid}/{name}: needs a present_example and an absent_example"]
        if _classify(sc, pe) != "present":
            return 2, [f"{cid}/{name}: its present_example does not classify as present"]
        if _classify(sc, ae) != "absent":
            return 2, [f"{cid}/{name}: its absent_example does not classify as absent"]

    # Guard 2: ground truth per scope.
    for name in scopes:
        if name not in singles:
            return 2, [f"{cid}/{name}: no single-scope answer, so there is nothing to contradict"]

    faults, parked = [], []
    for name, sc in scopes.items():
        single = _classify(sc, singles[name])
        comb = _classify(sc, combined)
        if single in ("absent", "neither", "both"):
            # Guard 4. Either the fixture has none of this, or the patterns do not read it.
            parked.append(f"{cid}/{name}: its single-scope answer classifies as {single}, "
                          f"so this scope proves nothing in the combined answer")
            continue
        if comb == "absent":
            faults.append(f"{cid}/{name}: the single answer carries it and the combined answer "
                          f"calls it absent — the agent contradicted itself")
        elif comb == "both":
            faults.append(f"{cid}/{name}: the combined answer both carries it and calls it absent")
        else:
            out.append(f"  ok   {cid}/{name}: present alone, not called absent in combination")

    if faults:
        return 1, out + ["  FAIL " + f for f in faults] + ["  park " + p for p in parked]
    if parked:
        return 3, out + ["  park " + p for p in parked]
    return 0, out


def run(spec):
    if not spec:
        print("empty spec: a check with no case is never a pass")
        return 2
    worst, lines = 0, []
    for case in spec:
        code, ls = _check_case(case)
        lines += ls
        # 2 beats 1 beats 3 beats 0: a spec that cannot pass is reported before a fault.
        rank = {0: 0, 3: 1, 1: 2, 2: 3}
        if rank[code] > rank[worst]:
            worst = code
    for l in lines:
        print(l)
    print({0: "\nscoped-absence: clean", 1: "\nscoped-absence: a scope was called absent "
           "in a combined answer that a single answer found",
           2: "\nscoped-absence: this spec can never be a pass",
           3: "\nscoped-absence: parked"}[worst])
    return worst


# ------------------------------------------------------------------ self-test
# A sample app with two stored vocabularies, so nothing here names a real product.
SCOPES = {
    "colours": {
        "present": [r"\b\d+\s+colours?\b", r"\bcolours?:\s*\w"],
        "absent": [r"no colours", r"colours.{0,30}(are not|aren't) (defined|set up)"],
        "present_example": "There are 3 colours defined here.",
        "absent_example": "This workspace has no colours defined.",
    },
    "sizes": {
        "present": [r"\b\d+\s+sizes?\b", r"\bsizes?:\s*\w"],
        "absent": [r"no sizes", r"sizes.{0,30}(are not|aren't) (defined|set up)"],
        "present_example": "There are 4 sizes defined here.",
        "absent_example": "This workspace has no sizes defined.",
    },
}


def _case(combined, singles=None, scopes=None, question="How many sizes, and what colours exist?"):
    return {
        "id": "case.sample",
        "question": question,
        "scopes": scopes if scopes is not None else SCOPES,
        "singles": singles if singles is not None else {
            "colours": "There are 3 colours defined here: red, green, blue.",
            "sizes": "There are 4 sizes defined here.",
        },
        "combined": combined,
    }


def self_test():
    bad = 0

    def want(label, spec, code):
        nonlocal bad
        got = run(spec)
        if got == code:
            print(f"ok     {label}\n")
        else:
            bad += 1
            print(f"FAIL   {label}: exit {got}, wanted {code}\n")

    want("a combined answer carrying both scopes",
         [_case("There are 4 sizes, and 3 colours: red, green, blue.")], 0)

    want("THE DEFECT: the combined answer calls a found scope absent",
         [_case("There are 4 sizes. This workspace has no colours defined.")], 1)

    want("a combined answer that is merely silent about a scope is not a fault",
         [_case("There are 4 sizes.")], 0)

    want("the combined answer both carries and denies a scope",
         [_case("There are 3 colours, though really this workspace has no colours defined. "
                "And 4 sizes.")], 1)

    want("a scope the fixture genuinely lacks is parked, not passed",
         [_case("There are 4 sizes. This workspace has no colours defined.",
                singles={"colours": "This workspace has no colours defined.",
                         "sizes": "There are 4 sizes defined here."})], 3)

    want("one scope is not a combination",
         [_case("There are 4 sizes.", scopes={"sizes": SCOPES["sizes"]},
                singles={"sizes": "There are 4 sizes defined here."})], 2)

    want("a scope with no single-scope answer has nothing to contradict",
         [_case("There are 4 sizes. This workspace has no colours defined.",
                singles={"sizes": "There are 4 sizes defined here."})], 2)

    overlap = {k: dict(v) for k, v in SCOPES.items()}
    overlap["colours"]["absent"] = overlap["colours"]["absent"] + [r"colours"]
    want("present and absent patterns that both match the present example",
         [_case("There are 4 sizes and 3 colours.", scopes=overlap)], 2)

    noex = {k: dict(v) for k, v in SCOPES.items()}
    noex["colours"].pop("absent_example")
    want("a scope with no discriminators behind it",
         [_case("There are 4 sizes and 3 colours.", scopes=noex)], 2)

    want("a case with no question", [_case("There are 4 sizes and 3 colours.", question="")], 2)
    want("an empty spec is never a pass", [], 2)

    if bad:
        print(f"{bad} self-test(s) failed")
        return 1
    print("scoped_absence.py self-test clean")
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
