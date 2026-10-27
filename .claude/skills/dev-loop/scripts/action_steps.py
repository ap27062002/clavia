#!/usr/bin/env python3
"""Print only the steps one action takes inside an automation export, not the whole thing.

An automation export is a flat graph: `nodes[]` plus `edges[]`. One input field (usually
called `action`) tells the automation which job to do, and a chain of dispatch nodes near
the top reads that field and sends the run down one branch. A dispatch node is either an
`IF_ELSE` gate (its "yes" edge is one action, its "no" edge moves to the next gate) or a
`BRANCH` node (each of its "branches" is one action, its "default" edge is the one nothing
else named). `open_workflow` hands a builder the whole file (158k-180k characters for a busy
automation) when it only needs the ~2k characters for one action.

    python3 <plugin>/skills/dev-loop/scripts/action_steps.py 6ab54dc13334966910de0cf9 --action delete
    python3 <plugin>/skills/dev-loop/scripts/action_steps.py path/to/export.json --action rename

Prints the automation's name, version, total node count and the action field it trusted,
the steps common to every action ("before", e.g. input parsing), the gate(s) whose branch
matches this action, and the steps reached from each matching gate's branch. A step reached
more than once inside that walk (two gates for the same action, or two branches that join
back together) is marked `[shared]` and printed once.

Several nodes in one automation can carry a field whose name ends in "...action" without
being the automation's requested action at all - a retry loop's own "ok/refresh/wait/quota"
state, or a per-item loop's own "create/skip" decision, are not what the caller asked for;
they are the automation deciding something for itself. Naming a field `...action` is not
enough to make it the dispatch field. Before reading any gate, this script finds the ONE
real action field: among every `{{ <node>.<path>.action }}` expression some gate tests, the
one whose node is the trigger itself, or whose own parameters echo the trigger's action
output (directly, or through a chain of other nodes doing the same) - never a node that
computed its "...action" value from something else entirely. Among the fields that pass that
test, the one tested by the most gates wins. A filter on any other `...action` expression is
not an action test at all: a gate that mixes it with the real field is a mixed gate (see
below), and a gate that tests only it is not a dispatch gate - it is read as ordinary work,
the same as any non-gate step.

When no field passes that test, this script never guesses - it exits 2 naming what it
checked and rejected, rather than trusting a field that merely matches by name. A builder
reading `--action nosuchthing` must never see a false "yes": a wrong gate is worse than a
flat refusal.

ONE rule decides whether a gate POSITIVELY NAMES the value: a filter on the action field,
with operator EQUAL or IN, whose literal contains the value, inside a filter group combined
with AND - alone, or AND-ed with other tests (for example "action = archive AND refuse =
yes" positively names "archive"; the other test still decides which of the gate's edges a
real run takes, so both edges print as this action's steps, under a "mixed gate: action and
<other field>" note). Nothing else ever counts as positively naming a value:
  - NOT_EQUAL and NOT_IN never do, even two of them AND-ed together looking like a decisive
    refusal of every other action ("action != add AND action != remove") - this script does
    not trust that read.
  - A filter group whose own operator is OR never does, even when one of its OR-ed filters is
    a plain EQUAL on the action field ("action = status OR judge_status != ok").
  - A nested filter group (a filter entry that is itself another group, such as the
    OR-of-read/start/declare_winner group inside Email A/B test's `n_ecbi2` and `n_ka5te`)
    never does - this script does not parse into one.
  - An else/default edge - the path nothing else named - never does.

A gate this script cannot positively tie to the requested value is never read as a refusal
either. It is read as ordinary work: every one of its edges is walked, whatever each reaches
joins the steps already in hand. The same holds for every gate or switch case met *after* the
one gate that did positively name this action: once the walk is past that gate, this script
stops judging any further gate it meets - a pure gate on some other value included - and just
takes every edge. A step silently left out is a far worse outcome than one printed that a
real run would not take; this script always prefers the first over the second.

When no gate or switch case positively names this action at all, this script never guesses
at a fallback ("else"/"default") path - printing the wrong steps there is worse than saying
"I don't know". It exits 2 instead, naming the node the fallback path starts at (when the
chain has a real one to point to) so a builder knows where to look with `open_workflow`. This
is also what happens for a value handled only by an else branch with no gate naming it at all
(Email program approval's `unapprove`, Static list CRUD's `delete`) - this script has no way
to tell that apart from a value nobody handles, so both exit 2 the same way.

Exit 0: a real action field was found and a gate positively named this action. Exit 2: no
real action field could be found at all, or one was found but nothing positively named this
value; nothing is printed as a fallback, and the action may still exist - this script just
could not place it with certainty.
"""
import argparse
import collections
import glob
import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

