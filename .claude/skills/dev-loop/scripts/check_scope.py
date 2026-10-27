#!/usr/bin/env python3
"""dev-loop build/review: did the change touch only what the slice said it would.

    python3 <plugin>/skills/dev-loop/scripts/check_scope.py --today <today.md> --changed <file1> <file2> ...
    python3 <plugin>/skills/dev-loop/scripts/check_scope.py --today <today.md> --git-diff <base>..<head> --repo-root <dir>

Reads today.md's "## 3. Code read" table and collects every row marked `read: yes` (the files
check-today actually opened and relied on). The changed-file list (given directly, or from a
`git diff --name-only` between two refs) must be a subset of those paths, after stripping the
alias prefix (`be:` / `fe:`) today.md uses. Anything outside that list is scope creep: FAIL.

This is the scripted half of dev-loop build's "a script diff of changed files against the task's
own file list" check — it never trusts an agent's claim that a diff "only touched what it meant to".
"""
import argparse
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

ROW_RE = re.compile(r"^\|\s*([^|]+?)\s*\|\s*([^|]*)\s*\|\s*([^|]*)\s*\|\s*([^|]*)\s*\|\s*([^|]*)\s*\|$")


def allowed_paths(today_path):
    text = open(today_path).read()
    m = re.search(r"## 3\. Code read\n(.*?)\n\n## 4", text, re.S)
    if not m:
        return set()
    out = set()
    for line in m.group(1).splitlines():
        if not line.startswith("|") or "---" in line:
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if len(cells) < 4 or cells[0] in ("file",):
            continue
        file_cell, read_cell = cells[0], cells[3]
        if read_cell.strip().lower() == "yes":
            # strip the alias prefix (be:, fe:) so it compares to a real repo path
            path = re.sub(r"^[a-z]+:", "", file_cell.strip())
            out.add(path)
    return out


def changed_from_git(diff_range, repo_root):
    out = subprocess.run(
        ["git", "diff", "--name-only", diff_range], cwd=repo_root, capture_output=True, text=True, check=True
    )
    return [l.strip() for l in out.stdout.splitlines() if l.strip()]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--today", required=True)
    ap.add_argument("--changed", nargs="*", default=None)
    ap.add_argument("--git-diff", default=None)
    ap.add_argument("--repo-root", default=".")
    args = ap.parse_args()

    allowed = allowed_paths(args.today)
    if args.changed is not None:
        changed = args.changed
    elif args.git_diff:
        changed = changed_from_git(args.git_diff, args.repo_root)
    else:
        print("give --changed or --git-diff", file=sys.stderr)
        sys.exit(2)

    out_of_scope = [c for c in changed if c not in allowed]
    for c in changed:
        print(("IN SCOPE " if c in allowed else "OUT OF SCOPE ") + c)
    if out_of_scope:
        print(f"\nFAIL: {len(out_of_scope)} file(s) outside today.md's 'read: yes' list:")
        for c in out_of_scope:
            print(" -", c)
        sys.exit(1)
    print(f"\nPASS: all {len(changed)} changed file(s) are in today.md's 'read: yes' list ({len(allowed)} allowed)")


if __name__ == "__main__":
    main()
