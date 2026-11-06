#!/usr/bin/env python3
"""Stage 0 of the morning run (--mode now): the commands that must run after the night's PR merges.

    python3 after_merge.py

Reads nightly.after_merge from product-book.json: a list of shell commands the night may not
run (for example one that writes to an outside system with a person's sign-in). Runs each one
from the repo root, in order, and prints its output. Each one that exits non-zero is a
failure line. Exits 1 when any failed. With no commands set, it says so and exits 0.

A command may need a sign-in or an opened solution, and a fresh worktree has neither. So when the
backend folder holds the solution's records (.nebula/), this checks first, the way dev-loop does.
It opens the solution those records name. When it cannot, each failure line names the one step
the person must run. Every command still runs, because the settings do not say which ones need it.
"""
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
PLUGIN_HOME = os.path.join("~", ".unifyapps-solutions", "plugin")
NOT_OPEN = {"NOT_STARTED", "NO_SOLUTION", "no-solution-here"}
# The one step for each refusal, from the backend folder's own guide ("Errors you may see").
STEPS = {
    "UPDATE_REQUIRED": "run /ua:update, then restart Claude",
    "RESTART_NEEDED": "restart Claude",
    "PRIVACY_CHECK_REQUIRED": "run /ua:privacy-check",
    "AUTH_EXPIRED": "run /ua:setup to sign in again",
    "PLATFORM_UNREACHABLE": "the tenant cannot be reached, so try again later",
    "PRODUCTION_BLOCKED": "this folder points at a production tenant, which is refused, so ask the solution's owner",
}


def _settings():
    spec = importlib.util.spec_from_file_location("pb_settings", os.path.join(HERE, "..", "..", "..", "scripts", "settings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def _cli_path(s):
    """nebula.mjs from $NEBULA_SCRIPTS or the nebula.scripts setting, else the newest installed one."""
    folder = os.environ.get("NEBULA_SCRIPTS") or s.get("nebula.scripts")
    if not folder:
        home = os.path.expanduser(PLUGIN_HOME)
        versions = [v for v in os.listdir(home) if re.match(r"\d+\.\d+\.\d+", v)] if os.path.isdir(home) else []
        if not versions:
            return None
        newest = max(versions, key=lambda v: [int(n) for n in re.findall(r"\d+", v)[:3]])
        folder = os.path.join(home, newest, "scripts")
    return os.path.join(os.path.expanduser(folder), "nebula.mjs")


def _ask(cli, args, folder):
    """Runs one CLI command in folder. Returns None when it worked, else (error code, message)."""
    try:
        r = subprocess.run(["node", cli, *args, "--json"], cwd=folder, capture_output=True, text=True,
                           errors="replace", timeout=120)
    except (OSError, subprocess.TimeoutExpired) as e:
        return "", str(e)
    try:
        got = json.loads(r.stdout)
    except ValueError:
        got = {}
    error = got.get("error") if isinstance(got, dict) else None
    if isinstance(error, dict):
        return str(error.get("code") or ""), str(error.get("message") or "")
    return ("", r.stderr.strip() or f"exited {r.returncode}") if r.returncode else None


def solution_step(s, out=print):
    """Opens the solution the backend's records name, if needed. Returns the step the person
    must run when it is still not ready, or None. An app with no such records needs no check."""
    backend = s.folder("backend")
    if backend is None or not os.path.isdir(os.path.join(backend, ".nebula")):
        return None
    setup = f"run /ua:setup in {os.path.relpath(backend, s.repo_root)}"
    try:
        with open(os.path.join(backend, ".nebula", "sync.json"), encoding="utf-8") as fh:
            sync = json.load(fh)
    except (OSError, ValueError):
        sync = {}
    cli = _cli_path(s)
    if cli is None or not os.path.isfile(cli):
        return setup
    wrong = _ask(cli, ["solution", "context"], backend)
    if wrong and wrong[0] in NOT_OPEN:
        if not (sync.get("tenant") and sync.get("solutionId")):
            return setup
        wrong = _ask(cli, ["solution", "open", "--tenant", sync["tenant"], "--id", sync["solutionId"]], backend)
        if wrong is None:
            wrong = _ask(cli, ["solution", "context"], backend)
        if wrong is None:
            out(f"opened solution {sync['solutionId']} for this folder. Opening also starts a background sync, "
                f"so {os.path.relpath(backend, s.repo_root)}/ may show changed files. Do not commit them with this run.")
    if wrong is None:
        return None
    code, message = wrong
    return STEPS.get(code) or (setup if code in NOT_OPEN else f"{setup} ({code or 'error'}: {message})")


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
    s = _settings()
    cmds = [c for c in (s.get("nightly.after_merge") or []) if isinstance(c, str) and c.strip()]
    if not cmds:
        print("no after-merge commands (nightly.after_merge is not set)")
        sys.exit(0)
    step = solution_step(s)
    if step:
        print(f"the solution is not ready: {step}")
    bad = run(cmds, str(s.repo_root), step=step)
    for line in bad:
        print(line)
    print(f"{len(cmds)} after-merge commands run, {len(bad)} failed")
    sys.exit(1 if bad else 0)
