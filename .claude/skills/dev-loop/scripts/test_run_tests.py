#!/usr/bin/env python3
"""Planted faults for run_tests.py, against a fake backend. Run: python3 test_run_tests.py"""
import contextlib
import io
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import run_tests  # noqa: E402

STORE = {}


def fake(automation, inputs, data_source):
    """A tiny widget store: create, read, delete; refuses a blank name; 'boom' crashes the call."""
    if inputs.get("action") == "boom":
        raise run_tests.StepError("run failed at Boom")
    if inputs.get("action") == "create":
        if not inputs.get("name"):
            return {"status": "refused", "reason": "A widget needs a name."}
        wid = f"w{len(STORE) + 1}"
        STORE[wid] = {"id": wid, "name": inputs["name"], "fields": ["First", "Last"]}
        return {"status": "ok", "widget": STORE[wid]}
    if inputs.get("action") == "delete":
        if inputs.get("id") == "locked":
            return {"status": "refused", "reason": "widget locked, delete it by hand"}
        STORE.pop(inputs.get("id"), None)
        return {"status": "ok"}
    return {"status": "not_found"}


def suite_dir(rows, vars_=None):
    d = tempfile.mkdtemp()
    json.dump({"automation": "auto1", "name": "Widgets", "vars": vars_ or {}, "rows": rows},
              open(os.path.join(d, "auto1.json"), "w"))
    return d


def go(rows, *extra, vars_=None):
    d = suite_dir(rows, vars_)
    out = tempfile.mkdtemp()
    code = run_tests.main(["--mode", "draft", "--tests", d, "--out", out, *extra], call=fake)
    return code, json.load(open(os.path.join(out, "results.json")))["results"] if os.path.exists(os.path.join(out, "results.json")) else []


create = {"input": {"action": "create", "name": "QA ${run} widget"}, "save": {"wid": "widget.id"},
          "expect": {"status": "ok", "widget.fields": {"length": 2}, "widget.name": {"contains": "QA "}}}
cleanup = [{"input": {"action": "delete", "id": "${wid}"}}]

STORE.clear()
code, res = go([{"id": "r1", "rule": "widget.create.r.starter", "steps": [create], "cleanup": cleanup}])
assert code == 0 and res[0]["status"] == "pass", res
assert STORE == {}, "cleanup must remove the record the row made"
print("ok    a passing row passes, saves a value, and its cleanup runs")

STORE.clear()
wrong = dict(create, expect={"widget.fields": {"length": 3}})
code, res = go([{"id": "r2", "steps": [wrong], "cleanup": cleanup}])
assert code == 1 and res[0]["status"] == "fail" and "length 3" in res[0]["why"], res
assert STORE == {}, "cleanup runs after a failing step too"
print("ok    planted: a wrong answer fails the row and still cleans up")

STORE.clear()
code, res = go([{"id": "r3", "steps": [{"input": {"action": "boom"}}]}])
assert code == 1 and res[0]["status"] == "error" and "Boom" in res[0]["why"], res
print("ok    planted: a call that crashes is an error, not a pass")

code, res = go([{"id": "r4", "steps": [{"input": {"action": "create", "name": "${nobody}"}}]}])
assert code == 1 and res[0]["status"] == "error" and "nobody" in res[0]["why"], res
print("ok    planted: an unknown ${value} stops the row, never sends an empty string")

code, res = go([{"id": "r5", "steps": [{"input": {"action": "read"}, "expect": {"widget.id": {"exists": True}}}]}])
assert code == 1 and "missing" in res[0]["why"], res
print("ok    planted: an expected field that is missing fails")

code, res = go([{"id": "r6", "rule": "a", "steps": [create]}], "--rule", "no-such-rule")
assert code == 2 and res == [], (code, res)
print("ok    planted: a run that checks 0 rows exits 2, never 0")

STORE.clear()
code, res = go([{"id": "r7", "steps": [{"input": {"action": "create", "name": "${ws} x"},
                                        "expect": {"widget.name": "W1 x"}}]}], vars_={"ws": "W1"})
assert code == 0, res
print("ok    file values fill inputs and expected values")

code, res = go([{"id": "r8", "steps": []}])
assert code == 1 and res[0]["status"] == "error", res
print("ok    planted: a row with no steps is an error")

