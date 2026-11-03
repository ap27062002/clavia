#!/usr/bin/env python3
"""Stage 5 (write back): mark each skills-todo.md line with the issue it became, never delete it.

    python3 write_back.py --work <work> --todo todo.1 --issue 123
    python3 write_back.py --work <work> --todo todo.1 --issue 123 --comment  # found an existing issue

Appends " -> #<n>" (or " -> #<n> (new evidence added)" for an existing issue) to the end of
the row's "smallest fix" cell of notes/skills-todo.md's "## From line runs" table, by todo id.
The row's status is untouched -- write-back only ever adds the link; closing the todo is still
the normal "fixed: <fault>" / "not fixing: <why>" path (LINE.md rule 9), done separately once
the fix lands. Until then the link alone keeps check-today's W1 from blocking on the row.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
import settings  # noqa: E402
sys.path.append(os.path.join(SKILLS, "check-today", "scripts"))
from skills_todo import TODO_HEADER, row_line  # noqa: E402  (the one row shape)


def _work_default():
    folder = settings.load().folder("work")
    return str(folder) if folder else "work"


def mark(work, todo_id, issue_number, comment=False):
    p = os.path.join(work, "notes", "skills-todo.md")
    with open(p, encoding="utf-8") as fh:
        text = fh.read()
    link = f"-> #{issue_number}" + (" (new evidence added)" if comment else "")
    lines = text.splitlines(keepends=True)
    pat = re.compile(rf"^\|\s*{re.escape(todo_id)}\s*\|")
    found = False
    for i, ln in enumerate(lines):
        if pat.match(ln):
            cells = md.split_row(ln)
            if len(cells) != len(TODO_HEADER):
                raise SystemExit(f"row for {todo_id} does not have {len(TODO_HEADER)} cells")
            fix_i = TODO_HEADER.index("smallest fix")
            if link in cells[fix_i]:
                found = True
                break  # already written back once; do not duplicate the link
            cells[fix_i] = (cells[fix_i] + " " + link).strip()
            lines[i] = row_line(cells)
            found = True
            break
    if not found:
        raise SystemExit(f"no row for {todo_id} in {p}")
    with open(p, "w", encoding="utf-8") as fh:
        fh.write("".join(lines))
    print(f"{todo_id} {link}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--work", default=_work_default())
    ap.add_argument("--todo", required=True)
    ap.add_argument("--issue", required=True, type=int)
    ap.add_argument("--comment", action="store_true")
    args = ap.parse_args()
    mark(args.work, args.todo, args.issue, args.comment)


if __name__ == "__main__":
    main()
