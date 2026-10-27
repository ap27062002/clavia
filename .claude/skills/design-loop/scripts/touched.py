"""design-loop start, part 1: find the action page and list what it touches.

Writes touched.json: the action's rules and ripple rows, so the designer who
writes design-states.md cites real book rows, never an invented one. Also
decides the skip rule: an action with no `screen.*` in started_from has
nothing visible to design, so this prints SKIP and the review step is never
reached (LINE.md rule 3: a script counts; here it counts started_from entries
and leaves "is this really nothing to design" to the agent only when it
disagrees).

Usage:
    python3 touched.py <book-dir> <action-id> --out <slice-dir> [--slice <slice-id>]
"""
import argparse
import os
import sys

import common


def build(book_dir, action_id):
    path, text = common.find_action_file(book_dir, action_id)
    if not path:
        print("no action page found for id %r under %s" % (action_id, book_dir), file=sys.stderr)
        sys.exit(1)
    fm = common.front_matter(text)
    rules = common.parse_rules(text)
    ripple = common.table_rows(common.section(text, 4, "Ripple"))
    part_way = common.table_rows(common.section(text, 5, "People part way through"))
    started_from = fm.get("started_from", [])
    if isinstance(started_from, str):
        started_from = [started_from]
    screen_starts = [s for s in started_from if s.startswith("screen.")]

    # A thing's 00-about.md can hold a rule that reaches every action on it
    # (for example a state rule like "editing a live thing makes a draft").
    # An action page alone would miss it, and the designer would have no real
    # id to cite for the state it answers.
    thing_rules = []
    about_path = os.path.join(os.path.dirname(path), "00-about.md")
    if os.path.isfile(about_path):
        about_text = common.read(about_path)
        thing_rules = [
            {"id": r.get("id", ""), "ears": r.get("ears", ""), "status": r.get("status", "")}
            for r in common.parse_rules(about_text)
            if r.get("id")
        ]

    return {
        "action": action_id,
        "thing": fm.get("thing", ""),
        "page": os.path.relpath(path, book_dir),
        "started_from": started_from,
        "screen_starts": screen_starts,
        "skip": len(screen_starts) == 0,
        "skip_reason": (
            "none of started_from is a screen control" if len(screen_starts) == 0 else ""
        ),
        "rules": [
            {
                "id": r.get("id", ""),
                "ears": r.get("ears", ""),
                "status": r.get("status", ""),
            }
            for r in rules
            if r.get("id")
        ],
        "ripple": [
            {"id": row[0], "link": row[1], "answer": row[2]}
            for row in ripple
            if len(row) >= 3
        ],
        "part_way": [
            {"id": row[0], "state_or_kind": row[1], "answer": row[2]}
            for row in part_way
            if len(row) >= 3
        ],
        "thing_rules": thing_rules,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("book_dir")
    ap.add_argument("action_id")
    ap.add_argument("--out", required=True, help="slice folder to write touched.json into")
    ap.add_argument("--slice", default="")
    args = ap.parse_args()

    data = build(args.book_dir, args.action_id)
    if args.slice:
        data["slice"] = args.slice
    common.dump_json(os.path.join(args.out, "touched.json"), data)

    if data["skip"]:
        print("SKIP: %s" % data["skip_reason"])
        sys.exit(2)
    print(
        "DESIGN: %d rule(s), %d ripple row(s), %d screen start(s)"
        % (len(data["rules"]), len(data["ripple"]), len(data["screen_starts"]))
    )
    sys.exit(0)


if __name__ == "__main__":
    main()