d = suite_dir([])
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp(), "--automation", "other"], call=fake) == 2
print("ok    planted: naming an automation with no test file exits 2")
def fake_read(spec):
    row = STORE.get(spec["id"])
    return {**row} if row else {"missing": True}


STORE.clear()
d = suite_dir([{"id": "r9", "steps": [create, {"read": {"object": "widget", "id": "${wid}"},
                                               "expect": {"name": {"contains": "widget"}, "fields": {"length": 2}}}],
                "cleanup": cleanup}])
out = tempfile.mkdtemp()
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=fake, read=fake_read) == 0
print("ok    a read step checks a stored row")

STORE.clear()
d = suite_dir([{"id": "r10", "steps": [create, {"read": {"object": "widget", "id": "${wid}"}, "expect": {"name": "other"}}],
                "cleanup": cleanup}])
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake, read=fake_read) == 1
print("ok    planted: a stored row that differs fails the row")
def go_setups(rows, setups):
    d = suite_dir(rows)
    json.dump(setups, open(os.path.join(d, "_setups.json"), "w"))
    out = tempfile.mkdtemp()
    code = run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=fake, read=fake_read)
    return code, json.load(open(os.path.join(out, "results.json")))["results"]


SETUPS = {"a-widget": {"steps": [{"input": {"action": "create", "name": "QA ${run} ${label}"},
                                  "save": {"wid": "widget.id"}, "expect": {"status": "ok"}}],
                       "cleanup": [{"input": {"action": "delete", "id": "${wid}"}}]}}
STORE.clear()
code, res = go_setups([{"id": "s1", "steps": [{"setup": "a-widget", "with": {"label": "from setup"}},
                                              {"read": {"object": "w", "id": "${wid}"}, "expect": {"name": {"contains": "from setup"}}}]}], SETUPS)
assert code == 0 and STORE == {}, (res, STORE)
print("ok    a shared setup runs in place, its values join the row, its cleanup runs")
code, res = go_setups([{"id": "s2", "steps": [{"setup": "no-such"}]}], SETUPS)
assert code == 1 and "unknown setup" in res[0]["why"], res
print("ok    planted: an unknown setup is an error, never skipped")

# A loader that makes permanent people: the first call answers ok, every later call refuses
# each person as a conflict (correct behaviour, since they already exist).
PEOPLE = {}
def fake_loader(automation, inputs, data_source):
    conflicts = [p for p in ("p1", "p2") if p in PEOPLE]
    PEOPLE.update({"p1": {"name": "Mia"}, "p2": {"name": "Sam"}})
    return {"status": "failed" if conflicts else "ok", "conflicts": len(conflicts)}


def check_setup(name, setups):
    d = suite_dir([])
    json.dump(setups, open(os.path.join(d, "_setups.json"), "w"))
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        code = run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp(), "--check-setup", name],
                              call=fake_loader, read=lambda spec: PEOPLE.get(spec["id"]) or {"missing": True})
    return code, out.getvalue()


load = {"call": "loader", "input": {"action": "load-people"}}
PEOPLE.clear()
code, said = check_setup("people", {"people": {"steps": [dict(load, expect={"status": "ok", "conflicts": 0})]}})
assert code == 1 and "second run" in said, (code, said)
print("ok    planted: a setup that checks its creating call's happy path fails when run twice")
PEOPLE.clear()
code, said = check_setup("people", {"people": {"steps": [
    dict(load, expect={"status": {"exists": True}}),
    {"read": {"object": "person", "id": "p1"}, "expect": {"name": "Mia"}},
    {"read": {"object": "person", "id": "p2"}, "expect": {"name": "Sam"}}]}})
assert code == 0, (code, said)
print("ok    a setup that checks the records it promises passes twice in a row")
calls = []
def fake_nebula(tool, args, *a, **k):
    calls.append((tool, args.get("runType")))
    if tool == "open_workflow":
        return {"version": 5 if args["workflowId"] == "same" else 6, "deployment": {"status": "DEPLOYED", "definitionVersion": 5}}
    return {"response": {"status": "ok"}}
