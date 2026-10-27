#!/usr/bin/env python3
"""Does SKILL.md's agent-test wiring still point at something real?

`dev-loop` has no extension point for a custom test stage, so an AI agent ticket
is wired in by PROSE in SKILL.md naming a command in another skill. Prose cannot
be type-checked, and the first draft of that wiring cited a flag
(`--slice-dir`) that `agent-test`'s check.py does not accept -- it takes a
positional argument. Nothing would have caught that until a ticket ran.

So this asserts the three things that can rot independently:
  1. the branch is still described in the `test` stage and in the whole-skill Judged by,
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

fails: list[str] = []


def ok(name: str, cond: bool, detail: str = "") -> None:
    print(f"{'ok  ' if cond else 'FAIL'} {name}" + (f" -- {detail}" if detail and not cond else ""))
    if not cond:
        fails.append(name)


text = SKILL.read_text()

# 1. the branch survives in both places that decide whether a ticket may pass
test_stage = text.split("### `test <ticket>`", 1)[-1].split("### `review <ticket>`", 1)[0]
ok("the test stage routes an AI agent ticket to agent-test",
   "agent-test" in test_stage and "ai_agent_parent" in test_stage)
judged = text.split("## Judged by (the skill as a whole)", 1)[-1].split("##", 1)[0]
ok("the whole-skill Judged by names agent-test", "agent-test" in judged)
ok("the statuses section says why an agent ticket has neither column's test",
   "ai_agent_parent" in text.split("## Statuses", 1)[-1].split("## The main thread", 1)[0])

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
