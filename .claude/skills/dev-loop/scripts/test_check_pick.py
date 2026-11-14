#!/usr/bin/env python3
"""Planted faults for check_pick.py. Run: python3 test_check_pick.py"""
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
SCRIPT = os.path.join(HERE, "check_pick.py")

fails = []


def check(name, ok):
    print(("ok    " if ok else "FAIL  ") + name)
    if not ok:
        fails.append(name)


def write_today(d, slice_kind):
    with open(os.path.join(d, "today.md"), "w") as f:
        f.write(f"---\nslice_kind: {slice_kind}\n---\n\n# today\n")


def write_plan(d, ticket="TB-1", path="short"):
    plan = os.path.join(d, "batch-plan.json")
    json.dump({"batches": [{"tickets": [ticket], "path": path, "reason": "x"}]}, open(plan, "w"))
    return plan


def run(d, extra=(), ticket="TB-1", plan=None):
    plan = plan or write_plan(d)
    cmd = [sys.executable, SCRIPT, "--slice-dir", d, "--issue-status", "In Dev", "--assignee-count", "1",
           "--batch-plan", plan, *extra]
    if "--ticket" not in extra:
        cmd += ["--ticket", ticket]
    p = subprocess.run(cmd, capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


with tempfile.TemporaryDirectory() as d:
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    size_path = os.path.join(d, "size.json")
    json.dump({"slice": "slice.x", "decision": "short", "reasons": ["1 gap row"]}, open(size_path, "w"))
    rc, out = run(d, ["--size-json", size_path])
    check("P5: slice_kind matching the saved decision passes", rc == 0 and "P5 PASS" in out)

with tempfile.TemporaryDirectory() as d:
    # planted fault: a plan says short, but size_slice.py's own saved decision is full --
    # before this fix, P1 alone only checked that slice_kind was NON-EMPTY, never that it was
    # the real answer.
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    size_path = os.path.join(d, "size.json")
    json.dump({"slice": "slice.x", "decision": "full", "reasons": ["4 gap rows"]}, open(size_path, "w"))
    rc, out = run(d, ["--size-json", size_path], plan=write_plan(d, path="full"))
    check("P5 planted fault: a plan claiming 'short' when the script's saved answer is "
          "'full' fails, naming both", rc == 1 and "P5 FAIL" in out and "short" in out and "full" in out)

with tempfile.TemporaryDirectory() as d:
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    rc, out = run(d)
    check("P5 is skipped (never guessed) when --size-json is not given", rc == 0 and "P5" not in out)

with tempfile.TemporaryDirectory() as d:
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    batch_path = os.path.join(d, "batch.json")
    json.dump({"groups": [{"tickets": ["TB-1", "TB-2"]}], "ungrouped": [{"ticket": "TB-3", "reason": "x"}]},
              open(batch_path, "w"))
    rc, out = run(d, ["--batch-json", batch_path, "--ticket", "TB-1"])
    check("P6: a ticket present in a group passes", rc == 0 and "P6 PASS" in out)
    rc, out = run(d, ["--batch-json", batch_path, "--ticket", "TB-3"], plan=write_plan(d, ticket="TB-3"))
    check("P6: a ticket present in ungrouped (with a reason) also passes", rc == 0 and "P6 PASS" in out)

with tempfile.TemporaryDirectory() as d:
    # planted fault: the plan claims this ticket was grouped, but pick.py's own real
    # batch.json never placed it anywhere -- grouped or ungrouped.
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    batch_path = os.path.join(d, "batch.json")
    json.dump({"groups": [{"tickets": ["TB-1"]}], "ungrouped": []}, open(batch_path, "w"))
    rc, out = run(d, ["--batch-json", batch_path, "--ticket", "TB-9"])
    check("P6 planted fault: a ticket pick.py's real run never placed anywhere fails",
          rc == 1 and "P6 FAIL" in out and "TB-9" in out)

with tempfile.TemporaryDirectory() as d:
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    rc, out = run(d)
    check("P6 is skipped (never guessed) when --batch-json is not given", rc == 0 and "P6" not in out)

with tempfile.TemporaryDirectory() as d:
    write_today(d, "short")
    open(os.path.join(d, "chg.md"), "w").write("x")
    rc, out = run(d, plan=os.path.join(d, "no-plan.json"))
    check("P7 planted fault: no saved batch plan fails (the PR #624 skip)", rc == 1 and "P7 FAIL" in out)
    rc, out = run(d, ticket="TB-9")
    check("P7 planted fault: a ticket in no batch of the plan fails", rc == 1 and "P7 FAIL" in out and "TB-9" in out)
    size_path = os.path.join(d, "size.json")
    json.dump({"slice": "slice.x", "decision": "short"}, open(size_path, "w"))
    rc, out = run(d, ["--size-json", size_path], plan=write_plan(d, path="full"))
    check("P7 planted fault: a short slice placed in a full batch fails", rc == 1 and "P7 FAIL" in out)
    rc, out = run(d, ["--size-json", size_path])
    check("P7: a short slice in a short batch passes", rc == 0 and "P7 PASS" in out)

if fails:
    print("FAILED:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
print(f"check_pick.py: all checks passed ({11} cases)")
