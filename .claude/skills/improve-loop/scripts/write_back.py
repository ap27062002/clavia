#!/usr/bin/env python3
"""Stage 5 (write back): mark each lesson with the issue it became, never delete it.

    python3 write_back.py --book <book> --todo todo.1 --issue 123
    python3 write_back.py --book <book> --todo todo.1 --issue 123 --comment  # found an existing issue

Sets the lesson's row in <book>/data/lessons.json, by todo id, through write-prd's data.py: an open
row becomes status "filed" with `issue`. A row that already names an issue is left as it is, so a
second run changes nothing. A closed row ("fixed" or "not fixing") keeps its status and only gains
`issue`. Closing a lesson is still the normal fixed (with the planted fault) or not fixing (with the
reason) path (LINE.md rule 9), done separately once the fix lands. Until then the issue alone keeps
check-today's W1 from blocking on the row.
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import data  # noqa: E402  (the one writer of <book>/data/lessons.json)
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
import settings  # noqa: E402


def _book_default():
    folder = settings.load().folder("book")
    return str(folder) if folder else "book"


def mark(book, todo_id, issue_number, comment=False):
    row = next((r for r in data.load(book, "lessons") if r["id"] == todo_id), None)
    if row is None:
        raise SystemExit(f"no row for {todo_id} in {data.path(book, 'lessons')}")
    note = " (new evidence added)" if comment else ""
    if row.get("issue"):
        print(f"{todo_id} -> #{row['issue']} already")
        return
    row = dict(row, issue=issue_number)
    if row["status"] == "open":
        row["status"] = "filed"
    data.set_row(book, "lessons", row)
    print(f"{todo_id} -> #{issue_number}{note}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--book", default=None, help="the book folder; default: folders.book of the app's settings")
    ap.add_argument("--todo", required=True)
    ap.add_argument("--issue", required=True, type=int)
    ap.add_argument("--comment", action="store_true")
    args = ap.parse_args()
    mark(args.book or _book_default(), args.todo, args.issue, args.comment)


if __name__ == "__main__":
    main()
