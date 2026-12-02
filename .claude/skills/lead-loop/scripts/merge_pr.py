#!/usr/bin/env python3
"""N8 and N9 of the nightly run: merge a PR the run opened, when it is safe, and only then.

    python3 merge_pr.py --pr <number> --book <book> [--report <report.json>] [--step N8]

Runs only when nightly.merge is true in product-book.json. Otherwise it says so and exits 0.

It waits until the PR has required checks and every one has ended (no checks yet is a wait, never
a pass), then merges it (squash) only when all
of these hold:
- the report has no failures (a night with a failed step is a draft and stays open);
- the PR is not a draft;
- every required check passed or was skipped;
- the PR has no conflict with the default branch, and GitHub calls it CLEAN.

When main moved and the PR now conflicts, it runs merge_main.py once, the same as N7: built
book files are rebuilt, any other conflict aborts. Then it pushes and waits for the checks again.
It never writes a hand file to settle a conflict.

The merge names the head commit it checked (--match-head-commit), so a commit pushed after the
check is never merged unread. Anything that stops the merge leaves the PR open, adds one failure
to the report with the reason, and exits 1.
"""
import argparse
import json
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
sys.path.insert(0, HERE)

PASS = {"pass", "skipping"}
WAIT = {"pending"}


def gh(*args):
    r = subprocess.run(["gh", *args], capture_output=True, text=True, errors="replace")
    return r.returncode, r.stdout, r.stderr


def read_pr(n, run=gh):
    code, out, err = run("pr", "view", str(n), "--json", "isDraft,mergeable,mergeStateStatus,headRefOid,state,url")
    if code != 0:
        raise RuntimeError(f"gh pr view {n} failed: {err.strip()}")
    return json.loads(out)


def read_checks(n, run=gh):
    # gh exits 8 while checks are pending and 1 when one failed; the JSON is printed either way.
    code, out, err = run("pr", "checks", str(n), "--required", "--json", "name,bucket")
    if not out.strip():
        if "no required checks" in (err + out).lower():
            return []
        raise RuntimeError(f"gh pr checks {n} failed: {err.strip()}")
    return json.loads(out)


def decide(pr, checks, failures):
    """("merge" | "wait" | "conflict" | "leave", why). Pure, so the tests can plant each case."""
    if pr.get("state") == "MERGED":
        return "leave", "already merged"
    if pr.get("state") != "OPEN":
        return "leave", f"the PR is {pr.get('state', 'not open').lower()}"
    if failures:
        steps = ", ".join(sorted({f.get('step', '?') for f in failures}))
        return "leave", f"the run has {len(failures)} failed step(s) ({steps}), so a person reads it first"
    if pr.get("isDraft"):
        return "leave", "the PR is a draft"
    if pr.get("mergeable") == "CONFLICTING":
        return "conflict", "the PR conflicts with the default branch"
    if not checks or any(c.get("bucket") in WAIT for c in checks) or pr.get("mergeable") == "UNKNOWN":
        return "wait", "checks still running, or not started yet"
    bad = [c["name"] for c in checks if c.get("bucket") not in PASS]
    if bad:
        return "leave", "required checks did not pass: " + ", ".join(sorted(bad))
    state = pr.get("mergeStateStatus")
    if state in (None, "UNKNOWN"):
        return "wait", "GitHub has not worked out if the PR can merge yet"
    if state not in ("CLEAN", "HAS_HOOKS"):
        return "leave", f"GitHub says the PR is {state.lower()}, not clean"
    return "merge", "every required check passed"


def report_failures(path):
    if not path or not os.path.exists(path):
        return []
    with open(path, encoding="utf-8") as fh:
        return json.load(fh).get("failures") or []


def fix_conflict(book):
    import merge_main
    repo = os.getcwd()
    got = merge_main.merge(repo, book, merge_main.default_branch(repo))
    if not got["merged"] or "build.py failed" in got["why"]:
        return False, f"{got['why']}: {', '.join(got['conflicts'])}".rstrip(": ")
    p = subprocess.run(["git", "push"], cwd=repo, capture_output=True, text=True, errors="replace")
    if p.returncode != 0:
        return False, f"git push failed: {p.stderr.strip()}"
    return True, got["why"]


def run(n, book, report=None, polls=60, wait=30, run_gh=gh, fix=fix_conflict, sleep=time.sleep, out=print):
    """Returns (merged, why). Never raises for a gh error: it becomes the why."""
    fixed = False
    try:
        for _ in range(polls):
            pr = read_pr(n, run_gh)
            checks = read_checks(n, run_gh) if pr.get("state") == "OPEN" else []
            what, why = decide(pr, checks, report_failures(report))
            if what == "merge":
                code, o, err = run_gh("pr", "merge", str(n), "--squash", "--match-head-commit", pr["headRefOid"])
                if code != 0:
                    return False, f"gh pr merge failed: {(err or o).strip()}"
                return True, f"merged {pr.get('url', n)}: {why}"
            if what == "conflict":
                if fixed:
                    return False, "the PR still conflicts after merging the default branch once"
                fixed = True
                ok, why2 = fix(book)
                out(f"{why}; merging the default branch: {why2}")
                if not ok:
                    return False, f"{why}, and it is not only built files: {why2}. A person settles it"
                sleep(wait)
                continue
            if what == "leave":
                return why == "already merged", why
            sleep(wait)
        return False, f"checks did not end after {polls} polls {wait} seconds apart"
    except (RuntimeError, ValueError, KeyError) as e:
        return False, str(e)


if __name__ == "__main__":
    import settings
    ap = argparse.ArgumentParser()
    ap.add_argument("--pr", required=True)
    ap.add_argument("--book", required=True)
    ap.add_argument("--report")
    ap.add_argument("--step", default="N8")
    a = ap.parse_args()
    if not settings.load().get("nightly.merge"):
        print("not merged: nightly.merge is not true, so a person merges this PR")
        sys.exit(0)
    merged, why = run(a.pr, a.book, a.report)
    print(why if merged else f"failure: not merged: {why}")
    if not merged and a.report:
        import report_json
        report_json.add(a.report, failures=[{"step": a.step, "what": f"PR {a.pr} not merged: {why}"}])
    sys.exit(0 if merged else 1)
