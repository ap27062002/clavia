"""UnifyApps Headless's command line, found and checked the same way by every script.

    import nebula_cli
    folder = nebula_cli.scripts_folder(settings)      # the folder with nebula.mjs and tool-calls.mjs
    step = nebula_cli.solution_step(settings)        # None, or the one step a person must run

    python3 <plugin>/scripts/nebula_cli.py           # the same check, for an agent: prints ready, or
                                                     # the one step, and exits 1

Every script that runs `nebula.mjs` or `tool-calls.mjs` finds the folder here: $NEBULA_SCRIPTS,
else the `nebula.scripts` setting, else the newest version installed under
~/.unifyapps-solutions/plugin/. A script with its own lookup missed a moved install that a sibling
script found.

A script calls solution_step before its first call to the tenant. A fresh worktree has no
solution open, and a sign-in or privacy check may have run out. The check opens the solution the
backend folder's records name (<backend>/.nebula/sync.json). When it cannot, it gives the one step
the person must run, so the run stops at once with one line, not after hundreds of failed calls.
"""
import json
import os
import re
import subprocess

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


def scripts_folder(s):
    """The folder with nebula.mjs: $NEBULA_SCRIPTS, the nebula.scripts setting, else the newest installed. None when none."""
    folder = os.environ.get("NEBULA_SCRIPTS") or s.get("nebula.scripts")
    if folder:
        return os.path.expanduser(folder)
    home = os.path.expanduser(PLUGIN_HOME)
    versions = [v for v in os.listdir(home) if re.match(r"\d+\.\d+\.\d+", v)] if os.path.isdir(home) else []
    if not versions:
        return None
    newest = max(versions, key=lambda v: [int(n) for n in re.findall(r"\d+", v)[:3]])
    return os.path.join(home, newest, "scripts")


def cli_path(s):
    """nebula.mjs in scripts_folder, or None when no folder is found."""
    folder = scripts_folder(s)
    return os.path.join(folder, "nebula.mjs") if folder else None


def ask(cli, args, folder):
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
    cli = cli_path(s)
    if cli is None or not os.path.isfile(cli):
        return setup
    wrong = ask(cli, ["solution", "context"], backend)
    if wrong and wrong[0] in NOT_OPEN:
        if not (sync.get("tenant") and sync.get("solutionId")):
            return setup
        wrong = ask(cli, ["solution", "open", "--tenant", sync["tenant"], "--id", sync["solutionId"]], backend)
        if wrong is None:
            wrong = ask(cli, ["solution", "context"], backend)
        if wrong is None:
            out(f"opened solution {sync['solutionId']} for this folder. Opening also starts a background sync, "
                f"so {os.path.relpath(backend, s.repo_root)}/ may show changed files. Do not commit them with this run.")
    if wrong is None:
        return None
    code, message = wrong
    return STEPS.get(code) or (setup if code in NOT_OPEN else f"{setup} ({code or 'error'}: {message})")


if __name__ == "__main__":
    import sys

    import settings

    found = solution_step(settings.load())
    print(f"not ready: {found}" if found else "ready")
    sys.exit(1 if found else 0)
