#!/usr/bin/env python3
"""N5.3 of the nightly run: lists (or removes) committed slice files other than evidence.md.

    python3 slice_scratch.py --work <work> [--remove] [--report <work>/nightly/<date>/report.json]

A slice folder is scratch space; only <work>/slices/<slice>/evidence.md is committed.
--remove runs git rm on the others. The files stay in git history.

A scratch file that another file still cites (by its path from the work folder, for example
slices/<slice>/today.md) is kept, so the citation does not break. That is expected, not a
failure: --report adds it to counts.slice_files_kept and to the kept list, with the files
that cite it. A file cited only by other files being removed is removed too.
"""
import argparse
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def scratch(work, repo):
    rel = os.path.relpath(os.path.realpath(os.path.join(work, "slices")), os.path.realpath(repo))
    out = subprocess.run(["git", "ls-files", "--", rel], cwd=repo, capture_output=True, text=True, check=True).stdout
    return sorted(p for p in out.splitlines() if os.path.basename(p) != "evidence.md")


def _citers(repo, work, path):
    """Tracked files, other than the file itself, that name it by its path from the work folder."""
    rel_work = os.path.relpath(os.path.realpath(work), os.path.realpath(repo))
    key = os.path.relpath(path, rel_work) if rel_work != "." else path
    out = subprocess.run(["git", "grep", "-l", "-I", "-F", "-e", key, "--"], cwd=repo,
                         capture_output=True, text=True, errors="replace").stdout
    return set(f for f in out.splitlines() if f != path)


def split(work, repo):
    """(remove, kept). kept is {path: the files that cite it}. A file is kept when a file
    outside the scratch list, or a kept file, cites it; this repeats until nothing changes."""
    files = scratch(work, repo)
    cites = {p: _citers(repo, work, p) for p in files}
    kept = set()
    while True:
        more = set(p for p in files if p not in kept and any(c not in files or c in kept for c in cites[p]))
        if not more:
            break
        kept |= more
    remove = [p for p in files if p not in kept]
    return remove, {p: sorted(c for c in cites[p] if c not in files or c in kept) for p in sorted(kept)}


def _report(path, **kw):
    sys.path.insert(0, HERE)
    import report_json
    try:
        report_json.add(path, **kw)
    except (OSError, ValueError) as e:
        print(f"refused: cannot write the report {path}: {e}")
        raise SystemExit(1)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", required=True)
    ap.add_argument("--remove", action="store_true")
    ap.add_argument("--report")
    a = ap.parse_args()
    try:
        remove, kept = split(os.path.abspath(a.work), os.getcwd())
    except subprocess.CalledProcessError:
        print("refused: this is not a git repository, or the work folder is outside it")
        raise SystemExit(1)
    print("\n".join(remove) or "no slice scratch files")
    for p, by in kept.items():
        print(f"kept {p}: cited by {', '.join(by)}")
    if a.remove and a.report and kept:
        _report(a.report, counts={"slice_files_kept": len(kept)},
                kept=[{"step": "N5.3", "file": p, "why": "another file still cites it", "cited_by": by} for p, by in kept.items()])
    if a.remove and remove:
        r = subprocess.run(["git", "rm", "-q", "--", *remove], capture_output=True, text=True)
        if r.returncode != 0:
            why = "git rm failed: " + (r.stderr.strip() or "unknown error")
            print("refused: " + why)
            if a.report:
                _report(a.report, failures=[{"step": "N5.3", "what": why}])
            raise SystemExit(1)
        print(f"{len(remove)} removed")
