#!/usr/bin/env python3
"""Planted faults for action_steps.py, against a small hand-made automation (not a real
export). Run: python3 test_action_steps.py"""
import io
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import sys
import tempfile
from contextlib import redirect_stderr, redirect_stdout

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import action_steps  # noqa: E402


def node(id, type, title="", subtitle="", index=0, **extra):
    n = {"id": id, "type": type, "title": title, "subTitle": subtitle, "index": index}
    n.update(extra)
    return n


def edge(frm, to, name=None):
    e = {"fromNodeId": frm, "toNodeId": to}
    if name:
        e["name"] = name
    return e


# A "parse" node that reads the trigger's own "action" output and echoes it under
# `outputs.result.action` - the one-hop shape action_steps.find_action_field must trace
# through (see Email template CRUD's n_u4hbe in the real exports). Every fixture below whose
# gates test `{{ parse.outputs.result.action }}` gives its "parse" node this, so the fixture
# has exactly one real action field, the same way a real automation does.
PARSE_READS_START = {"parameters": {"actionIn": "{{ start.outputs.action }}"}}


def gate(id, value, index, operator="EQUAL"):
    return node(id, "IF_ELSE", "Condition", f"is action {operator} {value}", index,
                inputs={"filters": [{"property": "{{ parse.outputs.result.action }}",
                                     "filter": {"operator": operator, "value": value}}]})


# A small "widget maintenance" automation: parse the input, then a chain of 3 gates
# (archive, restore, an IN gate for create/update), ending in a catch-all stop.
NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1,
         context={"appName": "code_by_unifyapps", "resourceName": "code_by_unifyapps_groovy"},
         inputs=PARSE_READS_START),
    gate("gate_archive", "archive", 2),
    node("archive_step1", "ACTION", "Update an existing record's fields", "Set archived=true", 3,
         context={"appName": "storage_by_unifyapps", "resourceName": "storage_by_unifyapps_update_record_fields_by_id"},
         inputs={"object_type": "widget"}),
    node("archive_check", "IF_ELSE", "Condition", "is there a change to log", 4,
         inputs={"filters": [{"property": "{{ archive_step1.outputs.count }}",
                              "filter": {"operator": "GT", "value": 0}}]}),  # unrelated to action
    node("archive_log", "ACTION", "Execute Groovy code", "Write the audit log entry", 5,
         context={"appName": "code_by_unifyapps", "resourceName": "code_by_unifyapps_groovy"}),
    node("archive_stop", "STOP", "Respond to automation", "Answer the archived widget", 6),
    gate("gate_restore", "restore", 7),
    node("restore_step1", "ACTION", "Update an existing record's fields", "Set archived=false", 8,
         inputs={"object_type": "widget"}),
    node("restore_stop", "STOP", "Respond to automation", "Answer the restored widget", 9),
    gate("gate_cu", ["create", "update"], 10, operator="IN"),
    node("cu_step1", "CALL_WORKFLOW", "Call {{moduleDefs.WORKFLOW_DEFINITION.name.toLowerCase()}}",
         "Hand off to Widget CRUD", 11, inputs={"automationId": "6widgetcrud00000000000000"}),
    node("cu_stop", "STOP", "Respond to automation", "Answer what Widget CRUD said", 12),
    node("default_stop", "STOP", "Respond to automation", "No action claimed this run", 13),
]

EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_archive"),
    edge("gate_archive", "archive_step1", "yes"),
    edge("gate_archive", "gate_restore", "no"),
    edge("archive_step1", "archive_check"),
    edge("archive_check", "archive_log", "yes"),
    edge("archive_check", "archive_stop", "no"),
    edge("archive_log", "archive_stop"),  # the "yes" and "no" paths of archive_check join here
    edge("gate_restore", "restore_step1", "yes"),
    edge("gate_restore", "gate_cu", "no"),
    edge("restore_step1", "restore_stop"),
    edge("gate_cu", "cu_step1", "yes"),
    edge("gate_cu", "default_stop", "no"),
    edge("cu_step1", "cu_stop"),
]


def sample_file():
    path = os.path.join(tempfile.mkdtemp(), "sample.json")
    json.dump({"name": "Widget maintenance", "version": 7, "nodes": NODES, "edges": EDGES}, open(path, "w"))
    return path


