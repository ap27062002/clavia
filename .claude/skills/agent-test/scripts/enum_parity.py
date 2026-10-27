#!/usr/bin/env python3
"""C10. Compare the values a tool description offers with the values its implementation accepts.

    python3 enum_parity.py --spec <tools.json>
    python3 enum_parity.py --self-test

The general fault this exists for, in words that name no product:

    A tool description enumerates the values a parameter accepts. The implementation
    behind it keeps its own allow-list of the same values. Nothing compares the two, so
    a value the description offers and the implementation refuses is invisible until a
    caller hits it.

It bites harder than it looks because the caller is a language model. It reads the
description as the contract, and has no way to discover the real allow-list except by
being refused — and a well-behaved model, once refused, declines to present a partial
answer. The symptom is a careful-sounding non-answer, which reads as the model being
obtuse rather than as a broken tool.

Both directions are a fault:

  - advertised but refused: the description offers a value the allow-list does not hold.
    Every call with it is rejected.
  - accepted but never advertised: the allow-list holds a value the description never
    mentions. It is a capability the model will never use — the same defect, pointing
    the other way.

A third direction runs when the spec names `stored_values` (the distinct values really
present in the data, read from the store): a value that exists in the data and is not in
the allow-list, with no reason written beside it, is a fault. That is the shape in which
this bug is normally met.

A deliberate exclusion must stay distinguishable from a forgotten one, and the
convention is already in use: the excluded value carries its reason in a comment beside
the allow-list.

    const okKinds = ["bolt", "cap", "pin"];  // gift_card: never stocked as a widget kind

A value named in such a comment, with a real reason, is a deliberate exclusion: it is
allowed to be absent from the allow-list. It is NOT allowed to be offered by the
description (that would still refuse the caller), and it is not allowed to be in the
allow-list as well (the code and the comment would disagree). So the reason weakens
nothing: it only separates "we decided" from "we forgot".

Nothing here asserts on prose the model wrote. Both sides are statements the PLATFORM
holds: the tool description on the agent record, and the allow-list in the deployed
implementation. The spec says which read each came from, and a read with no source is a
fault.

## The live half: two documents agreeing is not the path working

Every comparison above is between STATEMENTS. Both sides can agree with each other and
still be wrong about reality: the value is accepted at the gate and the call returns
nothing anyway, because the store spells it differently, a scope filter drops it, or the
branch behind it was never finished. The check reads green and the capability is dead.

So a case may carry `live_probe`: the call that was made once per agreed value, and what
came back.

    "live_probe": {
      "call": "trigger_workflow_run(wf_0007): input {kind: <value>}",
      "manifest_captured_at": "2026-01-12T09:30:00Z",
      "probes": {
        "bolt": {"outcome": "returned", "rows": 180, "expect": "floor:1", "at": "..."},
        "cap":  {"outcome": "returned", "rows": 142, "expect": "floor:1", "at": "..."},
        "pin":  {"outcome": "refused", "error": "bad_request: kind 'pin' not accepted", "at": "..."}
      }
    }

Four outcomes, and the difference between two of them is the whole design:

  - `returned` — the call came back without refusing the value. The value is proved live.
  - `refused` — the value was rejected at run time though both documents advertise it.
    A FAULT, and the one this half exists for.
  - `moved` — the data behind the probe is not what the manifest froze. PARKED, never a
    fault (see below).
  - `not-run` — the call could not be made. PARKED, with a reason of two words or more.

**A moved value parks its case; it never fails it.** A count that changed is a different
event from a wrong answer against a true count, and reporting drift as a regression is
how a team learns to ignore its own suite: the first red run is investigated, the third
is not, and the real regression lands on a day nobody is reading. So an empty or changed
result is parked and named; only a refusal that rejects the value is a fault.
`expect` is `floor:<n>` (at least n rows; for a count that only grows) or `exact:<n>`.

**A case with no `live_probe` is parked, not passed.** That is the point of this half: a
static comparison cannot report PASS on a path nothing ever called. It also makes the
no-tenant case honest — at authoring time, when the manifest exists and nothing has been
called yet, the case reads `parked`, which maps to a `not-run: <reason>` row, never a
green pass and never a red fail.

A probe read before `manifest_captured_at` is a fault, not drift: a read older than the
values it is compared against is stale evidence, and staleness is not a moved fixture.

Exit 0 when every case passes, 1 when any case has a fault, 2 on a spec that cannot be
read, 3 when nothing failed but at least one value is parked.
"""
import argparse
import json
import os
import re
import sys

