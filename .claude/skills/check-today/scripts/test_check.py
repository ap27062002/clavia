#!/usr/bin/env python3
"""Proves check.py and find_touched.py work.

    python3 scripts/test_check.py

1. find_touched.py on the fixture book lists the same rows as the saved touched.json.
2. check.py passes the good fixture slice (exit 0, with --final).
3. Each planted fault, in a fresh temp copy, makes its check fire and check.py exit 1.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIX = os.path.join(HERE, "fixtures")
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(FIX, "product-book.json")  # the Taskboard sample
BOOK = os.path.join(FIX, "sample-book")
INV = os.path.join(FIX, "inventory.json")
WORK = os.path.join(FIX, "work")


def sub(path, old, new):
    with open(path) as fh:
        text = fh.read()
    assert old in text, f"fixture changed: '{old}' not in {path}"
    with open(path, "w") as fh:
        fh.write(text.replace(old, new, 1))


# name -> (file, old text, new text, check id that must fire)
FAULTS = {
    "claim cites an older automation version": (
        "today.md", 'app:flows/remind_4.json "where status is open and reminder_at has passed" | no',
        'app:flows/remind_3.json "send the reminder email" | no', "T5"),
    "claim quote is not in the file": (
        "today.md", '"None  # cancel the reminder"', '"the reminder is deleted now"', "T4"),
    "change note changes an id the book does not have": (
        "chg.md", "| task.s.done | changed |", "| task.archive | changed |", "C2"),
    "a touched row is left out": (
        "today.md", "| task.keep.forever | part-1-work/task/00-about.md | not touched | keep rule of task | "
                    "n/a: reopen keeps and erases nothing |\n", "", "T6"),
    "a hidden-link kind is not searched": (
        "today.md", "| copy | grep for copy and clone of tasks | 0 |\n", "", "T8"),
    "a claim that disagrees has no disagreement row": (
        "today.md", "| d.01 | t.03 | task.complete.r.cancel-reminder | cites remind version 3, which sends to every "
                    "task past its time | version 4 sends to open tasks only | version-stale |\n", "", "T9"),
    "the code table says an old version was read": (
        "today.md", "| app:flows/remind_4.json | 4 | 4 | yes |", "| app:flows/remind_4.json | 3 | 4 | yes |", "T7"),
    "a change row gives no why": (
        "chg.md", "leaves by task.reopen, so not final; why: t.05", "leaves by task.reopen, so not final", "C3"),
    "change note has no slice in its front matter": (
        "chg.md", "slice: slice.task-reopen\n", "", "C1"),
    "an added action has no page block for decide-cases": (
        "chg.md", "```page\n", "```draft\n", "C7"),
    "a changed rule is not written as a #### heading with its sentence": (
        "chg.md", "#### task.complete.r.cancel-reminder · Done cancels the reminder\n", "", "C8"),
    "a changed table row is not written under the book's header": (
        "chg.md", "| id | state | meaning | stored as | enters by | leaves by | final? | source |",
        "| id | state | meaning | enters by | leaves by | final? | source | stored as |", "C8"),
    "a '### <page>, <section>' line names a section the page does not have": (
        "chg.md", "### part-1-work/task/00-about.md, 3. States", "### part-1-work/task/00-about.md, 3. Status", "C8"),
    "a 2-word quote with no code marks is too short": (
        "today.md", '"None  # cancel the reminder"', '"cancel the"', "T4"),
    # e2e2.30: t.12 got through by quoting help text, not code
    "a claim quotes a description key, not code": (
        "today.md", 'app:flows/remind_4.json "where status is open and reminder_at has passed" | no',
        'app:flows/remind_4.json "sends one reminder to each open task" | no', "T4"),
    "the checker is the reader": (
        "today-check.md", "checker: today-checker-1", "checker: today-reader-1", "K1"),
    "a sampled claim was not re-opened": (
        "today-check.md", "| t.03 | yes | yes | yes |", "| t.01 | yes | yes | yes |", "K2"),
    # e2e2: K3 still blocks a claim of the sample that does not hold
    "a sampled claim does not hold": (
        "today-check.md", "| t.03 | yes | yes | yes |", "| t.03 | yes | yes | no |", "K3"),
    # bugs.py, run by check.py: the owner's bug and feature rules (bugs.py has its own test too)
    "today.md does not say bug or feature": (
        "today.md", "slice_kind: bug\n", "", "B1"),
    "a bug has no class": (
        "bugs.md", "| request | book |", "| request | todo |", "B3"),
    "a book bug does not say why the book missed it": (
        "bugs.md", "write-prd action-page-writer: it wrote no undo for done because no screen button starts one",
        "todo", "B5"),
    "a feature slice adds a row that is not in the book yet": (
        "today.md", "slice_kind: bug\n", "slice_kind: feature\nbook_change: chg.2026-01-20.task-reopen-book\n", "F2"),
    "a book bug has only 2 similar-miss finders": (
        "similar/bug.reopen-missing/finder-c.md", "finder: similar-finder-c", "finder: similar-finder-b", "M1"),
    # #863: an open point written as a door over a row the book has already settled
    "an open point touches a row an answered question already names": (
        "today.md", "| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |\n",
        "| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |\n"
        "| o.03 | Should marking an already-done task done again write anything? | no | t.01 |\n", "T13"),
    # #924: a presentation rule for every screen is wedged into a state row; its home is a conventions page
    "a change row says its rule holds on every screen and is not a conv. rule": (
        "chg.md", "| task.s.done | changed | part-1-work/task/00-about.md | leaves by task.reopen, so not final; why: t.05 |",
        "| task.s.done | changed | part-1-work/task/00-about.md | shown as Done on every screen, so not final; why: t.05 |", "C9"),
    "an open point touches a row an agreed decision already names": (
        "today.md", "| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |\n",
        "| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |\n"
        "| o.04 | Should Done stop being the final state? | yes | t.05 |\n", "T13"),
}


# changes the check must still pass: name -> (file, old text, new text), or a list of those
PASSES = {
    # e2e2.30: a quote may hold a '"', written as \\"
    "a quote that holds an escaped double quote": (
        "today.md", 'app:flows/remind_4.json "where status is open and reminder_at has passed" | no',
        'app:flows/remind_4.json "{\\"limit\\": 50}" | no'),
    "a 2-word quote that is a code token": (
        "today.md", '"None  # cancel the reminder"', '"db.put(TASKS, task)"'),
    # e2e2: t.12 left the sample after the reader fixed it; its old 'holds: no' row must not block K3
    "an old holds-no row of a claim that left the sample (listed in R5)": (
        "today-check.md", "only complete_task; no other button |",
        "only complete_task; no other button |\n| t.01 | yes | yes | no | round 1; the reader fixed the claim since |"),
    # #924: the same rule, written where it lives: a conv. row on a conventions page (3 edits: the row, the block, the full rule)
    "a change row that holds on every screen is a conv. rule on a conventions page": [
        ("chg.md", "| task.s.done | changed | part-1-work/task/00-about.md | leaves by task.reopen, so not final; why: t.05 |",
         "| task.s.done | changed | part-1-work/task/00-about.md | leaves by task.reopen, so not final; why: t.05 |\n"
         "| conv.screens.r.done-badge | added | conventions/screens.md | every screen shows a done task with a grey badge; why: t.05 |"),
        ("chg.md", "added: [task.reopen, task.reopen~task.s.reminder-due]",
         "added: [task.reopen, task.reopen~task.s.reminder-due, conv.screens.r.done-badge]"),
        ("chg.md", "Answers for the added rows are decided",
         "### conventions/screens.md, 2. Rules\n\n#### conv.screens.r.done-badge · A done task wears a grey badge\n"
         "**While** a screen lists tasks, **the system shall** show a done task with a grey badge.\n\n"
         "Answers for the added rows are decided")],
    "a disagreement of kind unknown-settled that chg.md names": (
        "today.md", "version 4 sends to open tasks only | version-stale |",
        "version 4 sends to open tasks only | unknown-settled |"),
}


def run_check(slice_dir):
    cmd = [sys.executable, os.path.join(HERE, "check.py"), slice_dir, "--book", BOOK, "--inventory", INV, "--final",
           "--work", WORK]
    r = subprocess.run(cmd, capture_output=True, text=True)
    fired = {ln.split()[0] for ln in r.stdout.splitlines()
             if len(ln.split()) > 2 and ln.split()[1] == "block" and ln.split()[2] != "0"}
    return r.returncode, fired, r.stdout + r.stderr


def main():
    bad = []
    tmp = tempfile.mkdtemp()
    try:
        # 1. find_touched.py lists the saved rows
        subprocess.run([sys.executable, os.path.join(HERE, "find_touched.py"), BOOK, "--inventory", INV,
                        "--out", tmp, "--seed", "task.complete", "--slice", "slice.task-reopen"],
                       check=True, capture_output=True)
        import json
        new = json.load(open(os.path.join(tmp, "touched.json")))
        old = json.load(open(os.path.join(FIX, "slice", "touched.json")))
        for key in ("rows", "code", "json_paths"):
            if [r.get("id", r.get("file", r.get("path"))) for r in new[key]] != \
                    [r.get("id", r.get("file", r.get("path"))) for r in old[key]]:
                bad.append(f"find_touched.py: {key} differ from the saved touched.json")
        print(f"find_touched.py: {len(new['rows'])} rows, {len(new['code'])} code files, "
              f"{len(new['json_paths'])} json paths")

        # 2. the good slice passes
        code, fired, out = run_check(os.path.join(FIX, "slice"))
        if code != 0:
            bad.append(f"good fixture fails: {sorted(fired)}\n{out}")
        print(f"good fixture: exit {code}")

        # 3. allowed changes still pass
        for name, edits in PASSES.items():
            d = os.path.join(tmp, "pass-" + str(abs(hash(name)) % 1000))
            shutil.copytree(os.path.join(FIX, "slice"), d)
            for fname, old_t, new_t in ([edits] if isinstance(edits, tuple) else edits):
                sub(os.path.join(d, fname), old_t, new_t)
            code, fired, out = run_check(d)
            print(f"{'passes' if code == 0 else 'FAILS'}  {name}  (fired: {', '.join(sorted(fired))})")
            if code != 0:
                bad.append(f"{name}: should pass\n{out}")

        # 3aa. T0: an inventory whose code root does not resolve must FAIL, not pass with
        # every quote check at 0. read.py writes sources[].root relative to its own --out
        # folder, so a copy of inventory.json kept anywhere else points at nothing; a real
        # run of this skill reported green that way while no quote could be opened.
        inv_t0 = os.path.join(tmp, "inventory-no-root.json")
        with open(INV) as fh:
            bad_inv = json.load(fh)
        bad_inv["sources"] = [dict(s, root="../../../../../../sample-src") for s in bad_inv["sources"]]
        with open(inv_t0, "w") as fh:
            json.dump(bad_inv, fh)
        r = subprocess.run([sys.executable, os.path.join(HERE, "check.py"), os.path.join(FIX, "slice"), "--book", BOOK,
                            "--inventory", inv_t0, "--work", WORK], capture_output=True, text=True)
        fired_t0 = {ln.split()[0] for ln in r.stdout.splitlines()
                    if len(ln.split()) > 2 and ln.split()[1] == "block" and ln.split()[2] != "0"}
        ok_t0 = r.returncode == 1 and "T0" in fired_t0
        print(f"{'caught' if ok_t0 else 'MISSED'}  T0   a code root the inventory names does not exist")
        if not ok_t0:
            bad.append(f"T0 did not fire for an unresolvable code root\n{r.stdout}{r.stderr}")

        # 3a. R6 reads the inventory's own made_at, and names a code root that has moved since.
        # A real run read an inventory whose FILE was touched that day but whose made_at was the
        # day before, and a screen merged six hours later was unreachable. mtime cannot see that.
        sys.path.insert(0, HERE)
        import check as check_mod
        age_root = os.path.join(tmp, "age-root")
        os.makedirs(age_root)
        for cmd in (["init", "-q"], ["config", "user.email", "t@t"], ["config", "user.name", "t"]):
            subprocess.run(["git", "-C", age_root] + cmd, check=True, capture_output=True)
        open(os.path.join(age_root, "a.ts"), "w").write("x\n")
        subprocess.run(["git", "-C", age_root, "add", "-A"], check=True, capture_output=True)
        subprocess.run(["git", "-C", age_root, "commit", "-qm", "after"], check=True, capture_output=True)
        aliases = {"fe": age_root}
        stale = check_mod.inventory_age({"made_at": "2000-01-01T00:00:00Z"}, aliases)
        fresh = check_mod.inventory_age({"made_at": "2999-01-01T00:00:00Z"}, aliases)
        none_said = check_mod.inventory_age({}, aliases)
        ok_r6 = (len(stale) == 2 and "newer than made_at" in stale[1]
                 and len(fresh) == 1 and "absent" in none_said[0])
        print(f"{'caught' if ok_r6 else 'MISSED'}  R6   a code root has commits newer than the inventory's made_at")
        if not ok_r6:
            bad.append(f"R6: stale={stale} fresh={fresh} none={none_said}")

        # 3b. find_touched.py follows calls one hop, and adds the writers of the stores they read
        inv = json.load(open(INV))
        for a in inv["automations"]:
            if a["id"] == "complete-task":
                a["calls"] = ["pin-check"]
        inv["automations"] += [
            {"id": "pin-check", "name": "pin check", "version": 2, "writes": [], "reads": ["projects"],
             "calls": [], "source": 'app:flows/pin_check_2.json "pin check"'},
            {"id": "project-save", "name": "project save", "version": 0, "writes": ["projects"], "reads": [],
             "calls": [], "source": 'app:server/projects.py "def save_project"'}]
        inv2 = os.path.join(tmp, "inventory-calls.json")
        json.dump(inv, open(inv2, "w"))
        out2 = os.path.join(tmp, "calls")
        os.makedirs(out2)
        subprocess.run([sys.executable, os.path.join(HERE, "find_touched.py"), BOOK, "--inventory", inv2,
                        "--out", out2, "--seed", "task.complete", "--slice", "slice.task-reopen"],
                       check=True, capture_output=True)
        files = {c["file"] for c in json.load(open(os.path.join(out2, "touched.json")))["code"]}
        for f in ("app:flows/pin_check_2.json", "app:server/projects.py"):
            if f not in files:
                bad.append(f"find_touched.py: missed {f} (a called automation, or a writer of a store it reads)")
        print(f"find_touched.py one hop: {sorted(files)}")

        # 3c. e2e2.29: a shared gate (called by more than --max-callers others) is skipped and counted
        inv3 = json.load(open(inv2))
        inv3["automations"] += [{"id": f"caller-{n}", "name": f"caller {n}", "version": 0, "writes": [], "reads": [],
                                 "calls": ["pin-check"], "source": ""} for n in range(3)]
        inv3p = os.path.join(tmp, "inventory-gate.json")
        json.dump(inv3, open(inv3p, "w"))
        out3 = os.path.join(tmp, "gate")
        os.makedirs(out3)
        r = subprocess.run([sys.executable, os.path.join(HERE, "find_touched.py"), BOOK, "--inventory", inv3p,
                            "--out", out3, "--seed", "task.complete", "--slice", "slice.task-reopen",
                            "--max-callers", "2"], capture_output=True, text=True)
        files3 = {c["file"] for c in json.load(open(os.path.join(out3, "touched.json")))["code"]}
        if "app:flows/pin_check_2.json" in files3 or "skipped 1 shared" not in r.stdout:
            bad.append(f"find_touched.py: a gate called by 4 automations must be skipped and counted\n{r.stdout}")
        else:
            print("find_touched.py skips a shared gate and says so")
        # 3d. e2e2.29: the seed action's own screen text rows (.t.) are listed
        sys.path.insert(0, HERE)
        import find_touched
        fake = {k: {} for k in ("rules", "ripple", "partway", "cases", "kinds", "controls", "actions", "things",
                                "links")}
        fake.update({"history": [], "defs": {"task.complete.t.done-toast": ["p.md"], "task.other.t.x": ["p.md"]}})
        fnd = find_touched.Finder(fake, {}, {})
        fnd.seed_action("task.complete")
        if "task.complete.t.done-toast" not in fnd.rows or "task.other.t.x" in fnd.rows:
            bad.append(f"find_touched.py: the seed action's .t. rows are not listed: {sorted(fnd.rows)}")
        else:
            print("find_touched.py lists the seed action's screen text rows")

        # 3e. e2e2: the new kind 'unknown-settled' is a book fix too, so chg.md must name it (C6)
        name = "an unknown-settled disagreement is not named by chg.md"
        d = os.path.join(tmp, "slice-unknown-settled")
        shutil.copytree(os.path.join(FIX, "slice"), d)
        sub(os.path.join(d, "today.md"), "version 4 sends to open tasks only | version-stale |",
            "version 4 sends to open tasks only | unknown-settled |")
        sub(os.path.join(d, "chg.md"), "why: d.01", "why: t.03")
        code, fired, out = run_check(d)
        ok = code == 1 and "C6" in fired
        print(f"{'caught' if ok else 'MISSED'}  C6   {name}  (fired: {', '.join(sorted(fired))})")
        if not ok:
            bad.append(f"{name}: C6 did not fire\n{out}")

        # 3f. #110: "the API cannot take X" read off a type with no field for X is a guess, not a fact.
        # A team built weeks of workaround on such a claim; the call took X all along. T14 wants one
        # saved real call and its answer, or the claim marked 'unproven:' and named by an open point.
        code_row = "| app:flows/remind_4.json | 4 | 4 | yes | added by reader: the reminder job reads status |\n"
        limit_row = ("| t.07 | {claim} | none | {src} | not-in-book |\n")
        type_src = 'app:web/apiTypes.ts "export interface CreateTaskRequest {"'
        dis_row = "version 4 sends to open tasks only | version-stale |\n"
        dis_t07 = dis_row + "| d.02 | t.07 | none | nothing | the create call and labels | missing-in-book |\n"
        open_row = "| o.02 | Should a reopen write its own history row, with the task name? | no | t.04 |\n"
        call_file = "request: POST /tasks {\"title\": \"Buy milk\", \"label\": \"home\"}\n" \
                    "answer: 400 {\"error\": \"unknown field label\"}\n"
        cases = [
            # (name, claim, sources, extra open row, saved call text, must T14 fire)
            ("a 'the API cannot take X' claim cites only a type file",
             "The create task API cannot take a label.", type_src, "", None, True),
            ("an unproven limit that no open point names",
             "unproven: the create task API cannot take a label.", type_src, "", None, True),
            ("a limit claim cites a saved call whose answer does not hold the quote",
             "The create task API cannot take a label.", type_src + ' · call:calls/create-label.md "label is not allowed"',
             "", call_file, True),
            ("a limit claim cites a saved real call and its refusal answer",
             "The create task API cannot take a label.", type_src + ' · call:calls/create-label.md "unknown field label"',
             "", call_file, False),
            ("an unproven limit that an open point names",
             "unproven: the create task API cannot take a label.", type_src,
             "| o.03 | Make one real create call with a label before any workaround | no | t.07 |\n", None, False),
        ]
        for n, (name, claim, src, extra_open, call_text, must_fire) in enumerate(cases):
            d = os.path.join(tmp, f"slice-T14-{n}")
            shutil.copytree(os.path.join(FIX, "slice"), d)
            t = os.path.join(d, "today.md")
            sub(t, code_row, code_row + "| app:web/apiTypes.ts | n/a | n/a | yes | added by reader: the create request type |\n")
            sub(t, "\n## 5. Hidden links", limit_row.format(claim=claim, src=src) + "\n## 5. Hidden links")
            sub(t, dis_row, dis_t07)
            sub(t, open_row, open_row + extra_open)
            if call_text:
                os.makedirs(os.path.join(d, "calls"))
                with open(os.path.join(d, "calls", "create-label.md"), "w") as fh:
                    fh.write(call_text)
            code, fired, out = run_check(d)
            # the new claim also needs a chg.md row (C6) and a fresh re-check (K2); only T14 is asked here
            ok = ("T14" in fired and code == 1) if must_fire else "T14" not in fired
            print(f"{'ok' if ok else 'WRONG'}  T14  {name}  (fired: {', '.join(sorted(fired))})")
            if not ok:
                bad.append(f"{name}: T14 {'did not fire' if must_fire else 'should pass'}\n{out}")

        # 4. every planted fault is caught
        for n, (name, (fname, old_t, new_t, cid)) in enumerate(FAULTS.items()):
            d = os.path.join(tmp, "slice-" + cid + "-" + str(n))  # a counter, never a hash: two names may hash alike
            shutil.copytree(os.path.join(FIX, "slice"), d)
            sub(os.path.join(d, fname), old_t, new_t)
            code, fired, out = run_check(d)
            ok = code == 1 and cid in fired
            print(f"{'caught' if ok else 'MISSED'}  {cid:4} {name}  (fired: {', '.join(sorted(fired))})")
            if not ok:
                bad.append(f"{name}: {cid} did not fire\n{out}")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if bad:
        print("\nFAIL")
        for b in bad:
            print(" -", b)
        sys.exit(1)
    print(f"\nok: good fixture passes, {len(FAULTS) + 1} planted faults caught")


if __name__ == "__main__":
    main()