def run(action, path=None):
    out = io.StringIO()
    with redirect_stdout(out):
        code = action_steps.main([path or sample_file(), "--action", action])
    return code, out.getvalue()


def run_err(action, path=None):
    """Like `run`, but returns stderr instead of stdout - for the exit-2 message."""
    out, err = io.StringIO(), io.StringIO()
    with redirect_stdout(out), redirect_stderr(err):
        code = action_steps.main([path or sample_file(), "--action", action])
    return code, err.getvalue()


code, out = run("restore")
assert code == 0, out
assert "before (2 steps" in out, out
assert "gate: gate_restore" in out, out
assert "restore_step1" in out and "restore_stop" in out, out
assert "archive_step1" not in out and "cu_step1" not in out, out
assert "gate_archive" not in out.split("before")[1].split("gate:")[0], out  # unmatched gate never printed as a step
print("ok    a simple branch prints only its own gate and its own steps")

code, out = run("archive")
assert code == 0, out
assert "archive_check" in out and "archive_log" in out and "archive_stop" in out, out
print("ok    planted: a nested IF_ELSE inside the branch keeps all its children")

assert "[shared] archive_stop" in out, out
assert out.count("archive_stop") == 1, out  # printed exactly once, not once per incoming branch
print("ok    planted: two branches that join print the joined step once, marked shared")

code, out = run("create")
assert code == 0 and "cu_step1" in out and "cu_stop" in out, out
code2, out2 = run("update")
assert code2 == 0 and "cu_step1" in out2 and "cu_stop" in out2, out2
print("ok    planted: an IN gate matching two actions is reached by either one")

code, out = run("delete")
assert code == 2 and out == "", (code, out)
print("ok    planted: an action no gate tests exits 2 and prints nothing, never the whole automation")

code, out = run("archive")
assert "Widget maintenance" in out and "v7" in out and "14 nodes total" in out, out
print("ok    the header names the automation, its version and its full node count")

# A gate whose filter value is a template reference, not a literal, has no EQUAL/IN literal to
# positively name anything with - it is "unresolved", never a match and never a refusal.
dynamic_node = gate("gate_dynamic", "{{ other.outputs.allowed }}", 2)
nodes2 = [n for n in NODES if n["id"] != "gate_archive"] + [dynamic_node]
edges2 = [e if e["fromNodeId"] != "gate_archive" else {**e, "fromNodeId": "gate_dynamic"} for e in EDGES]
path2 = os.path.join(tempfile.mkdtemp(), "dynamic.json")
json.dump({"name": "Widget maintenance", "version": 7, "nodes": nodes2, "edges": edges2}, open(path2, "w"))
code, out = run("archive", path2)
assert code == 2, (code, out)
print("ok    planted: a gate compared against another node's output, not a literal, never matches")

# A STOP node can still carry a leftover "next" edge to whatever sits after it on the editor's
# canvas; a real run never takes it, so the walk must not either.
nodes3 = [dict(n) for n in NODES]
edges3 = EDGES + [edge("restore_stop", "gate_cu")]  # a real run never takes this edge
path3 = os.path.join(tempfile.mkdtemp(), "stop_leak.json")
json.dump({"name": "Widget maintenance", "version": 7, "nodes": nodes3, "edges": edges3}, open(path3, "w"))
code, out = run("restore", path3)
assert code == 0 and "cu_step1" not in out, out
print("ok    planted: a STOP node's leftover outgoing edge is never followed")


# ---------------------------------------------------------------- mixed gates: AND-ed with
# another test, the other test can still send a real run to "no" - both edges print

def mixed_gate(id, action_value, other_property, other_value, index, other_operator="EQUAL"):
    """An IF_ELSE that tests the action field AND another field in the same filter group -
    only the action test decides which action this is."""
    return node(id, "IF_ELSE", "Condition", f"is action {action_value} and refused", index,
                inputs={"operator": "AND", "filters": [
                    {"property": "{{ parse.outputs.result.action }}",
                     "filter": {"operator": "EQUAL", "value": action_value}},
                    {"property": other_property,
                     "filter": {"operator": other_operator, "value": other_value}},
                ]})