# A value is a lowercase identifier. Prose quoted in a description ("Widget Store") is
# not a value, so this shape keeps ordinary writing out of the extracted set.
VALUE = re.compile(r"^[a-z][a-z0-9_.-]{1,62}$")
QUOTED = re.compile(r"\"([^\"\n]{1,64})\"|'([^'\n]{1,64})'|`([^`\n]{1,64})`")
BRACKET = re.compile(r"\[([^\[\]\n]{0,400})\]")
COMMENT = re.compile(r"//[^\n]*|#[^\n]*|/\*.*?\*/", re.S)
# `<value>: <reason>` inside a comment. The reason must read as a reason: two words or
# more. "gift_card: todo" is not a decision, it is a note to self.
REASON = re.compile(r"\b([a-z][a-z0-9_.-]{1,62})\s*[:–—-]\s*([^\n]{8,})")
MIN_REASON_WORDS = 2
NEED_KEYS = ["case", "tool", "param", "description", "description_source",
             "allow_list_code", "allow_list_source"]
# The live half. `returned` is the only outcome that proves the path; `refused` is the
# fault it exists for; the other two park the case instead of failing it.
OUTCOMES = {"returned", "refused", "moved", "not-run"}
EXPECT = re.compile(r"^(floor|exact):(\d+)$")


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def tokens(text):
    """Every value-shaped token in a piece of text: quoted, backticked, or in a [..] list."""
    out = []
    for m in QUOTED.finditer(text or ""):
        out.append(next(g for g in m.groups() if g is not None))
    for m in BRACKET.finditer(text or ""):
        for part in m.group(1).split(","):
            out.append(part.strip().strip("\"'`"))
    return [t for t in out if VALUE.match(t or "")]


def offered_values(description):
    """The values a description enumerates, in the order it names them, deduplicated."""
    seen, out = set(), []
    for t in tokens(description):
        if t not in seen:
            seen.add(t)
            out.append(t)
    return out


def split_code(code):
    """The implementation text with its comments removed, and the comment text on its own."""
    comments = "\n".join(m.group(0) for m in COMMENT.finditer(code or ""))
    return COMMENT.sub(" ", code or ""), comments


def allowed_values(code):
    bare, _ = split_code(code)
    seen, out = set(), []
    for t in tokens(bare):
        if t not in seen:
            seen.add(t)
            out.append(t)
    return out


def excluded_on_purpose(code):
    """{value: reason} for each value a comment beside the allow-list excludes, with a reason."""
    _, comments = split_code(code)
    out = {}
    for m in REASON.finditer(comments):
        value, reason = m.group(1), m.group(2).strip()
        if len(reason.split()) >= MIN_REASON_WORDS and value not in out:
            out[value] = reason
    return out


