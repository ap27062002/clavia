#!/usr/bin/env python3
"""Planted-fault test for the answer pages' generated joins.

One fault so far:

A history type that is ITSELF a trigger type was joined as "Triggers that listen: none".
The `listens` map is built only from other kinds naming a type in their `listens to` cell, and a
trigger type is not subscribed to that way — it is subscribed to by its own stored value or type
id, so its `listens to` cell is `n/a` by convention and `listens` is empty for it. The generated
answer page therefore told every reader that nothing could listen to a row that campaigns listen
to directly, which is how a whole class of trigger was believed to be unreachable.

The general rule being tested, in no app's vocabulary: **a generated "nothing listens" claim must
be computed from the trigger catalogue, not from an empty list of subscriptions.**

The fixture is the skill's own sample book (a task app). It has no word from any real
app in it, and it must not gain one.

    python3 test_answers.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

FIX = os.path.join(HERE, "fixtures")
BOOK = os.path.join(FIX, "sample-book")
KINDS = "part-1-work/kinds-task-events.md"
ANSWER = "answers/task-remind.md"

# The fixture's three history types are honestly not triggers ("a history row is not a trigger"),
# so "none" is right for them. Plant a type that IS a trigger type, the way a trigger catalogue
# records one: a `trigger:` value in the "value stored" column.
PLAIN_ROW = (
    "| kind.task-event.reminded | `reminded` | Reminder sent | built "
    "| n/a: a history row calls nothing | n/a: it names its task only | no "
    "| n/a: a history row is not a trigger | app:server/store.py:9 \"HISTORY_TYPES\" |"
)
TRIGGER_ROW = (
    "| kind.task-event.reminded | `trigger:task_was_reminded` → type id 42 | Reminder sent | built "
    "| n/a: a trigger type calls no action by itself | n/a: the type id is a fixed number, not a stored link | no "
    "| n/a: it fires on history rows whose type id is 42; a trigger type is subscribed to by its id "
    "| app:server/store.py:9 \"HISTORY_TYPES\" |"
)
# The same trigger type, not built yet. Nothing can subscribe to it, so claiming a subscriber
# would be the first fault in the other direction.
PLANNED_ROW = TRIGGER_ROW.replace("| Reminder sent | built ", "| Reminder sent | planned ")


def build_book(root):
    r = subprocess.run([sys.executable, os.path.join(HERE, "build.py"), root],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise AssertionError(f"build.py failed on the fixture copy:\n{r.stdout}\n{r.stderr}")
    with open(os.path.join(root, ANSWER)) as f:
        return f.read()


def main():
    failures = []
    with tempfile.TemporaryDirectory() as tmp:
        root = os.path.join(tmp, "book")
        shutil.copytree(BOOK, root)
        kinds_path = os.path.join(root, KINDS)

        # 1. A history type that is NOT a trigger type must still read "none".
        text = build_book(root)
        if "Triggers that listen: none." not in text:
            failures.append(
                "a plain history type no longer says 'none'; the fix has changed the honest case")

        # 2. Plant the fault: make that same type a trigger type.
        with open(kinds_path) as f:
            kinds = f.read()
        if PLAIN_ROW not in kinds:
            raise AssertionError(
                f"the fixture's kinds row has moved; update PLAIN_ROW in this test.\n"
                f"looked for:\n{PLAIN_ROW}")
        with open(kinds_path, "w") as f:
            f.write(kinds.replace(PLAIN_ROW, TRIGGER_ROW))

        text = build_book(root)
        line = next((l for l in text.splitlines() if "Triggers that listen" in l), "")
        if not line:
            failures.append("the answer page lost its 'Triggers that listen' line entirely")
        elif "none" in line:
            failures.append(
                "a type that IS a trigger type was joined as 'Triggers that listen: none' — the "
                f"fault this test exists to catch is back.\n  line: {line}")
        elif "itself a trigger type" not in line:
            failures.append(f"a trigger type's join reads unexpectedly.\n  line: {line}")

        # 3. A trigger type that is NOT built yet must not claim a subscriber either.
        with open(kinds_path, "w") as f:
            f.write(kinds.replace(PLAIN_ROW, PLANNED_ROW))

        text = build_book(root)
        line = next((l for l in text.splitlines() if "Triggers that listen" in l), "")
        if not line:
            failures.append("the answer page lost its 'Triggers that listen' line for a planned type")
        elif "any campaign subscribed to it listens" in line:
            failures.append(
                "a trigger type that is only PLANNED claimed a subscriber — nothing can subscribe "
                f"to it yet, so this is the first fault in the other direction.\n  line: {line}")
        elif "planned" not in line:
            failures.append(
                f"a not-built trigger type should say why nothing listens.\n  line: {line}")

    if failures:
        print("FAIL")
        for f_ in failures:
            print(f"  - {f_}")
        return 1
    print("PASS  built trigger type claims a listener; planned does not; plain history still says none")
    return 0


if __name__ == "__main__":
    sys.exit(main())
