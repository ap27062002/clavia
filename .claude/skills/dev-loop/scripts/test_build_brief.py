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


# A delete that named each history table in its own call, and a step that read one fixed key for
# every type, both skip a new member with no error. The brief asks for one list; the review blocks the rest.
member = [body for _, name, body in lines if name.strip().lower() == "every member"]
ok("the edge-case checklist has an 'Every member' line", len(member) == 1)
member = " ".join(member[0].split()) if member else ""
ok("it asks for one list the code loops over, never one call or one fixed key per member",
   "one list and loop over it" in member and "one call or one fixed key per member" in member)
ok("it asks to check the list against the book's own list, and to loop past one call's limit",
   "against the book's own list" in member and "loop until none are left" in member)
ok("the review blocks code that names each member in its own call or by one fixed key",
   "naming each member in its own call or by one fixed key" in " ".join(review.split()))


# A run sees only the state it started in. The script checks the answers; these rules make the runs happen.
empty = [body for _, name, body in lines if name.strip().lower() == "empty and top level"]
ok("the edge-case checklist has an 'Empty and top level' line", len(empty) == 1)
ok("it asks a guard keyed on an id what it does before that id exists",
   "before that id exists" in (" ".join(empty[0].split()) if empty else ""))
test_stage = " ".join(text.split("### `test <ticket>`", 1)[-1].split("### `review <ticket>`", 1)[0].split())
ok("the test stage says to switch the page's selector and check every read again",
   "**Switch the page's selector.**" in test_stage and "check every read the change touches again" in test_stage)
ok("the test stage says to run the first use, before the key exists",
   "**Run the first use.**" in test_stage and "before that key exists" in test_stage)
ok("the test stage asks for the state table the script reads",
   "| state | what | first | second | seen | result |" in test_stage)
ok("the test stage asks for the backend call column the script reads (#164)",
   "| row | address | expected | seen | backend call | result | attachment |" in test_stage)
ok("the review blocks a `none:` the page, the diff or the test rows contradict",
   "`none:` in `evidence.md`'s state table" in " ".join(review.split()))
ok("every ticket adds the state table, and a backend guard gets its two rows",
   "Every ticket also adds a state table" in test_stage and "**A backend guard keyed on an id**" in test_stage)
agent_test = " ".join((SKILL.parents[1] / "agent-test" / "SKILL.md").read_text().split())
ok("agent-test asks for a case on the first message of a new conversation",
   "**The first message.**" in agent_test and "the first message of a new conversation" in agent_test)

# A ticket holds its backend items until its change is deployed.
pick_stage = " ".join(text.split("### `pick", 1)[-1].split("### `build <ticket>`", 1)[0].split())
ok("--in-progress asks for customFields on its rows, and for every status that holds an item",
   "`fields: [customFields]`, of every ticket In Dev, Dev Testing, Dev Blocked or Dev Review" in pick_stage)
ok("a ticket holds its items until In QA, and a wait lasts as long",
   "**A ticket holds its backend items until In QA,**" in pick_stage and "have reached In QA" in pick_stage)
ok("a backend ticket moves to In QA only once its change is deployed",
   "A move to **In QA** waits until the change is deployed" in " ".join(review.split()))
ok("the re-check of a Done ticket passes --done",
   "`check_ui_evidence.py` with `--done`" in " ".join(text.split("## Judged by (the skill as a whole)", 1)[-1].split()))

if fails:
    print(f"{len(fails)} check(s) failed")
    sys.exit(1)
print("build brief rules intact")
