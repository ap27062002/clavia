#!/usr/bin/env python3
"""C17. The right tool, reached at the right prompt, within a budget.

Run:  python3 tool_usage.py --spec <tool-usage.json> [--dir traces/]
      python3 tool_usage.py --self-test

Exit 0 pass, 1 a fault, 2 a spec that can never be a pass.

Why this check exists
---------------------
Every other way we grade an agent reads the ANSWER, and an answer cannot show you the
agent reaching a right-looking conclusion the wrong way, or never reaching a tool at
all. Three failures in one night, none of them visible to answer-grading:

  * A tool description that had gone stale made the agent REFUSE before calling
    anything. No tool call, so no backend trace, so nothing for a functional suite to
    find. A day of false refusals.
  * A worked example in the instructions taught "I can't list those" while the tool
    that lists them had been bound and working for days. The tool existed, was offered
    on every turn, and was never reached.
  * One question made seven tool calls to produce one name, re-deriving from scratch
    what it had already been given.

The common shape: **a bound tool and a reached tool are different things, and only the
trace knows which happened.** This check asserts on the trace.

Four assertions, and the fourth is about the suite rather than any one case
--------------------------------------------------------------------------
1. **required**  — every named tool was called at least once in that turn.
2. **forbidden** — none of the named tools was called. This is how "use the knowledge
   you were given rather than looking it up" becomes assertable: a question answerable
   from frozen knowledge forbids the lookup tool, and the trace settles it.
3. **budget**    — total calls in the turn are within `max_calls`, and no single tool
   exceeds `max_per_tool`. A right answer reached in seven calls is a finding.
4. **coverage**  — across the WHOLE spec, every tool in `enabled_tools` is required by
   some case and actually called in some trace. A tool no natural prompt reaches is
   either dead weight or carries a description the model cannot act on — and until
   someone looks, nobody knows which. Reported both ways: never-required (the suite's
   gap) and required-but-never-called (the agent's or the description's).

Guards, so this cannot be a check that passes by being empty
------------------------------------------------------------
* **A case with neither `required` nor `forbidden` nor a budget asserts nothing.**
  Refused.
* **An empty `tool_calls` on a case that requires a tool is a FAIL, never a skip.** The
  refuse-before-calling defect produces exactly an empty call list, and treating it as
  "nothing to check" is how it stayed invisible.
* **`enabled_tools` must be read from the agent record, not typed.** The spec names
  `source_enabled`; without it, coverage is measured against the author's memory of
  what is bound, which is the one thing it exists to check.
* **A case may not forbid a tool it also requires.** Refused.
* **A turn whose trace is missing or unreadable is a FAIL** — not a park. A trace that
  did not arrive is the shape of a turn that never ran.

What it cannot see, and say so rather than implying otherwise: it asserts that a tool
was called, not that its result was used. A call whose answer the model then ignored
looks identical here. C13 (label entailment) is the check that covers that half.
"""
import argparse
import json
import os
import sys


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def calls_of(trace):
    """-> list of tool names, in order. Accepts the trace shape trace_assert.py uses."""
    out = []
    for c in trace.get("tool_calls") or []:
        n = c.get("tool") or c.get("name")
        if n:
            out.append(n)
    return out


def args_of(trace):
    out = []
    for c in trace.get("tool_calls") or []:
        out.append((c.get("tool") or c.get("name"), c.get("args") or {}))
    return out


def check_case(case, base):
    """-> (list of failures, list of tool names called)."""
    cid = case.get("case", "<unnamed>")
    req = case.get("required") or []
    forb = case.get("forbidden") or []
    maxc = case.get("max_calls")
    maxper = case.get("max_per_tool")
    argmust = case.get("args_must") or {}

    if not req and not forb and maxc is None and maxper is None and not argmust:
        raise ValueError(f"{cid}: asserts nothing — give it required, forbidden, a budget or args_must")
    both = sorted(set(req) & set(forb))
    if both:
        raise ValueError(f"{cid}: {', '.join(both)} is both required and forbidden")
    if not case.get("prompt"):
        raise ValueError(f"{cid}: no prompt recorded, so nobody can tell what provoked this turn")

    path = os.path.join(base, case["trace"]) if base else case["trace"]
    try:
        trace = load(path)
    except Exception as e:
        # A trace that did not arrive is a turn that did not run. Never a skip.
        return [f"{cid}: its trace could not be read ({e.__class__.__name__}) — treated as a fault, "
                f"because a missing trace is the shape of a turn that never happened"], []

    names = calls_of(trace)
    fails = []

    for t in req:
        if t not in names:
            extra = (" — and the turn called NOTHING AT ALL, which is what a refusal before the "
                     "first call looks like" if not names else f" — it called {', '.join(names)}")
            fails.append(f"{cid}: {t} was required and never called{extra}")
    for t in forb:
        if t in names:
            why = case.get("forbidden_why", {}).get(t, "")
            fails.append(f"{cid}: {t} was called and must not be"
                         + (f" ({why})" if why else ""))
    if maxc is not None and len(names) > maxc:
        fails.append(f"{cid}: {len(names)} tool calls against a budget of {maxc} "
                     f"({', '.join(names)})")
    if maxper is not None:
        for t in sorted(set(names)):
            n = names.count(t)
            if n > maxper:
                fails.append(f"{cid}: {t} called {n} times against a cap of {maxper}")
    for tool, must in argmust.items():
        seen = [a for (nm, a) in args_of(trace) if nm == tool]
        if not seen:
            fails.append(f"{cid}: args_must names {tool}, which was never called")
            continue
        if not any(all(a.get(k) == v for k, v in must.items()) for a in seen):
            fails.append(f"{cid}: no call to {tool} carried {json.dumps(must, sort_keys=True)}; "
                         f"saw {json.dumps(seen, sort_keys=True)[:200]}")
    return fails, names