MIXED_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    mixed_gate("gate_mix", "archive", "{{ check.outputs.result.refuse }}", "yes", 2),
    node("refusal_stop", "STOP", "Respond to automation", "Refused: a referrer still points here", 3),
    node("work_step", "ACTION", "Update an existing record's fields", "Archive the row", 4),
    node("work_stop", "STOP", "Respond to automation", "Answer the archived row", 5),
]
MIXED_EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_mix"),
    edge("gate_mix", "refusal_stop", "yes"),
    edge("gate_mix", "work_step", "no"),
    edge("work_step", "work_stop"),
]


def mixed_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "mixed.json")
    json.dump({"name": "Folder-like maintenance", "version": 1, "nodes": MIXED_NODES, "edges": MIXED_EDGES}, open(path, "w"))
    return path


code, out = run("archive", mixed_sample_file())
assert code == 0, out
assert "gate: gate_mix" in out, out
assert "mixed gate: action and refuse" in out, out
assert "refusal_stop" in out and "work_step" in out and "work_stop" in out, out
print("ok    planted: a gate that AND-mixes the action test with another test prints BOTH its edges")

# When the action does not positively name this same mixed gate at all, it is just an
# ordinary unmatched gate: only its "no" edge is live, same as a pure gate would be.
path = mixed_sample_file()
code, out = run("rename", path)
assert code == 2 and out == "", (code, out)
code, err = run_err("rename", path)
assert code == 2, (code, err)
assert "No gate names action='rename'" in err, err
assert "This does not mean the action is missing" in err, err
print("ok    planted: a mixed gate that does not name this action still refuses the else branch")
print("ok    the new exit-2 message never reads as proof the action does not exist")


# ---------------------------------------------------------------- STOP leak into the shared
# count, when the leaked edge lands on an otherwise-single-source step