real = run_tests.nebula_call
run_tests.nebula_call = fake_nebula
run_tests.SAME_AS_DEPLOYED.clear()
run_tests.call_setup_deployed("same", {}); run_tests.call_setup_deployed("same", {}); run_tests.call_setup_deployed("newer", {})
run_tests.nebula_call = real
lanes = [lane for tool, lane in calls if tool == "trigger_workflow_run"]
assert lanes == ["workflow_test", "workflow_test", "workflow"], calls
assert sum(1 for tool, _ in calls if tool == "open_workflow") == 2, calls
print("ok    planted: a setup runs as a draft only when the saved version is the deployed one; asked once per automation")

# planted fault 1: a refused teardown must fail the row, not pass it -- before the fix,
# "expect" on a cleanup step was never checked at all.
STORE.clear()
refused_cleanup = [{"input": {"action": "delete", "id": "locked"}, "expect": {"status": "ok"}}]
code, res = go([{"id": "r11", "steps": [create], "cleanup": refused_cleanup}])
assert code == 1 and res[0]["status"] == "fail" and "status" in res[0]["why"], res
print("ok    planted: a cleanup step whose own expect is not met fails the row, never passes")

# a cleanup step with no "expect" at all is unaffected -- same as before the fix.
STORE.clear()
code, res = go([{"id": "r11b", "steps": [create], "cleanup": cleanup}])
assert code == 0 and res[0]["status"] == "pass", res
print("ok    a cleanup step naming no expect still asserts nothing, same as before")

# planted fault 2: a step whose save path is absent from the answer raises, but its own
# call and answer must still be in the log -- not silently dropped.
STORE.clear()
bad_save = {"input": {"action": "create", "name": "QA ${run} widget"}, "save": {"wid": "widget.nope"}}
code, res = go([{"id": "r12", "steps": [bad_save], "cleanup": cleanup}])
assert code == 1 and res[0]["status"] == "error" and "widget.nope" in res[0]["why"], res
assert res[0]["calls"] and res[0]["calls"][0]["call"] == "auto1" and res[0]["calls"][0]["answer"]["status"] == "ok", res
print("ok    planted: a step whose save path is missing still leaves its own call and answer in the log")

# planted fault 3: a row that declares a leak it cannot clean up must name it in the run's
# own summary, not just in a row's own json.
STORE.clear()
d = suite_dir([{"id": "r13", "ticket": "TB-1", "steps": [create],
                "leaks": ["widget ${wid} is archived, not deletable by this harness"]}])
out = tempfile.mkdtemp()
code = run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=fake)
summary = json.load(open(os.path.join(out, "results.json")))
assert summary["leaked"] and summary["leaked"][0]["row"] == "r13" and "archived" in summary["leaked"][0]["leak"], summary
print("ok    planted: a row's declared leak is named in the run's own summary")


def fake_claim(automation, inputs, data_source):
    """One queued job; a guarded claim lets exactly one caller win."""
    if STORE.get("job") == "claimed":
        return {"status": "refused"}
    STORE["job"] = "claimed"
    return {"status": "ok"}


race = {"id": "r14", "rule": "job.claim.r.one-winner",
        "steps": [{"input": {"worker": "A"}, "expect": {"status": "ok"}},
                  {"input": {"worker": "B"}, "expect": {"status": "refused"}}]}
STORE.clear()
d = suite_dir([race])
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake_claim) == 0
print("ok    a race written as two steps passes in order, without testing the race")

STORE.clear()
d = suite_dir([dict(race, concurrent=True)])
out = tempfile.mkdtemp()
err = io.StringIO()
with contextlib.redirect_stderr(err):
    code = run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=fake_claim)
assert code == 2 and STORE == {} and "r14" in err.getvalue() and "one after another" in err.getvalue(), (code, err.getvalue())
print("ok    planted: a row marked concurrent is refused with exit 2, never run as a pass")


# #188: an operator written inside the path reads as "the field is missing", so it must name the operator form.
STORE.clear()
typo = dict(create, expect={"widget.fields.length": 2})
code, res = go([{"id": "r15", "steps": [typo], "cleanup": cleanup}])
assert code == 1 and "did you mean" in res[0]["why"] and '{"widget.fields": {"length": 2}}' in res[0]["why"], res
print("ok    planted: a length written in the path fails and names the operator form")

STORE.clear()
typo = dict(create, expect={"widget.name.contains": "QA"})
code, res = go([{"id": "r16", "steps": [typo], "cleanup": cleanup}])
assert code == 1 and '{"widget.name": {"contains": "QA"}}' in res[0]["why"], res
print("ok    planted: a contains written in the path names the operator form too")

