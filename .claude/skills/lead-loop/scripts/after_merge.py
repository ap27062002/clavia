#!/usr/bin/env python3
"""Stage 0 of the morning run (--mode now): the commands that must run after the night's PR merges.

    python3 after_merge.py

Reads nightly.after_merge from product-book.json: a list of shell commands the night may not
run (for example one that writes to an outside system with a person's sign-in). Runs each one
from the repo root, in order, and prints its output. Each one that exits non-zero is a
failure line. Exits 1 when any failed. With no commands set, it says so and exits 0.

A command may need a sign-in or an opened solution, and a fresh worktree has neither. So when the
backend folder holds the solution's records (.nebula/), this checks first, with the plugin's
scripts/nebula_cli.py, the same check run_tests.py makes. It opens the solution those records name.
When it cannot, each failure line names the one step the person must run. Every command still runs,
because the settings do not say which ones need it.
"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
import nebula_cli  # noqa: E402  (the one lookup and solution check every script uses)
import settings  # noqa: E402


def run(commands, root, out=print, step=None):
    """Runs each command from root. Returns the failure lines; each names step when one is given."""
    failures = []
    for cmd in commands:
        out(f"$ {cmd}")
        r = subprocess.run(cmd, shell=True, cwd=root, capture_output=True, text=True, errors="replace")
        for text in (r.stdout, r.stderr):
            if text.strip():
                out(text.rstrip())
        if r.returncode != 0:
            failures.append(f"failure: after merge, `{cmd}` exited {r.returncode}"
                            + (f". The solution is not ready, so first {step}, then run this again" if step else ""))
    return failures


if __name__ == "__main__":
    s = settings.load()
    cmds = [c for c in (s.get("nightly.after_merge") or []) if isinstance(c, str) and c.strip()]
    if not cmds:
        print("no after-merge commands (nightly.after_merge is not set)")
        sys.exit(0)
    step = nebula_cli.solution_step(s)
    if step:
        print(f"the solution is not ready: {step}")
    bad = run(cmds, str(s.repo_root), step=step)
    for line in bad:
        print(line)
    print(f"{len(cmds)} after-merge commands run, {len(bad)} failed")
    sys.exit(1 if bad else 0)
