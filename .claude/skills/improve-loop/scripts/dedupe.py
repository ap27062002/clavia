#!/usr/bin/env python3
"""Stage 3 (dedupe): for one cause, say whether to create a new issue or comment on an old one.

Every issue this skill files carries a hidden fingerprint line in its body,
`<!-- improve-loop:<cause-slug> -->` (common.fingerprint). Before filing, search existing
issues (open AND closed -- a closed issue can still be the right place for new evidence) for
that same fingerprint. Found: comment, never a second issue for the same cause. Not found:
create.

    gh issue list --repo <owner>/<repo> --search "improve-loop" --state all \\
        --json number,title,body,state > existing.json
    python3 dedupe.py --existing existing.json --slug <cause-slug>

Prints one line: "create" or "comment <issue number>".
"""
import argparse
import json
import sys

import common


def decide(existing_issues, slug):
    for issue in existing_issues:
        if common.fingerprint_in(issue.get("body", "")) == slug:
            return "comment", issue["number"]
    return "create", None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--existing", required=True)
    ap.add_argument("--slug", required=True)
    args = ap.parse_args()
    with open(args.existing, encoding="utf-8") as fh:
        existing = json.load(fh)
    action, number = decide(existing, args.slug)
    print(f"{action} {number}" if number else action)
    sys.exit(0)


if __name__ == "__main__":
    main()
