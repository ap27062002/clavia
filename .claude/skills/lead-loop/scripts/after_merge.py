#!/usr/bin/env python3
"""Stage 0 of the morning run (--mode now): the commands that must run after the night's PR merges.

    python3 after_merge.py

Reads nightly.after_merge from product-book.json: a list of shell commands the night may not
run (for example one that writes to an outside system with a person's sign-in). Runs each one
from the repo root, in order, and prints its output. Each one that exits non-zero is a
failure line. Exits 1 when any failed. With no commands set, it says so and exits 0.
"""
import importlib.util
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _settings():
    spec = importlib.util.spec_from_file_location("pb_settings", os.path.join(HERE, "..", "..", "..", "scripts", "settings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def run(commands, root, out=print):
    """Runs each command from root. Returns the failure lines."""
    failures = []
    for cmd in commands:
        out(f"$ {cmd}")
        r = subprocess.run(cmd, shell=True, cwd=root, capture_output=True, text=True, errors="replace")
        for text in (r.stdout, r.stderr):
            if text.strip():
                out(text.rstrip())
        if r.returncode != 0:
            failures.append(f"failure: after merge, `{cmd}` exited {r.returncode}")
    return failures


if __name__ == "__main__":
    s = _settings()
    cmds = [c for c in (s.get("nightly.after_merge") or []) if isinstance(c, str) and c.strip()]
    if not cmds:
        print("no after-merge commands (nightly.after_merge is not set)")
        sys.exit(0)
    bad = run(cmds, str(s.repo_root))
    for line in bad:
        print(line)
    print(f"{len(cmds)} after-merge commands run, {len(bad)} failed")
    sys.exit(1 if bad else 0)