code, res = go([{"id": "r17", "steps": [{"input": {"action": "read"}, "expect": {"widget.id": "x"}}]}])
assert code == 1 and "did you mean" not in res[0]["why"], res
print("ok    a field that is really missing gets no hint")

STORE.clear()
STORE["w1"] = {"box": {"length": 2}}
d = suite_dir([{"id": "r18", "steps": [{"read": {"object": "w", "id": "w1"}, "expect": {"box.length": 2}}]}])
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake, read=fake_read) == 0
print("ok    a real field named like an operator still works")


def refused(rows, setups=None):
    """A run that must stop before any call, with what it printed to stderr and stdout."""
    d = suite_dir(rows)
    if setups:
        json.dump(setups, open(os.path.join(d, "_setups.json"), "w"))
    STORE.clear()
    err, out = io.StringIO(), io.StringIO()
    with contextlib.redirect_stderr(err), contextlib.redirect_stdout(out):
        code = run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake)
    assert code == 2 and STORE == {}, (code, STORE, err.getvalue())
    return err.getvalue(), out.getvalue()


err, printed = refused([{"id": "r19", "steps": [create], "cleanup": cleanup, "leaks": "a sentence, not a list"}])
assert "r19" in err and "`leaks` must be a list" in err and "declared leak" not in printed, (err, printed)
print("ok    planted: a leaks field that is a string is refused, naming the row, never printed one character at a time")

for bad, word in (({"steps": "create it"}, "`steps` must be a list"),
                  ({"steps": [create], "cleanup": "delete it"}, "`cleanup` must be a list"),
                  ({"steps": ["create it"]}, "a step must be an object"),
                  ({"steps": [dict(create, expect="status ok")]}, "`expect` must be an object"),
                  ({"steps": [dict(create, save="wid")]}, "`save` must be an object")):
    err, _ = refused([dict(bad, id="r20")])
    assert "r20" in err and word in err, (bad, err)
print("ok    planted: every other list or object of a row, given the wrong shape, is refused the same way")

err, _ = refused([{"id": "r21", "steps": [{"setup": "bad"}]}], {"bad": {"steps": [], "cleanup": "delete it"}})
assert "setup bad" in err and "`cleanup` must be a list" in err, err
print("ok    planted: a shared setup of the wrong shape is refused too, naming the setup")

# The same fault as a string `leaks`: an operator's value of the wrong shape. "act" is part of "active",
# so {"one_of": "active"} passed on a wrong answer, and {"exists": "false"} read as true.
STORE.clear()
STORE["w1"] = {"state": "act"}
read_w1 = {"read": {"object": "w", "id": "w1"}}
for want, word in (({"one_of": "active"}, "`one_of` must be a list"),
                   ({"one_of": 5}, "`one_of` must be a list"),
                   ({"exists": "false"}, "`exists` must be true or false"),
                   ({"length": "3"}, "`length` must be a number"),
                   ({"length": True}, "`length` must be a number")):
    err, _ = refused([{"id": "r30", "steps": [dict(read_w1, expect={"state": want})]}])
    assert "r30" in err and word in err, (want, err)
print("ok    planted: an operator given a value of the wrong shape is refused, naming the row")

STORE.clear()
STORE["w1"] = {"state": "act"}
d = suite_dir([{"id": "r31", "steps": [{"let": {"choices": "active"}}, dict(read_w1, expect={"state": {"one_of": "${choices}"}})]}])
out = tempfile.mkdtemp()
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=fake, read=fake_read) == 1
why = json.load(open(os.path.join(out, "results.json")))["results"][0]["why"]
assert "`one_of` must be a list" in why, why
print("ok    planted: a saved value that is the wrong shape fails the row when it runs, never passes on part of a word")

STORE.clear()
STORE["w1"] = {"state": "active", "tags": ["a", "b"]}
d = suite_dir([{"id": "r32", "steps": [dict(read_w1, expect={"state": {"one_of": ["active", "done"]},
                                                             "tags": {"length": 2}, "gone": {"exists": False}})]}])
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake, read=fake_read) == 0
print("ok    operators of the right shape still run")

