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

print("all run_tests tests passed")
