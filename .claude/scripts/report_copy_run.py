"""After the copy Action runs, keep one GitHub issue open while any app repo failed to get the copy.

The copy Action runs one job per app repo. A failed job only shows as a red mark on a page nobody
opens, so an app repo can miss new skills for days. This script reads the run's jobs and:

    some job failed, no open issue    opens an issue labelled `copy-failed`
    some job failed, issue is open    comments on it with this run's failures
    no job failed, issue is open      comments that the copy works again, and closes it
    no job failed, no open issue      does nothing

Each failure names the app repo, the step that failed, and the error GitHub showed.

    python3 scripts/report_copy_run.py                 in the Action (needs GH_TOKEN, GITHUB_REPOSITORY,
                                                       GITHUB_RUN_ID, GITHUB_SERVER_URL, GITHUB_SHA)
    python3 scripts/report_copy_run.py --dry-run <jobs.json> [<open issue number>]
                                                       print what it would do; no GitHub calls
"""
import json
import os
import re
import subprocess
import sys
import time

LABEL = "copy-failed"
JOB_PREFIX = "copy"  # the matrix job is named "copy (<owner>/<repo>)"

HINTS = {
    "Not Found": "The token cannot see this repo. It must list the repo and have Contents, "
                 "Pull requests and Workflows set to read and write.",
    "Bad credentials": "The token has expired or was deleted. Make a new one and save it as the secret.",
    "`workflow` scope": "The token cannot change workflow files in this repo. Set its Workflows "
                        "permission to read and write (a classic token needs the workflow scope).",
}

# Lines in a job log that say why git failed. The step's own error is often only
# "git failed with exit code 1", so the real reason must be read from the log.
LOG_REASON = re.compile(r"\[remote rejected\]|\bfatal: |^error: ")


def reasons_in_log(log, most=3):
    found = []
    for line in log.splitlines():
        line = re.sub(r"^\S+Z ", "", line.split("\t")[-1]).strip()
        # the PR step first fetches its branch, which is gone after each merge: not a reason
        if "couldn't find remote ref" in line:
            continue
        if LOG_REASON.search(line) and line not in found:
            found.append(line)
    return found[:most]


def repo_of(job_name):
    m = re.search(r"\((.+)\)\s*$", job_name)
    return m.group(1) if m else job_name


def failures(jobs):
    """jobs: the run's jobs, each with name, conclusion, html_url, steps and errors (a list of
    failure messages). Returns one row per failed copy job."""
    rows = []
    for job in jobs:
        if not job["name"].startswith(JOB_PREFIX) or job.get("conclusion") != "failure":
            continue
        steps = [s["name"] for s in job.get("steps", []) if s.get("conclusion") == "failure"]
        rows.append({
            "repo": repo_of(job["name"]),
            "step": steps[0] if steps else "unknown step",
            "error": "; ".join(job.get("errors") or []) or "no error message",
            "url": job.get("html_url", ""),
        })
    return rows


def failure_text(rows, run_url, sha):
    lines = [f"The copy run {run_url} (commit {sha[:9]}) did not reach {len(rows)} app repo(s). "
             "They still have the old skills.", ""]
    for r in rows:
        lines.append(f"- **{r['repo']}**: step \"{r['step']}\" failed: `{r['error']}` ([log]({r['url']}))")
        for word, hint in HINTS.items():
            if word in r["error"]:
                lines.append(f"  - {hint}")
    lines += ["", "Fix the cause, then run the Action again (Actions, \"Copy skills to app repos\", "
              "Run workflow). This issue closes on the next run where every app repo gets the copy."]
    return "\n".join(lines)


def plan(rows, open_issue, run_url, sha):
    """Returns (action, text). action is open, comment, close or none."""
    if rows:
        return ("comment" if open_issue else "open"), failure_text(rows, run_url, sha)
    if open_issue:
        return "close", f"The copy run {run_url} (commit {sha[:9]}) reached every app repo. Closing."
    return "none", ""


def gh(*args):
    return subprocess.run(["gh", *args], check=True, capture_output=True, text=True).stdout


def read_log(repo, job_id, tries=4, wait=15):
    """A job's log can be missing for a few seconds after the job ends, so try again.
    Returns "" when it never comes, and prints why, so the step's own error is still shown."""
    for n in range(tries):
        try:
            # A job log has colour codes. A newer gh refuses to print them unless asked;
            # an older gh does not know the flag, so try without it next.
            try:
                return gh("api", "--allow-escape-sequences", f"repos/{repo}/actions/jobs/{job_id}/logs")
            except subprocess.CalledProcessError as e:
                if "unknown flag" not in (e.stderr or ""):
                    raise
                return gh("api", f"repos/{repo}/actions/jobs/{job_id}/logs")
        except subprocess.CalledProcessError as e:
            why = (e.stderr or "").strip()
            if n < tries - 1:
                time.sleep(wait)
    print(f"could not read the log of job {job_id}: {why}", file=sys.stderr)
    return ""


def read_jobs(repo, run_id):
    jobs = json.loads(gh("api", f"repos/{repo}/actions/runs/{run_id}/jobs?per_page=100"))["jobs"]
    for job in jobs:
        job["errors"] = []
        if job.get("conclusion") == "failure":
            notes = json.loads(gh("api", f"repos/{repo}/check-runs/{job['id']}/annotations"))
            job["errors"] = [n["message"] for n in notes if n.get("annotation_level") == "failure"]
            job["errors"] += reasons_in_log(read_log(repo, job["id"]))
    return jobs


def main(argv):
    if argv[:1] == ["--dry-run"]:
        jobs = json.load(open(argv[1]))
        open_issue = int(argv[2]) if len(argv) > 2 else None
        action, text = plan(failures(jobs), open_issue, "<run url>", "0" * 40)
        print(action)
        print(text)
        return 0

    repo, run_id, sha = os.environ["GITHUB_REPOSITORY"], os.environ["GITHUB_RUN_ID"], os.environ["GITHUB_SHA"]
    run_url = f"{os.environ['GITHUB_SERVER_URL']}/{repo}/actions/runs/{run_id}"
    found = json.loads(gh("issue", "list", "--repo", repo, "--label", LABEL, "--state", "open",
                          "--json", "number", "--limit", "1"))
    open_issue = found[0]["number"] if found else None
    action, text = plan(failures(read_jobs(repo, run_id)), open_issue, run_url, sha)

    if action == "open":
        gh("label", "create", LABEL, "--repo", repo, "--force", "--color", "B60205",
           "--description", "The copy Action did not reach an app repo")
        gh("issue", "create", "--repo", repo, "--label", LABEL,
           "--title", "Skills copy to app repos failed", "--body", text)
    elif action == "comment":
        gh("issue", "comment", str(open_issue), "--repo", repo, "--body", text)
    elif action == "close":
        gh("issue", "close", str(open_issue), "--repo", repo, "--comment", text)
    print(action, open_issue or "")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