_S = settings.load()
ROOT = str(_S.repo_root)
WORKFLOW_DIR = os.path.join(str(_S.folder("backend")), "entities", "WORKFLOW_DEFINITION")

# A property that reads some node's "...action" output, inside a plain `{{ }}` reference or
# embedded in a formula (`=IF(OR(ISBLANK({{ n.outputs.action }})), ...)`). Captures the node
# id and the path after it (ending in `.action`), so two expressions are "the same field"
# only when both the node AND the path match - a different node's `...action`, or the same
# node's differently-named field, is a different candidate entirely.
CANDIDATE_ACTION = re.compile(
    r"\{\{\s*([A-Za-z_][A-Za-z0-9_]*)((?:\.[A-Za-z0-9_]+|\[\d+\])*\.action)\s*\}\}", re.IGNORECASE)
FIELD_NAME = re.compile(r"([A-Za-z_][A-Za-z0-9_]*)\s*\}\}")


# ---------------------------------------------------------------- reading the export

def newest_export(automation_id, folder):
    """The highest-numbered `<automation_id>_<version>.json` file in `folder`, or None."""
    paths = glob.glob(os.path.join(folder, f"{automation_id}_*.json"))
    if not paths:
        return None
    def version(path):
        m = re.search(r"_(\d+)\.json$", path)
        return int(m.group(1)) if m else -1
    return max(paths, key=version)


def load_export(path):
    """Return (name, version, nodes-by-id, edges). A real export wraps the graph in
    `entity`; a hand-made test file may skip that wrapper and give nodes/edges directly."""
    data = json.load(open(path, encoding="utf-8"))
    entity = data.get("entity", data)
    nodes = {n["id"]: n for n in entity.get("nodes", [])}
    edges = entity.get("edges", [])
    return entity.get("name", os.path.basename(path)), entity.get("version", "?"), nodes, edges


# ---------------------------------------------------------------- finding the real action field

def candidate_action(property_text):
    """The (node, path) a filter's property names, when it reads some node's "...action"
    output - or None when this property is not about any such field at all."""
    m = CANDIDATE_ACTION.search(property_text or "")
    return (m.group(1), m.group(2)) if m else None


def filter_groups(node):
    """Every filter group this dispatch node tests, as plain filter lists - one group for an
    IF_ELSE, one per case for a BRANCH. Not a dispatch node at all: no groups."""
    if node.get("type") == "IF_ELSE":
        return [(node.get("inputs") or {}).get("filters") or []]
    if node.get("type") == "BRANCH":
        groups = []
        for b in (node.get("inputs") or {}).get("branches") or []:
            cond = (b.get("inputs") or {}).get("conditions") or {}
            groups.append(cond.get("filters") or [])
        return groups
    return []


def collect_action_candidates(nodes):
    """Every `{{ <node>.<path>.action }}` expression any IF_ELSE or BRANCH filter in this
    automation tests, mapped to the ids of the dispatch nodes that test it - before any of
    them is trusted as the automation's real action field."""
    candidates = collections.defaultdict(set)
    for nid, node in nodes.items():
        for filters in filter_groups(node):
            found = {candidate_action(f.get("property", "")) for f in filters}
            found.discard(None)
            for key in found:
                candidates[key].add(nid)
    return candidates


