#!/usr/bin/env python3
"""Does SKILL.md's agent-test wiring still point at something real?

An AI agent ticket is wired in by one row of SKILL.md's table "How each kind of
change is tested", which names a command in another skill. Prose cannot
be type-checked, and the first draft of that wiring cited a flag
(`--slice-dir`) that `agent-test`'s check.py does not accept -- it takes a
positional argument. Nothing would have caught that until a ticket ran.

So this asserts the three things that can rot independently:
  1. the `ai agent` row is still in the table "How each kind of change is tested", every row says
     where its ticket goes after merge, and the Statuses table, the `test` stage, `qa` and the
     whole-skill Judged by still point at that table,
  2. the script it names exists,
  3. the invocation form it shows is one that script actually accepts.

Run: python3 <plugin>/skills/dev-loop/scripts/test_agent_test_wiring.py
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SKILL = ROOT / "skills" / "dev-loop" / "SKILL.md"
CHECK = ROOT / "skills" / "agent-test" / "scripts" / "check.py"
TABLE = "How each kind of change is tested"

fails: list[str] = []


def ok(name: str, cond: bool, detail: str = "") -> None:
    print(f"{'ok  ' if cond else 'FAIL'} {name}" + (f" -- {detail}" if detail and not cond else ""))
    if not cond:
        fails.append(name)


text = SKILL.read_text()

# 1. the agent row lives in the one table, and both places that decide whether a ticket may pass read it
table = text.split(f"### {TABLE}", 1)[-1].split("## The main thread", 1)[0]
agent_row = [line for line in table.splitlines() if line.startswith("| `ai agent` |")]
ok("the table has an `ai agent` row, known by its parent, tested by agent-test",
   len(agent_row) == 1 and "ai_agent_parent" in agent_row[0] and "agent-test" in agent_row[0])
test_stage = text.split("### `test <ticket>`", 1)[-1].split("### `review <ticket>`", 1)[0]
ok("the test stage runs each kind's row of the table, an agent ticket by its parent",
   TABLE in test_stage and "ai_agent_parent" in test_stage)
judged = text.split("## Judged by (the skill as a whole)", 1)[-1].split("##", 1)[0]
ok("the whole-skill Judged by points at the table", TABLE in judged)

# planted (#295 review): the after-merge status was written apart from the table, by backend or UI
# only, so it said nothing for an `ai agent` ticket. Now each row of the table holds it.
header = next(line for line in table.splitlines() if line.startswith("| kind |"))
rows = [line for line in table.splitlines() if line.startswith("| `")]
ok("planted: the table has an after-merge column, filled on every row",
   header.rstrip(" |").endswith("after merge") and all(len(r.strip("|").split(" | ")) == 5 and
                                                       r.strip("|").split(" | ")[4].strip() for r in rows))
ok("planted: an `ai agent` ticket goes to In QA after merge, and qa runs agent-test again",
   len(agent_row) == 1 and "In QA" in agent_row[0].split(" | ")[-1] and "agent-test" in agent_row[0].split(" | ")[-1])
statuses = text.split("## Statuses", 1)[-1].split(f"### {TABLE}", 1)[0]
after = [line for line in statuses.splitlines() if line.startswith("| after merge |")]
ok("planted: the Statuses after-merge row points at the table and names no kind itself",
   len(after) == 1 and "the table below" in after[0] and "backend" not in after[0] and "`ui`" not in after[0])
qa_stage = text.split("### `qa`", 1)[-1].split("### `book-error", 1)[0]
ok("planted: qa reads the table and runs agent-test for an agent ticket", TABLE in qa_stage and "agent-test" in qa_stage)

# 2. and 3. every agent-test command SKILL.md shows must exist and be accepted
cited = re.findall(r"python3 <plugin>/(skills/agent-test/scripts/[\w./]+\.py)([^`]*)", text)
ok("SKILL.md cites at least one agent-test command", len(cited) > 0)

for rel, args in cited:
    path = ROOT / rel
    ok(f"{rel} exists", path.is_file())
    if not path.is_file():
        continue
    usage = subprocess.run([sys.executable, str(path), "--help"],
                           capture_output=True, text=True).stdout
    # Every long flag shown in SKILL.md must appear in the script's own usage.
    for flag in re.findall(r"--[a-z][\w-]*", args):
        ok(f"{rel} accepts {flag}", flag in usage,
           f"not in --help; usage is: {usage.splitlines()[0] if usage else '(none)'}")
    # A positional shown as <...> must not be contradicted by the script wanting a flag.
    if re.search(r"<[\w-]+>", args) and not re.findall(r"--[a-z]", args):
        first = usage.splitlines()[0] if usage else ""
        ok(f"{rel} takes a positional argument",
           bool(re.search(r"\.py \[?-?-?h?\]?\s*\w", first)) and "--slice" not in first,
           f"usage is: {first}")

print()
if fails:
    print(f"{len(fails)} of {len(fails) + 0} checks failed: {', '.join(fails)}")
    sys.exit(1)
print("agent-test wiring intact")
