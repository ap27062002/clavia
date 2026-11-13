"""`/pm-loop add-feature "<request>"` -- Stage 3 of pm-loop (SKILL.md). The PM describes a
feature in plain words; the request itself is wrapped into write-prd's Way 3 ("updating a
book", `skills/write-prd/SKILL.md`), which writes the book pages, rules, links and ripple rows.
This script writes nothing -- it is only the gate: no ticket is planned with
`sync_atlas.py plan-feature` until the feature's change note passes `check.py` at 0 blocking and has no
row left `unknown` (the book rules "Nothing is built until the book is ready").

    python3 add_feature.py check --book <book> --change-note chg.<date>.<slug>

Exit 0 only when the change note exists, names no `unknown` row, and `check.py` on the book
reports 0 blocking. Anything else refuses, and prints the write-prd steps to run first.
"""
import argparse
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))

WRITE_PRD_STEPS = """Not ready for a ticket yet. Run write-prd's Way 3 first (SKILL.md "updating a book"):
  1. Write the feature request into a change note: {book}/changes/open/{change_note}.md
  2. python3 <plugin>/skills/write-prd/book/scripts/build.py {book}
  3. python3 <plugin>/skills/write-prd/book/scripts/check.py {book}
     (while you are still fixing pages, add `--changed <page path>` for a fast, narrowed look;
      step 3 above, with no flags, is still the one that must be 0 before a ticket is filed)
Every blocking count must be 0, and every row the change note adds must have no `unknown`
status, before `sync_atlas.py plan-feature` may file a ticket for it (the book rules)."""


def find_change_note(book, change_note):
    for sub in ("open", "done"):
        path = os.path.join(book, "changes", sub, f"{change_note}.md")
        if os.path.isfile(path):
            return path
    return None


def cmd_check(args):
    change_path = find_change_note(args.book, args.change_note)
    if change_path is None:
        sys.exit(
            f"refused: no change note {args.change_note} in {args.book}/changes/open or /done.\n"
            + WRITE_PRD_STEPS.format(book=args.book, change_note=args.change_note)
        )

    with open(change_path, encoding="utf-8") as fh:
        text = fh.read()
    if re.search(r"status:\s*unknown", text):
        sys.exit(
            f"refused: {change_path} still has an `unknown` row. Every one-way door must be "
            "decided by a person (on a pm-loop session card) before a ticket is filed."
        )

    if args.skip_check_py:
        print(f"ready (check.py skipped by --skip-check-py): {change_path} names no `unknown` row.")
        return

    check_script = os.path.join(HERE, "..", "..", "write-prd", "book", "scripts", "check.py")
    if not os.path.isfile(check_script):
        sys.exit(f"refused: cannot find {check_script} to run check.py")
    result = subprocess.run(
        [sys.executable, check_script, args.book], capture_output=True, text=True, timeout=600
    )
    combined = result.stdout + result.stderr
    match = re.search(r"blocking[: ]+(\d+)", combined, re.I)
    blocking = int(match.group(1)) if match else None
    if blocking != 0:
        sys.exit(
            f"refused: check.py did not report 0 blocking (saw {blocking}). Last output:\n"
            + combined[-2000:]
        )
    print(f"ready: {args.change_note} passes check.py at 0 blocking. "
          "sync_atlas.py plan-feature may now file its tickets.")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("check")
    c.add_argument("--book", required=True)
    c.add_argument("--change-note", required=True)
    c.add_argument("--skip-check-py", action="store_true",
                    help="test fixtures only -- never pass this on the real book")
    c.set_defaults(func=cmd_check)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