def run(spec, base=""):
    cases = spec.get("cases") or []
    enabled = spec.get("enabled_tools") or []
    if not cases:
        print("no cases: a check with nothing in it is never a pass")
        return 2
    if enabled and not spec.get("source_enabled"):
        print("enabled_tools is given with no source_enabled: say which record field it was read "
              "from. Coverage measured against a hand-typed list checks the author's memory.")
        return 2

    fails, called_anywhere, required_anywhere = [], set(), set()
    for case in cases:
        try:
            f, names = check_case(case, base)
        except ValueError as e:
            print(f"spec: {e}")
            return 2
        fails += f
        called_anywhere |= set(names)
        required_anywhere |= set(case.get("required") or [])

    for f in fails:
        print("  FAIL " + f)

    never_required, required_never_called = [], []
    if enabled:
        never_required = sorted(t for t in enabled if t not in required_anywhere)
        required_never_called = sorted(t for t in enabled
                                       if t in required_anywhere and t not in called_anywhere)
        for t in never_required:
            print(f"  FAIL coverage: no case requires {t} — the suite has never asked anything "
                  f"that should reach it, so nobody knows whether it works")
        for t in required_never_called:
            print(f"  FAIL coverage: {t} is required by a case and was never called in any turn — "
                  f"either its description cannot be acted on, or it is dead weight")

    bad = len(fails) + len(never_required) + len(required_never_called)
    print(f"\ntool-usage: {len(cases)} cases, {len(enabled)} enabled tools, "
          f"{len(called_anywhere)} tools reached, {bad} fault(s)")
    return 1 if bad else 0


# ------------------------------------------------------------------ self-test
def _trace(tmp, name, calls):
    p = os.path.join(tmp, name)
    with open(p, "w", encoding="utf-8") as fh:
        json.dump({"tool_calls": [{"tool": t, "args": a} for t, a in calls]}, fh)
    return name


def self_test():
    import tempfile
    bad = 0
    tmp = tempfile.mkdtemp()
    _trace(tmp, "ok.json", [("list_widgets", {"shop": "north"})])
    _trace(tmp, "none.json", [])
    _trace(tmp, "lookup.json", [("list_widgets", {}), ("describe_widget_fields", {})])
    _trace(tmp, "chatty.json", [("list_widgets", {})] * 4)
    _trace(tmp, "wrongargs.json", [("list_widgets", {"shop": "south"})])

    def case(**kw):
        base = {"case": "c", "prompt": "how many widgets in the north shop?",
                "trace": "ok.json", "required": ["list_widgets"]}
        base.update(kw)
        return base

    def want(label, spec, code):
        nonlocal bad
        got = run(spec, tmp)
        if got == code:
            print(f"ok     {label}\n")
        else:
            bad += 1
            print(f"FAIL   {label}: exit {got}, wanted {code}\n")

    want("the required tool was called", {"cases": [case()]}, 0)
    want("THE REFUSAL DEFECT: the turn called nothing at all",
         {"cases": [case(trace="none.json")]}, 1)
    want("a forbidden lookup was called instead of using frozen knowledge",
         {"cases": [case(trace="lookup.json", forbidden=["describe_widget_fields"],
                         forbidden_why={"describe_widget_fields": "the fields are in the instructions"})]}, 1)
    want("the same tool called four times against a cap of 1",
         {"cases": [case(trace="chatty.json", max_per_tool=1)]}, 1)
    want("more calls than the turn's budget",
         {"cases": [case(trace="chatty.json", max_calls=2)]}, 1)
    want("an argument the call had to carry and did not",
         {"cases": [case(trace="wrongargs.json", args_must={"list_widgets": {"shop": "north"}})]}, 1)
    want("an argument the call did carry",
         {"cases": [case(args_must={"list_widgets": {"shop": "north"}})]}, 0)
    want("a missing trace is a fault, not a skip",
         {"cases": [case(trace="gone.json")]}, 1)
    want("COVERAGE: an enabled tool no case requires",
         {"cases": [case()], "enabled_tools": ["list_widgets", "retire_widget"],
          "source_enabled": "agent record tools[], enabled true"}, 1)
    want("COVERAGE: a tool a case requires and no turn ever called",
         {"cases": [case(), case(case="c2", trace="none.json", required=["retire_widget"])],
          "enabled_tools": ["list_widgets", "retire_widget"],
          "source_enabled": "agent record tools[], enabled true"}, 1)
    want("coverage clean when every enabled tool is required and reached",
         {"cases": [case()], "enabled_tools": ["list_widgets"],
          "source_enabled": "agent record tools[], enabled true"}, 0)
    want("enabled_tools with no source is refused",
         {"cases": [case()], "enabled_tools": ["list_widgets"]}, 2)
    want("a case that asserts nothing", {"cases": [{"case": "c", "prompt": "x", "trace": "ok.json"}]}, 2)
    want("a tool both required and forbidden",
         {"cases": [case(forbidden=["list_widgets"])]}, 2)
    want("a case with no prompt", {"cases": [case(prompt="")]}, 2)
    want("an empty spec is never a pass", {"cases": []}, 2)

    if bad:
        print(f"{bad} self-test(s) failed")
        return 1
    print("tool_usage.py self-test clean")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec")
    ap.add_argument("--dir", default="")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.spec:
        ap.error("--spec or --self-test")
    return run(load(a.spec), a.dir)


if __name__ == "__main__":
    sys.exit(main())
