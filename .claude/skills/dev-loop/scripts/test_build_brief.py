#!/usr/bin/env python3
"""Does every build brief still tell the builder to make its test data through the field's writer?

A builder once set a stored field by hand for its own test run. No automation ever writes that
field (the value is joined in at read time), so 10 test runs passed, it deployed, and the live
screen answered zero. A builder's own run is not a script this skill can check, so the rule
lives in the brief every builder gets, and the review blocks a report that skips it. This test
fails when either half goes missing from SKILL.md.

Run: python3 <plugin>/skills/dev-loop/scripts/test_build_brief.py
"""
import re
import sys
from pathlib import Path

SKILL = Path(__file__).resolve().parents[1] / "SKILL.md"
text = SKILL.read_text()
build = text.split("### `build <ticket>`", 1)[-1].split("### `test <ticket>`", 1)[0]
review = text.split("### `review <ticket>`", 1)[-1].split("### `qa`", 1)[0]
fails = []


def ok(name, cond):
    print(f"{'ok  ' if cond else 'FAIL'}  {name}")
    if not cond:
        fails.append(name)


checklist = build.split("**Every build brief carries the edge-case checklist**", 1)[-1]
lines = re.findall(r"^\s+(\d+)\. \*([^*]+)\*:(.*(?:\n\s{7,}.*)*)", checklist, re.M)
test_data = [body for _, name, body in lines if name.strip().lower() == "test data"]
ok("the edge-case checklist has a 'Test data' line", len(test_data) == 1)
body = " ".join(test_data[0].split()) if test_data else ""
ok("it asks which writer writes each stored field the change reads", "writer" in body and "stored field" in body)
ok("it says to make test data through that writer, never by setting the field", "never" in body and "directly" in body)
ok("it says no writer means stop and report, not seed", "no writer" in body and "stop" in body)
ok("the separate test writer rule is still there", "**Test rows first, by a test writer that does not build.**" in build)
ok("the review blocks a report that set a stored field directly",
   "set a stored field directly" in " ".join(review.split()))

if fails:
    print(f"{len(fails)} check(s) failed")
    sys.exit(1)
print("build brief rules intact")
