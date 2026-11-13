"""Test check.py and draft.py on a tiny fixture.

Run:  python3 test_check.py

1. The good fixture brief passes check.py.
2. Each planted fault, in a temp copy, makes its check fire (and check.py exit 1).
3. draft.py writes a brief that check.py fails only for fill marks and empty sources.
4. draft.py refuses a task whose side does not match its entity.
5. --results fails when a build task has no ok UnifyApps Headless report; test tasks only with --after-release.
6. A cases.md id is accepted; a test task goes to the agent its proof's oracle needs.
7. With plan-tasks' columns (agent, waits on): draft.py keeps a task's waits on in its brief, a joined
   'screen, api' proof split into one task per agent passes, and H16 and H17 catch a brief that drops either.
8. A known hazard: H18 passes it in all three briefs with its search, and fails a brief without it or with
   another search; H15 refuses a report that does not answer it.
9. A tool limit in <work>/tool-limits.md: draft.py pastes it into the brief whose agent uses the tool, and H19
   fails that brief when it drops the limit or changes its words.
"""
import json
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
BOOK = os.path.join(FIX, "book")
SLICE = "slice.invoice-void"
CHECK = [sys.executable, os.path.join(HERE, "check.py")]
DRAFT = [sys.executable, os.path.join(HERE, "draft.py")]

# (name, check that must fire, old text, new text, how many times to replace: 1 or 0 for all)
FAULTS = [
    ("task with no brief", "H01", "tasks: [task.2]", "tasks: []", 1),
    ("brief names no proof", "H02", "proofs: [proof.invoice-void-paid-refused]\nwaits_on: [brief.2]",
     "proofs: []\nwaits_on: [brief.2]", 1),
    ("proof quoted wrong", "H03", "| proof.invoice-void-confirm-text | screen: the void dialog says the reminders stop;",
     "| proof.invoice-void-confirm-text | screen: the void dialog is shown;", 1),
    ("rule id not in the book", "H05", "| invoice.void.r.paid-refused | build |",
     "| invoice.void.r.paid-blocked | build |", 1),
    ("rule quoted wrong", "H05", "refuse with `already_paid` and change nothing. | check",
     "refuse with `already_paid` and log it. | check", 1),
    ("frontend task in a backend brief", "H07", "tasks: [task.1]", "tasks: [task.1, task.2]", 1),
    ("brief names a backend agent for frontend work", "H07", "agent: ua:code-app-agent",
     "agent: ua:automation-agent", 1),
    ("release in a brief", "H08", "| task.1 | automation |", "| task.1 | deploy |", 1),
    ("brief before the brief it needs", "H09", "wave: 2", "wave: 1", 1),
    ("care left out", "H10", "| lock | a payment can land", "| part-way | a payment can land", 1),
    # e2e2.34: a task that builds the action still carries every ripple row of it
    ("a brief that builds the action drops a ripple row of it", "H06",
     "| invoice.void~payment.l.invoice | keep | block: a paid invoice is refused, so no payment points at a void invoice | keep as is |\n",
     "", 1),
    ("read-back with another agent's tool", "H11", "| task.1 | inspect_workflow_run |", "| task.1 | get_code_app |", 1),
    # e2e2.34: deliver_steps is a write; it shows the test case is saved, not that the proof passed
    ("a deliver_steps read-back says the proof passed", "H11",
     "| task.3 | deliver_steps | the reply names the new test case id |",
     "| task.3 | deliver_steps | the reply shows the proof passed |", 1),
    ("fill mark left", "H12", "- The landing pages: no change.", "- <fill: what not to touch>", 1),
    ("a ## heading that is not a brief", "H12", "**Build order**", "## Build order", 1),
    ("two scenarios in one test brief", "H13", "tasks: [task.3]", "tasks: [task.3, task.1]", 1),
    ("a cases.md id quoted with other words", "H05",
     "| build | block: a second void of the same invoice changes nothing |",
     "| build | block: a second void is refused |", 1),
    ("an other row id that cases.md does not define", "H05", "| invoice.void.k.void-twice | build |",
     "| invoice.void.k.void-thrice | build |", 1),
]
# faults planted in a file other than nebula-brief.md: (name, check, file, old, new)
FILE_FAULTS = [
    ("a stored proof's test goes to the UI test author", "H16", "proofs.md",
     "| screen | agreed |", "| stored | agreed |"),
    # a joined oracle cell was read as one unknown word, so the UI test author got it
    ("a joined oracle 'stored, screen' goes only to the UI test author", "H16", "proofs.md",
     "| screen | agreed |", "| stored, screen | agreed |"),
    ("a stored proof's read-back is deliver_steps (a save, not a read)", "H11", "proofs.md",
     "| screen | agreed |", "| stored | agreed |"),
    # the one test store: a brief quotes the book row, so the book row is what the brief is checked against
    ("a brief quotes a proof that is not an agreed row of the book", "H03", "proofs.md",
     "| screen | agreed |", "| screen | draft |"),
    ("a book row's expected changed after the brief quoted it", "H03", "proofs.md",
     "I1 stays paid; fail if: I1 is no longer paid", "I1 stays paid; fail if: I1 is refunded"),
    ("a cases.md row is gone, so its id is unknown", "H05", "cases.md",
     "| invoice.void.k.void-twice | other |", "| invoice.void.k.other-thing | other |"),
]