def node_param_text(node):
    """The JSON text of a node's own bound parameter values - where a template reference to
    another node's output would appear. A Groovy/REST action node keeps these under
    `inputs.parameters`; a "Create variables" node's `inputs` dict IS the parameter map, and
    a literal like `action: "=\\"\\""` never reads any other node at all."""
    inputs = node.get("inputs") or {}
    return json.dumps(inputs.get("parameters", inputs))


def traces_to_trigger(node_id, start_id, nodes, seen=None):
    """True when this node's own "...action" output is, directly or through a chain of other
    nodes' own "...action" outputs, an echo of the trigger's output - the only way a value is
    genuinely "the action the caller asked for" rather than something the automation computed
    for its own use (a retry state, a loop's own create/skip decision, ...). The node itself
    being the trigger counts (a gate that reads the trigger's output directly); so does a
    one-hop parser whose own parameters read `{{ <trigger>...action }}`; so does a longer
    chain of parsers doing the same. `seen` stops a cycle from looping forever."""
    if node_id == start_id:
        return True
    seen = seen if seen is not None else set()
    if node_id in seen or node_id not in nodes:
        return False
    seen.add(node_id)
    text = node_param_text(nodes[node_id])
    for m in CANDIDATE_ACTION.finditer(text):
        if traces_to_trigger(m.group(1), start_id, nodes, seen):
            return True
    return False


def find_action_field(nodes, start_id):
    """The automation's one real action field, or (None, 0, rejected) when none of the
    `...action`-named candidates traces back to the trigger. Among the candidates that do
    trace back, the one tested by the most dispatch nodes wins - never the one with the most
    gates outright, since a loop's or a retry's own internal field can easily out-number the
    real one (see the module docstring)."""
    candidates = collect_action_candidates(nodes)
    valid, rejected = {}, []
    for (node_id, path), gate_ids in sorted(candidates.items()):
        if traces_to_trigger(node_id, start_id, nodes):
            valid[(node_id, path)] = gate_ids
        else:
            rejected.append(f"{node_id}{path} ({len(gate_ids)} gate(s), not traced to the trigger)")
    if not valid:
        return None, 0, rejected
    (node_id, path), gate_ids = max(valid.items(), key=lambda kv: len(kv[1]))
    return f"{node_id}{path}", len(gate_ids), rejected


# ---------------------------------------------------------------- reading a gate's filters

def mentions_action(property_text, field_text):
    """True when this one filter's property is exactly the automation's real action field -
    the same node AND the same path `find_action_field` chose - never merely a different
    field whose name happens to contain the word "action" too (see the module docstring)."""
    found = candidate_action(property_text)
    return found is not None and f"{found[0]}{found[1]}" == field_text


def literal_values(value):
    """The constant strings a filter value holds, or None when it points at another node's
    output (`{{ ... }}`) instead of a literal, so it can never be matched against an action."""
    if isinstance(value, list):
        return value if all(isinstance(v, str) and "{{" not in v for v in value) else None
    if isinstance(value, str) and "{{" not in value:
        return [value]
    return None


def split_filters(filters, field_text):
    """(action filters, other filters) - the filters in this flat group whose property is
    exactly the real action field, and the rest. None when a filter entry in here is itself a
    nested group (has no "property"/"filter" of its own) - this script does not parse into
    one, so a flat split can't be made at all."""
    if any("property" not in f or "filter" not in f for f in filters):
        return None
    action_fs = [f for f in filters if mentions_action(f.get("property", ""), field_text)]
    other_fs = [f for f in filters if not mentions_action(f.get("property", ""), field_text)]
    return action_fs, other_fs


