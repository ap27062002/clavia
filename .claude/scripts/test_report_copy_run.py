"""Tests for report_copy_run.py: a failed copy job opens or comments on the copy-failed issue,
names the repo, the step and the error, and a run where every job passed closes it."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import report_copy_run as r  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


def job(repo, conclusion, failed_step=None, errors=()):
    steps = [{"name": "Check out the plugin", "conclusion": "success"}]
    if failed_step:
        steps.append({"name": failed_step, "conclusion": "failure"})
    return {"name": f"copy ({repo})", "conclusion": conclusion, "html_url": f"https://x/{repo}",
            "steps": steps, "errors": list(errors)}


NOT_FOUND = "Not Found - https://docs.github.com/rest/repos/repos#get-a-repository"
one_failed = [job("acme/taskboard", "failure", "Check out the app repo", [NOT_FOUND]),
              job("acme/notes", "success"),
              {"name": "report", "conclusion": "failure", "steps": []}]
all_passed = [job("acme/taskboard", "success"), job("acme/notes", "success")]

rows = r.failures(one_failed)
check("only failed copy jobs count, not other jobs", [x["repo"] for x in rows] == ["acme/taskboard"])
check("the row names the failed step", rows[0]["step"] == "Check out the app repo")
check("the row keeps the error GitHub showed", rows[0]["error"] == NOT_FOUND)

action, text = r.plan(rows, None, "RUN", "a" * 40)
check("PLANTED FAULT caught: a failed copy with no open issue opens one", action == "open")
check("the issue text names the repo and the error", "acme/taskboard" in text and NOT_FOUND in text)
check("a Not Found error gets the token hint", "cannot see this repo" in text)
check("the passing repo is not named", "acme/notes" not in text)

action, _ = r.plan(rows, 7, "RUN", "a" * 40)
check("a failed copy with an open issue comments on it", action == "comment")

action, _ = r.plan(r.failures(all_passed), 7, "RUN", "a" * 40)
check("a run where every repo passed closes the open issue", action == "close")
action, _ = r.plan(r.failures(all_passed), None, "RUN", "a" * 40)
check("a passing run with no open issue does nothing", action == "none")

LOG = """2026-10-28T19:34:20.00Z fatal: couldn't find remote ref x
2026-10-28T19:34:22.54Z [command]/usr/bin/git push --force-with-lease origin x
2026-10-28T19:34:24.06Z  ! [remote rejected] x -> x (refusing to allow a Personal Access Token to create or update workflow `.github/workflows/check.yml` without `workflow` scope)
2026-10-28T19:34:24.06Z error: failed to push some refs to 'https://github.com/acme/notes'
2026-10-28T19:34:24.06Z ##[error]The process '/usr/bin/git' failed with exit code 1
"""
reasons = r.reasons_in_log(LOG)
check("PLANTED FAULT caught: the log's real reason is found when the step only says exit code 1",
      len(reasons) == 2 and reasons[0].startswith("! [remote rejected]"))
_, text = r.plan(r.failures([job("acme/notes", "failure", "Open or update the PR",
                                 ["The process '/usr/bin/git' failed with exit code 1"] + reasons)]),
                 None, "RUN", "a" * 40)
check("a refused workflow file gets the Workflows hint", "Workflows permission" in text)

calls = []
def fake_gh(*args):
    calls.append(args)
    if len(calls) < 3:
        raise subprocess.CalledProcessError(1, "gh", stderr="HTTP 404: Not Found")
    return LOG
real_gh, r.gh = r.gh, fake_gh
got = r.read_log("acme/app", 1, tries=4, wait=0)
check("PLANTED FAULT caught: a log that is not ready on the first read is read again",
      len(calls) == 3 and "remote rejected" in got)
calls.clear()
r.gh = lambda *a: (_ for _ in ()).throw(subprocess.CalledProcessError(1, "gh", stderr="HTTP 404"))
check("a log that never comes gives no reason, not a crash", r.read_log("acme/app", 1, tries=2, wait=0) == "")

# a newer gh refuses a log with colour codes unless asked; an older gh does not know the flag
seen = []
def new_gh(*args):
    seen.append(args)
    if "--allow-escape-sequences" not in args:
        raise subprocess.CalledProcessError(1, "gh", stderr="the response contains terminal escape sequences")
    return LOG
r.gh = new_gh
check("PLANTED FAULT caught: a log with colour codes is read on a gh that refuses them by default",
      "remote rejected" in r.read_log("acme/app", 1, tries=1, wait=0))
def old_gh(*args):
    if "--allow-escape-sequences" in args:
        raise subprocess.CalledProcessError(1, "gh", stderr="unknown flag: --allow-escape-sequences")
    return LOG
r.gh = old_gh
check("a gh that does not know the flag still reads the log", "remote rejected" in r.read_log("acme/app", 1, tries=1, wait=0))
r.gh = real_gh

check("a cancelled job is not a copy failure",
      r.failures([job("acme/notes", "cancelled")]) == [])

# the dry run reads a jobs file and makes no GitHub calls
with tempfile.TemporaryDirectory() as tmp:
    f = Path(tmp, "jobs.json")
    f.write_text(json.dumps(one_failed))
    out = subprocess.run([sys.executable, str(HERE / "report_copy_run.py"), "--dry-run", str(f)],
                         capture_output=True, text=True, env=dict(os.environ, PATH=""))
    check("the dry run prints open for a failed copy", out.returncode == 0 and out.stdout.startswith("open"))

# the workflow runs the report after the copy jobs, even when they fail
wf = (HERE.parent / ".github/workflows/copy-to-apps.yml").read_text()
check("the workflow has a report job that runs after a failed copy",
      "needs: copy" in wf and "!cancelled()" in wf and "report_copy_run.py" in wf)
check("the report job may write issues", "issues: write" in wf)
check("PLANTED FAULT caught: the report job can check out this repo (a permissions list drops contents)",
      "contents: read" in wf.split("report:")[1])

print("\nall report_copy_run tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
