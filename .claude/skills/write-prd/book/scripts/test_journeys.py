"""Proves journeys.py lists the right readers and that its checks fire.

1. `journeys.py list` on the sample book prints the important readers and start pairs below.
2. `journeys.py check` passes on the sample book.
3. Each J fault planted in test_checks.py (FAULTS and EXTRA_FAULTS) makes `journeys.py check` fail.
4. An interruption counts only in order (build, change, reader) and inside 8 steps.
5. A book with no journeys.md: J1 to J4 find nothing, R37 lists it, and check.py --done does not block on J.
6. With an inventory, an action started from an inventory automation is started by a non-person.
7. An actor of type `role` is a person: its actions are not started by a non-person.
8. A read action's seen inputs include the actions that write its own thing.
9. An action that writes a field of a thing R reads is an input of R (writes_fields), not only its own thing.

Run: python3 test_journeys.py      Exit code 1 when anything is wrong.
"""
import os
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check  # noqa: E402
import journeys  # noqa: E402
from parse import parse  # noqa: E402
from test_checks import FAULTS, EXTRA_FAULTS, NO_JOURNEYS, apply, copy_book  # noqa: E402

SCRIPT = os.path.join(HERE, "journeys.py")
LIST = """important readers: 3
label.delete (verb delete)
  builds: task.complete (from part-1-work), task.create (from part-1-work)
  changes: task.remind (from part-1-work)
  next steps: none
project.archive (verb archive)
  builds: task.complete, task.create
  changes: task.remind
  next steps: none
task.remind (started by a non-person)
  builds: project.create
  changes: project.archive
  next steps: none
start pairs: 0
"""


def cli(*args):
    r = subprocess.run([sys.executable, SCRIPT, *args], capture_output=True, text=True)
    return r.returncode, r.stdout + r.stderr


def test_list_and_check():
    errs = []
    tmp, book, inv = copy_book()
    try:
        code, out = cli("list", book)
        if code != 0 or out != LIST:
            errs.append(f"journeys.py list on the sample book printed:\n{out}")
        code, out = cli("check", book)
        if code != 0:
            errs.append(f"journeys.py check fails on the sample book:\n{out}")
    finally:
        shutil.rmtree(tmp)
    print(f"list  {'ok' if not errs else 'FAILED'}   list prints 3 important readers; check passes the sample book")
    return errs


def test_faults():
    errs = []
    planted = [(c, c, f) for c, f in FAULTS.items() if c.startswith("J")]
    planted += [(c, name, f) for c, name, f in EXTRA_FAULTS if c.startswith("J")]
    for cid, name, faults in planted:
        tmp, book, inv = copy_book()
        try:
            err = apply(cid, book, inv, faults)
            if err:
                errs.append(err)
                continue
            code, out = cli("check", book)
            line = next((ln for ln in out.splitlines() if ln.startswith(f"{cid} block ")), "")
            ok = code == 1 and line and line.split()[2] != "0"
            print(f"{cid:5} {'fired' if ok else 'MISSED'}   {name}")
            if not ok:
                errs.append(f"journeys.py check did not catch {cid}: {name}")
        finally:
            shutil.rmtree(tmp)
    return errs


def test_window():
    errs = []

    def steps(*acts):
        return [{"action": a} for a in acts]
    b, c, r = ["b"], ["c"], "r"
    if not journeys.has_interruption(steps("b", "c", "r"), r, b, c):
        errs.append("build, change, reader in a row is not an interruption")
    if journeys.has_interruption(steps("c", "b", "r"), r, b, c):
        errs.append("change before build counted as an interruption")
    if not journeys.has_interruption(steps("b", "x", "x", "x", "x", "x", "c", "r"), r, b, c):
        errs.append("an interruption across exactly 8 steps was missed")
    if journeys.has_interruption(steps("b", "x", "x", "x", "x", "x", "x", "c", "r"), r, b, c):
        errs.append("an interruption across 9 steps counted (the window is 8)")
    print(f"window {'ok' if not errs else 'FAILED'}   build, change, reader, in order, inside 8 steps")
    return errs