def gate_match_shape(filters, operator, field_text):
    """Whether this one filter group positively names a value on the real action field - the
    ONE rule from the module docstring. Returns:
      ("pure" | "mixed", {lowercase literal values})  - positively names each of these values
      "unresolved"   - this group is about the action field, but not in a way this script
                        positively trusts (OR, NOT_EQUAL/NOT_IN only, or a nested group) - it
                        is never read as a match AND never read as a refusal either
      None           - this group has nothing to do with the action field at all
    """
    split = split_filters(filters, field_text)
    if split is None:
        # A nested group could be hiding an action test (Email A/B test's n_ecbi2, n_ka5te) -
        # never trusted as a match, but never ruled out as a refusal either.
        return "unresolved"
    action_fs, other_fs = split
    if not action_fs:
        return None
    if operator == "OR":
        return "unresolved"
    naming_values = set()
    for f in action_fs:
        filt = f.get("filter") or {}
        if filt.get("operator") in ("EQUAL", "IN"):
            values = literal_values(filt.get("value"))
            if values:
                naming_values.update(v.lower() for v in values)
    if not naming_values:
        # every action-field filter here is NOT_EQUAL/NOT_IN (or a non-literal) - never
        # trusted as a decisive refusal, see the module docstring.
        return "unresolved"
    return ("mixed" if other_fs else "pure"), naming_values


def other_field_names(filters, field_text):
    """Plain names for a mixed gate's non-action filters, read off the last part of each
    property's template reference, for the "mixed gate: action and <these>" note."""
    names = []
    for f in filters:
        prop = f.get("property", "")
        if mentions_action(prop, field_text):
            continue
        m = FIELD_NAME.search(prop)
        names.append(m.group(1) if m else prop.strip()[:40])
    return names


def branch_cases(node):
    """A BRANCH node's own cases, as (case id, its filters, its combine operator) - the same
    filter shape an IF_ELSE gate carries, just one group per case instead of one for the
    whole node."""
    cases = []
    for b in (node.get("inputs") or {}).get("branches") or []:
        cond = (b.get("inputs") or {}).get("conditions") or {}
        cases.append((b.get("id"), cond.get("filters") or [], cond.get("operator", "AND")))
    return cases


def is_relevant_dispatch(node, field_text):
    """True when this node is at all about the real action field - directly (IF_ELSE), or in
    at least one of a BRANCH's cases - whether or not it positively names anything. False
    means this node has nothing to do with the action field and is read as ordinary work."""
    t = node.get("type")
    if t == "IF_ELSE":
        filters = (node.get("inputs") or {}).get("filters") or []
        op = (node.get("inputs") or {}).get("operator", "AND")
        return gate_match_shape(filters, op, field_text) is not None
    if t == "BRANCH":
        return any(gate_match_shape(f, op, field_text) is not None for _, f, op in branch_cases(node))
    return False


# ---------------------------------------------------------------- walking the graph

def edges_by_from(edges):
    out = collections.defaultdict(list)
    for e in edges:
        out[e["fromNodeId"]].append(e)
    return out


