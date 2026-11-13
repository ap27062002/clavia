#!/usr/bin/env python3
"""Fixture test for size_slice.py. A small fake gaps.json and chg.md; plants faults the script
must catch, and cases that must pass. Run: python3 <plugin>/skills/dev-loop/scripts/test_size_slice.py
"""
import json
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
SCRIPT = os.path.join(HERE, "size_slice.py")


SHARED, ALONE = "a" * 24, "b" * 24
INVENTORY = {
    "automations": [{"id": SHARED, "name": "Task CRUD", "version": 3, "calls": []},
                    {"id": ALONE, "name": "Task archive", "version": 1, "calls": []},
                    {"id": "c" * 24, "name": "Board sync", "version": 1, "calls": [SHARED + ":update"]}],
    "screen_controls": [{"id": "screen.task.save", "calls": SHARED, "also_calls": []},
                        {"id": "screen.task.archive", "calls": ALONE, "also_calls": []}],
    "actions": [],
}


def run(slice_id, gaps, chg_text=None, severity=None, inventory=INVENTORY):
    with tempfile.TemporaryDirectory() as d:
        gaps_path = os.path.join(d, "gaps.json")
        with open(gaps_path, "w") as f:
            json.dump(gaps, f)
        chg_path = None
        if chg_text is not None:
            chg_path = os.path.join(d, "chg.md")
            with open(chg_path, "w") as f:
                f.write(chg_text)
        cmd = [sys.executable, SCRIPT, slice_id, "--gaps", gaps_path]
        if inventory is not None:
            inv_path = os.path.join(d, "inventory.json")
            with open(inv_path, "w") as f:
                json.dump(inventory, f)
            cmd += ["--inventory", inv_path]
        if chg_path:
            cmd += ["--chg", chg_path]
        if severity:
            cmd += ["--severity", severity]
        p = run_script(cmd, capture_output=True, text=True)
        return p.returncode, p.stdout.strip(), p.stderr


def one_gap(slug, severity="normal", status="confirmed", kind="rule-differs", automation=None):
    source = f"be:entities/WORKFLOW_DEFINITION/{automation}_3.json" if automation else ""
    return {"slice": slug, "severity": severity, "status": status, "kind": kind, "source": source}


