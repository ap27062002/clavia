#!/usr/bin/env python3
"""dev-loop pick (batch mode): decide which tickets may run in one branch/PR together.

    python3 batch_plan.py --tickets tickets.json

`tickets.json` is a list of one record per ticket, each already known from `pick`'s own reads
(the Atlas issue, its slice's gaps, `chg.md` once check-today has run), shaped:

    {
      "ticket": "TB-288",
      "slice": "slice.form-clone",
      "module": "form",
      "path": "short" | "full",        # size_slice.py's own answer
      "severity": "normal",            # the slice's worst gap severity (atlas_common's slice_severity)
      "pm_question_open": false,
      "files": ["be:entities/WORKFLOW_DEFINITION/6abd..._8.json", "fe:app/src/..."]
    }

`files` is every code path the ticket's slice names, read from its `today.md`'s "Code read"
table (short path) or from its gap rows' `source` lines (full line) — the same paths
`check_scope.py` already treats as the ticket's own.

A script decides, never a feeling (dev-loop SKILL.md, "Short path vs. full line" rule; LINE.md
rule 3). This script never talks to Atlas or git itself — every fact it needs is passed in, so
it can be tested with a fixture and so the caller (an agent that already read Atlas) stays the
one source of each input fact.

Prints one JSON object to stdout:

    {"batches": [{"tickets": ["TB-288", "TB-289"], "path": "short",
                   "reason": "same module (form), no open door"}]}

and the same, one line per batch, in plain words, to stderr.

Rules (agreed with the owner, dev-loop SKILL.md "Batch mode"):
  1. A ticket with an open PM question is refused: it gets its own single-ticket batch.
  2. A ticket whose slice's severity is law / one-way-door / privacy / part-way goes alone
     (same door severities `atlas_common.DOOR_SEVERITIES` treats as "needs a PM").
  3. Two tickets may share a batch only when they are the same path (both short or both full)
     and either the same module or at least one shared file.
  4. A batch holds at most 5 tickets. A connected group bigger than 5 is cut into chunks of 5.
  5. Anything left unpaired becomes its own single-ticket batch, with the reason it did not join
     anything (not silently dropped).
"""
import argparse
import json
import sys

DOOR_SEVERITIES = {"law", "one-way-door", "privacy", "part-way"}
MAX_BATCH = 5


class DoorRefused(Exception):
    pass


def validate(t):
    for key in ("ticket", "slice", "module", "path", "severity"):
        if key not in t:
            raise ValueError(f"ticket record missing {key!r}: {t}")
    if t["path"] not in ("short", "full"):
        raise ValueError(f"{t['ticket']}: path must be 'short' or 'full', got {t['path']!r}")


def alone_reason(t):
    """None if the ticket is a normal candidate for grouping; else why it must go alone."""
    if t.get("pm_question_open"):
        return "open PM question: must go alone, no batch can include it until it is answered"
    if t.get("severity") in DOOR_SEVERITIES:
        return (f"severity '{t['severity']}' is a one-way-door kind "
                "(law / one-way-door / privacy / part-way): must go alone, same rule `atlas_common` "
                "uses for 'needs a PM'")
    return None


def shares(a, b):
    """True when two eligible tickets may share a batch: same path, and same module or a
    shared file."""
    if a["path"] != b["path"]:
        return False
    if a["module"] == b["module"]:
        return True
    fa, fb = set(a.get("files", [])), set(b.get("files", []))
    return bool(fa & fb)


def link_reason(a, b):
    if a["module"] == b["module"]:
        return f"same module ({a['module']})"
    fa, fb = set(a.get("files", [])), set(b.get("files", []))
    shared = fa & fb
    return f"shares code file(s): {sorted(shared)}"


def union_find(tickets):
    """Group eligible tickets into connected components by `shares`. Returns list of lists of
    ticket records, each component in input order, plus a dict {ticket_id: [reasons]} of why
    each pair in the component is linked (for the printed reason)."""
    parent = {t["ticket"]: t["ticket"] for t in tickets}

    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x

    def union(x, y):
        rx, ry = find(x), find(y)
        if rx != ry:
            parent[ry] = rx

    edges = []
    n = len(tickets)
    for i in range(n):
        for j in range(i + 1, n):
            a, b = tickets[i], tickets[j]
            if shares(a, b):
                union(a["ticket"], b["ticket"])
                edges.append((a["ticket"], b["ticket"], link_reason(a, b)))

    groups = {}
    for t in tickets:
        groups.setdefault(find(t["ticket"]), []).append(t)
    return list(groups.values()), edges


def chunk(lst, size):
    for i in range(0, len(lst), size):
        yield lst[i:i + size]


def plan(tickets):
    """Returns (batches, singles) where each batch is {"tickets": [...], "path", "reason"}
    and singles are the same shape with len(tickets) == 1."""
    for t in tickets:
        validate(t)

    out = []
    eligible = []
    for t in tickets:
        why = alone_reason(t)
        if why:
            out.append({"tickets": [t["ticket"]], "path": t["path"], "reason": why})
        else:
            eligible.append(t)

    # group only within the same path, so a connected component never mixes short and full
    for path in ("short", "full"):
        same_path = [t for t in eligible if t["path"] == path]
        if not same_path:
            continue
        groups, edges = union_find(same_path)
        edge_reasons = {}
        for a, b, reason in edges:
            edge_reasons.setdefault(a, []).append(reason)
            edge_reasons.setdefault(b, []).append(reason)
        for group in groups:
            ids = [t["ticket"] for t in group]
            if len(group) == 1:
                out.append({
                    "tickets": ids, "path": path,
                    "reason": "no shared module or file with another eligible ticket on the "
                               "same path",
                })
                continue
            if len(group) > MAX_BATCH:
                for part in chunk(group, MAX_BATCH):
                    part_ids = [t["ticket"] for t in part]
                    out.append({
                        "tickets": part_ids, "path": path,
                        "reason": (f"{len(group)} tickets form one connected group but a batch "
                                   f"holds at most {MAX_BATCH}; split into chunks of "
                                   f"{MAX_BATCH}"),
                    })
                continue
            reasons = sorted(set(r for i in ids for r in edge_reasons.get(i, [])))
            out.append({"tickets": ids, "path": path, "reason": "; ".join(reasons)})

    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tickets", required=True, help="JSON file: a list of ticket records")
    args = ap.parse_args()

    with open(args.tickets, encoding="utf-8") as fh:
        tickets = json.load(fh)
    if not isinstance(tickets, list) or not tickets:
        sys.exit("--tickets must be a non-empty JSON list")

    batches = plan(tickets)
    print(json.dumps({"batches": batches}, indent=2))

    for b in batches:
        kind = "batch" if len(b["tickets"]) > 1 else "single"
        print(f"- [{kind}, {b['path']}] {', '.join(b['tickets'])} -- {b['reason']}",
              file=sys.stderr)


if __name__ == "__main__":
    main()
