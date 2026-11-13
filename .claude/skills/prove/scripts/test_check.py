"""Prove that check.py and start.py catch the faults they exist for.

Run:  python3 test_check.py

Copies scripts/fixtures/ to a temp folder. The clean copy must pass check.py with exit 0.
Then each planted fault goes into a fresh copy, and the named check must fire (count above 0, exit 1).
Last, start.py must refuse a slice whose rows are not all agreed, or whose rule has no agreed row, and write
round 2 for a slice that already has results.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
FIX = os.path.join(HERE, "fixtures")
SLICE = os.path.join("book-work", "slices", "slice.label-delete-in-use")
RESULTS = os.path.join(SLICE, "proof-results.md")
PAGE = os.path.join("book", "proofs.md")
EV_REFUSED = os.path.join(SLICE, "evidence", "r1-label-delete-refused.md")
EV_KEPT = os.path.join(SLICE, "evidence", "r1-task-labels-kept.md")


def edit(root, rel, old, new, count=1):
    p = os.path.join(root, rel)
    t = open(p).read()
    if old not in t:
        raise AssertionError(f"fixture text not found in {rel}: {old[:60]!r}")
    open(p, "w").write(t.replace(old, new, count))


def drop_line(root, rel, pattern):
    p = os.path.join(root, rel)
    lines = open(p).read().splitlines(keepends=True)
    kept = [ln for ln in lines if not re.search(pattern, ln)]
    if len(kept) == len(lines):
        raise AssertionError(f"no line matches {pattern!r} in {rel}")
    open(p, "w").write("".join(kept))


# (name, check id that must fire, how to plant it)
FAULTS = [
    ("a proof has no result", "P04",
     lambda r: drop_line(r, RESULTS, r"^\| proof\.label-delete-names-tasks \| 1 \| fail")),
    ("an agreed book row of the slice got no result row", "P04",
     lambda r: open(os.path.join(r, PAGE), "a").write(
         '| proof.label-delete-in-use-later | label.delete.r.in-use | "x" | "actor.member Ben opens screen.labels" | '
         '"stored: L1 is still stored; fail if: L1 is gone" | stored | agreed | not run | none yet | n/a: written from the book |\n')),
    ("a proof is still todo", "P04",
     lambda r: edit(r, RESULTS, "| proof.label-delete-refused | 1 | pass |", "| proof.label-delete-refused | 1 | todo |")),
    ("a pass has no evidence", "P05",
     lambda r: edit(r, RESULTS, "| pass | evidence/r1-task-labels-kept.md |", "| pass | none |")),
    ("a pass points at evidence outside the slice folder", "P05",
     lambda r: edit(r, RESULTS, "| pass | evidence/r1-task-labels-kept.md |", "| pass | ../../../book/proofs.md |")),
    ("an evidence block names another proof", "P09",
     lambda r: edit(r, EV_REFUSED, "proof: proof.label-delete-refused\nkind: stored",
                    "proof: proof.task-labels-kept\nkind: stored")),
    ("a pass lacks its stored evidence (only the reply)", "P05",
     lambda r: edit(r, EV_REFUSED, "kind: stored\ntool: get_records", "kind: api\ntool: get_records")),
    ("a fail has no rule id", "P06",
     lambda r: edit(r, RESULTS, "| new | label.delete.r.names-tasks | bug:", "| new | none | bug:")),
    ("a fail names a rule that exists nowhere", "P06",
     lambda r: edit(r, RESULTS, "| new | label.delete.r.names-tasks | bug:", "| new | label.delete.r.made-up | bug:")),
    ("a fail has no bug note", "P06",
     lambda r: edit(r, RESULTS, "| bug: bug.label-delete-lists-no-tasks: the dialog says Can't delete \"L1\" but lists no tasks |", "| none |")),
    ("a fail's bug cell has no bug.<slug> id (LINE.md shape)", "P01",
     lambda r: edit(r, RESULTS, "| bug: bug.label-delete-lists-no-tasks: the dialog", "| bug: the dialog")),
    ("a pass has a bug note instead of none", "P01",
     lambda r: edit(r, RESULTS, "| new | label.delete.r.in-use | none |", "| new | label.delete.r.in-use | bug: bug.x |")),
    ("the result checker's newest row disagrees with a pass", "P12",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | agree | get_records app_task tsk_p1_0120: label_ids [\"lbl_p1_0120\"] | none |",
                    "| proof.task-labels-kept | agree | get_records app_task tsk_p1_0120: label_ids [\"lbl_p1_0120\"] | none |\n"
                    "| proof.label-delete-refused | disagree | get_records app_label lbl_p1_0120: total 0 | the label is gone |")),
    ("a results row names a proof that is not a row of the book's proofs page", "P09",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | 1 | pass |", "| proof.task-labels-gone | 1 | pass |")),
    ("the prover also built the slice", "P08",
     lambda r: edit(r, RESULTS, "run_by: prover-1", "run_by: brief.backend-1")),
    ("stored evidence read through an automation run", "P10",
     lambda r: edit(r, EV_REFUSED, "kind: stored\ntool: get_records", "kind: stored\ntool: trigger_workflow_run")),
    ("a rule the slice reaches has no agreed row, and section 3 does not list it", "P11",
     lambda r: [drop_line(r, PAGE, r"^\| proof\.task-open-keeps \|"), drop_line(r, RESULTS, r"^\| proof\.task-open-keeps \|")]),
    ("evidence read before the build was released (P05 ignored the time)", "P05",
     lambda r: edit(r, EV_REFUSED, "at: 2026-01-21T10:02:11Z", "at: 2026-01-21T08:02:11Z")),
    ("a redo in the same round wrote over round 1 (two rows of one proof in round 1)", "P13",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |",
                    "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |\n"
                    "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |")),
    ("a round 2 row points at the round 1 evidence file", "P13",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md |",
                    "| proof.task-labels-kept | 2 | pass | evidence/r1-task-labels-kept.md |")),
    ("a ripple proof was not run", "P04",
     lambda r: drop_line(r, RESULTS, r"^\| proof\.task-labels-kept \| 1 \| pass")),
    # issue #3: a probe is trusted only once it is shown to see
    ("a pass rests on a reading with no control reading", "P14",
     lambda r: edit(r, EV_KEPT, "control: ev.task-labels-kept.1\n", "")),
    ("a probe counts what is not there yet: its control saw the same 0 (the subject never mounted)", "P14",
     lambda r: [edit(r, EV_REFUSED, "  - total 1; name \"L1 p1-0120\"", "  - total 0"),
                edit(r, EV_REFUSED, "{\"status\": \"in_use\", \"count\": 1}", "{\"status\": \"deleted\"}")]),
    ("a request recorder heard nothing, and its control heard nothing too", "P14",
     lambda r: [edit(r, EV_KEPT, "  - total 1; label_ids [\"lbl_p1_0120\"]", "  - requests heard: none"),
                edit(r, EV_KEPT, "  - total 1; label_ids []", "  - requests heard: none")]),
    ("a control read the very same subject", "P14",
     lambda r: edit(r, EV_KEPT, "recordIds [tsk_p1_0129] (a task made with no label)", "recordIds [tsk_p1_0120]")),
    ("an injected fault catches every call", "P14",
     lambda r: edit(r, EV_KEPT, "kind: stored\ntool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]",
                    "kind: stored\ninjects: the task read answers 500\nonly: *\nafter: the task list shows T1\n"
                    "tool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]")),
    ("an injected navigation does not wait for the state it probes", "P14",
     lambda r: edit(r, EV_KEPT, "kind: stored\ntool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]",
                    "kind: stored\ninjects: go back one page\nonly: the task page route\n"
                    "tool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]")),
    # issue #4: a value read over time needs every reading, not the first and the last
    ("a value that must hold still moved and came back (131, 87, 127, 131 px), and is called a pass", "P05",
     lambda r: [edit(r, PAGE, "stored: L1 is still stored; fail if: L1 is gone",
                     "stored: L1 is still stored; the dialog height, read every 25 ms for 75 ms: every "
                     "reading is the same; fail if: L1 is gone"),
                edit(r, EV_REFUSED, "  - total 1; name \"L1 p1-0120\"",
                     "  - 0: 131 px\n  - 25: 87 px\n  - 50: 127 px\n  - 75: 131 px")]),
    ("a proof reads a value every 25 ms for 3 s, and the evidence holds 1 reading", "P05",
     lambda r: edit(r, PAGE, "stored: L1 is still stored; fail if: L1 is gone",
                    "stored: L1 is still stored, read every 25 ms for 3 s; fail if: L1 is gone")),
]


def run_check(root):
    p = run_script([sys.executable, os.path.join(HERE, "check.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE)], capture_output=True, text=True)
    counts = {}
    for line in p.stdout.splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[1] in ("block", "report"):
            counts[parts[0]] = int(parts[2])
    return p.returncode, counts, p.stdout + p.stderr


def start(root):
    """Run start.py on a copy of the fixture. (exit code, results file before, after, messages)."""
    before = open(os.path.join(root, RESULTS)).read()
    p = run_script([sys.executable, os.path.join(HERE, "start.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE), "--run-by", "prover-2", "--built-by", "brief.backend-1",
                        "--tenant", "test.example.com"], capture_output=True, text=True)
    return p.returncode, before, open(os.path.join(root, RESULTS)).read(), p.stderr + p.stdout


def fresh():
    d = tempfile.mkdtemp(prefix="prove-test-")
    shutil.copytree(FIX, os.path.join(d, "f"))
    return os.path.join(d, "f")


def main():
    bad = 0
    root = fresh()
    code, counts, out = run_check(root)
    if code != 0:
        print("FAIL clean fixture does not pass:\n" + out)
        bad += 1
    else:
        print("ok   clean fixture passes")
    for name, cid, plant in FAULTS:
        root = fresh()
        plant(root)
        code, counts, out = run_check(root)
        if code == 1 and counts.get(cid, 0) > 0:
            print(f"ok   {cid} catches: {name}")
        else:
            print(f"FAIL {cid} missed: {name}\n{out}")
            bad += 1
    # P12 reads only the newest checker row: an old disagree followed by a newer agree must pass
    root = fresh()
    edit(root, RESULTS, "| proof.label-delete-refused | agree | get_records app_label lbl_p1_0120: total 1 | none |",
         "| proof.label-delete-refused | disagree | get_records app_label lbl_p1_0120: total 0 | read the wrong label |\n"
         "| proof.label-delete-refused | agree | get_records app_label lbl_p1_0120: total 1 | none |")
    code, counts, out = run_check(root)
    if code == 0 and counts.get("P12") == 0:
        print("ok   P12 uses the newest checker row: an old disagree then a newer agree passes")
    else:
        print(f"FAIL P12 still blocks on an old disagree row\n{out}")
        bad += 1
    # an injected fault that names its one target and the state it waits for passes
    root = fresh()
    edit(root, EV_KEPT, "kind: stored\ntool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]",
         "kind: stored\ninjects: the task read answers 500\nonly: the read of task tsk_p1_0120\n"
         "after: the task list shows T1\ntool: get_records\ncall: get_records objectId app_task, recordIds [tsk_p1_0120]")
    code, counts, out = run_check(root)
    if code == 0 and counts.get("P14") == 0:
        print("ok   P14 passes an injected fault with one target and a wait")
    else:
        print(f"FAIL P14 refused an injected fault with one target and a wait\n{out}")
        bad += 1
    # start.py must refuse when release.md is not ready (S7 not done)
    root = fresh()
    edit(root, os.path.join(SLICE, "release.md"), "status: ready", "status: draft")
    code, before, after, err = start(root)
    if code == 1 and before == after and "not ready" in err:
        print("ok   start.py refuses when release.md is not status: ready, and writes nothing")
    else:
        print(f"FAIL start.py ran with release.md status draft (exit {code})\n{err}")
        bad += 1
    # start.py must refuse while a row of the slice is a draft, and write nothing
    root = fresh()
    page = os.path.join(root, PAGE)
    text = open(page).read()
    open(page, "w").write(re.sub(r"(\| proof\.task-labels-kept \|.*?\| )agreed( \|)", r"\1draft\2", text))
    code, before, after, err = start(root)
    if code == 1 and before == after and "not agreed yet: proof.task-labels-kept" in err:
        print("ok   start.py refuses while a row of the slice is a draft, and writes nothing")
    else:
        print(f"FAIL start.py ran with a draft row (exit {code})\n{err}")
        bad += 1
    # start.py must refuse a rule that has no agreed row
    root = fresh()
    drop_line(root, PAGE, r"^\| proof\.label-delete-names-tasks \|")
    code, before, after, err = start(root)
    if code == 1 and before == after and "no proof row: label.delete.r.names-tasks" in err:
        print("ok   start.py refuses a rule with no agreed row, and writes nothing")
    else:
        print(f"FAIL start.py ran with a rule that has no row (exit {code})\n{err}")
        bad += 1
    # a rule with an open question has no row yet: start.py says it waits, and does not call it a missing row
    root = fresh()
    drop_line(root, PAGE, r"^\| proof\.task-open-keeps \|")
    edit(root, os.path.join("book", "part-1-work", "task", "00-about.md"),
         "status: today\nproofs: []", "status: unknown\nquestions: [q.open-keeps]\nproofs: []")
    code, before, after, err = start(root)
    if code == 1 and before == after and "waiting on q.open-keeps: task.r.open-keeps" in err and "no proof row" not in err:
        print("ok   start.py says a rule with an open question is waiting on it, not a missing row")
    else:
        print(f"FAIL start.py on a rule with an open question (exit {code})\n{err}")
        bad += 1
    # start.py writes round 2, keeps round 1, and reads no slice proofs.md (a slice that is mid-line may still hold one)
    root = fresh()
    open(os.path.join(root, SLICE, "proofs.md"), "w").write("## 1. Proofs\n| id | rule | kind | expected |\n|---|---|---|---|\n"
                                                           "| proof.old-only | label.delete.r.in-use | new | x |\n")
    code, before, after, err = start(root)
    if code == 0 and "round: 2" in after and "| 1 | pass |" in after and "proof.old-only" not in after \
            and "| proof.label-delete-names-tasks | 2 | todo | evidence/r2-label-delete-names-tasks.md | new | " \
                "label.delete.r.names-tasks | todo |" in after \
            and "| proof.task-labels-kept | 2 | todo | evidence/r2-task-labels-kept.md | ripple | task.r.labels-kept | todo |" in after:
        print("ok   start.py writes round 2 from the book's rows (kind new or ripple), keeps round 1, ignores a slice proofs.md")
    else:
        print(f"FAIL start.py round 2 (exit {code})\n{err}\n{after}")
        bad += 1
    print(f"\n{len(FAULTS) + 8 - bad} of {len(FAULTS) + 8} tests pass")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