# A row's code reads an empty or null value as not there. A row valid before stays valid.
for empty in (None, "", [], {}):
    STORE.clear()
    d = suite_dir([{"id": "r34", "steps": [{"input": {"action": "create", "name": "x"}, "save": empty, "expect": empty}],
                    "cleanup": empty, "leaks": empty}])
    assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake) == 0, empty
print("ok    planted: `leaks`, `cleanup`, `save` and `expect` given as null or empty run as not there")

# Only what this run will run is checked.
STORE.clear()
d = suite_dir([{"id": "r35", "ticket": "TB-1", "steps": [create], "cleanup": cleanup},
               {"id": "r36", "ticket": "TB-2", "steps": [create], "cleanup": cleanup, "leaks": "a sentence"},
               dict(race, id="r37", ticket="TB-2", concurrent=True)])
assert run_tests.main(["--mode", "draft", "--tests", d, "--ticket", "TB-1", "--out", tempfile.mkdtemp()], call=fake) == 0
print("ok    planted: another ticket's bad row never stops --ticket TB-1")
err = io.StringIO()
with contextlib.redirect_stderr(err):
    code = run_tests.main(["--mode", "draft", "--tests", d, "--ticket", "TB-2", "--out", tempfile.mkdtemp()], call=fake)
assert code == 2 and "r36" in err.getvalue(), err.getvalue()
print("ok    planted: that row's own ticket is refused when it runs")

STORE.clear()
d = suite_dir([{"id": "r38", "steps": [create], "cleanup": cleanup}])
json.dump({"_comment": "shared test data", "unused": {"steps": "not read"}}, open(os.path.join(d, "_setups.json"), "w"))
assert run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake) == 0
print("ok    planted: a note in _setups.json, or a setup no row runs, is left alone")

err, _ = refused([{"id": "r39", "steps": [{"setup": "_comment"}]}], {"_comment": "shared test data"})
assert "setup _comment" in err and "must be an object" in err, err
print("ok    planted: a setup that is not an object is refused when a row runs it, never a crash")

err, _ = refused([{"id": "r40", "steps": [{"setup": "outer"}]}],
                 {"outer": {"steps": [{"setup": "inner"}]}, "inner": {"steps": "make it"}})
assert "setup inner" in err and "`steps` must be a list" in err, err
print("ok    planted: a setup nested inside another is checked too")

for held, word in (({"rows": "none yet"}, "`rows` must be a list"), ({"rows": ["a row"]}, "`rows` must be a list"), ([], "must be an object")):
    d = tempfile.mkdtemp()
    json.dump(held, open(os.path.join(d, "auto1.json"), "w"))
    err = io.StringIO()
    with contextlib.redirect_stderr(err):
        code = run_tests.main(["--mode", "draft", "--tests", d, "--out", tempfile.mkdtemp()], call=fake)
    assert code == 2 and word in err.getvalue(), (held, code, err.getvalue())
err, _ = refused([{"steps": [create]}])
assert "a row needs an `id`" in err, err
print("ok    planted: a test file with no list of rows, or a row with no id, is refused, never a crash")


# #166: a timer-started automation answers null, so a row names the step whose output is the answer.
class TimerTenant:
    """One saved automation with no caller: its finishing step takes no output, so every call answers
    null. Its `Decide what is due` step returned {"due": 1}. `Send reminder` is on a branch this tick skips."""

    def __init__(self):
        self.calls = []

    def __call__(self, tool, args, *a, **k):
        self.calls.append((tool, args.get("runType")))
        if tool == "trigger_workflow_run":
            return {"response": None, "runId": "run1", "status": "SUCCEEDED", "nodeExecutions": [
                {"name": "Start", "nodeId": "n0", "type": "START", "status": "SUCCEEDED"},
                {"name": "Decide what is due", "nodeId": "n1", "type": "CODE", "status": "SUCCEEDED"},
                {"name": "End", "nodeId": "n2", "type": "STOP", "status": "SUCCEEDED"}]}
        if tool == "inspect_workflow_run":
            return {"nodes": [{"id": n, "runDetails": {"output": {"n1": {"due": 1}}.get(n)}} for n in args["nodeIds"]]}
        if tool == "open_workflow":
            return {"version": 5, "deployment": {"status": "DEPLOYED", "definitionVersion": 5}}
        raise AssertionError(tool)