def test_no_journeys_page():
    errs = []
    tmp, book, inv = copy_book()
    try:
        apply("no journeys", book, inv, [NO_JOURNEYS])
        res = check.run(book, inv, build_check=False, done=True)
        busy = [c for c, _ in journeys.J_CHECKS if res[c]["items"]]
        if busy:
            errs.append(f"with no journeys.md and --done, these J checks still block: {busy}")
        if len(res["R37"]["items"]) != 1:
            errs.append(f"R37 should list the missing journeys page: {res['R37']['items']}")
    finally:
        shutil.rmtree(tmp)
    print(f"old   {'ok' if not errs else 'FAILED'}   a book with no journeys.md does not block, even with --done")
    return errs


def test_inventory_automation():
    errs = []
    tmp, book, inv = copy_book()
    try:
        # the reminder job no longer names task.remind; only the inventory automation says no person starts it
        apply("automation", book, inv, [("part-0-front/actors.md", "| send a second reminder for one task | task.remind |",
                                         "| send a second reminder for one task | n/a: see the inventory |")])
        B = parse(book)
        if "task.remind" in journeys.non_person_starts(B):
            errs.append("task.remind counted as started by a non-person with no actor row and no inventory")
        if "task.remind" not in journeys.non_person_starts(B, inv):
            errs.append("task.remind is started from an inventory automation, and is not counted as a non-person start")
    finally:
        shutil.rmtree(tmp)
    print(f"auto  {'ok' if not errs else 'FAILED'}   an inventory automation start is a non-person start")
    return errs


def test_role_actor():
    errs = []
    tmp, book, inv = copy_book()
    try:
        # a book may name people by role (actors template: person, role, program, timer, agent, outside, attacker)
        apply("role", book, inv, [("part-0-front/actors.md", "| actor.member | Member | person |",
                                   "| actor.member | Member | role |"),
                                  ("part-0-front/actors.md", "| n/a: starts its actions from screens |",
                                   "| task.create |")])
        B = parse(book)
        if "task.create" in journeys.non_person_starts(B):
            errs.append("a role actor's action (task.create) is counted as started by a non-person")
        if "task.remind" not in journeys.non_person_starts(B):
            errs.append("the reminder timer's task.remind is no longer counted as a non-person start")
    finally:
        shutil.rmtree(tmp)
    print(f"role  {'ok' if not errs else 'FAILED'}   an actor of type role is a person")
    return errs


def test_seen_inputs():
    errs = []
    tmp, book, inv = copy_book()
    try:
        apply("seen", book, inv, [("part-1-work/task/complete.md", "verb: domain", "verb: read")])
        B = parse(book)
        got = journeys.seen_inputs(B, "task.complete")
        if "task.create" not in got:
            errs.append(f"task.create writes a task, so it is a seen input of a task read action: {got}")
        if journeys.j8(B):
            errs.append(f"J8 should pass: journey 2 runs task.create before task.complete: {journeys.j8(B)}")
    finally:
        shutil.rmtree(tmp)
    print(f"seen  {'ok' if not errs else 'FAILED'}   a read action's own thing counts for J8")
    return errs


def test_writes_fields_input():
    errs = []
    tmp, book, inv = copy_book()
    try:
        B = parse(book)
        if "task.complete" in journeys.inputs(B, "task.remind"):
            errs.append("task.complete writes no project field, yet it is an input of task.remind")
        # task.complete belongs to task; it now also sets the project's status field, which task.remind reads
        apply("writes", book, inv, [("part-1-work/task/complete.md", "writes_fields: [task.f.done, task.f.reminder-state]",
                                     "writes_fields: [task.f.done, task.f.reminder-state, project.f.status]")])
        B = parse(book)
        if "task.complete" not in journeys.inputs(B, "task.remind"):
            errs.append("task.complete writes project.f.status and task.remind reads project, but it is not an input")
    finally:
        shutil.rmtree(tmp)
    print(f"write {'ok' if not errs else 'FAILED'}   a field in writes_fields makes an action an input of a reader of its thing")
    return errs


def main():
    errs = test_list_and_check() + test_faults() + test_window() + test_no_journeys_page() + test_inventory_automation()\
        + test_role_actor() + test_seen_inputs()\
        + test_writes_fields_input()
    print()
    if errs:
        print("FAILED")
        for e in errs:
            print(" -", e)
        return 1
    print("ok: journeys.py lists the sample book's readers, passes its journeys, and catches every planted J fault")
    return 0


if __name__ == "__main__":
    sys.exit(main())
