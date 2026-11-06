"""Fail when the old single findings file is back, or when a change uses a finding id twice.

The skills keep findings in one folder, <work>/findings/, one file per book part. A branch made
before that folder existed can add the old single file <work>/findings.md back when it merges.
Then findings have two homes, and new lines in the old file are never read.

An id must name one finding, because close_findings.py and other files find a finding by its id.
Ids that were already used twice before this change only print a count: other files cite them, so
they are never renumbered, and a person sorts them out. --list-old prints each one.

    python3 <plugin>/scripts/check_findings_folder.py [--work <work folder>] [--base <git ref>] [--list-old]

<work> comes from product-book.json (folders.work) when --work is not given, from the repo root.
<base> is what to compare with: the PR's base branch, else origin's default branch.
Exits 1 when <work>/findings.md exists while <work>/findings/ is a folder, or when an id is used
more times than it was at the base. With no base to compare with, every id used twice counts.
The PR check runs it.
"""
import argparse
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import settings  # noqa: E402

BULLET = re.compile(r"^[-*] (?:\*\*[^*\n]+?\*\* )?(F-\d{4}-\d{2}-\d{2}-[a-z0-9]+)(?![\w-])", re.M)


def problem(work):
    """The error line, or None when findings have one home."""
    old = os.path.join(work, "findings.md")
    if os.path.isfile(old) and os.path.isdir(os.path.join(work, "findings")):
        rel = os.path.relpath(old)
        return (f"{rel} is back, but findings live in {os.path.relpath(os.path.join(work, 'findings'))}/. "
                f"Move its new lines into the file for their book part in that folder, then delete {rel}.")
    return None


def _counts(file_texts):
    return Counter(fid for name, text in file_texts if _is_finding_file(name) for fid in BULLET.findall(text))


def _is_finding_file(name):
    return name.endswith(".md") and os.path.basename(name) != "README.md" and "logs" not in name.split("/")


def _files_now(findings):
    for folder, _dirs, names in os.walk(findings):
        for name in names:
            path = os.path.join(folder, name)
            if _is_finding_file(os.path.relpath(path, findings).replace(os.sep, "/")):
                with open(path, encoding="utf-8") as fh:
                    yield os.path.relpath(path, findings).replace(os.sep, "/"), fh.read()


def _git(findings, *args):
    r = subprocess.run(["git", *args], cwd=findings, capture_output=True, text=True, errors="replace")
    return r.stdout.strip() if r.returncode == 0 else None


def _base_commit(findings, base):
    """The commit to compare with, or None when there is none."""
    picks = [base] if base else []
    if not base and os.environ.get("GITHUB_BASE_REF"):
        picks.append("origin/" + os.environ["GITHUB_BASE_REF"])
    if not base:
        picks += ["origin/HEAD", "origin/main"]
    for ref in picks:
        found = _git(findings, "merge-base", "HEAD", ref)
        if found:
            return found
    return None


def _counts_at(findings, commit):
    names = _git(findings, "ls-tree", "-r", "--name-only", commit, ".") or ""
    prefix = _git(findings, "rev-parse", "--show-prefix") or ""
    files = []
    for name in names.splitlines():
        if _is_finding_file(name):
            files.append((name, _git(findings, "show", f"{commit}:{prefix}{name}") or ""))
    return _counts(files)


def repeated_ids(findings, base=None):
    """(new, old, compared): {id: [files]} of ids used more than once. new grew since the base."""
    if not os.path.isdir(findings):
        return {}, {}, False
    where = defaultdict(list)
    for name, text in _files_now(findings):
        for fid in BULLET.findall(text):
            where[fid].append(name)
    used_twice = {fid: sorted(names) for fid, names in where.items() if len(names) > 1}
    if not used_twice:
        return {}, {}, True
    commit = _base_commit(findings, base)
    before = _counts_at(findings, commit) if commit else Counter()
    new = {fid: names for fid, names in used_twice.items() if len(names) > max(1, before[fid])}
    old = {fid: names for fid, names in used_twice.items() if fid not in new}
    return new, old, commit is not None


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--work")
    ap.add_argument("--base")
    ap.add_argument("--list-old", action="store_true")
    a = ap.parse_args(argv)
    work = a.work or str(settings.load().folder("work"))
    bad = problem(work)
    print(bad or "ok: findings have one home")
    new, old, compared = repeated_ids(os.path.join(work, "findings"), a.base)
    for fid, names in sorted(new.items()):
        print(f"{fid} is used {len(names)} times: {', '.join(names)}. An id names one finding. "
              "Give the new finding its own id with add_finding.py. Do not renumber an old one.")
    if new and not compared:
        print("There was no base to compare with, so old ids count too. Name one with --base <git ref>.")
    if old:
        print(f"{len(old)} ids were already used more than once. They do not fail this check. "
              "A person sorts them out; --list-old prints each one.")
    if a.list_old:
        for fid, names in sorted(old.items()):
            print(f"old: {fid}: {', '.join(names)}")
    return 1 if bad or new else 0


if __name__ == "__main__":
    sys.exit(main())
