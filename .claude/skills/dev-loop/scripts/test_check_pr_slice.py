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
SCRIPT = os.path.join(HERE, "check_pr_slice.py")
SETTINGS = os.path.join(HERE, "..", "fixtures", "taskboard.product-book.json")
SHORT_FILES = ("today.md", "chg.md", "size.json")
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
            with open(os.path.join(folder, f), "w") as fh:
                fh.write(json.dumps({"decision": decision}) if f == "size.json" else "x")
        open(os.path.join(d, "body.md"), "w").write(text)
        open(os.path.join(d, "files.txt"), "w").write("\n".join(files))
        env = {k: v for k, v in os.environ.items() if k != "PRODUCT_BOOK_SETTINGS"}
        p = subprocess.run([sys.executable, SCRIPT, "--body-file", "body.md", "--files-file", "files.txt",
                            "--author", author], cwd=d, env=env, capture_output=True, text=True)
        return p.returncode, p.stdout


def main():
    fails = []

    def check(name, cond, out=""):
        if not cond:
            fails.append(f"{name}\n{out}")

    code = ["backend/entities/WORKFLOW_DEFINITION/" + "a" * 24 + "_4.json"]

    rc, out = run(body(), code, SHORT_FILES)
    check("pass: short tick, size.json short, short files committed", rc == 0, out)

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

    if fails:
        print("FAILED:")
        for f in fails:
            print(" -", f)
        sys.exit(1)
    print("check_pr_slice.py: all checks passed (13 cases)")


if __name__ == "__main__":
    main()
