#!/usr/bin/env python3
"""Planted tests for prompts.py: a saved prompt that holds skill steps becomes one skills-todo line.

    python3 test_prompts.py

Exit 0 only when every check holds.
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
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")
SCRIPT = os.path.join(HERE, "prompts.py")
COLLECT = os.path.join(HERE, "collect.py")
FAILS = []


def check(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}")
    if not cond:
        FAILS.append(f"{name}\n{detail}")


def run(*args, env=None):
    p = run_script([sys.executable, SCRIPT, *args], capture_output=True, text=True, env=env)
    return p.returncode, (json.loads(p.stdout) if p.stdout.strip() else {}), p.stderr


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)


def todo_rows(work):
    with open(os.path.join(work, "notes", "skills-todo.md"), encoding="utf-8") as fh:
        return [ln for ln in fh if ln.startswith("| todo.")]


def main():
    tmp = tempfile.mkdtemp()
    try:
        prompts, work = os.path.join(tmp, "prompts"), os.path.join(tmp, "work")
        nightly = os.path.join(prompts, "taskboard-nightly", "SKILL.md")  # a scheduled task's own shape
        write(nightly, open(os.path.join(FIXTURES, "prompts", "taskboard-nightly.md")).read())
        shutil.copy(os.path.join(FIXTURES, "prompts", "taskboard-short.md"), prompts)
        before = open(nightly).read()

        code, out, err = run("--prompts", prompts, "--work", work)
        rows = todo_rows(work) if code == 0 else []
        check("2 prompts read, 1 flagged", code == 0 and out["read"] == 2 and out["flagged"] == 1, f"{out} {err}")
        check("the prompt that lists lead-loop's steps becomes one open line, sourced prompt:<name>",
              len(rows) == 1 and "| prompt:taskboard-nightly |" in rows[0] and rows[0].rstrip().endswith("| open |"),
              "".join(rows))
        check("the line names the skill and its steps, and the fix is a flag or stage plus a short prompt",
              rows and "lead-loop's steps N0, N1, N2, N3, N7" in rows[0] and "change these steps" in rows[0]
              and "move the steps into lead-loop as a flag or a stage" in rows[0]
              and "setup plus one command" in rows[0], "".join(rows))
        check("the short prompt (setup plus one command) makes no line",
              not any("taskboard-short" in r for r in rows), "".join(rows))

        run("--prompts", prompts, "--work", work)
        check("a second run adds no second line", len(todo_rows(work)) == 1, "".join(todo_rows(work)))
        check("the saved prompt is never changed", open(nightly).read() == before)

        p = run_script([sys.executable, COLLECT, "--work", work, "--pilots", os.path.join(work, "pilots")],
                           capture_output=True, text=True)
        check("improve-loop's gather reads the prompt's line like any other row",
              "prompt:taskboard-nightly" in p.stdout, p.stdout[-500:] + p.stderr)

        alone = {
            "steps": "Run improve-loop and do step M3 only, then stop.",
            "change": "Run /lead-loop --nightly, but skip the rule about the cap of 20 findings.",
            "words": " ".join(["Review the newest screen and write down what you see there."] * 15),
        }
        for kind, text in alone.items():
            write(os.path.join(tmp, "alone", f"{kind}.md"), text)
            code, out, _ = run("--prompts", os.path.join(tmp, "alone", f"{kind}.md"))
            check(f"one rule alone flags a prompt: {kind}", code == 0 and out["flagged"] == 1, json.dumps(out))
        write(os.path.join(tmp, "alone", "id-no-skill.md"), "Run /lead-loop --nightly. Bus M3 leaves at 9.")
        code, out, _ = run("--prompts", os.path.join(tmp, "alone", "id-no-skill.md"))
        check("a step id of a skill the prompt does not name is not flagged",
              code == 0 and out["flagged"] == 0, json.dumps(out))

        code, out, _ = run("--prompts", os.path.join(tmp, "no-such-folder"))
        check("a path that matches nothing exits 1 and is named, never read as all clean",
              code == 1 and out["missing"] == [os.path.join(tmp, "no-such-folder")], json.dumps(out))

        conf = os.path.join(tmp, "product-book.json")
        write(conf, json.dumps({"app": {"name": "Taskboard"}, "improve": {"prompts": [prompts]}}))
        code, out, _ = run(env={**os.environ, "PRODUCT_BOOK_SETTINGS": conf})
        check("with no --prompts, the paths come from improve.prompts in the app's settings",
              code == 0 and out["read"] == 2 and out["flagged"] == 1, json.dumps(out))
    finally:
        shutil.rmtree(tmp)
    if FAILS:
        print(f"\n{len(FAILS)} FAILED:\n" + "\n".join(FAILS))
        sys.exit(1)
    print("\nall prompts.py tests passed")


if __name__ == "__main__":
    main()