def timer_row(mode, **step):
    tenant = TimerTenant()
    d = suite_dir([{"id": "r22", "steps": [dict({"input": {}, "expect": {"due": 1}}, **step)]}])
    out = tempfile.mkdtemp()
    real_call, real_sources = run_tests.nebula_call, run_tests.app_data_sources
    run_tests.nebula_call = tenant
    # The app binds this automation, so without answer_node a deployed run would go through the app's endpoint.
    run_tests.app_data_sources = lambda: {"auto1": {"id": "e_x", "version": 1}}
    run_tests.SAME_AS_DEPLOYED.clear()
    try:
        code = run_tests.main(["--mode", mode, "--tests", d, "--out", out])
    finally:
        run_tests.nebula_call, run_tests.app_data_sources = real_call, real_sources
    return code, json.load(open(os.path.join(out, "results.json")))["results"][0], tenant


code, res, _ = timer_row("draft")
assert code == 1 and res["status"] == "fail" and "got missing" in res["why"], res
print("ok    planted: a row on a timer automation with no answer_node cannot see what the tick decided")

code, res, tenant = timer_row("draft", answer_node="Decide what is due")
assert code == 0 and res["status"] == "pass", res
assert ("trigger_workflow_run", "workflow_test") in tenant.calls, tenant.calls
print("ok    the same row with answer_node reads that step's output and passes")

code, res, tenant = timer_row("deployed", answer_node="Decide what is due")
assert code == 0 and res["status"] == "pass" and ("trigger_workflow_run", "workflow_test") in tenant.calls, (res, tenant.calls)
print("ok    in deployed mode answer_node reads through UnifyApps Headless, even when the app binds the automation")

code, res, _ = timer_row("draft", answer_node="Send reminder")
assert code == 1 and res["status"] == "error" and "Send reminder" in res["why"] and "Decide what is due" in res["why"], res
print("ok    planted: an answer_node that did not run is an error naming the steps that did, not a missing field")

err, _ = refused([{"id": "r23", "steps": [{"read": {"object": "w", "id": "1"}, "answer_node": "Decide"}]}])
assert "r23" in err and "cannot go on a `read` step" in err, err
print("ok    planted: answer_node on a read step is refused")


def sign_in(files):
    root = tempfile.mkdtemp()
    os.makedirs(os.path.join(root, "app"))
    for name, text in files.items():
        open(os.path.join(root, "app", name), "w").write(text)
    real_roots = run_tests.sign_in_roots
    run_tests.sign_in_roots = lambda: [root]
    err = io.StringIO()
    try:
        with contextlib.redirect_stderr(err), contextlib.redirect_stdout(io.StringIO()):
            code = run_tests.main(["--check-sign-in"])
    finally:
        run_tests.sign_in_roots = real_roots
    return code, err.getvalue()


code, err = sign_in({})
assert code == 2 and "APP_AUTH_TOKEN" in err and "TEST_SESSION_COOKIE" in err, (code, err)
print("ok    planted: the sign-in check with no credential exits 2 and names both missing ones")

code, err = sign_in({".env": "APP_AUTH_TOKEN=t\n", ".env.local": "TEST_SESSION_HOST=app.example.com\nTEST_SESSION_COOKIE=c\n"})
assert code == 2 and "app.example.com" in err and "test tenant" in err, (code, err)
print("ok    planted: the sign-in check refuses a host that is not a test tenant")

code, err = sign_in({".env": "APP_AUTH_TOKEN=t\n", ".env.local": "TEST_SESSION_HOST=taskboard.uat.example.com\nTEST_SESSION_COOKIE=c\n"})
assert code == 0 and err == "", (code, err)
print("ok    the sign-in check passes when both credentials are there for a test tenant")

# #164: the sign-in check does not guess mock mode from words in env keys. These are live controls of
# other kinds of app: an enterprise tool's "Book a demo" button, a chatbot's sample prompts, a game's free
# demo. check_ui_evidence.py finds a mock run from its missing backend call instead.
code, err = sign_in({".env": "APP_AUTH_TOKEN=t\n", ".env.local": "TEST_SESSION_HOST=taskboard.uat.example.com\nTEST_SESSION_COOKIE=c\n",
                     ".env.development": "VITE_SHOW_BOOK_DEMO=true\nVITE_SHOW_DEMO_PROMPTS=true\nVITE_DEMO_ENABLED=true\n"})