LEAK_NODES = [
    node("start", "START", "Trigger", index=0),
    node("gateA", "IF_ELSE", "Condition", "is action go", 1,
         inputs={"filters": [{"property": "{{ start.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "go"}}]}),
    node("stepA", "ACTION", "Execute Groovy code", "Do the real work", 2),
    node("err_stop", "STOP", "Respond to automation", "Could not do the work", 3),
    node("real_check", "IF_ELSE", "Condition", "is there a change to log", 4,
         inputs={"filters": [{"property": "{{ stepA.outputs.count }}",
                              "filter": {"operator": "GT", "value": 0}}]}),  # not about action
    node("finish_step", "ACTION", "Create record", "Write the result", 5),
    node("fail_step", "ACTION", "Execute Groovy code", "Note why nothing changed", 6),
    node("final_stop", "STOP", "Respond to automation", "Done", 7),
    node("other_stop", "STOP", "Respond to automation", "Not this action", 8),
]
LEAK_EDGES = [
    edge("start", "gateA"),
    edge("gateA", "stepA", "yes"),
    edge("gateA", "other_stop", "no"),
    edge("stepA", "real_check"),
    edge("stepA", "err_stop"),
    edge("err_stop", "real_check"),  # a leftover canvas edge out of a STOP node
    edge("real_check", "finish_step", "yes"),
    edge("real_check", "fail_step", "no"),
    edge("finish_step", "final_stop"),
    edge("fail_step", "final_stop"),
]


def leak_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "leak.json")
    json.dump({"name": "Widget queue", "version": 2, "nodes": LEAK_NODES, "edges": LEAK_EDGES}, open(path, "w"))
    return path


code, out = run("go", leak_sample_file())
assert code == 0, out
assert "real_check" in out and "[shared] real_check" not in out, out  # a STOP's leftover edge is not a second source
assert "[shared] final_stop" in out, out  # two real branches really do join here
print("ok    planted: a STOP node's leftover edge never counts toward the shared mark")
print("ok    planted: a step genuinely reached from two real branches is still marked shared")


# ---------------------------------------------------------------- a BRANCH node, and its
# "default" edge as an else branch when every case is pure and the default has real work

def branch_case(case_id, name, action_value):
    return {"id": case_id, "inputs": {"name": name, "conditions": {"operator": "AND", "filters": [
        {"property": "{{ parse.outputs.result.action }}", "filter": {"operator": "EQUAL", "value": action_value}},
    ]}}}


BRANCH_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("branch", "BRANCH", "", "Branch", 2,
         inputs={"branches": [branch_case("1", "Create", "create"), branch_case("2", "Clone", "clone")]}),
    node("create_cond", "BRANCH_CONDITION", "", "Branch Condition", 3),
    node("clone_cond", "BRANCH_CONDITION", "", "Branch Condition", 4),
    node("default_step", "ACTION", "Execute Groovy code", "Settle the default path", 5),
    node("create_step", "ACTION", "Create record", "Create the thing", 6),
    node("create_stop", "STOP", "Respond to automation", "Answer the created thing", 7),
    node("clone_step", "ACTION", "Create record", "Clone the thing", 8),
    node("clone_stop", "STOP", "Respond to automation", "Answer the cloned thing", 9),
    node("default_stop", "STOP", "Respond to automation", "Answer the default result", 10),
]
BRANCH_EDGES = [
    edge("start", "parse"),
    edge("parse", "branch"),
    edge("branch", "create_cond", "1"),
    edge("branch", "clone_cond", "2"),
    edge("branch", "default_step", "default"),
    edge("create_cond", "create_step"),
    edge("create_step", "create_stop"),
    edge("clone_cond", "clone_step"),
    edge("clone_step", "clone_stop"),
    edge("default_step", "default_stop"),
]


def branch_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "branch.json")
    json.dump({"name": "Thing CRUD", "version": 3, "nodes": BRANCH_NODES, "edges": BRANCH_EDGES}, open(path, "w"))
    return path


code, out = run("create", branch_sample_file())
assert code == 0, out
assert "gate: branch#1  BRANCH  Create" in out, out
assert "create_step" in out and "create_stop" in out, out
assert "clone_step" not in out and "clone_cond" not in out, out  # the gate itself is plumbing, never printed
print("ok    planted: a BRANCH node's named case is read the same way an IF_ELSE gate is")

path = branch_sample_file()
code, out = run("delete", path)
assert code == 2 and out == "", (code, out)  # never prints the default edge's steps as a guess
code, err = run_err("delete", path)
assert code == 2, (code, err)
assert "No gate names action='delete'" in err, err
assert "starting at default_step" in err, err  # names the BRANCH's own "default" edge's start
assert "This does not mean the action is missing" in err, err
print("ok    planted: a BRANCH's \"default\" edge is never printed as a guess - exit 2 names where it starts")
print("ok    an action handled only by an else branch, with no gate naming it, exits 2 the same way")


# ---------------------------------------------------------------- NOT_EQUAL / NOT_IN are
# never trusted as a decisive refusal, even two of them AND-ed in one gate

REFUSE_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("gate_refuse", "IF_ELSE", "Condition", "refuse anything other than add or remove", 2,
         inputs={"operator": "AND", "filters": [
             {"property": "{{ parse.outputs.result.action }}",
              "filter": {"operator": "NOT_EQUAL", "value": "add"}},
             {"property": "{{ parse.outputs.result.action }}",
              "filter": {"operator": "NOT_EQUAL", "value": "remove"}},
         ]}),
    node("refuse_stop", "STOP", "Respond to automation", "Refused: not add or remove", 3),
    node("gate_add", "IF_ELSE", "Condition", "is action add", 4,
         inputs={"filters": [{"property": "{{ parse.outputs.result.action }}",
                              "filter": {"operator": "EQUAL", "value": "add"}}]}),
    node("add_step", "ACTION", "Create record", "Add the member", 5),
    node("add_stop", "STOP", "Respond to automation", "Answer the add", 6),
    node("remove_step", "ACTION", "Delete record", "Remove the member", 7),
    node("remove_stop", "STOP", "Respond to automation", "Answer the remove", 8),
]
REFUSE_EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_refuse"),
    edge("gate_refuse", "refuse_stop", "yes"),
    edge("gate_refuse", "gate_add", "no"),
    edge("gate_add", "add_step", "yes"),
    edge("gate_add", "remove_step", "no"),
    edge("add_step", "add_stop"),
    edge("remove_step", "remove_stop"),
]


def refuse_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "refuse.json")
    json.dump({"name": "H3 list membership write", "version": 1, "nodes": REFUSE_NODES, "edges": REFUSE_EDGES}, open(path, "w"))
    return path