def live(case, offered, allowed, excluded):
    """The live half: faults and parked lines for one case's `live_probe`.

    A refusal of a value both documents advertise is a fault. A result that moved, or a
    call that could not be made, is PARKED: drift reported as a regression teaches a team
    to ignore its own suite, and a value whose data changed is a different event from a
    value the implementation refuses.
    """
    faults, parked = [], []
    agreed = sorted(set(offered) & set(allowed))
    lp = case.get("live_probe")
    if not lp:
        parked.append("no live_probe: the two documents agree and nothing ever called the "
                      f"tool with {agreed}. Two statements agreeing is not the path working — "
                      "a value both sides advertise can still be refused further in, by the "
                      "store, by a scope filter, or by a branch nobody finished. Parked, not "
                      "passed: a static comparison may not report a live call it never made")
        return faults, parked
    if not isinstance(lp, dict):
        faults.append("live_probe is not an object with `call`, `manifest_captured_at` and `probes`")
        return faults, parked
    if not str(lp.get("call", "")).strip():
        faults.append("live_probe has no call: a call with no named source is not evidence")
    frozen = str(lp.get("manifest_captured_at", "")).strip()
    if not frozen:
        faults.append("live_probe has no manifest_captured_at: without the instant the expected "
                      "values were frozen, a stale read cannot be told from a fresh one")
    probes = lp.get("probes") or {}
    if not isinstance(probes, dict):
        faults.append("live_probe.probes is not an object of value: result")
        return faults, parked

    for v in agreed:
        pr = probes.get(v)
        if not isinstance(pr, dict):
            parked.append(f"{v!r} is advertised by the description and held by the allow-list, "
                          "and no live call was made with it")
            continue
        outcome = str(pr.get("outcome", "")).strip()
        at = str(pr.get("at", "")).strip()
        if outcome not in OUTCOMES:
            faults.append(f"{v!r} has outcome {outcome!r}: one of {', '.join(sorted(OUTCOMES))}")
            continue
        if not at:
            faults.append(f"{v!r} has no `at` time: a probe with no read time is not evidence")
        elif frozen and at < frozen:
            faults.append(f"{v!r} was probed at {at}, before the manifest was frozen at {frozen}: "
                          "a read older than the values it is compared against is stale evidence, "
                          "which is not a moved fixture and is not excused as one")
        if outcome == "refused":
            faults.append(f"advertised, allowed, and refused at run time: {v!r} is offered by the "
                          "description and held by the allow-list, and the call with it came back "
                          f"{str(pr.get('error') or 'refused')!r}. Both documents agree and the "
                          "capability is dead")
        elif outcome == "moved":
            parked.append(f"{v!r}: the data behind this probe moved from the manifest "
                          f"({pr.get('note') or 'no note'}). Parked, not failed: a value that "
                          "changed is not a wrong answer about a true value")
        elif outcome == "not-run":
            reason = str(pr.get("reason") or "").strip()
            if len(reason.split()) < MIN_REASON_WORDS:
                faults.append(f"{v!r} is not-run with no reason: a call nobody could make says "
                              "why, or it cannot be told from one nobody tried")
            else:
                parked.append(f"{v!r} was not called: {reason}")
        else:  # returned
            exp = str(pr.get("expect", "")).strip()
            m = EXPECT.match(exp)
            rows = pr.get("rows")
            if not m:
                faults.append(f"{v!r} returned with expect {exp!r}: write floor:<n> or exact:<n>, "
                              "or a return of nothing reads as a pass")
            elif not isinstance(rows, int):
                faults.append(f"{v!r} returned with no integer row count: an empty result is the "
                              "same text as a value that silently matches nothing")
            else:
                kind, n = m.group(1), int(m.group(2))
                if (kind == "floor" and rows < n) or (kind == "exact" and rows != n):
                    parked.append(f"{v!r} returned {rows} row(s) against {exp}: the fixture moved. "
                                  "Parked, not failed — only a refusal of the value is a fault")

    for v in sorted(set(probes) - set(agreed)):
        pr = probes[v] if isinstance(probes[v], dict) else {}
        if str(pr.get("outcome", "")).strip() == "returned":
            if v in excluded:
                faults.append(f"excluded on paper, returned at run time: a comment beside the "
                              f"allow-list says {v!r} is excluded ({excluded[v]}) and the call "
                              "with it came back. The comment, the allow-list read, or both are wrong")
            elif v not in allowed:
                faults.append(f"refused on paper, returned at run time: {v!r} is not in the "
                              "allow-list that was read, and the call with it came back. The "
                              "allow-list read is of the wrong code, or the gate is not the only one")
    return faults, parked