def main():
    fails = []
    fixed_main = dict(one_gap("slice.task-move", status="dropped"), level="main", reason="fixed: TB-1 (2026-11-01)")
    _, _, edge_err = run("slice.task-move-edge", {"rows": [fixed_main, dict(one_gap("slice.task-move"), level="edge")]})
    if "1 confirmed gap row" not in edge_err:
        fails.append(f"planted: an edge ticket still finds its open row after the main row closes (got {edge_err})")

    def check(name, cond):
        if not cond:
            fails.append(name)

    # --- must pass: a clean 1-gap, normal-severity, door-word-free slice -> short
    rc, out, _ = run("slice.x", [one_gap("slice.x")], chg_text="rename a button label")
    check("pass: clean slice is short", rc == 0 and out == "short")

    # --- must pass: 3 gaps is still within range
    rc, out, _ = run("slice.y", [one_gap("slice.y")] * 3, chg_text="rename a label")
    check("pass: 3 gaps is still short", rc == 0 and out == "short")

    # --- must pass: no chg.md yet -> reported, not a door hit, but not yet 'short' on door rule
    # (rule 4 cannot be confirmed without chg.md, so the script must not claim 'short')
    rc, out, _ = run("slice.z", [one_gap("slice.z")], chg_text=None)
    check("pass: missing chg.md does not falsely say short", out == "full" and rc == 1)

    # --- planted fault 1: 4 gaps must be full, not short
    rc, out, _ = run("slice.a", [one_gap("slice.a")] * 4, chg_text="rename a label")
    check("fault: 4 gaps must be full", rc == 1 and out == "full")

    # --- planted fault 2: a high-severity gap must be full
    rc, out, _ = run("slice.b", [one_gap("slice.b", severity="high")], chg_text="rename a label")
    check("fault: high severity must be full", rc == 1 and out == "full")

    # --- planted fault 3: a door word (sends to real people) must force full
    rc, out, _ = run(
        "slice.c", [one_gap("slice.c")],
        chg_text="the fix re-sends the campaign email to every contact already on the list",
    )
    check("fault: door word (resend) must force full", rc == 1 and out == "full")

    # --- planted fault 4: a stored-data door word must force full
    rc, out, _ = run(
        "slice.d", [one_gap("slice.d")],
        chg_text="this migrates the stored picks to the new shape",
    )
    check("fault: door word (migrate stored data) must force full", rc == 1 and out == "full")

    # --- planted fault 5: 0 gaps for the slice must be full, not short (nothing to check-today)
    rc, out, _ = run("slice.e", [one_gap("slice.other")], chg_text="rename a label")
    check("fault: 0 matching gap rows must be full", rc == 1 and out == "full")

    # --- planted fault 6: a non-confirmed gap row does not count
    rc, out, _ = run(
        "slice.f", [one_gap("slice.f", status="candidate")], chg_text="rename a label"
    )
    check("fault: an unconfirmed gap row must not count towards short", out == "full" and rc == 1)

    # --- planted fault 7 (#901): a new stored field in the change block, with no door word in the text
    block = "```change\nid: chg.x\nadded: [{}]\nchanged: []\nremoved: []\n```\n"
    rc, out, _ = run("slice.h", [one_gap("slice.h")], chg_text="share a list with another workspace\n\n"
                     + block.format("list.f.shared-with"))
    check("fault: an added field in the change block must be full", rc == 1 and out == "full")

    # --- planted fault 8: a changed thing in the change block must be full too
    rc, out, _ = run("slice.i", [one_gap("slice.i")], chg_text="tidy the list page\n\n" + block.format("list"))
    check("fault: an added thing in the change block must be full", rc == 1 and out == "full")

    # --- must pass: a change block that only adds a rule stays short
    rc, out, _ = run("slice.j", [one_gap("slice.j")], chg_text="tidy the list page\n\n"
                     + block.format("list.share.r.owner-only"))
    check("pass: a change block with only a rule is still short", rc == 0 and out == "short")

    # --- planted fault 9: an access gap row is full even at severity normal (Email CRUD, 2026-11-03)
    rc, out, err = run("slice.k", [one_gap("slice.k", kind="access")], chg_text="rename a label")
    check("fault: an access gap row must be full", rc == 1 and out == "full" and "access" in err)

    # --- planted fault 10: a privacy gap row is full too
    rc, out, _ = run("slice.l", [one_gap("slice.l", kind="privacy")], chg_text="rename a label")
    check("fault: a privacy gap row must be full", rc == 1 and out == "full")

    # --- planted fault 11: an automation with 2 callers (a screen and another automation) is full
    rc, out, err = run("slice.m", [one_gap("slice.m", automation=SHARED)], chg_text="rename a label")
    check("fault: an automation with 2 callers must be full", rc == 1 and out == "full" and "Task CRUD" in err)

    # --- must pass: an automation with 1 caller stays short
    rc, out, _ = run("slice.n", [one_gap("slice.n", automation=ALONE)], chg_text="rename a label")
    check("pass: an automation with 1 caller is still short", rc == 0 and out == "short")

    # --- planted fault 12: no inventory means the callers were not counted, so never short
    rc, out, _ = run("slice.o", [one_gap("slice.o")], chg_text="rename a label", inventory=None)
    check("fault: no inventory must not say short", rc == 1 and out == "full")

    # --- planted (#330): S1 finds the ticket's only row was never a real gap and drops it. The answer
    # stays short: nothing is left to build, and only S1 ran.
    row = one_gap("slice.task-rename")
    rc, out, _ = run("slice.task-rename", [row], chg_text="rename a label")
    check("pass: 1 confirmed normal row is short before the drop", rc == 0 and out == "short")
    dropped = dict(row, status="dropped", reason="same as screen.task.rename: the control already exists")
    rc, out, err = run("slice.task-rename", [dropped], chg_text="rename a label")
    check(f"planted: a slice whose only row S1 dropped is still short (got {out}: {err})",
          rc == 0 and out == "short" and "nothing is left to build" in err)

    # --- a dropped row still needs chg.md to be clean: a door word forces full
    rc, out, _ = run("slice.task-rename", [dropped], chg_text="this migrates the stored picks to the new shape")
    check("fault: all rows dropped, but chg.md hits a door word, is full", rc == 1 and out == "full")

    # --- other app kinds: a chat app slice keeps one open row; a dropped privacy row builds nothing,
    # so it does not force full
    rc, out, _ = run("slice.message-edit", [one_gap("slice.message-edit"),
                     dict(one_gap("slice.message-edit", kind="privacy"), status="dropped", reason="fixed: TB-9 (2026-11-01)")],
                     chg_text="rename a label")
    check("pass: a dropped privacy row next to an open normal row stays short", rc == 0 and out == "short")

    # --- --out saves the real decision to disk, so a plan's own claim can be checked
    # against it instead of trusted from memory.
    with tempfile.TemporaryDirectory() as d:
        gaps_path = os.path.join(d, "gaps.json")
        json.dump([{**one_gap("slice.g"), "id": "gap.1"}], open(gaps_path, "w"))
        chg_path = os.path.join(d, "chg.md")
        open(chg_path, "w").write("rename a label")
        out_path = os.path.join(d, "size.json")
        inv_path = os.path.join(d, "inventory.json")
        json.dump(INVENTORY, open(inv_path, "w"))
        rc = run_script([sys.executable, SCRIPT, "slice.g", "--gaps", gaps_path, "--chg", chg_path,
                              "--inventory", inv_path, "--out", out_path]).returncode
        saved = json.load(open(out_path))
        check("--out writes the real decision", rc == 0 and saved["decision"] == "short")
        check("--out writes the gap row ids this decision actually counted",
              saved["gap_row_ids"] == ["gap.1"] and saved["gap_row_count"] == 1)

    if fails:
        print("FAILED:")
        for f in fails:
            print(" -", f)
        sys.exit(1)
    print(f"size_slice.py: all checks passed (26 cases)")


if __name__ == "__main__":
    main()