# Planted: this is the exact trap three reviews kept finding - two NOT_EQUAL filters ANDed
# used to read as a decisive "yes, refused" for any value not add/remove. The new rule never
# trusts that: a NOT_EQUAL/NOT_IN-only gate never positively names anything, so it is read as
# ordinary work and BOTH its edges stay live while the walk keeps hunting.
code, out = run("nosuchthing", refuse_sample_file())
assert code == 2 and out == "", (code, out)  # no EQUAL/IN anywhere ever names "nosuchthing"
print("ok    planted: a NOT_EQUAL-only match is never trusted as a decisive refusal")

code, out = run("add", refuse_sample_file())
assert code == 0, out
assert "add_step" in out and "add_stop" in out, out
assert "refuse_stop" in out, out  # the unresolved NOT_EQUAL gate's "yes" edge is walked too
print("ok    planted: an unresolved gate's edges stay live while the walk keeps hunting, so a")
print("ok    real EQUAL gate further down still resolves correctly")

code, out = run("remove", refuse_sample_file())
assert code == 2 and out == "", (code, out)  # "remove" is never named by an EQUAL/IN filter either
print("ok    the NOT_EQUAL gate's own literal values are never claimed as matches either")


# ---------------------------------------------------------------- an OR gate that mixes the
# action test with another test never positively names anything, even the value it names on
# its own side of the OR - but a real EQUAL/IN gate further down still resolves (the Email
# program approval shape: refusal gate, OR gate, else chain)

OR_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("judge", "ACTION", "Execute Groovy code", "Judge the program", 2),
    node("gate_mix", "IF_ELSE", "Condition", "is the action status, or was the action refused", 3,
         inputs={"operator": "OR", "filters": [
             {"property": "{{ parse.outputs.result.action }}",
              "filter": {"operator": "EQUAL", "value": "status"}},
             {"property": "{{ judge.outputs.result.judge_status }}",
              "filter": {"operator": "NOT_EQUAL", "value": "ok"}},
         ]}),
    node("refusal_stop", "STOP", "Respond to automation", "Refused: judge says not ok", 4),
    node("gate_approve", "IF_ELSE", "Condition", "is action approve", 5,
         inputs={"filters": [{"property": "{{ parse.outputs.result.action }}",
                              "filter": {"operator": "EQUAL", "value": "approve"}}]}),
    node("do_approve_step", "ACTION", "Update an existing record's fields", "Approve the program", 6),
    node("approve_stop", "STOP", "Respond to automation", "Answer the approved program", 7),
    node("default_stop", "STOP", "Respond to automation", "Answer the default result", 8),
]
OR_EDGES = [
    edge("start", "parse"),
    edge("parse", "judge"),
    edge("judge", "gate_mix"),
    edge("gate_mix", "refusal_stop", "yes"),
    edge("gate_mix", "gate_approve", "no"),
    edge("gate_approve", "do_approve_step", "yes"),
    edge("gate_approve", "default_stop", "no"),
    edge("do_approve_step", "approve_stop"),
]


def or_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "or_mix.json")
    json.dump({"name": "Email program approval", "version": 1, "nodes": OR_NODES, "edges": OR_EDGES}, open(path, "w"))
    return path


code, out = run("approve", or_sample_file())
assert code == 0, out
assert "mixed gate" not in out, out  # the OR gate never counts as a match - it is never printed as one
assert "refusal_stop" in out, out  # the unresolved OR gate's "yes" edge stays live while hunting
assert "do_approve_step" in out and "approve_stop" in out, out  # the real EQUAL gate still resolves
print("ok    planted: an unresolved OR-mixed gate still lets a real EQUAL gate further down resolve")

# "status" is only ever named through the OR gate's own action test - never trusted, so this
# is now unplaceable, the same as any unknown value (planted: the Email program approval shape).
code, out = run("status", or_sample_file())
assert code == 2 and out == "", (code, out)
print("ok    planted: a value named only through a mixed OR gate exits 2, the same as an unknown one")

# "unapprove" is handled only by the else chain (gate_approve's "no" -> default_stop), with no
# gate anywhere positively naming it - exits 2 the same way (Email program approval's real shape).
code, out = run("unapprove", or_sample_file())
assert code == 2 and out == "", (code, out)
print("ok    planted: an action reachable only through an else chain exits 2, never guessed at")