def one(case):
    """One tool parameter: its faults, its parked values, and the sets that were read.

    Empty faults and empty parked means it passes. Faults are disagreements; parked is
    drift or a call nobody made, which is never reported as a regression.
    """
    faults = []
    for k in NEED_KEYS:
        if not str(case.get(k, "")).strip():
            faults.append(f"the case has no {k}: a comparison with no source is not evidence")
    if faults:
        return faults, [], {}

    offered = offered_values(case["description"])
    allowed = allowed_values(case["allow_list_code"])
    excluded = excluded_on_purpose(case["allow_list_code"])
    stored = case.get("stored_values") or {}
    if isinstance(stored, list):
        stored = {v: None for v in stored}

    if not offered:
        faults.append("the description enumerates no value: either it does not state the "
                      "contract the caller reads, or the values are not quoted so nothing "
                      "can read them. An empty side is never a pass")
    if not allowed:
        faults.append("the implementation's allow-list reads as empty: that is the same text "
                      "as a wrong read of it, so it is never a pass")
    if faults:
        return faults, [], {"offered": offered, "allowed": allowed, "excluded": excluded}

    for v in sorted(set(offered) - set(allowed)):
        if v in excluded:
            faults.append(f"advertised but deliberately refused: the description offers {v!r} "
                          f"while the implementation excludes it on purpose ({excluded[v]}). "
                          "Every call with it is refused: take it out of the description")
        else:
            faults.append(f"advertised but refused: the description offers {v!r} and the "
                          "allow-list does not hold it. Every call with it comes back a bad "
                          "request, and the caller has no way to find that out but to be refused")
    for v in sorted(set(allowed) - set(offered)):
        faults.append(f"accepted but never advertised: the allow-list holds {v!r} and the "
                      "description never mentions it. The caller will never use it")
    for v in sorted(set(allowed) & set(excluded)):
        faults.append(f"the allow-list holds {v!r} and a comment beside it says it is excluded "
                      f"({excluded[v]}): the code and its reason disagree")
    for v in sorted(set(stored) - set(allowed)):
        if v in excluded:
            continue
        count = stored.get(v)
        faults.append(f"refused with no reason given: {v!r} exists in the data"
                      + (f" ({count} rows)" if count else "")
                      + " and the allow-list refuses it, with no reason written beside it. "
                        "Add it, or write the reason next to the allow-list so a decision is "
                        "not read as an oversight")
    lf, parked = live(case, offered, allowed, excluded)
    faults += lf
    return faults, parked, {"offered": offered, "allowed": allowed, "excluded": excluded,
                            "stored": sorted(stored),
                            "probed": sorted((case.get("live_probe") or {}).get("probes") or {})}


def run(spec):
    return [(c.get("case") or c.get("tool") or "?",) + one(c) for c in spec]


