#!/usr/bin/env python3
"""Fixture test for check_pr_slice.py: PR bodies and slice folders with planted faults.
Run: python3 <plugin>/skills/dev-loop/scripts/test_check_pr_slice.py
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
SCRIPT = os.path.join(HERE, "check_pr_slice.py")
SETTINGS = os.path.join(HERE, "..", "fixtures", "taskboard.product-book.json")
SHORT_FILES = ("today.md", "chg.md", "size.json", "finders/code.md")
FULL_FILES = ("today.md", "chg.md", "cases.md", "hard-parts.md", "decisions-review.md", "questions.md", "tasks.md")


def body(slices=("slice.task-archive",), ticks=("short",)):
    lines = ["## Book ids", ", ".join(slices), "", "## Slice path"]
    for p in ("short", "full"):
        lines.append(f"- [{'x' if p in ticks else ' '}] **{p}**")
    return "\n".join(lines)


def run(text, files, slice_files=(), decision="short", author="", slice_id="slice.task-archive"):
    with tempfile.TemporaryDirectory() as d:
        shutil.copy(SETTINGS, os.path.join(d, "product-book.json"))
        folder = os.path.join(d, "work", "slices", slice_id)
        os.makedirs(folder)
        for f in slice_files:
            os.makedirs(os.path.dirname(os.path.join(folder, f)), exist_ok=True)
            with open(os.path.join(folder, f), "w") as fh:
                fh.write(json.dumps({"decision": decision}) if f == "size.json" else "x")
        open(os.path.join(d, "body.md"), "w").write(text)
        open(os.path.join(d, "files.txt"), "w").write("\n".join(files))
        env = {k: v for k, v in os.environ.items() if k != "PRODUCT_BOOK_SETTINGS"}
        p = run_script([sys.executable, SCRIPT, "--body-file", "body.md", "--files-file", "files.txt",
                            "--author", author], cwd=d, env=env, capture_output=True, text=True)
        return p.returncode, p.stdout


def run_gap_change(base_rows, new_rows, base_text=None):
    """A PR that changes only the gap list, in a real git repo. `base_text` replaces the base list."""
    def write(d, text):
        with open(os.path.join(d, "work", "gaps", "gaps.json"), "w") as fh:
            fh.write(text)

    def git(d, *args):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *args], cwd=d, check=True, capture_output=True)

    with tempfile.TemporaryDirectory() as d:
        shutil.copy(SETTINGS, os.path.join(d, "product-book.json"))
        os.makedirs(os.path.join(d, "work", "gaps"))
        git(d, "init", "-q", "-b", "main")
        write(d, base_text if base_text is not None else json.dumps({"rows": base_rows}))
        git(d, "add", ".")
        git(d, "commit", "-qm", "base")
        git(d, "switch", "-qc", "pr")
        write(d, json.dumps({"rows": new_rows}))
        git(d, "add", ".")
        git(d, "commit", "-qm", "pr")
        open(os.path.join(d, "body.md"), "w").write("no slice here")
        open(os.path.join(d, "files.txt"), "w").write("work/gaps/gaps.json")
        env = {k: v for k, v in os.environ.items() if k != "PRODUCT_BOOK_SETTINGS"}
        p = run_script([sys.executable, SCRIPT, "--body-file", "body.md", "--files-file", "files.txt", "--base", "main"],
                           cwd=d, env=env, capture_output=True, text=True)
        return p.returncode, p.stdout


def main():
    fails = []

    def check(name, cond, out=""):
        if not cond:
            fails.append(f"{name}\n{out}")

    code = ["backend/entities/WORKFLOW_DEFINITION/" + "a" * 24 + "_4.json"]

    rc, out = run(body(), code, SHORT_FILES)
    check("pass: short tick, size.json short, short files committed", rc == 0, out)

    rc, out = run(body(), code, SHORT_FILES[:3])
    check("fault: a short slice with no code finder file (PR #624's #626 hid in a short slice)",
          rc == 1 and "finders/code.md" in out, out)

    rc, out = run(body(ticks=("full",)), code, FULL_FILES)
    check("pass: full tick with the full files", rc == 0, out)

    rc, out = run(body(ticks=("full",)), code, FULL_FILES, decision="short")
    check("pass: full on a short-sized slice is allowed", rc == 0, out)

    rc, out = run("docs only", ["book/part-1/task/00-about.md"])
    check("pass: a PR that changes only the book needs no slice", rc == 0, out)

    rc, out = run("bump", code, author="dependabot[bot]")
    check("pass: a bot's PR is skipped", rc == 0 and "skipped" in out, out)

    rc, out = run("no slice here", code)
    check("fault: code change with no slice and no tick", rc == 1 and "names no slice" in out, out)
    check("a refusal says a person who read the diff may merge past it (#301)",
          "A person who read the whole diff may merge past this check." in out, out)

    rc, out = run(body(ticks=()), code, SHORT_FILES)
    check("fault: no path ticked", rc == 1 and "ticks 0 paths" in out, out)

    rc, out = run(body(ticks=("short", "full")), code, FULL_FILES)
    check("fault: both paths ticked", rc == 1 and "ticks 2 paths" in out, out)

    rc, out = run(body(), code, SHORT_FILES, decision="full")
    check("fault: ticked short but size_slice.py said full", rc == 1 and "said 'full'" in out, out)

    rc, out = run(body(ticks=("full",)), code, SHORT_FILES)
    check("fault: ticked full with only S1 files", rc == 1 and "tasks.md" in out, out)

    rc, out = run(body(), code, ("today.md", "chg.md"))
    check("fault: ticked short with no size.json", rc == 1 and "size.json" in out, out)

    # A fix made on the tenant exports no file: only a test row and a closed gap row change.
    rc, out = run(body(ticks=()), ["tests/automations/" + "a" * 24 + ".json", "work/gaps/gaps.json"])
    check("fault: test rows and a gap row are slice work too", rc == 1 and "ticks 0 paths" in out, out)

    rc, out = run(body(slices=("slice.task-archive", "slice.task-delete")), code, SHORT_FILES)
    check("fault: a second slice with no folder", rc == 1 and "slice.task-delete" in out, out)

    # Planted (#301 review): no path lets a PR change code with no slice on its own word. A `look` box
    # was tried; the script read only file names, so it passed a changed API call with "Why: tidy the
    # card", and it shut out a no-code app, whose pages export to <backend>/entities/e_interface/.
    # Until a design that reads the diff is chosen (#301), every code change names its slice.
    look = "## Slice path\n- [ ] **short**\n- [ ] **full**\n- [x] **look**: changes only how screens look. Why: "
    rc, out = run(look + "tidy the card", ["app/src/api/tasks.ts"])
    check("planted: a look box on a changed API call is refused", rc == 1 and "names no slice" in out, out)
    rc_code, _ = run(look + "more padding", ["app/src/components/TaskCard.css"])
    rc_nocode, _ = run(look + "more padding", ["backend/entities/e_interface/taskboard_4.json"])
    check("planted: a code app and a no-code app get the same answer for a styling PR",
          rc_code == rc_nocode == 1, f"code app {rc_code}, no-code app {rc_nocode}")
    text = open(SCRIPT, encoding="utf-8").read() + open(os.path.join(HERE, "..", "SKILL.md"), encoding="utf-8").read()
    check("planted: no doc tells a PR to tick a look box the found-or-missed check would then refuse",
          "**look**" not in text, "a **look** box is still offered")

    a_open = {"id": "a", "status": "confirmed"}
    a_closed = {"id": "a", "status": "dropped", "reason": "fixed"}
    b_new = {"id": "b", "status": "confirmed"}

    rc, out = run_gap_change([a_open], [a_open, b_new])
    check("pass: a PR that only adds gap rows needs no slice", rc == 0 and "no slice needed" in out, out)

    rc, out = run_gap_change([a_closed], [dict(a_closed, reason="fixed in PR 5"), b_new])
    check("pass: a row closed before the PR stays closed", rc == 0, out)

    rc, out = run_gap_change([a_open], [a_closed])
    check("fault: a PR that closes an open gap row is slice work", rc == 1 and "names no slice" in out, out)

    rc, out = run_gap_change([a_open], [dict(a_closed, reason="fixed: TB-12 (2026-11-06)")])
    check("pass: a row close_done.py closed needs no slice", rc == 0 and "no slice needed" in out, out)

    rc, out = run_gap_change([a_open], [dict(a_closed, reason="fixed by hand, TB-12")])
    check("fault: a row closed with any other reason is slice work", rc == 1 and "names no slice" in out, out)

    rc, out = run_gap_change([a_open, b_new], [b_new])
    check("fault: a PR that removes an open gap row is slice work", rc == 1 and "names no slice" in out, out)

    rc, out = run_gap_change([], [a_open], base_text="not json")
    check("fault: a base list that cannot be read counts as slice work", rc == 1 and "names no slice" in out, out)

    if fails:
        print("FAILED:")
        for f in fails:
            print(" -", f)
        sys.exit(1)
    print("check_pr_slice.py: all checks passed (24 cases)")


if __name__ == "__main__":
    main()
