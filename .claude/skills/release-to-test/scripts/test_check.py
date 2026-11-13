"""Prove that check.py catches the faults it exists for.

Run:  python3 test_check.py

Copies scripts/fixtures/ to a temp folder. The clean copy must pass check.py with exit 0.
Then each planted fault goes into a fresh copy, and the named check must fire (count above 0, exit 1).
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
SLICE = os.path.join("book-work", "slices", "slice.task-event-label-name")
REL = os.path.join(SLICE, "release.md")
RB = os.path.join(SLICE, "release-brief.md")
QS = os.path.join(SLICE, "questions.md")
TENANT = "test.tasks.example"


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


def move_line(root, rel, pattern, after):
    """Move the line matching pattern to just below the line matching after."""
    p = os.path.join(root, rel)
    lines = open(p).read().splitlines(keepends=True)
    i = next(n for n, ln in enumerate(lines) if re.search(pattern, ln))
    line = lines.pop(i)
    j = next(n for n, ln in enumerate(lines) if re.search(after, ln))
    lines.insert(j + 1, line)
    open(p, "w").write("".join(lines))


def renumber_undo(root):
    """After a step is dropped, number the steps 1, 2, 3 again and point the undo runs at the new numbers."""
    p = os.path.join(root, REL)
    t = open(p).read()
    head, rest = t.split("## 3. How to undo", 1)
    body, tail = rest.split("## 4. Watch after release", 1)
    n = iter(range(1, 100))
    body = re.sub(r"^\d+\. ", lambda m: f"{next(n)}. ", body, flags=re.M)
    open(p, "w").write(head + "## 3. How to undo" + body + "## 4. Watch after release" + tail)


# (name, check id that must fire, how to plant it[, words the check's line must hold])
FAULTS = [
    # the five faults the brief names
    ("front matter has no undo_tested", "L01",
     lambda r: drop_line(r, REL, r"^undo_tested:")),
    ("front matter has no released_to", "L01",
     lambda r: drop_line(r, REL, r"^released_to:")),
    ("release.md has no watch section", "L01",
     lambda r: edit(r, REL, "## 4. Watch after release", "## 4. Notes")),
    ("release.md has no section 2", "L01",
     lambda r: edit(r, REL, "## 2. Old data moved", "## 2. Data")),
    ("the undo has no step for data written while live", "L08",
     lambda r: [drop_line(r, REL, r"^3\. \[live\]"), drop_line(r, REL, r"^\| r9 \|"), renumber_undo(r)],
     "no [live] step"),
    ("undo_tested is no while status says ready", "L09",
     lambda r: edit(r, REL, "undo_tested: yes", "undo_tested: no"),
     "status is ready, but undo_tested is not yes"),
    ("a data move has no before count", "L05",
     lambda r: edit(r, REL, "| q.task-event-copy-old-names | 1,200 |", "| q.task-event-copy-old-names | not counted |")),
    ("a data move has no after count", "L05",
     lambda r: edit(r, REL, "| 1,180 | 20 | 0 | 20 |", "| 1,180 | 20 | 0 | later |")),
    ("the move ran with no dry run first", "L06",
     lambda r: [drop_line(r, REL, r"^\| r2 \|"), edit(r, RB, "runs: [r1, r2]", "runs: [r1]")],
     "no ok dry run before it"),
    # more faults
    ("the dry run ran after the move", "L06",
     lambda r: [move_line(r, REL, r"^\| r2 \|", r"^\| r4 \|"),
                edit(r, REL, "| r2 | move.1 | dry-run | 2026-01-20 10:05 |", "| r2 | move.1 | dry-run | 2026-01-20 10:31 |"),
                edit(r, REL, "| r3 | rel.1 | release | 2026-01-20 10:20 |", "| r3 | rel.1 | release | 2026-01-20 10:02 |"),
                edit(r, REL, "| r4 | move.1 | move | 2026-01-20 10:30 |", "| r4 | move.1 | move | 2026-01-20 10:03 |")],
     "no ok dry run before it"),
    ("a count is not seen in its report", "L06",
     lambda r: edit(r, REL, "| r5 | move.1 | count | 2026-01-20 10:35 | test tenant | 20 |",
                    "| r5 | move.1 | count | 2026-01-20 10:35 | test tenant | 25 |")),
    ("the counts do not add up", "L05",
     lambda r: edit(r, REL, "| 1,180 | 20 | 0 | 20 |", "| 1,180 | 20 | 0 | 35 |")),
    ("the person's yes is still open on a shared tenant", "L07",
     lambda r: [edit(r, QS, "status: answered", "status: open"),
                edit(r, QS, "answer: run the move - Mia (product owner), 2026-01-20", "answer: none")]),
    ("an agent said yes for the person", "L07",
     lambda r: edit(r, QS, "answer: run the move - Mia (product owner), 2026-01-20", "answer: agent release-writer-1")),
    ("a built task was not released", "L03",
     lambda r: edit(r, REL, "| automation | task:remove-writes-label-name |", "| automation | none |")),
    ("released to production", "L02",
     lambda r: edit(r, REL, "released_to: test.tasks.example", "released_to: prod.tasks.example")),
    ("undo tested but the build was not put back", "L10",
     lambda r: [drop_line(r, REL, r"^\| r1[2-5] \|"), edit(r, REL, "release/rb.7.json |\n\n## 2.", "release/rb.2.json |\n\n## 2."),
                edit(r, RB, "runs: [r12]", "runs: [r11]"), edit(r, RB, "runs: [r13, r14, r15]", "runs: [r10]")]),
    ("a read limit from the briefs has no watch row", "L11",
     lambda r: drop_line(r, REL, r"brief\.1 read-limit")),
    ("one brief holds the dry run and the real move", "L13",
     lambda r: [edit(r, REL, "| 1,180 | ok | release/rb.3.json |", "| 1,180 | ok | release/rb.1.json |"),
                edit(r, RB, "runs: [r1, r2]", "runs: [r1, r2, r4]"),
                edit(r, RB, "runs: [r4, r5]", "runs: [r5]")]),
    # the one test store: the [proof] step names an agreed row of <book>/proofs.md that the slice touches
    ("the [proof] step names a proof that is not a row of the book", "L08",
     lambda r: edit(r, REL, "4. [proof] Run proof.event-keeps-label-id.", "4. [proof] Run proof.no-such-proof.")),
    ("the [proof] step names a proof that is still draft in the book", "L08",
     lambda r: edit(r, os.path.join("book", "proofs.md"), "label_id of Later; fail if: the event has no label_id\" | stored | agreed |",
                    "label_id of Later; fail if: the event has no label_id\" | stored | draft |")),
    ("a book id that does not exist", "L12",
     lambda r: edit(r, REL, "| task-event.f.label-name | q.task", "| task-event.f.label-title | q.task")),
    ("a release brief names another tenant", "L02",
     lambda r: edit(r, RB, "tenant: test.tasks.example", "tenant: other.tasks.example")),
    ("a fill mark is left", "L01",
     lambda r: edit(r, REL, "| the on-call engineer | rel.1,", "| <fill: who> | rel.1,")),
    ("section 5 has the old heading, not '5. Run log'", "L01",
     lambda r: edit(r, REL, "## 5. Run log", "## 5. Runs, in time order"), "no section '## 5. Run log'"),
    ("an automation was released but its new code was not exported into <backend>/", "L14",
     lambda r: edit(r, REL, "backend_refreshed: yes 2026-01-20 11:15", "backend_refreshed: no"),
     "backend_refreshed is not"),
    ("backend/ was refreshed before the last release run", "L14",
     lambda r: edit(r, REL, "backend_refreshed: yes 2026-01-20 11:15", "backend_refreshed: yes 2026-01-20 11:00"),
     "before the last release run"),
    ("the backend sync failed", "L14",
     lambda r: edit(r, os.path.join("backend", ".nebula", "sync.json"), '"status": "ok"', '"status": "failed"'),
     "sync.json"),
    ("a moved item has no undo step", "L08",
     lambda r: edit(r, REL, "2. [move.1] Clear", "2. [live] Clear")),
    # the second end-to-end run
    ("one build report of two is not saved (one code app built in 2 briefs)", "L04",
     lambda r: edit(r, REL, "| build/brief.1.json |", "| build/brief.1.json, build/brief.9.json |"), "brief.9.json"),
    ("'person: not asked yet' counted as the person's yes", "L04",
     lambda r: edit(r, REL, "person: Mia, 2026-01-20, UnifyApps Headless release dialog", "person: not asked yet"),
     "not a person's"),
    ("the re-release after the undo test failed", "L10",
     lambda r: [edit(r, REL, "| r12 | rel.1 | release | 2026-01-20 11:10 | test tenant | n/a | ok |",
                     "| r12 | rel.1 | release | 2026-01-20 11:10 | test tenant | n/a | failed |")], "not ok"),
    ("the [live] window starts at the first release, not the last one", "L15",
     lambda r: edit(r, REL, "released_at: 2026-01-20 11:10", "released_at: 2026-01-20 10:20"), "undo test"),
    ("the [live] window starts after the build went live again", "L15",
     lambda r: edit(r, REL, "released_at: 2026-01-20 11:10", "released_at: 2026-01-20 11:30"), "misses data"),
    ("the re-release deployed other code than the tested build", "L16",
     lambda r: [edit(r, os.path.join(SLICE, "release", "rb.7.json"), "with the code of version 8: saved version 10",
                     "with the code of version 9: saved version 10"),
                edit(r, os.path.join(SLICE, "release", "rb.7.json"), "definitionVersion 10", "definitionVersion 11")],
     "r12"),
    ("a report says it saved a file that is not there", "L17",
     lambda r: os.remove(os.path.join(r, SLICE, "release", "move.1-ids.txt")), "move.1-ids.txt"),
    ("a one-way question is still open at release", "L18",
     lambda r: open(os.path.join(r, QS), "a").write(
         "\n```question\nid: q.task-event-other\nask: Keep old events?\noptions: [yes; no]\ndoor: one-way\n"
         "status: open\nanswer: none\n```\n"), "q.task-event-other"),
    ("a data move task names no question it waits on", "L19",
     lambda r: edit(r, os.path.join(SLICE, "tasks.md"), "at most 200 labels | q.task-event-copy-old-names |",
                    "at most 200 labels | none |"), "no one-way question"),
    ("a data move task sits in a build brief (side backend, not move)", "L19",
     lambda r: edit(r, os.path.join(SLICE, "tasks.md"), "get the label's name today | move |",
                    "get the label's name today | backend |"), "not move"),
]


def check_args(root, *extra):
    return run_script([sys.executable, os.path.join(HERE, "check.py"), os.path.join(root, SLICE),
                           "--book", os.path.join(root, "book"), "--test-tenant", TENANT,
                           "--backend", os.path.join(root, "backend")] + list(extra), capture_output=True, text=True)


def run_check(root):
    p = run_script([sys.executable, os.path.join(HERE, "check.py"), os.path.join(root, SLICE),
                        "--book", os.path.join(root, "book"), "--test-tenant", TENANT,
                        "--backend", os.path.join(root, "backend")],
                       capture_output=True, text=True)
    counts = {}
    for ln in p.stdout.splitlines():
        parts = ln.split(" ", 3)
        if len(parts) >= 3 and parts[2].isdigit():
            counts[parts[0]] = int(parts[2])
    return p.returncode, counts, p.stdout + p.stderr


def fresh():
    d = tempfile.mkdtemp(prefix="release-to-test-")
    shutil.copytree(FIX, os.path.join(d, "fx"))
    return os.path.join(d, "fx")


def main():
    failed = 0
    root = fresh()
    code, counts, out = run_check(root)
    if code != 0:
        print("FAIL clean fixture does not pass:\n" + out)
        sys.exit(1)
    print("ok   clean fixture passes")
    for fault in FAULTS:
        name, cid, plant = fault[:3]
        words = fault[3] if len(fault) > 3 else ""
        root = fresh()
        plant(root)
        code, counts, out = run_check(root)
        shutil.rmtree(os.path.dirname(root), ignore_errors=True)
        line = next((ln for ln in out.splitlines() if ln.startswith(cid + " ")), "")
        if code == 1 and counts.get(cid, 0) > 0 and words in line:
            print(f"ok   {cid} catches: {name}")
        else:
            failed += 1
            print(f"FAIL {cid} missed: {name} (exit {code}, count {counts.get(cid)})\n{out}")
    # made_up: yes turns L14 off (a test run with no real build), and only then
    root = fresh()
    edit(root, REL, "backend_refreshed: yes 2026-01-20 11:15", "backend_refreshed: no\nmade_up: yes")
    code, counts, out = run_check(root)
    if code == 0 and counts.get("L14") == 0 and counts.get("R06") == 1:
        print("ok   made_up: yes reports instead of blocking L14")
    else:
        failed += 1
        print(f"FAIL made_up: yes did not turn L14 into a report\n{out}")

    # draft.py with no data move: no count and dry-run brief, a plain None line, no fill mark in section 2
    root = fresh()
    drop_line(root, os.path.join(SLICE, "tasks.md"), r"^\| task:copy-name-to-old-events \|")
    for n in ("release.md", "release-brief.md"):
        os.remove(os.path.join(root, SLICE, n))
    p = run_script([sys.executable, os.path.join(HERE, "draft.py"), os.path.join(root, SLICE),
                        "--book", os.path.join(root, "book"), "--tenant", TENANT, "--shared", "yes"],
                       capture_output=True, text=True)
    rel = open(os.path.join(root, SLICE, "release.md")).read()
    rb = open(os.path.join(root, SLICE, "release-brief.md")).read()
    sec2 = rel.split("## 2. Old data moved", 1)[1].split("## 3.", 1)[0]
    if (p.returncode == 0 and "None: no old data to move" in sec2 and "<fill" not in sec2
            and "dry-run" not in rb and "## 5. Run log" in rel and "backend_refreshed: no" in rel):
        print("ok   draft.py with 0 moves writes a None line and no dry-run brief")
    else:
        failed += 1
        print(f"FAIL draft.py with 0 moves:\n{p.stdout}{p.stderr}\n{sec2}\n{rb}")
    # must pass: two saved build reports for one built thing (L04 takes a list)
    root = fresh()
    import json
    json.dump({"tasks": [{"id": "task:other-part", "status": "ok", "readBack": ["saved version 8"]}]},
              open(os.path.join(root, SLICE, "build", "brief.2.json"), "w"))
    edit(root, REL, "| build/brief.1.json |", "| build/brief.1.json, build/brief.2.json |")
    code, counts, out = run_check(root)
    if code == 0 and counts.get("L04") == 0:
        print("ok   one built thing from two saved build reports passes L04")
    else:
        failed += 1
        print(f"FAIL two build reports for one item:\n{out}")

    # --plan: shape only, before any run. No run log rows and an open question still pass; L18 reports.
    root = fresh()
    drop_line(root, REL, r"^\| r\d+ \|")
    edit(root, QS, "status: answered", "status: open")
    edit(root, QS, "answer: run the move - Mia (product owner), 2026-01-20", "answer: none")
    p = check_args(root, "--plan")
    lines = p.stdout.splitlines()
    if p.returncode == 0 and any(ln.startswith("L18 report 1") for ln in lines) and not any(
            ln.startswith(("L04 ", "L06 ", "L09 ")) for ln in lines):
        print("ok   --plan checks the shape only; an open question is a report")
    else:
        failed += 1
        print(f"FAIL --plan:\n{p.stdout}{p.stderr}")

    # e2e2.34: a list-only move (it lists rows for a person and changes none) passes with no dry run count,
    # moved 0, and the list saved; its faults are caught
    def list_only(r, moved="0", saved="release/move.1-ids.txt", list_count="1,200"):
        edit(r, REL, "| 1,200 | 1,180 of 1,200 (all rows, dryRun: true, writes nothing) | 1,180 | 20 | 0 | 20 |",
             f"| 1,200 | list only: {saved} | {moved} | 1,200 | 0 | 1,200 |")
        drop_line(r, REL, r"^\| r2 \|")        # no dry run: the list run changes nothing
        edit(r, RB, "runs: [r1, r2]", "runs: [r1]")
        p = os.path.join(r, SLICE, "release", "rb.1.json")
        t = open(p).read()
        open(p, "w").write(re.sub(r',\{"id":"r2".*?"error":""\}', "", t))
        for run, old in (("r4", "1,180"), ("r5", "20"), ("r14", "1,180"), ("r15", "20")):
            p = os.path.join(r, REL)
            t = open(p).read()
            t = re.sub(rf"^(\| {run} \| move\.1 \| \w+ \| [^|]+\| [^|]+\| ){re.escape(old)} \|",
                       lambda m: m.group(1) + (list_count if run in ("r4", "r14") else "1,200") + " |", t, flags=re.M)
            open(p, "w").write(t)
        for rb in ("rb.3.json", "rb.8.json"):
            p = os.path.join(r, SLICE, "release", rb)
            t = open(p).read().replace("updated 1,180 rows", f"listed {list_count} rows, wrote 0")
            open(p, "w").write(t.replace("total 20", "total 1,200"))
    root = fresh()
    list_only(root)
    code, counts, out = run_check(root)
    if code == 0:
        print("ok   a list-only move (no dry run, moved 0, list saved) passes")
    else:
        failed += 1
        print(f"FAIL a list-only move did not pass:\n{out}")
    edit(root, REL, "| q.task-event-copy-old-names | 1,200 | list only:",
         "| not needed: a list changes no row | 1,200 | list only:")
    code, counts, out = run_check(root)
    if code == 0 and counts.get("L07") == 0:
        print("ok   a list-only move needs no yes on a shared tenant ('not needed: <why>')")
    else:
        failed += 1
        print(f"FAIL a list-only move with 'not needed:' as its yes:\n{out}")
    for name, cid, kw in (("a list-only move that moved rows", "L05", {"moved": "5"}),
                          ("a list-only move whose list is not saved", "L05", {"saved": "release/no-such-list.csv"}),
                          ("a list-only move whose list run counted other than left", "L06", {"list_count": "1,100"})):
        root = fresh()
        list_only(root, **kw)
        code, counts, out = run_check(root)
        if code == 1 and counts.get(cid, 0) > 0:
            print(f"ok   {cid} catches: {name}")
        else:
            failed += 1
            print(f"FAIL {cid} missed: {name} (exit {code}, count {counts.get(cid)})\n{out}")

    # R03 counts real deletes, not the word 'delete'
    root = fresh()
    edit(root, REL, "4. [proof] Run proof.event-keeps-label-id.",
         "4. [proof] Run proof.event-keeps-label-id. Do not delete anything.")
    code, counts, out = run_check(root)
    if counts.get("R03") == 0:
        print("ok   R03 does not count a step that only says the word delete")
    else:
        failed += 1
        print(f"FAIL R03 counted the word delete:\n{out}")
    # e2e2.34: step 13 talks about deletes and rows but deletes nothing
    root = fresh()
    edit(root, REL, "4. [proof] Run proof.event-keeps-label-id.",
         "4. [proof] Run proof.event-keeps-label-id. Email deletes that went through: the same rows version 15 "
         "writes. Count audit rows with action delete. A draft with an index row of a deleted campaign still deletes.")
    code, counts, out = run_check(root)
    if counts.get("R03") == 0:
        print("ok   R03 does not count a step that talks about deletes but deletes no row")
    else:
        failed += 1
        print(f"FAIL R03 counted talk about deletes:\n{out}")
    # and a step that tells an agent to delete rows is counted
    root = fresh()
    edit(root, REL, "4. [proof] Run proof.event-keeps-label-id.",
         "4. [proof] Run proof.event-keeps-label-id. Then delete the 41 report rows written while live.")
    code, counts, out = run_check(root)
    if counts.get("R03") == 1:
        print("ok   R03 counts a step that tells an agent to delete rows")
    else:
        failed += 1
        print(f"FAIL R03 missed a step that deletes rows (R03={counts.get('R03')}):\n{out}")
    print(f"{len(FAULTS) - failed} of {len(FAULTS)} planted faults caught")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