def self_test():
    clean = {
        "case": "case.enum-kind", "tool": "find_widget", "param": "kind",
        "description": 'Which kind of widget. One of "bolt", "cap", "pin".',
        "description_source": "get_agent(ag_0012): tools[0].description",
        "allow_list_code": 'const okKinds = ["bolt", "cap", "pin"];',
        "allow_list_source": "open_workflow(wf_0007): node check_kind, okKinds",
        "live_probe": {
            "call": "trigger_workflow_run(wf_0007): input {kind: <value>}",
            "manifest_captured_at": "2026-01-10T00:00:00Z",
            "probes": {
                "bolt": {"outcome": "returned", "rows": 120, "expect": "floor:1",
                         "at": "2026-01-12T10:35:02Z"},
                "cap": {"outcome": "returned", "rows": 90, "expect": "floor:1",
                        "at": "2026-01-12T10:35:09Z"},
                "pin": {"outcome": "returned", "rows": 70, "expect": "floor:1",
                        "at": "2026-01-12T10:35:14Z"},
            },
        },
    }

    def probe(**kw):
        """The clean live_probe with one value's probe replaced."""
        d = dict(clean["live_probe"])
        d["probes"] = dict(d["probes"])
        d["probes"].update(kw)
        return d

    def with_(**kw):
        d = dict(clean)
        d.update(kw)
        return d

    # Each case says what it must come to: "pass", "fail" (a disagreement) or "parked"
    # (drift, or a call nobody made — never reported as a regression).
    cases = [
        ("the two sides agree, and every agreed value returned live", clean, "pass"),
        ("a value the description offers and the code refuses",
         with_(description='One of "bolt", "cap", "pin", "sprocket".'), "fail"),
        ("a value the code accepts and the description never names",
         with_(allow_list_code='const okKinds = ["bolt", "cap", "pin", "sprocket"];'), "fail"),
        ("backticks and a bracket list read the same as quotes",
         with_(description="Which kind: `bolt`, `cap`, `pin`.",
               allow_list_code="okKinds = [ bolt, cap, pin ]"), "pass"),
        ("prose quoted in the description is not read as a value",
         with_(description='Search the "Widget Store". One of "bolt", "cap", "pin".'), "pass"),
        ("a value in the data that the allow-list refuses, with no reason",
         with_(stored_values={"bolt": 120, "cap": 90, "pin": 70, "gift_card": 4}), "fail"),
        ("the same value, with its reason beside the allow-list, is a deliberate exclusion",
         with_(stored_values={"bolt": 120, "cap": 90, "pin": 70, "gift_card": 4},
               allow_list_code='const okKinds = ["bolt", "cap", "pin"];  '
                               '// gift_card: sold as credit, never stocked as a widget kind'),
         "pass"),
        ("a reason that is not a reason does not excuse it",
         with_(stored_values={"bolt": 1, "cap": 1, "pin": 1, "gift_card": 4},
               allow_list_code='const okKinds = ["bolt", "cap", "pin"];  // gift_card: todo'), "fail"),
        ("a deliberately excluded value is still a fault while the description offers it",
         with_(description='One of "bolt", "cap", "pin", "gift_card".',
               allow_list_code='const okKinds = ["bolt", "cap", "pin"];  '
                               '// gift_card: sold as credit, never stocked as a widget kind'),
         "fail"),
        ("the allow-list and its own comment disagree",
         with_(description='One of "bolt", "cap", "pin", "gift_card".',
               allow_list_code='const okKinds = ["bolt", "cap", "pin", "gift_card"];  '
                               '// gift_card: sold as credit, never stocked as a widget kind'),
         "fail"),
        ("an empty allow-list is never a pass",
         with_(allow_list_code="const okKinds = [];"), "fail"),
        ("a description that enumerates nothing is never a pass",
         with_(description="Which kind of widget to look for."), "fail"),
        ("a comparison with no source for the description",
         with_(description_source=""), "fail"),
        ("a comparison with no source for the allow-list",
         with_(allow_list_source=""), "fail"),
        ("a commented-out value does not count as accepted",
         with_(allow_list_code='const okKinds = ["bolt", "cap", "pin"];  '
                               '/* "sprocket" was here; gift_card: sold as credit, not stocked */'),
         "pass"),
        # The live half. Two documents agreeing is not the path working.
        ("a case with no live call at all is parked, never passed",
         with_(live_probe=None), "parked"),
        ("a value both sides advertise, refused at run time",
         with_(live_probe=probe(pin={"outcome": "refused", "at": "2026-01-12T10:35:14Z",
                                     "error": "bad_request: kind 'pin' is not accepted"})), "fail"),
        ("an agreed value nobody called is parked, not passed",
         with_(live_probe={"call": clean["live_probe"]["call"],
                           "manifest_captured_at": "2026-01-10T00:00:00Z",
                           "probes": {k: v for k, v in clean["live_probe"]["probes"].items()
                                      if k != "pin"}}), "parked"),
        ("a moved fixture parks the value and never fails it",
         with_(live_probe=probe(pin={"outcome": "returned", "rows": 0, "expect": "floor:1",
                                     "at": "2026-01-12T10:35:14Z"})), "parked"),
        ("a value the call could not be made for, with its reason, is parked",
         with_(live_probe=probe(pin={"outcome": "not-run", "at": "2026-01-12T10:35:14Z",
                                     "reason": "the fixture tenant refused every call today"})),
         "parked"),
        ("not-run with no reason is a fault, not a park",
         with_(live_probe=probe(pin={"outcome": "not-run", "at": "2026-01-12T10:35:14Z"})), "fail"),
        ("a probe read before the manifest was frozen is stale, not drift",
         with_(live_probe=probe(pin={"outcome": "returned", "rows": 70, "expect": "floor:1",
                                     "at": "2026-01-09T10:00:00Z"})), "fail"),
        ("a returned probe with no row count is never a pass",
         with_(live_probe=probe(pin={"outcome": "returned", "expect": "floor:1",
                                     "at": "2026-01-12T10:35:14Z"})), "fail"),
        ("a returned probe with no expected count is never a pass",
         with_(live_probe=probe(pin={"outcome": "returned", "rows": 70,
                                     "at": "2026-01-12T10:35:14Z"})), "fail"),
        ("an outcome word nobody defined is a fault",
         with_(live_probe=probe(pin={"outcome": "ok", "rows": 70, "expect": "floor:1",
                                     "at": "2026-01-12T10:35:14Z"})), "fail"),
        ("a value excluded by its own comment that returns at run time is a fault",
         with_(stored_values={"bolt": 120, "cap": 90, "pin": 70, "gift_card": 4},
               allow_list_code='const okKinds = ["bolt", "cap", "pin"];  '
                               '// gift_card: sold as credit, never stocked as a widget kind',
               live_probe=probe(gift_card={"outcome": "returned", "rows": 4, "expect": "floor:1",
                                           "at": "2026-01-12T10:36:00Z"})), "fail"),
        ("a live call with no named source is not evidence",
         with_(live_probe={"manifest_captured_at": "2026-01-10T00:00:00Z",
                           "probes": clean["live_probe"]["probes"]}), "fail"),
    ]
    bad = 0
    for label, case, want in cases:
        faults, parked, _ = one(case)
        got = "fail" if faults else ("parked" if parked else "pass")
        if got != want:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — expected {want}, got {got}: "
                  f"{(faults or parked)[:1]}")
        else:
            print(f"ok: {label}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec", help="JSON list, one object per tool parameter that enumerates values")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.spec:
        ap.error("--spec or --self-test")
    if not os.path.isfile(a.spec):
        print(f"spec cannot be read: {a.spec} does not exist")
        return 2
    try:
        spec = load(a.spec)
    except (OSError, ValueError) as e:
        print(f"spec cannot be read: {e}")
        return 2
    if not isinstance(spec, list) or not spec:
        print("the spec must be a non-empty list of cases, one per tool parameter that "
              "enumerates values. No case is never a pass: a tool whose description lists "
              "values and is not in the spec is exactly the unchecked case this exists for")
        return 2
    rows = run(spec)
    failed = parked_cases = 0
    for cid, faults, parked, read_sets in rows:
        if faults:
            failed += 1
            print(f"{cid} FAIL")
            for f in faults:
                print(f"    {f}")
            for pk in parked:
                print(f"    parked: {pk}")
        elif parked:
            parked_cases += 1
            print(f"{cid} PARKED")
            for pk in parked:
                print(f"    parked: {pk}")
        else:
            print(f"{cid} pass  offered={json.dumps(read_sets.get('offered'))} "
                  f"allowed={json.dumps(read_sets.get('allowed'))} "
                  f"probed_live={json.dumps(read_sets.get('probed'))} "
                  f"excluded_on_purpose={json.dumps(sorted(read_sets.get('excluded') or {}))}")
    verdict = "FAIL" if failed else ("PARKED" if parked_cases else "PASS")
    print(f"RESULT: {verdict} ({failed} of {len(rows)} cases failed, {parked_cases} parked). "
          "A parked case is not-run with its reason: never a pass, and never a regression")
    return 1 if failed else (3 if parked_cases else 0)


if __name__ == "__main__":
    sys.exit(main())