# ---------------------------------------------------------------- a nested filter group
# (Email A/B test's n_ecbi2, n_ka5te: action is read, start or declare_winner inside a
# nested OR) is never parsed - it never positively names a value, and its edges stay live

NESTED_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("gate_nested", "IF_ELSE", "Condition", "is action read, start or declare_winner", 2,
         inputs={"operator": "AND", "filters": [
             {"operator": "OR", "filters": [
                 {"property": "{{ parse.outputs.result.action }}",
                  "filter": {"operator": "EQUAL", "value": "read"}},
                 {"property": "{{ parse.outputs.result.action }}",
                  "filter": {"operator": "EQUAL", "value": "start"}},
                 {"property": "{{ parse.outputs.result.action }}",
                  "filter": {"operator": "EQUAL", "value": "declare_winner"}},
             ]},
         ]}),
    node("read_like_stop", "STOP", "Respond to automation", "Read-ish path", 3),
    node("other_stop", "STOP", "Respond to automation", "Not read-ish", 4),
]
NESTED_EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_nested"),
    edge("gate_nested", "read_like_stop", "yes"),
    edge("gate_nested", "other_stop", "no"),
]


def nested_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "nested.json")
    json.dump({"name": "Email A/B test", "version": 1, "nodes": NESTED_NODES, "edges": NESTED_EDGES}, open(path, "w"))
    return path


# "read" is one of the nested group's own literal values, yet this script does not parse into
# a nested filter group at all - it is never positively named, so there is no gate anywhere
# that resolves it, and the only correct answer is "I don't know".
code, out = run("read", nested_sample_file())
assert code == 2 and out == "", (code, out)
print("ok    planted: a nested filter group's own literal value is never positively named")

code, out = run("declare_winner", nested_sample_file())
assert code == 2 and out == "", (code, out)
print("ok    the fix holds for every one of the nested group's own literal values")


# ---------------------------------------------------------------- once the walk is past the
# gate that named the action, every further gate it meets - pure, on another value, included
# - has every one of its edges walked; this script never judges a gate twice

INSIDE_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("gate_action", "IF_ELSE", "Condition", "is action run", 2,
         inputs={"filters": [{"property": "{{ parse.outputs.result.action }}",
                              "filter": {"operator": "EQUAL", "value": "run"}}]}),
    node("not_run_stop", "STOP", "Respond to automation", "Not this action", 3),
    # A second, perfectly understandable pure gate - but on a field that is NOT the action
    # field this automation dispatches on (it is some other per-row decision). Met while the
    # walk is already past gate_action, it must never be judged again - both its edges print.
    node("inner_gate", "IF_ELSE", "Condition", "is sub_action skip_a", 4,
         inputs={"filters": [{"property": "{{ parse.outputs.result.sub_action }}",
                              "filter": {"operator": "EQUAL", "value": "skip_a"}}]}),
    node("branchA_step", "ACTION", "Execute Groovy code", "Do branch A's work", 5),
    node("branchA_stop", "STOP", "Respond to automation", "Took branch A", 6),
    node("branchB_step", "ACTION", "Execute Groovy code", "Do branch B's work", 7),
    node("branchB_stop", "STOP", "Respond to automation", "Took branch B", 8),
]
INSIDE_EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_action"),
    edge("gate_action", "inner_gate", "yes"),
    edge("gate_action", "not_run_stop", "no"),
    edge("inner_gate", "branchA_step", "yes"),
    edge("inner_gate", "branchB_step", "no"),
    edge("branchA_step", "branchA_stop"),
    edge("branchB_step", "branchB_stop"),
]


def inside_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "inside.json")
    json.dump({"name": "Row sync", "version": 1, "nodes": INSIDE_NODES, "edges": INSIDE_EDGES}, open(path, "w"))
    return path


code, out = run("run", inside_sample_file())
assert code == 0, out
assert "branchA_step" in out and "branchA_stop" in out, out
assert "branchB_step" in out and "branchB_stop" in out, out  # both edges, though inner_gate reads "no" here
assert "not_run_stop" not in out, out  # gate_action itself was still resolved correctly
print("ok    planted: a gate met inside the walk on another value still has BOTH its edges walked")


# ---------------------------------------------------------------- a field named like an
# action that is really a retry/paging state, not what the caller asked for (find_action_field
# is unchanged by this rewrite - these guard that it still is)

