#!/usr/bin/env python3
"""N7 of the nightly run, before push: merge the default branch, so the PR is not stale.

    python3 merge_main.py --book <book> [--branch <default branch>] [--report <report.json>]

Runs git fetch origin <branch> and merges origin/<branch>. The book's built files
(<book>/generated/, <book>/answers/, <book>/00-contents.md) conflict every time main changes the
book. When only built files conflict, it takes main's version, reruns build.py on the book and
commits the merge. When any other file conflicts, it aborts the merge, so the branch is as it
was, and adds a failure naming those files (the PR then opens as a draft, without the merge).
After a clean merge that brought new commits, it reruns build.py too and commits what changed.
--branch defaults to the branch origin/HEAD names, else main. Exits 1 on any failure.
"""
import argparse
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
BUILD = os.path.join(HERE, "..", "..", "write-prd", "book", "scripts", "build.py")


def _git(repo, *args, check=False):
    return subprocess.run(["git", *args], cwd=repo, capture_output=True, text=True, errors="replace", check=check)


def built(path, book):
    book = book.strip("/")
    return path == f"{book}/00-contents.md" or path.startswith((f"{book}/generated/", f"{book}/answers/"))


def default_branch(repo):
    r = _git(repo, "symbolic-ref", "--short", "refs/remotes/origin/HEAD")
    name = r.stdout.strip()
    return name.split("/", 1)[1] if r.returncode == 0 and "/" in name else "main"


def build_book(repo, book):
    r = subprocess.run([sys.executable, BUILD, book], cwd=repo, capture_output=True, text=True, errors="replace")
    return r.returncode == 0, (r.stdout + r.stderr).strip()


def merge(repo, book, branch, build=build_book):
    """{"merged": bool, "conflicts": [...], "why": str}."""
    f = _git(repo, "fetch", "origin", branch)
    if f.returncode != 0:
        return {"merged": False, "conflicts": [], "why": f"git fetch origin {branch} failed: {f.stderr.strip()}"}
    before = _git(repo, "rev-parse", "HEAD").stdout.strip()
    m = _git(repo, "merge", "--no-edit", f"origin/{branch}")
    if m.returncode == 0:
        if _git(repo, "rev-parse", "HEAD").stdout.strip() == before:
            return {"merged": True, "conflicts": [], "why": "already up to date"}
        ok, out = build(repo, book)
        if not ok:
            return {"merged": True, "conflicts": [], "why": f"merged, but build.py failed: {out}"}
        _git(repo, "add", "-A", "--", book)
        if _git(repo, "diff", "--cached", "--quiet").returncode != 0:
            _git(repo, "commit", "-qm", f"Rebuild the book after merging {branch}")
        return {"merged": True, "conflicts": [], "why": "merged"}
    conflicts = sorted(p for p in _git(repo, "diff", "--name-only", "--diff-filter=U").stdout.splitlines() if p)
    if not conflicts:
        _git(repo, "merge", "--abort")
        return {"merged": False, "conflicts": [], "why": f"git merge failed: {(m.stderr or m.stdout).strip()}"}
    hand = [p for p in conflicts if not built(p, book)]
    if hand:
        _git(repo, "merge", "--abort")
        return {"merged": False, "conflicts": hand, "why": "hand files conflict with " + branch}
    for p in conflicts:
        if _git(repo, "checkout", "--theirs", "--", p).returncode != 0:
            _git(repo, "rm", "-q", "--", p)          # main deleted it
    ok, out = build(repo, book)
    if not ok:
        _git(repo, "merge", "--abort")
        return {"merged": False, "conflicts": conflicts, "why": f"build.py failed after taking {branch}'s built files: {out}"}
    _git(repo, "add", "-A", "--", book)
    c = _git(repo, "commit", "--no-edit")
    if c.returncode != 0:
        _git(repo, "merge", "--abort")
        return {"merged": False, "conflicts": conflicts, "why": f"git commit failed: {(c.stderr or c.stdout).strip()}"}
    return {"merged": True, "conflicts": conflicts, "why": f"took {branch}'s built files and rebuilt the book"}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--branch")
    ap.add_argument("--report")
    a = ap.parse_args()
    repo = os.getcwd()
    branch = a.branch or default_branch(repo)
    got = merge(repo, a.book, branch)
    failed = not got["merged"] or "build.py failed" in got["why"]
    if got["conflicts"] and not got["merged"]:
        what = f"{branch} was not merged: {got['why']}: {', '.join(got['conflicts'])}. Merge it by hand before this PR merges."
    else:
        what = got["why"]
    print(("failure: " if failed else "") + what)
    if failed and a.report:
        sys.path.insert(0, HERE)
        import report_json
        try:
            report_json.add(a.report, failures=[{"step": "N7", "what": what}])
        except (OSError, ValueError) as e:
            print(f"refused: cannot write the report {a.report}: {e}")
    sys.exit(1 if failed else 0)