def run(cmd):
    p = run_script(cmd, capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def counts(out):
    return {m.group(1): int(m.group(2)) for m in re.finditer(r"^(\w+) (?:block|report) (\d+)", out, re.M)}


def copy_slice(tmp):
    dst = os.path.join(tmp, SLICE)
    shutil.copytree(os.path.join(FIX, SLICE), dst)
    shutil.copytree(BOOK, os.path.join(tmp, "book"))
    return dst


def replace_in(path, old, new):
    t = open(path).read()
    assert old in t, old
    open(path, "w").write(t.replace(old, new, 1))


def drop_line(path, start):
    lines = open(path).read().splitlines(keepends=True)
    open(path, "w").write("".join(ln for ln in lines if not ln.startswith(start)))


def book_of(s):
    """The book copied beside slice copy s."""
    return os.path.join(os.path.dirname(s), "book")


def main():
    fails = []
    code, out = run(CHECK + [os.path.join(FIX, SLICE), "--book", BOOK])
    if code != 0:
        fails.append("good fixture does not pass:\n" + out)

    for name, cid, old, new, n in FAULTS:
        with tempfile.TemporaryDirectory() as tmp:
            s = copy_slice(tmp)
            p = os.path.join(s, "nebula-brief.md")
            t = open(p).read()
            if old not in t:
                fails.append(f"{name}: fixture text not found: {old!r}")
                continue
            open(p, "w").write(t.replace(old, new, n or -1))
            code, out = run(CHECK + [s, "--book", book_of(s)])
            c = counts(out)
            if code != 1 or c.get(cid, 0) == 0:
                fails.append(f"{name}: {cid} did not fire (exit {code}, {cid}={c.get(cid)})")
            else:
                print(f"ok   {cid} caught: {name}")

    for name, cid, fname, old, new in FILE_FAULTS:
        with tempfile.TemporaryDirectory() as tmp:
            s = copy_slice(tmp)
            p = os.path.join(book_of(s) if fname == "proofs.md" else s, fname)
            t = open(p).read()
            if old not in t:
                fails.append(f"{name}: fixture text not found: {old!r}")
                continue
            open(p, "w").write(t.replace(old, new, 1))
            code, out = run(CHECK + [s, "--book", book_of(s)])
            c = counts(out)
            if code != 1 or c.get(cid, 0) == 0:
                fails.append(f"{name}: {cid} did not fire (exit {code}, {cid}={c.get(cid)})")
            else:
                print(f"ok   {cid} caught: {name}")

    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        p = os.path.join(book_of(s), "proofs.md")
        t = open(p).read().replace("| screen | agreed |", "| stored | agreed |", 1)
        open(p, "w").write(t)
        # the test run needs the automation task of the same agent: it must still wait one wave (H09)
        p = os.path.join(s, "tasks.md")
        t = open(p).read().replace("| proof.invoice-void-paid-refused | task.2 | 1 |", "| proof.invoice-void-paid-refused | task.1 | 1 |")
        open(p, "w").write(t)
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        t = open(os.path.join(s, "nebula-brief.md")).read() if code == 0 else ""
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if code != 0 or "agent: ua:automation-agent\nside: test\nwave: 2" not in t or "| task.3 | test-run |" not in t \
                or c.get("H09") or c.get("H16") or c.get("H07"):
            fails.append("draft.py did not send a stored proof's test to the automation agent as a test run:\n" + out)
        else:
            print("ok   draft.py sends a stored proof's test to the automation agent as a test run")

    # plan-tasks' shape: tasks.md names each task's agent and the person's answers it waits on.
    # proof.invoice-void-paid-refused is 'screen, api': two test tasks, one per agent (must pass).
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        p = os.path.join(book_of(s), "proofs.md")
        t = open(p).read().replace("| screen | agreed |", "| screen, api | agreed |", 1)
        open(p, "w").write(t)
        p = os.path.join(s, "tasks.md")
        extra = {"task.1": "ua:automation-agent | q.void-old-invoices", "task.2": "ua:code-app-agent | none",
                 "task.3": "ua:test-author-agent | none"}
        lines = []
        for ln in open(p).read().splitlines():
            if ln.startswith("| id |"):
                ln += " agent | waits on |"
            elif ln.startswith("|---"):
                ln += "---|---|"
            elif ln.startswith("| task.") and ln.split("|")[1].strip() in extra:
                ln += f" {extra[ln.split('|')[1].strip()]} |"
                if ln.startswith("| task.3 "):
                    lines.append(ln)
                    ln = ("| task.4 | A test run voids paid invoice I1 and reads already_paid back from the api | test | "
                          "test: void a paid invoice, api read-back | invoice.void.r.paid-refused | "
                          "proof.invoice-void-paid-refused | task.1 | 1 | ua:automation-agent | none |")
            lines.append(ln)
        open(p, "w").write("\n".join(lines) + "\n")
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        t = open(os.path.join(s, "nebula-brief.md")).read() if code == 0 else ""
        code2, out2 = run(CHECK + [s, "--book", book_of(s)])
        c = counts(out2)
        others = {k: v for k, v in c.items() if v and k not in ("H10", "H12") and k.startswith("H")}
        if code != 0 or "q.void-old-invoices" not in t or "questions: [q.void-old-invoices]" not in t \
                or "| task.3 | test-scenario |" not in t or "| task.4 | test-run |" not in t or others:
            fails.append(f"draft.py with a 'screen, api' proof split in two and a waits on: {others}\n{out}{out2}")
        else:
            print("ok   draft.py keeps waits on q.void-old-invoices, and a 'screen, api' proof's two tasks pass H16")
        # H17: the brief drops the answer its task waits on
        bp = os.path.join(s, "nebula-brief.md")
        open(bp, "w").write(t.replace("questions: [q.void-old-invoices]\n", ""))
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if not c.get("H17"):
            fails.append("H17 did not fire on a brief that drops the answer its task waits on")
        else:
            print("ok   H17 caught a brief that drops the answer its task waits on")
        # H16: the brief sends task.4 (the api read-back) to the UI test author, against tasks.md
        open(bp, "w").write(t.replace("agent: ua:automation-agent\nside: test", "agent: ua:test-author-agent\nside: test"))
        code, out = run(CHECK + [s, "--book", book_of(s)])
        c = counts(out)
        if code != 1 or not c.get("H16"):
            fails.append(f"H16 did not fire on an api proof's test sent to the UI test author (H16={c.get('H16')})")
        else:
            print("ok   H16 caught an api proof's test sent to the UI test author, against tasks.md")

    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        if code != 0:
            fails.append("draft.py failed:\n" + out)
        else:
            code, out = run(CHECK + [s, "--book", book_of(s)])
            c = counts(out)
            others = {k: v for k, v in c.items() if v and k not in ("H10", "H12") and k.startswith("H")}
            if code != 1 or not c.get("H12") or others:
                fails.append(f"draft: expected only H10 and H12 to fail, got {c}")
            else:
                print("ok   draft.py writes a brief that fails only for fill marks and empty sources")

    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        p = os.path.join(s, "tasks.md")
        t = open(p).read().replace("| task.2 | The void dialog says the reminders stop | frontend | code-app: Billing |",
                                   "| task.2 | The void dialog says the reminders stop | frontend | automation: Invoice void |")
        open(p, "w").write(t)
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        if code == 0 or "plan-tasks" not in out:
            fails.append("draft.py did not refuse a frontend task on a backend entity")
        else:
            print("ok   draft.py refuses a frontend task on a backend entity")

    with tempfile.TemporaryDirectory() as tmp:
        res = os.path.join(tmp, "build")
        os.makedirs(res)
        json.dump({"tasks": [{"id": "task.1", "status": "ok", "readBack": ["Invoice void: run shows void"]},
                             {"id": "task.2", "status": "failed", "readBack": []}]},
                  open(os.path.join(res, "brief.1.json"), "w"))
        code, out = run(CHECK + [os.path.join(FIX, SLICE), "--book", BOOK, "--results", res])
        c = counts(out)
        if code != 1 or c.get("H15") != 1:
            fails.append(f"--results before release: H15 should list only task.2 (task.3 is a test), got {c.get('H15')}")
        else:
            print("ok   H15 caught a failed build task, and skips the test task before release")
        code, out = run(CHECK + [os.path.join(FIX, SLICE), "--book", BOOK, "--results", res, "--after-release"])
        c = counts(out)
        if code != 1 or c.get("H15") != 2:
            fails.append(f"--results --after-release: H15 should list task.2 and task.3, got {c.get('H15')}")
        else:
            print("ok   H15 --after-release caught a test task with no report")
        json.dump({"tasks": [{"id": "task.1", "status": "ok", "readBack": ["Invoice void: run shows void"]},
                             {"id": "task.2", "status": "ok", "readBack": ["head.sha abc"]}]},
                  open(os.path.join(res, "brief.1.json"), "w"))
        code, out = run(CHECK + [os.path.join(FIX, SLICE), "--book", BOOK, "--results", res])
        if code != 0:
            fails.append("--results: every build task ok before release must pass:\n" + out)
        json.dump({"tasks": [{"id": "t1", "status": "ok", "readBack": ["UnifyApps Headless's own id"]}]},
                  open(os.path.join(res, "brief.2.json"), "w"))
        code, out = run(CHECK + [os.path.join(FIX, SLICE), "--book", BOOK, "--results", res])
        if code != 1 or "not a task id" not in out:
            fails.append("--results: a report entry with UnifyApps Headless's id, not our task id, must fail H15")
        else:
            print("ok   H15 caught a report entry saved with UnifyApps Headless's id, not our task id")

    # e2e2.34: a task that names only one ripple row builds the holder side, so its brief carries only the
    # action's rows at that holder (report-runner brief carried 36 keep rows; 441k file)
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        p = os.path.join(s, "tasks.md")
        text = open(p).read()
        old_rows = ("invoice.void.r.paid-refused, invoice.void~reminder.s.waiting, invoice.void.r.history-keeps-number, "
                    "invoice.void.k.void-twice, invoice.void~invoice.history.voided")
        open(p, "w").write(text.replace(old_rows, "invoice.void~reminder.s.waiting", 1))
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        t = open(os.path.join(s, "nebula-brief.md")).read() if code == 0 else ""
        b1 = t.split("## brief.1", 1)[-1].split("\n## ", 1)[0]
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        others = {k: v for k, v in c.items() if v and k not in ("H10", "H12") and k.startswith("H")}
        if code != 0 or "invoice.void~payment.l.invoice" in b1 or "invoice.void~reminder.s.waiting | build" not in b1 \
                or others:
            fails.append(f"a task with one ripple row: its brief should hold only that holder's rows: {others}\n{out}")
        else:
            print("ok   a task that names one ripple row gets only that holder's rows, and passes H06")

    # e2e2.34: R04 counted fixed findings as open until a round 2 ran. Now the writer closes what it fixed.
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        rows = ["| rv1.01 | brief.1 | missing-care | e | yes | open |",
                "| rv1.02 | brief.1 | missing-care | e | yes | fixed |",
                "| rv1.03 | brief.1 | missing-care | e | yes | fixed by writer: brief.1 read-limit now names limit=100 |",
                "| rv1.04 | brief.2 | wrong-side | e | yes | sent to plan-tasks: the task is split wrong |",
                "| rv1.05 | brief.2 | missing-care | e | yes | fixed by writer |",
                "| rv1.06 | brief.2 | unclear | e | no | open |"]
        open(os.path.join(s, "brief-review.md"), "w").write(
            "| id | brief | kind | evidence | blocking | status |\n|---|---|---|---|---|---|\n" + "\n".join(rows) + "\n")
        code, out = run(CHECK + [s, "--book", book_of(s)])
        r04 = next((ln for ln in out.splitlines() if ln.startswith("R04")), "")
        if counts(out).get("R04") != 2 or "rv1.01" not in r04 or "rv1.05" not in r04:
            fails.append(f"R04 should list only rv1.01 (open) and rv1.05 (fixed by writer, no words): {r04}")
        else:
            print("ok   R04 counts a finding the writer fixed as closed, and a bare 'fixed by writer' as open")

    # e2e2.21: a data move task (side move) is built in its own brief and never run here
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        os.remove(os.path.join(s, "nebula-brief.md"))
        p = os.path.join(s, "tasks.md")
        text = open(p).read().replace("| backend | automation: Invoice void |", "| move | automation: Invoice void |")
        open(p, "w").write(text)
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        t = open(os.path.join(s, "nebula-brief.md")).read() if code == 0 else ""
        if code != 0 or "side: move" not in t or "Never run it" not in t:
            fails.append("draft.py did not put a move task in a move brief that says never run it:\n" + out)
        else:
            print("ok   draft.py puts a data move task in a move brief that says never run it")
        res = os.path.join(tmp, "build")
        os.makedirs(res)
        json.dump({"tasks": [{"id": "task.1", "status": "ok", "readBack": ["saved one-off; moved 371 rows"]},
                             {"id": "task.2", "status": "ok", "readBack": ["head.sha abc"]}]},
                  open(os.path.join(res, "brief.1.json"), "w"))
        code, out = run(CHECK + [s, "--book", book_of(s), "--results", res])
        if code != 1 or "move task" not in out:
            fails.append("H15 did not catch a move task whose report says it ran:\n" + out)
        else:
            print("ok   H15 caught a move task whose report says it moved rows (only S7 runs a move)")

    # #922: a hazard known before the split goes in every brief with its exact search, and every report answers it
    hazard_search = "grep -rn \"limit=100\" server/"
    hazard_table = ("**Known hazards**\n\n| id | hazard | search |\n|---|---|---|\n"
                    f"| hazard.1 | a list read stops at 100 rows | {hazard_search} |\n\n")
    care_head = "| care | for this build | source |\n|---|---|---|\n"
    hazard_row = f"| hazard.1 | a list read stops at 100 rows | search: {hazard_search} |\n"
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        bp = os.path.join(s, "nebula-brief.md")
        t = open(os.path.join(FIX, SLICE, "nebula-brief.md")).read()
        good = t.replace("**Build order**", hazard_table + "**Build order**", 1).replace(care_head, care_head + hazard_row)
        open(bp, "w").write(good)
        code, out = run(CHECK + [s, "--book", book_of(s)])
        if code != 0 or counts(out).get("H18") != 0:
            fails.append("a hazard carried by all three briefs with its search must pass:\n" + out)
        else:
            print("ok   H18 passes a hazard every brief carries with its exact search")
        parts = good.split("## brief.2", 1)
        open(bp, "w").write(parts[0] + "## brief.2" + parts[1].replace(hazard_row, ""))
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if c.get("H18") != 2:
            fails.append(f"H18 should list brief.2 and brief.3, which dropped the hazard, got {c.get('H18')}")
        else:
            print("ok   H18 caught two of three briefs without the known hazard")
        open(bp, "w").write(good.replace(f"search: {hazard_search}", "search: limit", 1))
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if c.get("H18") != 1:
            fails.append(f"H18 should catch a brief whose search is not the list's search, got {c.get('H18')}")
        else:
            print("ok   H18 caught a brief that carries the hazard with another search")
        open(bp, "w").write(good)
        res = os.path.join(tmp, "build")
        os.makedirs(res)
        json.dump({"tasks": [{"id": "task.1", "status": "ok", "readBack": ["Invoice void: run shows void"],
                              "hazards": {"hazard.1": "server/billing.py:26, now pages"}},
                             {"id": "task.2", "status": "ok", "readBack": ["head.sha abc"]}]},
                  open(os.path.join(res, "brief.1.json"), "w"))
        code, out = run(CHECK + [s, "--book", book_of(s), "--results", res])
        if code != 1 or counts(out).get("H15") != 1 or "task.2" not in out:
            fails.append("H15 should refuse task.2, whose report does not answer hazard.1:\n" + out)
        else:
            print("ok   H15 caught a report that does not say what the hazard's search returned")

    # #9: a tool's recorded limit lives in <work>/tool-limits.md, and every brief whose agent uses the tool carries it
    limits = ("| id | tool | wrong answer | date | do instead |\n|---|---|---|---|---|\n"
              "| limit.run-steps-empty | inspect_workflow_run | a run started by another automation returns no steps "
              "| 2026-10-28 | read the rows the run wrote with get_records |\n"
              "| limit.eval-score-blank | ua:agent-builder | a scorecard leaves the score blank | 2026-10-28 "
              "| read each item's score |\n")
    limit_row = ("| limit.run-steps-empty | a run started by another automation returns no steps Do instead: "
                 "read the rows the run wrote with get_records | tool-limits.md, 2026-10-28 |\n")
    with tempfile.TemporaryDirectory() as tmp:
        work = os.path.join(tmp, "work")
        s = copy_slice(os.path.join(work, "slices"))
        open(os.path.join(work, "tool-limits.md"), "w").write(limits)
        bp = os.path.join(s, "nebula-brief.md")
        t = open(bp).read()
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if c.get("H19") != 1:
            fails.append(f"H19 should catch brief.1 (automation agent) without the inspect_workflow_run limit, got {c.get('H19')}")
        else:
            print("ok   H19 caught a brief that uses a tool with a recorded limit and does not carry it")
        good = t.replace(care_head, care_head + limit_row, 1)
        open(bp, "w").write(good)
        code, out = run(CHECK + [s, "--book", book_of(s)])
        if code != 0 or counts(out).get("H19") != 0:
            fails.append("brief.1 carries the limit; the other briefs use no limited tool. It must pass:\n" + out)
        else:
            print("ok   H19 passes when only the brief whose agent uses the tool carries its limit")
        open(bp, "w").write(good.replace("Do instead: read the rows", "Do instead: read the steps", 1))
        if counts(run(CHECK + [s, "--book", book_of(s)])[1]).get("H19") != 1:
            fails.append("H19 should catch a limit row whose 'Do instead' is not the list's words")
        else:
            print("ok   H19 caught a limit row with other words")
        os.remove(bp)
        code, out = run(DRAFT + [s, "--book", book_of(s)])
        t = open(bp).read() if code == 0 else ""
        b1 = t.split("## brief.1", 1)[-1].split("## brief.2", 1)[0]
        c = counts(run(CHECK + [s, "--book", book_of(s)])[1])
        if code != 0 or limit_row not in b1 or t.count("limit.run-steps-empty") != 1 or "limit.eval-score-blank" in t \
                or c.get("H19") != 0:
            fails.append(f"draft.py should paste the limit into brief.1 only (H19={c.get('H19')}):\n{out}")
        else:
            print("ok   draft.py pastes a tool's recorded limit into the brief whose agent uses that tool")

    # 10. the slice's proofs are the agreed rows of the book: draft.py stops on a draft row or a rule with no row,
    #     and a slice proofs.md left over from the old line is never read
    for name, plant in [
            ("a proof row of the slice is still draft", lambda s: replace_in(os.path.join(book_of(s), "proofs.md"),
                                                                           "| stored | agreed |", "| stored | draft |")),
            ("a rule of the slice has no row in the book", lambda s: drop_line(os.path.join(book_of(s), "proofs.md"),
                                                                              "| proof.invoice-void-paid-refused "))]:
        with tempfile.TemporaryDirectory() as tmp:
            s = copy_slice(tmp)
            os.remove(os.path.join(s, "nebula-brief.md"))
            plant(s)
            code, out = run(DRAFT + [s, "--book", book_of(s)])
            if code == 0 or "run the proofs step" not in out:
                fails.append(f"draft.py should stop when {name}:\n{out}")
            else:
                print(f"ok   draft.py stops when {name}")
    with tempfile.TemporaryDirectory() as tmp:
        s = copy_slice(tmp)
        with open(os.path.join(s, "proofs.md"), "w") as fh:
            fh.write("| id | rule | kind | oracle | expected |\n|---|---|---|---|---|\n"
                     "| proof.invoice-void-paid-refused | invoice.void.r.paid-refused | new | screen | an old locked result |\n")
        code, out = run(CHECK + [s, "--book", book_of(s)])
        if code != 0:
            fails.append("a leftover slice proofs.md must change nothing:\n" + out)
        else:
            print("ok   a leftover slice proofs.md is never read")

    if fails:
        print("\nFAILED:\n- " + "\n- ".join(fails))
        sys.exit(1)
    print(f"\nPASS: good fixture passes; {len(FAULTS) + len(FILE_FAULTS) + 4} planted faults caught; "
          f"draft and results checks pass")


if __name__ == "__main__":
    main()
