"""Tests drop_out_rows.py on a temp copy of fixtures/sample-book.

A decision takes the labels delete feature out. Two open gap rows name that feature: one confirmed
in a done/ file, one still a candidate. A third open row names a tasks feature. After the step both
labels rows are dropped with the decision id, and the tasks row stays open.

Run: python3 test_drop_out_rows.py      Exit code 1 when anything is wrong.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
FIX = os.path.join(HERE, "fixtures")
SCRIPT = os.path.join(HERE, "drop_out_rows.py")
DEC = "dec.2026-02-10.labels-delete-out"
OUT = "feat.labels.scope.delete"
STAYS = "feat.tasks.scope.tasks"

DECISION = f"""---
id: {DEC}
kind: decision
title: Deleting a label is not part of this release
status: agreed
---

# Deleting a label is not part of this release

## 1. Question
Should people delete labels in this release?

## 2. Choice

```decision
id: {DEC}
question: Should people delete labels in this release?
options: [yes | no]
chosen: no
reason: the import job replaces old labels each night
door: one-way
decided_by: product owner
date: 2026-02-10
answers: []
changes: [{OUT}]
may_change_if: the import job stops
```

## 3. Why
The import job already replaces old labels.
"""

fails = []


def check(ok, what):
    print(f"{'ok  ' if ok else 'FAIL'} {what}")
    if not ok:
        fails.append(what)


def edit(path, old, new):
    with open(path) as f:
        t = f.read()
    assert old in t, f"{old!r} not in {path}"
    with open(path, "w") as f:
        f.write(t.replace(old, new, 1))


def gap(rid, feature, status):
    return {"id": rid, "kind": "missing-action", "book_id": "label.delete", "part": "part-2-labels",
            "target_says": "a person deletes a label", "code_does": "no delete", "source": "", "severity": "normal",
            "slice": "slice.label-delete", "feature": feature, "level": "", "status": status, "reason": "",
            "found_by": "find.py", "hint": ""}


def save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=2)


def main():
    tmp = tempfile.mkdtemp()
    shutil.copytree(FIX, os.path.join(tmp, "fixtures"))
    book = os.path.join(tmp, "fixtures", "sample-book")
    edit(os.path.join(book, "part-2-labels", "feature-labels.md"),
         f"| {OUT} | in |", f"| {OUT} | out |")
    with open(os.path.join(book, "decisions", f"{DEC}.md"), "w") as f:
        f.write(DECISION)

    gaps = os.path.join(tmp, "gaps")
    a, b, c = gap("g.labels-one", OUT, "candidate"), gap("g.labels-two", OUT, "candidate"), gap("g.tasks", STAYS, "candidate")
    save(os.path.join(gaps, "candidates.json"), {"book": book, "rows": [a, b, c]})
    save(os.path.join(gaps, "done", "part-2-labels.json"), {"rows": [dict(a, status="confirmed")]})
    save(os.path.join(gaps, "done", "part-1-work.json"), {"rows": [dict(c, status="confirmed")]})

    r = subprocess.run([sys.executable, SCRIPT, book, gaps], capture_output=True, text=True)
    check(r.returncode == 0, f"the step runs ({(r.stdout + r.stderr).strip()[-300:]})")
    try:
        with open(os.path.join(gaps, "gaps.json")) as f:
            rows = {x["id"]: x for x in json.load(f)["rows"]}
    except (OSError, ValueError, KeyError):
        rows = {}
    want = f"out of scope: {DEC}"
    for rid in ("g.labels-one", "g.labels-two"):
        x = rows.get(rid, {})
        check(x.get("status") == "dropped" and x.get("reason") == want,
              f"{rid} of the feature taken out is dropped with the decision id (got {x.get('status')}, {x.get('reason')!r})")
    x = rows.get("g.tasks", {})
    check(x.get("status") == "confirmed", f"the row of another feature stays open (got {x.get('status')})")
    with open(os.path.join(gaps, "done", "part-2-labels.json")) as f:
        check(json.load(f)["rows"][0]["status"] == "dropped", "a confirmed row is dropped in the done/ file that holds it")

    r = subprocess.run([sys.executable, SCRIPT, book, gaps], capture_output=True, text=True)
    check("0 open gap rows dropped" in r.stdout, "a second run finds nothing left to drop")

    sc = subprocess.run([sys.executable, os.path.join(HERE, "..", "..", "..", "scan-gaps", "scripts", "check.py"),
                         gaps, "--draft", "--full"], capture_output=True, text=True)
    g8 = [ln for ln in sc.stdout.splitlines() if ln.startswith("G8 ")]
    check(bool(g8) and g8[0].split()[2] == "0", f"scan-gaps G8 accepts the dropped rows' reason ({g8[:1]})")

    shutil.rmtree(tmp)
    print(f"\n{len(fails)} failed")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
