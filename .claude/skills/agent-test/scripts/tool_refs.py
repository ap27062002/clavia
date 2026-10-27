#!/usr/bin/env python3
"""C11. Compare a tool description with the description it points at.

    python3 tool_refs.py --spec <tool-refs.json>
    python3 tool_refs.py --self-test

The general fault this exists for, in words that name no product:

    Two tool descriptions that name each other are one contract, and nothing compares
    them. One description routes the caller to a second tool, for a purpose, with an
    argument shape. The second tool may not exist under that name any more, may be
    switched off, may not take that argument, or may forbid the caller from building it
    at all. Nothing asserts the two agree, so a contradiction between two descriptions
    costs the caller a whole area of reads rather than one call.

C10 compares a description with its own implementation. This compares a description with
the description it points at — the same family, one step out.

It bites harder than it looks because the caller is a language model, and a pointer is an
instruction to it. Sent to a tool that is not there, it does not stop: it tries
neighbouring tools, guesses id values, invents a placeholder argument, and answers
confidently from whatever it last read. The symptom is a long, plausible, wrong answer,
and there is no error anywhere in the trace that names the broken pointer.

What is asserted, per reference found in a description:

  1. the tool it names is in the captured tool list (not renamed, not misspelled, not
     merely planned);
  2. that tool is switched on;
  3. the argument the referrer tells the caller to pass is one the named tool declares;
  4. the named tool's own description does not forbid the caller from constructing that
     argument;
  5. no tool routes the caller to itself;
  6. every tool record says which read it came from.

What is PARKED, never failed: a tool whose `enabled` state the read did not return
(`"unknown"`). An unknown read is not evidence that something is off; it is evidence that
the read was partial, and reporting it as a regression teaches a team to ignore its own
suite. Parked values are named, and the check reads `not-run` with its reason.

No turn is needed: every side is a statement the platform holds — the tool descriptions
on the agent record — so this runs with no model call. The spec names the read each
description came from, and a record with no source is a fault.

Exit 0 when every reference agrees, 1 on a disagreement, 2 on a spec that cannot be read
or that holds no cross-reference at all, 3 when nothing failed and something is parked.
"""
import argparse
import json
import os
import re
import sys

NAME = r"[a-z][a-z0-9_]{2,62}"
# A routing sentence: a verb that sends the caller somewhere, then a tool name. The name
# must be quoted, backticked, or a tool the spec really holds — otherwise ordinary prose
# ("use the newest one") would read as a pointer.
ROUTE = re.compile(
    r"\b(?:use|uses|call|calls|see|try|ask|query|prefer|read|fetch|check|consult|go to)\s+"
    r"(?:the\s+)?(?P<q>[`\"']?)(?P<tool>" + NAME + r")(?P=q)", re.I)
QUOTED_TOKEN = re.compile(r"[`\"'](" + NAME + r")[`\"']")
WITH_ARG = re.compile(r"\bwith\s+(?:(?:its|the|a|an)\s+)?[`\"']?(" + NAME + r")[`\"']?", re.I)
SENTENCE = re.compile(r"[^.;!?\n]+")
# A sentence that forbids the caller from building a value themselves.
FORBID = re.compile(
    r"\b(?:do not|don't|never|cannot|can't|must not|may not|do not ever)\b[^.;]{0,120}?"
    r"\b(?:construct|build|guess|invent|make up|supply|pass|provide|set|specify|write)\b"
    r"|\bmust (?:come|be read|be taken|be obtained) from\b"
    r"|\bis not (?:caller|user)[- ]suppl", re.I)
TOOL_KEYS = ["tool", "description", "source"]


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def sentences(text):
    return [s.strip() for s in SENTENCE.findall(text or "") if s.strip()]


def references(tool, description, known):
    """Every cross-reference one description makes: {to, arg, sentence}."""
    out, seen = [], set()
    for s in sentences(description):
        for m in ROUTE.finditer(s):
            target = m.group("tool")
            quoted = bool(m.group("q"))
            if not quoted and target not in known:
                continue
            if target == tool and not quoted and target not in known:
                continue
            arg = None
            for am in WITH_ARG.finditer(s):
                cand = am.group(1)
                if cand != target:
                    arg = cand
                    break
            if arg is None:
                for qm in QUOTED_TOKEN.finditer(s):
                    if qm.group(1) not in known and qm.group(1) != target:
                        arg = qm.group(1)
                        break
            key = (target, arg, s)
            if key in seen:
                continue
            seen.add(key)
            out.append({"from": tool, "to": target, "arg": arg, "sentence": s})
    return out


def forbids(description, arg):
    """The target's own sentence that forbids the caller constructing `arg`, or None."""
    if not arg:
        return None
    for s in sentences(description):
        if re.search(r"\b" + re.escape(arg) + r"\b", s) and FORBID.search(s):
            return s
    return None