def walk(start_ids, nodes, by_from, action, field_text):
    """Walk the whole automation once for `action`. While still hunting for the first gate
    that positively names it (`in_steps` False), every IF_ELSE and BRANCH node met is judged
    by the ONE rule in the module docstring. Once that gate is found, this walk stops judging
    gates at all: every node met from then on (`in_steps` True) - a further dispatch node
    included, of any kind - is read as ordinary work, with every one of its edges followed.
    Printing an extra step a real run with this action would not take is an acceptable cost;
    missing one it would take is not.

    Returns:
      before  - nodes reached without ever passing a gate that positively named `action`
      steps   - nodes reached only after one did (this action's own steps)
      gates   - every dispatch node judged while hunting, matched or not, for the
                diagnostics below
      matched - the ones that did: a node id (IF_ELSE), or (node id, case id) for a BRANCH
      mixed   - {that same key: [other field names]} for a matched gate that mixed the
                action test with another one
      taken   - every (from node id, to node id) edge this walk actually followed - used
                to tell a real convergence (two live paths join on one step) apart from a
                step that merely sits downstream of an allowed node by some edge the walk
                never took (e.g. a BRANCH case this action does not use)

    A STOP node ends its own path: a real run answers and halts there, even though its
    export can still carry a leftover "next" edge (canvas layout) into whatever sits after
    it on the editor's canvas - the run never takes that edge, so this walk must not either.
    A BRANCH_CONDITION node is plumbing (each BRANCH case's own echo of its condition, not a
    second decision) and is skipped the same way a gate itself is: seen, not printed.
    """
    before, steps = set(), set()
    gates, matched, mixed = [], [], {}
    taken = set()
    seen_before, seen_steps = set(), set()
    stack = [(nid, False) for nid in start_ids]

    def go(frm, to, in_steps):
        taken.add((frm, to))
        stack.append((to, in_steps))

    while stack:
        nid, in_steps = stack.pop()
        if nid not in nodes:
            continue
        seen = seen_steps if in_steps else seen_before
        if nid in seen:
            continue
        seen.add(nid)
        node = nodes[nid]
        ntype = node.get("type")

        if ntype == "STOP":
            (steps if in_steps else before).add(nid)
            continue

        if ntype == "BRANCH_CONDITION":
            for e in by_from.get(nid, []):
                go(nid, e["toNodeId"], in_steps)
            continue

        if in_steps:
            # Past the one gate that named this action - no further gate is judged, no
            # matter its shape; every edge it has is live from here on.
            steps.add(nid)
            for e in by_from.get(nid, []):
                go(nid, e["toNodeId"], True)
            continue

        if ntype == "IF_ELSE":
            filters = (node.get("inputs") or {}).get("filters") or []
            op = (node.get("inputs") or {}).get("operator", "AND")
            result = gate_match_shape(filters, op, field_text)
            if result is None:
                before.add(nid)
                for e in by_from.get(nid, []):
                    go(nid, e["toNodeId"], False)
                continue
            gates.append(nid)
            if result == "unresolved":
                # Not trusted as a match, not trusted as a refusal either - every edge stays
                # live while this walk keeps hunting.
                for e in by_from.get(nid, []):
                    go(nid, e["toNodeId"], False)
                continue
            shape, values = result
            if action.lower() in values:
                matched.append(nid)
                if shape == "mixed":
                    # The other test still decides "yes" vs "no" - both are live.
                    mixed[nid] = other_field_names(filters, field_text)
                    for e in by_from.get(nid, []):
                        go(nid, e["toNodeId"], True)
                else:
                    for e in by_from.get(nid, []):
                        if e.get("name") == "yes":
                            go(nid, e["toNodeId"], True)
            else:
                for e in by_from.get(nid, []):
                    if e.get("name") == "no":
                        go(nid, e["toNodeId"], False)
            continue

        if ntype == "BRANCH":
            cases = branch_cases(node)
            case_results = [(case_id, filters, op, gate_match_shape(filters, op, field_text))
                            for case_id, filters, op in cases]
            if all(result is None for _, _, _, result in case_results):
                before.add(nid)
                for e in by_from.get(nid, []):
                    go(nid, e["toNodeId"], False)
                continue
            gates.append(nid)
            any_matched = False
            for case_id, filters, op, result in case_results:
                if result is None:
                    continue
                if result == "unresolved":
                    for e in by_from.get(nid, []):
                        if e.get("name") == str(case_id):
                            go(nid, e["toNodeId"], False)
                    continue
                shape, values = result
                if action.lower() in values:
                    any_matched = True
                    key = (nid, case_id)
                    matched.append(key)
                    if shape == "mixed":
                        mixed[key] = other_field_names(filters, field_text)
                        for e in by_from.get(nid, []):
                            if e.get("name") in (str(case_id), "default"):
                                go(nid, e["toNodeId"], True)
                    else:
                        for e in by_from.get(nid, []):
                            if e.get("name") == str(case_id):
                                go(nid, e["toNodeId"], True)
            if not any_matched:
                for e in by_from.get(nid, []):
                    if e.get("name") == "default":
                        go(nid, e["toNodeId"], False)
            continue

        before.add(nid)
        for e in by_from.get(nid, []):
            go(nid, e["toNodeId"], False)

    return before, steps, gates, matched, mixed, taken


