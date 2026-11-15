"""Stage 0 of pm-loop (SKILL.md), before any subcommand that reads a ticket (`/pm-loop`'s own
intake, and `answer.py record` in the carry-in run): turns one Atlas `fetch_issue_details` result into the small ticket file
every later pm-loop step reads (`load_ticket` in answer.py; the shape is
`skills/pm-loop/fixtures/ticket-*.json`).

    python3 read_ticket.py --out ticket.json < result.json
    python3 read_ticket.py --in result.json --out ticket.json

Like `sync_atlas.py`, this script never calls Atlas itself -- it has no network access and no
session cookie. The agent fetches the ticket and hands this reader the tool result, as JSON on
stdin or a path (the book rules, SKILL.md "Reads": every pm-loop command reads Atlas... in plain
words). Before this reader existed, a person or agent had to transcribe Atlas's rich-text
description into a ticket file by hand before the first step could run -- slow, and a
transcription nothing checked (#755).

The description Atlas hands back is TipTap rich-text JSON; this reader turns it into one plain
string with `common.tiptap_text` -- the same reader every later pm-loop step already uses on a
hand-made fixture -- so the file it writes needs no further conversion, and a person can read it
straight away.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402


def ticket_from_atlas_result(result):
    """result: one `fetch_issue_details` tool result, exactly as the agent got it back (a dict
    with an "issue" key, or the issue itself with no wrapper -- `load_ticket` in answer.py
    accepts both, so this reader does too). Returns the small ticket dict every later pm-loop
    step reads: `{"issue": {identifier, title, description, assignees, dev_category}}`,
    description already plain text. `assignees` (names) and `dev_category` (the option's name, or
    None) are kept because `answer.py record` reads them: a ticket a dev already holds goes back
    to that dev when the PM answers."""
    issue = result.get("issue", result)
    identifier = issue.get("identifier")
    if not identifier:
        sys.exit(
            "refused: no 'issue' with an 'identifier' in this input -- is this really a "
            "fetch_issue_details result?"
        )
    return {
        "issue": {
            "identifier": identifier,
            "title": issue.get("title", ""),
            "description": common.tiptap_text(issue.get("description")),
            "assignees": [a.get("name") for a in result.get("assignees") or issue.get("assignees") or []],
            "dev_category": dev_category_of(result.get("customFields") or issue.get("customFields") or []),
        }
    }


def dev_category_of(fields):
    """The Dev Category option's name in one fetch_issue_details customFields list, or None."""
    for f in fields:
        if isinstance(f, dict) and f.get("name") == common.ATLAS_DEV_CATEGORY_FIELD:
            options = (f.get("value") or {}).get("options") or []
            return options[0].get("label") if options else None
    return None


def cmd_run(args):
    raw = open(args.in_path, encoding="utf-8").read() if args.in_path else sys.stdin.read()
    try:
        result = json.loads(raw)
    except json.JSONDecodeError as exc:
        sys.exit(f"refused: not valid JSON ({exc}) -- pass the fetch_issue_details result as-is")

    ticket = ticket_from_atlas_result(result)

    out_dir = os.path.dirname(args.out)
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(ticket, fh, indent=2)
        fh.write("\n")

    print(json.dumps({"ticket_file": args.out, "identifier": ticket["issue"]["identifier"]},
                      indent=2))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--in", dest="in_path",
                     help="path to the fetch_issue_details result JSON; omit to read stdin")
    ap.add_argument("--out", required=True,
                     help="path to write the ticket file every later pm-loop step reads")
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