assert code == 0 and err == "", (code, err)
print("ok    planted: env keys with the word demo in them are not judged by the sign-in check")


# #292: a later call that fails in a way that is not a refused step (a timeout, a harness fault)
# used to skip the row's cleanup, so its records stayed on the tenant with no list of them.
def odd_fault(automation, inputs, data_source):
    if inputs.get("action") == "slow":
        raise TimeoutError("the call gave no answer")
    return fake(automation, inputs, data_source)


STORE.clear()
d = suite_dir([{"id": "r40", "ticket": "TB-4", "steps": [create, {"input": {"action": "slow"}}], "cleanup": cleanup}])
out = tempfile.mkdtemp()
with contextlib.redirect_stdout(io.StringIO()):
    code = run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=odd_fault)
got = json.load(open(os.path.join(out, "results.json")))
assert code == 1 and got["results"][0]["status"] == "error" and "TimeoutError" in got["results"][0]["why"], got
assert STORE == {}, f"planted: the row's cleanup must still run after a later call fails ({STORE})"
print("ok    planted #292: a later call that fails in an odd way still runs the row's cleanup")

STORE.clear()
locked = [{"input": {"action": "delete", "id": "locked"}, "expect": {"status": "ok"}}]
d = suite_dir([{"id": "r41", "ticket": "TB-4", "steps": [create], "cleanup": [{"input": {"action": "slow"}}] + locked}])
out = tempfile.mkdtemp()
with contextlib.redirect_stdout(io.StringIO()):
    run_tests.main(["--mode", "draft", "--tests", d, "--out", out], call=odd_fault)
leaked = json.load(open(os.path.join(out, "results.json")))["leaked"]
assert len(leaked) == 2 and all(l["row"] == "r41" for l in leaked), leaked
assert "cleanup step 1 did not run to the end" in leaked[0]["leak"] and "cleanup step 2 did not do what it expects" in leaked[1]["leak"], leaked
assert '"wid": "w1"' in leaked[0]["leak"], "planted: a leak names the record ids the row saved, so a later step can remove them"
print("ok    planted #292: a cleanup that fails is listed in `leaked`, with the ids the row saved")


# #270: a call that shows no row can run (the sign-in ran out) stops the run at once, with one
# line, instead of failing the same way on every row.
def expired(automation, inputs, data_source):
    expired.calls += 1
    raise run_tests.StopRun("the test sign-in expired (401)")


expired.calls = 0
d = suite_dir([{"id": f"r5{i}", "steps": [create]} for i in range(30)])
out = tempfile.mkdtemp()
err = io.StringIO()
with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(err):
    code = run_tests.main(["--mode", "deployed", "--tests", d, "--out", out], call=expired)
got = json.load(open(os.path.join(out, "results.json")))["results"]
assert code == 2 and "sign-in expired" in err.getvalue(), (code, err.getvalue())
assert expired.calls <= 4, f"planted: at most one call per worker before the run stops, not one per row ({expired.calls})"
assert sum(r["why"].startswith("not run: ") for r in got) >= 26, [r["why"] for r in got]
print("ok    planted #270: an expired sign-in stops the run after the first calls, and names the rows not run")

real_env, real_setting = os.environ.pop("NEBULA_SCRIPTS", None), run_tests._S.data.get("nebula")
home = tempfile.mkdtemp()
os.makedirs(os.path.join(home, ".unifyapps-solutions", "plugin", "0.9.2", "scripts"))
os.makedirs(os.path.join(home, ".unifyapps-solutions", "plugin", "0.10.0", "scripts"))
real_home = os.environ.get("HOME")
os.environ["HOME"] = home
try:
    run_tests._S.data.pop("nebula", None)
    found = run_tests.nebula_scripts()
finally:
    os.environ["HOME"] = real_home
    if real_env:
        os.environ["NEBULA_SCRIPTS"] = real_env
    if real_setting is not None:
        run_tests._S.data["nebula"] = real_setting
assert found.endswith(os.path.join("plugin", "0.10.0", "scripts")), found
print("ok    planted #270: with no setting, run_tests finds the newest installed scripts, the way after_merge does")

print("all run_tests tests passed")
