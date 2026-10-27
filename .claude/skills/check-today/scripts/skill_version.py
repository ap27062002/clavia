#!/usr/bin/env python3
"""Which version of the skills made each slice file.

The second end-to-end run changed the skills in the middle of a slice: S1 to S6 ran on the old
skills and S7 to S10 on the new ones. Nothing in the slice said so. Now every step stamps the
files it makes with one front matter line:

    skill_version: git:<short hash of the last commit that touched skills/> files:<8 hex of the skill files>

`files:` is a hash of every file under skills/ (not fixtures, examples or eval), so a change that
is not committed yet still shows. review-pack shows one row per file and says when two steps ran
on different skills.

    python3 skill_version.py now   [--repo <repo root>]           # print the version line value
    python3 skill_version.py stamp <file> [<file> ...] [--repo ..] # add or update the line in each file
    python3 skill_version.py show  <slice-dir>                     # one row per stamped file; report only

`show` always exits 0. A missing stamp is a note, never a block (older slices have none).
"""
import argparse
import glob
import hashlib
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS_DIR = os.path.dirname(os.path.dirname(HERE))
KEY = "skill_version"
SKIP_DIRS = {"fixtures", "examples", "eval", "__pycache__"}


def repo_root(start=None):
    """The git root above `start` (default: this file). None when not in git."""
    start = start or HERE
    r = subprocess.run(["git", "-C", start, "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else None


def files_hash(skills_dir):
    h = hashlib.sha256()
    for root, dirs, files in os.walk(skills_dir):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith("."))
        for f in sorted(files):
            if f.endswith(".pyc") or f.startswith("."):
                continue
            p = os.path.join(root, f)
            h.update(os.path.relpath(p, skills_dir).encode())
            with open(p, "rb") as fh:
                h.update(fh.read())
    return h.hexdigest()[:8]


def now(repo=None):
    repo = repo or repo_root()
    skills_dir = os.path.join(repo, "skills") if repo else SKILLS_DIR
    git = "none"
    if repo:
        r = subprocess.run(["git", "-C", repo, "log", "-1", "--format=%h", "--", "skills"],
                           capture_output=True, text=True)
        git = r.stdout.strip() or "none"
    return f"git:{git} files:{files_hash(skills_dir)}"


def read_stamp(path):
    """The skill_version value in a file's front matter, or None."""
    try:
        text = open(path, encoding="utf-8").read()
    except (OSError, UnicodeDecodeError):
        return None
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    for ln in m.group(1).splitlines():
        if ln.startswith(KEY + ":"):
            return ln.split(":", 1)[1].strip()
    return None


def stamp(path, value):
    text = open(path, encoding="utf-8").read() if os.path.isfile(path) else ""
    line = f"{KEY}: {value}"
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if m:
        lines = [ln for ln in m.group(1).splitlines() if not ln.startswith(KEY + ":")]
        lines.append(line)
        text = "---\n" + "\n".join(lines) + "\n---\n" + text[m.end():]
    else:
        text = f"---\n{line}\n---\n" + text
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)


def show_rows(slice_dir):
    """[(file, value or None)] for every .md file at the top of the slice folder, in name order."""
    rows = []
    for p in sorted(glob.glob(os.path.join(slice_dir, "*.md"))):
        rows.append((os.path.basename(p), read_stamp(p)))
    return rows


def changed(rows):
    """The distinct stamped values, in first-seen order. More than one means the skills changed mid-slice."""
    seen = []
    for _, v in rows:
        if v and v not in seen:
            seen.append(v)
    return seen


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("now")
    a.add_argument("--repo")
    a = sub.add_parser("stamp")
    a.add_argument("files", nargs="+")
    a.add_argument("--repo")
    a = sub.add_parser("show")
    a.add_argument("slice_dir")
    args = ap.parse_args()
    if args.cmd == "now":
        print(now(args.repo))
    elif args.cmd == "stamp":
        value = now(args.repo)
        for f in args.files:
            stamp(f, value)
            print(f"{f}: {KEY}: {value}")
    else:
        rows = show_rows(args.slice_dir)
        for f, v in rows:
            print(f"{f}\t{v or 'not stamped'}")
        seen = changed(rows)
        if len(seen) > 1:
            print(f"note: the skills changed during this slice: {len(seen)} versions: {', '.join(seen)}")
        else:
            print(f"note: one skill version: {seen[0] if seen else 'none stamped'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
