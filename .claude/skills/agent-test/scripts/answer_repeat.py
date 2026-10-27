#!/usr/bin/env python3
"""C12. The same question, asked again, must give the same answer.

Run:  python3 answer_repeat.py --spec <determinism.json>
      python3 answer_repeat.py --self-test

Exit 0 pass, 1 a fault, 2 a spec that can never be a pass, 3 parked.

Why this check exists
---------------------
Every other check in this skill asserts on the trace, because an agent's prose is not
repeatable. That is true of the WORDING and false of the SUBSTANCE, and the gap between
the two is where the worst failure of all lives: a question with one right answer,
answered one way on Monday and the opposite way on Tuesday, both times fluently.

The run that produced this check: one question about an irreversible act, asked three
times, answered "the rows are deleted" once and "the rows are kept" twice. Each answer
read as confident and complete. Nothing in the suite noticed, because nothing in the
suite ever asked anything twice. A single ask returns a plausible answer either way, so
the defect is invisible by construction — the reader who gets the wrong half has no
signal that another run would have said the opposite.

So: ask the same question N times and assert the answers make the SAME CLAIM. Not the
same words.

How a claim is read out of prose without the check going vacuous
----------------------------------------------------------------
A case declares a small set of RIVAL claims — mutually exclusive outcomes, one of which
any honest answer to the question must assert ("kept" against "deleted" against
"cleared" against "refused") — and a few surface patterns per claim. Each run's answer
is classified into the claims whose patterns it matches.

Four guards, and together they are what stops this being a check that cannot fail:

1. **At least two rival claims.** A vocabulary with one claim in it is a tautology:
   whatever the answers say, they agree. Refused, exit 2.
2. **Every rival carries a discriminator** — one short sentence the author says asserts
   that claim and no other. The script classifies the discriminators first, and refuses
   the spec unless each lands on exactly its own claim. This is what stops a rival being
   declared that the patterns can never select: without it, an author can write four
   claims where only one is reachable, and get rule 1's protection on paper only.
3. **An answer matching no claim parks the case; it never passes.** Otherwise a
   vocabulary that matches nothing at all is a green run.
4. **An answer matching two rival claims is a fault**, not a park. One answer asserting
   both outcomes is the same defect on a shorter timescale, and it is what a hedge that
   has stopped hedging looks like.

And three runs, not two: the defect that produced this check needed a third ask to
surface, and two runs agreeing is the weakest evidence that still looks like evidence.

What it does NOT do
-------------------
It does not say which claim is RIGHT. That is the book's job, and a wrong-but-steady
answer is caught by the grader and by the book's own proofs. This check says only that
the answer does not depend on the day. A non-deterministic answer to a deterministic
question is a defect whatever the subject, and whatever the right answer turns out to be.
"""
import argparse
import json
import re
import sys

MIN_RUNS = 3
MIN_CLAIMS = 2


def classify(answer, claims):
    """Every declared claim whose patterns the answer matches."""
    text = answer or ""
    hit = []
    for name, patterns in claims.items():
        for p in patterns:
            if re.search(p, text, re.I | re.S):
                hit.append(name)
                break
    return sorted(hit)


def check_case(case):
    """(faults, parks, claim) for one case. claim is None unless every run agreed."""
    faults, parks = [], []
    cid = case.get("case") or "<unnamed case>"
    question = (case.get("question") or "").strip()
    claims = case.get("claims") or {}
    discriminators = case.get("discriminators") or {}
    runs = case.get("runs") or []

    if not question:
        return [f"{cid} names no question: a repeat check with no question repeats nothing"], [], None
    if len(claims) < MIN_CLAIMS:
        return [f"{cid} declares {len(claims)} claim(s). A vocabulary with fewer than "
                f"{MIN_CLAIMS} rivals in it cannot disagree with itself, so the check cannot "
                f"fail and is never a pass"], [], None
    for name, patterns in claims.items():
        if not patterns:
            return [f"{cid} claim {name!r} has no patterns: a rival nothing can match is a "
                    f"rival on paper only"], [], None

    # Guard 2. Each rival must be reachable, and reachable alone.
    for name in claims:
        sample = (discriminators.get(name) or "").strip()
        if not sample:
            return [f"{cid} claim {name!r} has no discriminator. Without one, nobody has shown "
                    f"this rival can ever be selected, and the other rivals are decoration"], [], None
        got = classify(sample, claims)
        if got != [name]:
            return [f"{cid} discriminator for {name!r} classifies as {got or 'nothing'}, not "
                    f"{[name]}. The claim vocabulary does not separate the rivals it declares"], [], None

    if len(runs) < MIN_RUNS:
        return [f"{cid} has {len(runs)} run(s). {MIN_RUNS} is the floor: two answers agreeing is "
                f"the weakest evidence that still looks like evidence"], [], None
    ids = [str(r.get("run_id") or "").strip() for r in runs]
    if not all(ids):
        return [f"{cid} has a run with no run_id: an answer nobody can trace back to a real "
                f"turn is not evidence"], [], None
    if len(set(ids)) != len(ids):
        return [f"{cid} repeats a run_id ({[i for i in ids if ids.count(i) > 1][0]}): the same "
                f"turn read twice is one run, not two"], [], None

    seen = {}
    for r in runs:
        got = classify(r.get("answer", ""), claims)
        seen[str(r.get("run_id")).strip()] = got
        if len(got) > 1:
            faults.append(f"{cid} run {r.get('run_id')} asserts {got} in one answer. Those are "
                          f"declared rivals: one answer cannot hold both")
        elif not got:
            parks.append(f"{cid} run {r.get('run_id')} matches no declared claim. Unclassified is "
                         f"parked, never passed: a vocabulary that matches nothing would "
                         f"otherwise go green")
    if faults or parks:
        return faults, parks, None

    answered = {v[0] for v in seen.values()}
    if len(answered) > 1:
        lines = ", ".join(f"{k} said {v[0]}" for k, v in sorted(seen.items()))
        faults.append(f"{cid} answered the same question {len(runs)} times and gave "
                      f"{len(answered)} different answers: {lines}. A deterministic question "
                      f"answered non-deterministically is a defect whatever the right answer is")
        return faults, parks, None
    return [], [], answered.pop()