def common_prefix(start_ids, nodes, by_from, field_text):
    """Nodes reached without ever crossing a dispatch node's own edge - the part of the
    automation that is common no matter which action anyone asks about. Used to tell apart
    the true common prefix from an unmatched chain's own "no"/"default" tail (see
    `walk`'s `before`, when nothing matched)."""
    seen, stack, result = set(), list(start_ids), set()
    while stack:
        nid = stack.pop()
        if nid in seen or nid not in nodes:
            continue
        seen.add(nid)
        node = nodes[nid]
        if is_relevant_dispatch(node, field_text) or node.get("type") == "BRANCH_CONDITION":
            continue
        result.add(nid)
        if node.get("type") != "STOP":
            for e in by_from.get(nid, []):
                stack.append(e["toNodeId"])
    return result


def shared_steps(steps, taken):
    """A step reached by more than one edge the walk actually followed: either a second
    matching gate reaches it directly, or two branches inside the walk join back onto it.

    `taken` only holds edges `walk` really crossed for this action, so a step is never
    marked shared merely because it sits downstream of a node that happens to be a gate or
    a matched waypoint - only an edge the walk itself took counts (fixes a BRANCH's own
    edges it never takes, such as its "default", wrongly adding to the count)."""
    incoming = collections.Counter()
    for frm, to in taken:
        if to in steps:
            incoming[to] += 1
    return {nid for nid, count in incoming.items() if count > 1}


# ---------------------------------------------------------------- printing

def describe(node):
    """The plain-words line a builder reads: the title, or the subtitle when the title is an
    unresolved template (`Call {{moduleDefs...}}`) or the subtitle says more than the title."""
    title, sub = (node.get("title") or "").strip(), (node.get("subTitle") or "").strip()
    if "{{" in title or not title:
        label = sub or node.get("type", "")
    elif sub and sub != title:
        label = f"{title} - {sub}"
    else:
        label = title
    label = " ".join(label.split())
    return label if len(label) <= 160 else label[:157] + "..."


def target(node):
    """The resource or object this node calls: the app.resource it runs, plus the storage
    object or the automation id it reads, writes or calls, when the node carries one."""
    ctx = node.get("context") or {}
    bits = [".".join(x for x in (ctx.get("appName"), ctx.get("resourceName")) if x)] if (ctx.get("appName") or ctx.get("resourceName")) else []
    inputs = node.get("inputs") or {}
    if inputs.get("object_type"):
        bits.append(inputs["object_type"])
    if inputs.get("automationId"):
        bits.append(f"automation:{inputs['automationId']}")
    params = inputs.get("parameters")
    if isinstance(params, dict) and params.get("object"):
        bits.append(params["object"])
    return " ".join(b for b in bits if b)


def print_step(tag, node_id, node):
    mark = f"[{tag}] " if tag else ""
    arrow = f"  -> {target(node)}" if target(node) else ""
    print(f"{mark}{node_id}  {node.get('type', ''):<13} {describe(node)}{arrow}")


def branch_case_name(node, case_id):
    for b in (node.get("inputs") or {}).get("branches") or []:
        if str(b.get("id")) == str(case_id):
            return (b.get("inputs") or {}).get("name", "")
    return ""