def run(spec):
    """(faults, parked, read) for one captured set of tool descriptions."""
    faults, parked = [], []
    tools = spec["tools"] if isinstance(spec, dict) else spec
    by_name = {}
    for rec in tools:
        for k in TOOL_KEYS:
            if not str(rec.get(k, "")).strip():
                faults.append(f"a tool record has no {k}: a description with no named read is "
                              "not evidence of what the caller is told")
        name = str(rec.get("tool", "")).strip()
        if name:
            by_name[name] = rec
    known = set(by_name)
    refs = []
    for name, rec in by_name.items():
        refs += references(name, rec.get("description", ""), known)

    for r in refs:
        where = f"{r['from']} routes the caller to {r['to']!r}"
        if r["to"] == r["from"]:
            faults.append(f"{where}, which is itself: the pointer sends the caller nowhere, and "
                          "the capability it promises has no second tool behind it")
            continue
        target = by_name.get(r["to"])
        if target is None:
            faults.append(f"{where}, and no tool of that name is in the captured tool list. "
                          "Renamed, never bound, or misspelled — either way the caller is sent "
                          "somewhere that is not there, and will answer from something else")
            continue
        enabled = target.get("enabled")
        if isinstance(enabled, str) and enabled.strip().lower() == "unknown":
            parked.append(f"{where}, and the read did not say whether {r['to']!r} is switched "
                          "on. Parked: a partial read is not evidence that something is off")
        elif enabled is False:
            faults.append(f"{where}, and {r['to']!r} is switched off. The pointer is live and "
                          "the tool behind it is not")
        if r["arg"]:
            params = [str(p).strip() for p in (target.get("params") or [])]
            if params and r["arg"] not in params:
                faults.append(f"{where} with {r['arg']!r}, which {r['to']!r} does not take "
                              f"(it takes {params}). The caller will invent a value for a "
                              "parameter that is not there")
            sent = forbids(target.get("description", ""), r["arg"])
            if sent:
                faults.append(f"{where} with {r['arg']!r}, and {r['to']!r}'s own description "
                              f"forbids the caller from building it: {sent!r}. Two descriptions "
                              "that name each other are one contract, and this one contradicts "
                              "itself: the caller is told to pass what it is told it may not make")
    return faults, parked, {"tools": sorted(known),
                            "disabled": sorted(n for n, r in by_name.items()
                                               if r.get("enabled") is False),
                            "references": refs}


def self_test():
    def t(name, description, params=None, enabled=True):
        return {"tool": name, "description": description, "params": params or [],
                "enabled": enabled, "source": f"get_agent(ag_0012): tools[{name}]"}

    clean = [
        t("resolve_widget",
          "Find one widget by name. For whether a shop is open, use `shop_list` with `shop_code`.",
          ["name"]),
        t("shop_list", "List every shop and whether it is open. Takes `shop_code`.", ["shop_code"]),
    ]

    def swap(recs, name, **kw):
        out = []
        for r in recs:
            r = dict(r)
            if r["tool"] == name:
                r.update(kw)
            out.append(r)
        return out

    cases = [
        ("a pointer to a tool that exists, is on, and takes the argument", clean, "pass"),
        ("a pointer to a tool that is not in the tool list",
         swap(clean, "shop_list", tool="shop_index"), "fail"),
        ("a pointer to a tool that is switched off",
         swap(clean, "shop_list", enabled=False), "fail"),
        ("a pointer to a tool whose enabled state the read did not return",
         swap(clean, "shop_list", enabled="unknown"), "parked"),
        ("a pointer naming an argument the named tool does not take",
         swap(clean, "shop_list", params=["shop_id"]), "fail"),
        ("a pointer to a tool whose own description forbids building that argument",
         swap(clean, "shop_list",
              description="List every shop. Do not construct `shop_code` yourself; it must "
                          "come from a widget record."), "fail"),
        ("a tool that routes the caller to itself",
         [t("resolve_widget", "Find one widget. For stock, use `resolve_widget` with `sku`.",
            ["name", "sku"])], "fail"),
        ("a tool record with no source",
         swap(clean, "shop_list", source=""), "fail"),
        ("ordinary prose that happens to use a routing verb is not read as a pointer",
         [t("resolve_widget", "Find one widget by name. Use the newest record when two match.",
            ["name"])], "pass"),
        ("a pointer with no argument still checks the tool exists and is on",
         [t("resolve_widget", "Find one widget. For opening hours, see `shop_list`.", ["name"]),
          t("shop_list", "List every shop.", ["shop_code"], enabled=False)], "fail"),
    ]
    bad = 0
    for label, spec, want in cases:
        faults, parked, _ = run(spec)
        got = "fail" if faults else ("parked" if parked else "pass")
        if got != want:
            bad += 1
            print(f"SELF-TEST FAIL: {label} — expected {want}, got {got}: {(faults or parked)[:1]}")
        else:
            print(f"ok: {label}")
    print("self-test clean" if not bad else f"{bad} self-test failure(s)")
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--spec", help="JSON: the captured tool descriptions of one agent")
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
    tools = spec.get("tools") if isinstance(spec, dict) else spec
    if not isinstance(tools, list) or not tools:
        print("the spec must hold the captured tool descriptions of the agent, as a list. "
              "An empty list is never a pass: a tool set read as empty is the same text as a "
              "read of the wrong record field")
        return 2
    faults, parked, read = run(spec)
    for f in faults:
        print(f"FAULT {f}")
    for pk in parked:
        print(f"PARKED {pk}")
    if not read["references"]:
        print("no cross-reference found in any description. That is not a pass: either the "
              "descriptions were read from the wrong field, or this agent's tools really do "
              "point at nothing, which the suite records as not-run with that reason")
        return 2
    print(f"tools={json.dumps(read['tools'])} references="
          f"{json.dumps([{k: r[k] for k in ('from', 'to', 'arg')} for r in read['references']])}")
    verdict = "FAIL" if faults else ("PARKED" if parked else "PASS")
    print(f"RESULT: {verdict} ({len(faults)} fault(s), {len(parked)} parked, "
          f"{len(read['references'])} reference(s) checked)")
    return 1 if faults else (3 if parked else 0)


if __name__ == "__main__":
    sys.exit(main())