RETRY_NODES = [
    node("start", "START", "Trigger", index=0),
    node("seed", "ACTION", "Create variables", "Seed the retry loop", 1,
         inputs={"action": "=\"\"", "waits": 0}),  # a literal, never read from the trigger
    node("poll", "ACTION", "Execute Groovy code", "Check the next page", 2,
         inputs={"parameters": {"token": "{{ seed.outputs.waits }}"}}),  # still never reads start
    node("gate_retry", "IF_ELSE", "Condition", "refuse anything but ok or refresh", 3,
         inputs={"operator": "AND", "filters": [
             {"property": "{{ poll.outputs.action }}", "filter": {"operator": "NOT_EQUAL", "value": "ok"}},
             {"property": "{{ poll.outputs.action }}", "filter": {"operator": "NOT_EQUAL", "value": "refresh"}},
         ]}),
    node("retry_stop", "STOP", "Respond to automation", "Paging state refused", 4),
    node("work_step", "ACTION", "Execute Groovy code", "Do the real work", 5),
    node("work_stop", "STOP", "Respond to automation", "Done", 6),
]
RETRY_EDGES = [
    edge("start", "seed"),
    edge("seed", "poll"),
    edge("poll", "gate_retry"),
    edge("gate_retry", "retry_stop", "yes"),
    edge("gate_retry", "work_step", "no"),
    edge("work_step", "work_stop"),
]


def retry_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "retry.json")
    json.dump({"name": "Taskboard-style activity fetch", "version": 1, "nodes": RETRY_NODES, "edges": RETRY_EDGES}, open(path, "w"))
    return path


# This automation has no real action field anywhere (its trigger never gets one), so every
# value - even "nosuchthing", even "refresh" itself - must come back as "no action field",
# never as a false match on the retry gate.
code, err = run_err("nosuchthing", retry_sample_file())
assert code == 2, (code, err)
code, out = run("nosuchthing", retry_sample_file())
assert code == 2 and out == "", (code, out)  # never prints retry_stop as if it were a real match
assert "has no action field" in err, err
assert "not traced to the trigger" in err, err
print("ok    planted: a retry loop's own \"ok/refresh/wait/quota\" field is never mistaken for the action field")

code, out = run("refresh", retry_sample_file())
assert code == 2 and out == "", (code, out)  # "refresh" is one of the retry gate's own literal
# values, yet still not a real action - the field is untrusted outright, not just this one value
print("ok    planted: the retry field is rejected outright, not merely for an unlucky value")


# ---------------------------------------------------------------- a field named like an
# action that is really a per-item loop's own create/skip decision (find_action_field is
# unchanged by this rewrite - this guards that it still is)