def print_gate(m, nodes, mixed):
    if isinstance(m, tuple):
        nid, case_id = m
        name = branch_case_name(nodes[nid], case_id) or describe(nodes[nid])
        print(f"gate: {nid}#{case_id}  BRANCH  {name}")
    else:
        print(f"gate: {m}  IF_ELSE  {describe(nodes[m])}")
    info = mixed.get(m)
    if info:
        print(f"  mixed gate: action and {', '.join(info)} -- both edges are this action's steps")


# ---------------------------------------------------------------- main

def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("automation", help="a WORKFLOW_DEFINITION automation id, or a path to one export file")
    ap.add_argument("--action", required=True, help="the action value whose branch to print")
    ap.add_argument("--folder", default=WORKFLOW_DIR, help="where to look up an automation id by name (default: <backend>/entities/WORKFLOW_DEFINITION)")
    a = ap.parse_args(argv)

    path = a.automation if os.path.isfile(a.automation) else newest_export(a.automation, a.folder)
    if not path:
        print(f"action_steps: no export found for {a.automation!r} in {a.folder}", file=sys.stderr)
        return 1
    name, version, nodes, edges = load_export(path)
    by_from = edges_by_from(edges)

    start_ids = [nid for nid, n in nodes.items() if n.get("type") == "START"]
    if not start_ids:
        print(f"action_steps: {path} has no START node", file=sys.stderr)
        return 1

    field_text, field_gates, rejected = find_action_field(nodes, start_ids[0])
    if field_text is None:
        if rejected:
            checked = "; ".join(rejected)
            print(f"action_steps: {name!r} v{version} has no action field. {len(rejected)} "
                  f"field(s) named like one never trace back to the trigger's own input "
                  f"(each is the automation's own internal state - a retry loop, a per-item "
                  f"decision, or similar - not something the caller asked for): {checked}. "
                  f"The automation may still have a real action field this script's trace "
                  f"missed; brief from open_workflow to be sure.", file=sys.stderr)
        else:
            print(f"action_steps: {name!r} v{version} has no action field. No dispatch gate "
                  f"tests anything named like one. Brief from open_workflow instead.",
                  file=sys.stderr)
        return 2

    before, steps, gates, matched, mixed, taken = walk(start_ids, nodes, by_from, a.action, field_text)

    if not matched:
        # No gate or switch case decided this action. Never guess at the fallback ("no"/
        # "default") path's content - that is exactly the bug this script must not repeat.
        # At most, name where that fallback path starts, so a builder knows where to look.
        tail = before - common_prefix(start_ids, nodes, by_from, field_text)
        real_tail = {nid for nid in tail if nodes[nid].get("type") != "STOP"}
        else_node = min(real_tail, key=lambda n: nodes[n].get("index", 0)) if real_tail else None
        where = (f" It may be handled by the else branch starting at {else_node} "
                 f"({describe(nodes[else_node])}), or refused earlier by a code step."
                 if else_node else " It may be handled by an else branch, or refused earlier "
                 "by a code step.")
        print(f"No gate names action={a.action!r} on the action field {field_text!r}.{where} "
              f"This does not mean the action is missing. Brief from open_workflow instead. "
              f"({name!r} v{version}, checked {len(gates)} dispatch gate(s))", file=sys.stderr)
        return 2

    shared = shared_steps(steps, taken)

    print(f"{name}  v{version}  {len(nodes)} nodes total")
    print(f"action: {a.action}")
    print(f"action field: {field_text}  ({field_gates} gate(s) tested it)")
    print()
    print(f"before ({len(before)} steps, common to every action):")
    for nid in sorted(before, key=lambda n: nodes[n].get("index", 0)):
        print_step("", nid, nodes[nid])
    print()
    for m in matched:
        print_gate(m, nodes, mixed)
    print()
    print(f"steps ({len(steps)} steps, {len(shared)} shared):")
    for nid in sorted(steps, key=lambda n: nodes[n].get("index", 0)):
        print_step("shared" if nid in shared else "", nid, nodes[nid])
    return 0


if __name__ == "__main__":
    sys.exit(main())
