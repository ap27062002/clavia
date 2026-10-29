"""Fail when the old single findings file is back beside the findings folder.

The skills keep findings in one folder, <work>/findings/, one file per book part. A branch made
before that folder existed can add the old single file <work>/findings.md back when it merges.
Then findings have two homes, and new lines in the old file are never read.

    python3 <plugin>/scripts/check_findings_folder.py [--work <work folder>]

<work> comes from product-book.json (folders.work) when --work is not given, from the repo root.
Exits 1 when <work>/findings.md exists while <work>/findings/ is a folder. The PR check runs it.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import settings  # noqa: E402


def problem(work):
    """The error line, or None when findings have one home."""
    old = os.path.join(work, "findings.md")
    if os.path.isfile(old) and os.path.isdir(os.path.join(work, "findings")):
        rel = os.path.relpath(old)
        return (f"{rel} is back, but findings live in {os.path.relpath(os.path.join(work, 'findings'))}/. "
                f"Move its new lines into the file for their book part in that folder, then delete {rel}.")
    return None


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--work")
    a = ap.parse_args(argv)
    work = a.work or str(settings.load().folder("work"))
    bad = problem(work)
    print(bad or "ok: findings have one home")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