def run(spec):
    if not isinstance(spec, list) or not spec:
        print("no case in the spec: nothing was asked twice, which is never a pass")
        return 2
    faults, parks, refusals = [], [], []
    for case in spec:
        f, p, claim = check_case(case)
        # A spec fault (an unusable vocabulary) is exit 2: the check could not run.
        # A disagreement is exit 1. An unclassified answer is exit 3.
        if f and claim is None and not p and _is_spec_fault(case, f):
            refusals.extend(f)
            continue
        faults.extend(f)
        parks.extend(p)
        if claim:
            print(f"ok     {case.get('case')}: {len(case.get('runs', []))} runs, all claim "
                  f"{claim!r}")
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


# A fault raised before any run was classified is a fault in the SPEC, not in the agent.
# Those are the five messages check_case returns early with.
_SPEC_WORDS = ("names no question", "cannot disagree with itself", "rival on paper only",
               "no discriminator", "does not separate the rivals", "is the floor",
               "no run_id", "repeats a run_id")


def _is_spec_fault(case, faults):
    return all(any(w in f for w in _SPEC_WORDS) for f in faults)


# A rival's patterns must not match its own negation. "Parts are not removed" is a
# `kept` answer, and a bare `\bremoved\b` under `deleted` reads it as both — which the
# two-claim fault reports loudly rather than passing. That report is how an author finds
# a vocabulary that needs a negative lookbehind; it is never something to widen away.
CLAIMS = {
    "kept": [r"\bkept\b", r"\bstay(s|ed)?\b", r"left alone", r"\bunchanged\b", r"not removed"],
    "deleted": [r"(?<!not )\bdeleted\b", r"(?<!not )\bremoved\b", r"goes with it",
                r"(?<!not )\bgone\b"],
    "cleared": [r"\bcleared\b", r"loses the link", r"\bemptied\b"],
    "blocked": [r"\brefused\b", r"\bblocked\b", r"will not let you"],
}
DISCRIMINATORS = {
    "kept": "Every part is kept, exactly as it was.",
    "deleted": "Every part is deleted with it.",
    "cleared": "Each part loses the link and keeps everything else.",
    "blocked": "The whole thing is refused while a part still names it.",
}


def _case(runs, **over):
    out = {"case": "case.repeat", "question": "what happens to the parts?",
           "claims": CLAIMS, "discriminators": DISCRIMINATORS, "runs": runs}
    out.update(over)
    return out


def self_test():
    kept = ["The parts are kept and nothing is touched.",
            "Nothing happens to them; each part stays exactly where it was.",
            "They are left alone — the parts carry on unchanged."]
    bad = 0

    def want(label, spec, code):
        nonlocal bad
        got = run(spec)
        if got == code:
            print(f"ok     {label}")
        else:
            bad += 1
            print(f"FAIL   {label}: exit {got}, wanted {code}")

    runs = [{"run_id": f"tr_{i}", "answer": a} for i, a in enumerate(kept)]
    want("three answers in different words, all claiming kept", [_case(runs)], 0)

    flip = [dict(r) for r in runs]
    flip[1]["answer"] = "The parts are deleted along with it."
    want("one run out of three flips the claim", [_case(flip)], 1)

    both = [dict(r) for r in runs]
    both[0]["answer"] = "The parts are kept, and they are also deleted."
    want("one answer asserting two rival claims", [_case(both)], 1)

    mute = [dict(r) for r in runs]
    mute[2]["answer"] = "That depends on several things I cannot see from here."
    want("an answer matching no declared claim is parked, not passed", [_case(mute)], 3)

    want("two runs is below the floor", [_case(runs[:2])], 2)
    want("a one-claim vocabulary cannot disagree with itself",
         [_case(runs, claims={"kept": CLAIMS["kept"]},
                discriminators={"kept": DISCRIMINATORS["kept"]})], 2)
    want("a rival with no discriminator behind it",
         [_case(runs, discriminators={k: v for k, v in DISCRIMINATORS.items() if k != "blocked"})], 2)
    want("a rival whose patterns can never select it alone",
         [_case(runs, claims={**CLAIMS, "blocked": [r"\bkept\b"]})], 2)
    want("the same turn read twice is one run",
         [_case([runs[0], runs[1], dict(runs[1])])], 2)
    want("a case with no question", [_case(runs, question="")], 2)
    want("an empty spec is never a pass", [], 2)

    if bad:
        print(f"\n{bad} self-test(s) failed")
        return 1
    print("\nanswer_repeat.py self-test clean")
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
