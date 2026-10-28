#!/usr/bin/env python3
"""N5.3 of the nightly run: lists (or removes) committed slice files other than evidence.md.

    python3 slice_scratch.py --work <work> [--remove]

A slice folder is scratch space; only <work>/slices/<slice>/evidence.md is committed.
--remove runs git rm on the others. The files stay in git history.
"""
import argparse
import os
import subprocess


def scratch(work, repo):
    rel = os.path.relpath(os.path.realpath(os.path.join(work, "slices")), os.path.realpath(repo))
    out = subprocess.run(["git", "ls-files", "--", rel], cwd=repo, capture_output=True, text=True, check=True).stdout
    return sorted(p for p in out.splitlines() if os.path.basename(p) != "evidence.md")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", required=True)
    ap.add_argument("--remove", action="store_true")
    a = ap.parse_args()
    try:
        files = scratch(os.path.abspath(a.work), os.getcwd())
    except subprocess.CalledProcessError:
        print("refused: this is not a git repository, or the work folder is outside it")
        raise SystemExit(1)
    print("\n".join(files) or "no slice scratch files")
    if a.remove and files:
        r = subprocess.run(["git", "rm", "-q", "--", *files], capture_output=True, text=True)
        if r.returncode != 0:
            print("refused: git rm failed: " + (r.stderr.strip() or "unknown error"))
            raise SystemExit(1)
        print(f"{len(files)} removed")
