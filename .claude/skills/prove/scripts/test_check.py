"""Prove that check.py and start.py catch the faults they exist for.

Run:  python3 test_check.py

Copies scripts/fixtures/ to a temp folder. The clean copy must pass check.py with exit 0.
Then each planted fault goes into a fresh copy, and the named check must fire (count above 0, exit 1).
Last, start.py must refuse to run when a proof changed after the lock with no reason.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIX = os.path.join(HERE, "fixtures")
SLICE = os.path.join("book-work", "slices", "slice.label-delete-in-use")
RESULTS = os.path.join(SLICE, "proof-results.md")
PROOFS = os.path.join(SLICE, "proofs.md")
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
    ("the lock check was skipped", "P02",
     lambda r: [drop_line(r, RESULTS, r"^lock_checked_at:"),
                drop_line(r, RESULTS, r"^\| proof\.label-delete-(refused|names-tasks) \| [0-9a-f]{16} \|")]),
    ("a proof changed after the run's lock check, with no reason", "P03",
     lambda r: edit(r, PROOFS, "the reply is in_use; L1 is still stored", "the reply is in_use or deleted")),
    ("the prover also built the slice", "P08",
     lambda r: edit(r, RESULTS, "run_by: prover-1", "run_by: brief.backend-1")),
    ("stored evidence read through an automation run", "P10",
     lambda r: edit(r, EV_REFUSED, "kind: stored\ntool: get_records", "kind: stored\ntool: trigger_workflow_run")),
    ("a rule reached with no proof is not listed", "P11",
     lambda r: drop_line(r, RESULTS, r"^\| task\.r\.open-keeps \|")),
    ("evidence read before the build was released (P05 ignored the time)", "P05",
     lambda r: edit(r, EV_REFUSED, "at: 2026-01-21T10:02:11Z", "at: 2026-01-21T08:02:11Z")),
    ("a redo in the same round wrote over round 1 (two rows of one proof in round 1)", "P13",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |",
                    "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |\n"
                    "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |")),
    ("a round 2 row points at the round 1 evidence file", "P13",
     lambda r: edit(r, RESULTS, "| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md |",
                    "| proof.task-labels-kept | 2 | pass | evidence/r1-task-labels-kept.md |")),
    ("an old proof was not run", "P04",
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
     lambda r: [edit(r, PROOFS, "the reply is in_use; L1 is still stored",
                     "the reply is in_use; L1 is still stored; the dialog height, read every 25 ms for 75 ms: every "
                     "reading is the same"),
                edit(r, EV_REFUSED, "  - total 1; name \"L1 p1-0120\"",
                     "  - 0: 131 px\n  - 25: 87 px\n  - 50: 127 px\n  - 75: 131 px")]),
    ("a proof reads a value every 25 ms for 3 s, and the evidence holds 1 reading", "P05",
     lambda r: edit(r, PROOFS, "the reply is in_use; L1 is still stored",
                    "the reply is in_use; L1 is still stored, read every 25 ms for 3 s")),
]


def run_check(root):
    p = subprocess.run([sys.executable, os.path.join(HERE, "check.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE)], capture_output=True, text=True)
    counts = {}
    for line in p.stdout.splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[1] in ("block", "report"):
            counts[parts[0]] = int(parts[2])
    return p.returncode, counts, p.stdout + p.stderr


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
    before = open(os.path.join(root, RESULTS)).read()
    p = subprocess.run([sys.executable, os.path.join(HERE, "start.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE), "--run-by", "prover-2", "--built-by", "brief.backend-1",
                        "--tenant", "test.example.com"], capture_output=True, text=True)
    if p.returncode == 1 and before == open(os.path.join(root, RESULTS)).read() and "not ready" in p.stderr:
        print("ok   start.py refuses when release.md is not status: ready, and writes nothing")
    else:
        print(f"FAIL start.py ran with release.md status draft (exit {p.returncode})\n{p.stdout}{p.stderr}")
        bad += 1
    # start.py must refuse a proof changed after the lock with no reason
    root = fresh()
    edit(root, PROOFS, "the reply is in_use; L1 is still stored", "the reply is in_use or deleted")
    before = open(os.path.join(root, RESULTS)).read()
    p = subprocess.run([sys.executable, os.path.join(HERE, "start.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE), "--run-by", "prover-2", "--built-by", "brief.backend-1",
                        "--tenant", "test.example.com"], capture_output=True, text=True)
    after = open(os.path.join(root, RESULTS)).read()
    if p.returncode == 1 and before == after and "changed-no-reason" in p.stderr:
        print("ok   start.py refuses a proof changed with no reason, and writes nothing")
    else:
        print(f"FAIL start.py ran on a changed proof (exit {p.returncode})\n{p.stdout}{p.stderr}")
        bad += 1
    # with a reason row, start.py runs and adds round 2
    root = fresh()
    edit(root, PROOFS, "the reply is in_use; L1 is still stored", "the reply is in_use naming T1; L1 is still stored")
    sys.path.insert(0, HERE)
    from common import proof_hash, read_proofs
    P = read_proofs(os.path.join(root, PROOFS))
    new = proof_hash(P["proofs"]["proof.label-delete-refused"])
    old = P["lock"]["proof.label-delete-refused"]["hash"].strip()
    edit(root, PROOFS, "None: no proof changed after the lock.",
         "| proof | old hash | new hash | reason | decided by |\n|---|---|---|---|---|\n"
         f"| proof.label-delete-refused | {old} | {new} | the reply must also name the task | dec.2026-01-21.name-tasks |")
    p = subprocess.run([sys.executable, os.path.join(HERE, "start.py"), os.path.join(root, "book"),
                        os.path.join(root, SLICE), "--run-by", "prover-2", "--built-by", "brief.backend-1",
                        "--tenant", "test.example.com"], capture_output=True, text=True)
    txt = open(os.path.join(root, RESULTS)).read()
    if p.returncode == 0 and "round: 2" in txt and "changed-with-reason" in txt and "| 1 | pass |" in txt:
        print("ok   start.py runs a proof changed with a reason, as round 2, and keeps round 1")
    else:
        print(f"FAIL start.py round 2 (exit {p.returncode})\n{p.stdout}{p.stderr}")
        bad += 1
    print(f"\n{len(FAULTS) + 6 - bad} of {len(FAULTS) + 6} tests pass")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