LOOP_NODES = [
    node("start", "START", "Trigger", index=0),
    node("items", "ACTION", "Fetch records", "Read the rows", 1),
    node("loop", "LOOP", "For each loop", "", 2),
    node("decide", "ACTION", "Execute Groovy code", "Decide create or skip for this row", 3,
         inputs={"parameters": {"row": "{{ loop.outputs.item }}"}}),  # never reads the trigger
    node("gate_create", "IF_ELSE", "Condition", "is action create", 4,
         inputs={"filters": [{"property": "{{ decide.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "create"}}]}),
    node("gate_skip", "IF_ELSE", "Condition", "is action skip", 5,
         inputs={"filters": [{"property": "{{ decide.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "skip"}}]}),
    node("create_step", "ACTION", "Create record", "Create the row", 6),
    node("create_stop", "STOP", "Respond to automation", "Created", 7),
    node("skip_stop", "STOP", "Respond to automation", "Skipped", 8),
]
LOOP_EDGES = [
    edge("start", "items"),
    edge("items", "loop"),
    edge("loop", "decide"),
    edge("decide", "gate_create"),
    edge("gate_create", "create_step", "yes"),
    edge("gate_create", "gate_skip", "no"),
    edge("gate_skip", "skip_stop", "yes"),
    edge("create_step", "create_stop"),
]


def loop_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "loop.json")
    json.dump({"name": "Program-groups-style ensure", "version": 1, "nodes": LOOP_NODES, "edges": LOOP_EDGES}, open(path, "w"))
    return path


# The trap: "create" is a plausible, real-looking action name, and it IS one of the loop's own
# literal values - a builder asking `--action create` must still get "no action field", not a
# false report of the loop's own per-row decision as if it were this automation's dispatch.
code, err = run_err("create", loop_sample_file())
assert code == 2, (code, err)
code, out = run("create", loop_sample_file())
assert code == 2 and out == "", (code, out)
assert "has no action field" in err, err
print("ok    planted: a per-item loop's own create/skip decision is never mistaken for the action field")

code, out = run("skip", loop_sample_file())
assert code == 2 and out == "", (code, out)
print("ok    planted: the loop field is rejected outright for every one of its own values")


# ---------------------------------------------------------------- a real action field wins
# over a decoy field tested by more gates (find_action_field is unchanged by this rewrite -
# this guards that "most gates" is still not enough on its own)

MIX_NODES = [
    node("start", "START", "Trigger", index=0),
    node("parse", "ACTION", "Execute Groovy code", "Read the action field", 1, inputs=PARSE_READS_START),
    node("gate_real", "IF_ELSE", "Condition", "is action archive", 2,
         inputs={"filters": [{"property": "{{ parse.outputs.result.action }}",
                              "filter": {"operator": "EQUAL", "value": "archive"}}]}),
    node("archive_step", "ACTION", "Execute Groovy code", "Archive the row", 3),
    node("archive_stop", "STOP", "Respond to automation", "Archived", 4),
    node("seed", "ACTION", "Create variables", "Seed the retry loop", 5, inputs={"action": "=\"\""}),
    node("gate_retry1", "IF_ELSE", "Condition", "is action ok", 6,
         inputs={"filters": [{"property": "{{ seed.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "ok"}}]}),
    node("gate_retry2", "IF_ELSE", "Condition", "is action wait", 7,
         inputs={"filters": [{"property": "{{ seed.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "wait"}}]}),
    node("gate_retry3", "IF_ELSE", "Condition", "is action quota", 8,
         inputs={"filters": [{"property": "{{ seed.outputs.action }}",
                              "filter": {"operator": "EQUAL", "value": "quota"}}]}),
    node("ok_stop", "STOP", "Respond to automation", "ok", 9),
    node("wait_stop", "STOP", "Respond to automation", "wait", 10),
    node("quota_stop", "STOP", "Respond to automation", "quota", 11),
    node("other_stop", "STOP", "Respond to automation", "default", 12),
]
# The decoy field (`seed.outputs.action`) is tested by 3 gates; the real field
# (`parse.outputs.result.action`) by only 1. A "most gates wins" rule with no trigger-tracing
# would pick the decoy - exactly the bug this plants against.
MIX_EDGES = [
    edge("start", "parse"),
    edge("parse", "gate_real"),
    edge("gate_real", "archive_step", "yes"),
    edge("gate_real", "seed", "no"),
    edge("archive_step", "archive_stop"),
    edge("seed", "gate_retry1"),
    edge("gate_retry1", "ok_stop", "yes"),
    edge("gate_retry1", "gate_retry2", "no"),
    edge("gate_retry2", "wait_stop", "yes"),
    edge("gate_retry2", "gate_retry3", "no"),
    edge("gate_retry3", "quota_stop", "yes"),
    edge("gate_retry3", "other_stop", "no"),
]


def mix_sample_file():
    path = os.path.join(tempfile.mkdtemp(), "mix.json")
    json.dump({"name": "Mixed CRUD", "version": 1, "nodes": MIX_NODES, "edges": MIX_EDGES}, open(path, "w"))
    return path


code, out = run("archive", mix_sample_file())
assert code == 0, out
assert "action field: parse.outputs.result.action  (1 gate(s) tested it)" in out, out
assert "archive_step" in out and "archive_stop" in out, out
assert "ok_stop" not in out and "wait_stop" not in out and "quota_stop" not in out and "seed" not in out, out
print("ok    planted: the real action field (1 gate) is chosen over the decoy field (3 gates)")

code, err = run_err("nosuchthing", mix_sample_file())
assert code == 2, (code, err)
assert "action field 'parse.outputs.result.action'" in err, err  # the real field, never the decoy
print("ok    planted: an unmatched value is reported against the real field, not the decoy")


print("all action_steps tests passed")
