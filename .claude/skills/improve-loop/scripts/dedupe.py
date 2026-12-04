#!/usr/bin/env python3
"""Stage 3 (dedupe): for one cause, say whether to create a new issue or comment on an old one.

Every issue this skill files carries a hidden fingerprint line in its body,
`<!-- improve-loop:<cause-slug> -->` (common.fingerprint). Before filing, search existing
issues (open AND closed -- a closed issue can still be the right place for new evidence) for
that same fingerprint. Found: comment, never a second issue for the same cause. Not found:
create.

    gh issue list --repo <owner>/<repo> --search "improve-loop" --state all \\
        --json number,title,body,state,comments > existing.json
    python3 dedupe.py --existing existing.json --slug <cause-slug> [--ids pr.12,pr.14]

Prints one line: "create", or "comment <issue number>". With --ids (the evidence ids this run
would add), an id already written in the found issue's body or comments is left out, so a
second run over the same night adds nothing: it prints "comment <n> <ids still new>", or
"nothing <n>" when every id is already there.
"""
import argparse
import json
import re
import sys

import common


def _listed(issue, ids):
    """The ids, from `ids`, already written in the issue's body or any of its comments."""
    texts = [issue.get("body") or ""] + [c.get("body") or "" for c in issue.get("comments") or []]
    text = "\n".join(texts)
    return {i for i in ids if re.search(r"(?<![\w.])%s(?![\w])" % re.escape(i), text)}


def decide(existing_issues, slug, ids=None):
    """("create", None, ids) | ("comment", n, new ids) | ("nothing", n, []).

    The evidence ids decide first. An agent writes the slug fresh each run, so two runs name
    one cause two ways: 675 issues filed by 2026-12-01 carried 675 different slugs, and the
    slug match found 0 repeats. A todo or pr id is the same id every run, so an issue that
    already lists one of this cause's ids is this cause's issue, whatever its slug says.
    The slug match stays as the second test, for a cause with no ids.
    """
    ids = list(ids or [])
    found = None
    for issue in existing_issues:
        if ids and _listed(issue, ids):
            found = issue
            break
    if found is None:
        for issue in existing_issues:
            if common.fingerprint_in(issue.get("body", "")) == slug:
                found = issue
                break
    if found is None:
        return "create", None, ids
    new = [i for i in ids if i not in _listed(found, ids)]
    if ids and not new:
        return "nothing", found["number"], []
    return "comment", found["number"], new


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--existing", required=True)
    ap.add_argument("--slug", required=True)
    ap.add_argument("--ids", default="", help="comma-separated evidence ids this run would add")
    args = ap.parse_args()
    with open(args.existing, encoding="utf-8") as fh:
        existing = json.load(fh)
    ids = [i.strip() for i in args.ids.split(",") if i.strip()]
    action, number, new = decide(existing, args.slug, ids)
    if action == "create":
        print("create")
    elif action == "nothing":
        print(f"nothing {number}")
    else:
        print(" ".join([f"comment {number}"] + ([",".join(new)] if new else [])))
    sys.exit(0)


if __name__ == "__main__":
    main()
