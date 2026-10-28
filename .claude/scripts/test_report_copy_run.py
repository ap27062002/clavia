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
