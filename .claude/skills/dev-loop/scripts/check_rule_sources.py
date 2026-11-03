#!/usr/bin/env python3
"""dev-loop review: does every rule the diff makes the app follow come from the book or a person?

    python3 <plugin>/skills/dev-loop/scripts/check_rule_sources.py --rules <slice-dir>/rules-in-code.md \
        [--book <book>] [--decisions <book>/decisions]

An agent once added an approval limit to a PR. No book rule and no person asked for it, and the
test data was too small to show it. Scope checks look at which files changed, not at what the
new code refuses, caps or waits for. So the fresh reviewer lists each rule the diff adds or
changes in `rules-in-code.md`, and this script checks each row's source:

  | code | what it does | source |
  |---|---|---|
  | src/projects/archive.ts:42 | refuses to archive a project with more than 500 tasks | dec.2026-10-18.archive-cap |

A rule is anything the app now refuses, limits, waits for, fills in or hides: a cap, a quota, a
threshold, an approval step, a timeout, a default value, a filter, a check that blocks. `source`
names one or more book ids or decision ids, split by `, ` or `; `. A file with no rule says
`None: <why>` instead of the table.

  S1  the file has the table, or a `None: <why>` line
  S2  every row names the code and what it does
  S3  every row has a source; `none` or blank is a rule no person asked for
  S4  every source is a book id that can ask for a rule (a rule, field, condition, case, keep, target,
      duty, screen text...) or a decision page. A thing or action id names no rule; an open question
      is not an answer.
  S5  a limit (make-decisions' permission door words: a cap, quota, rate, approval step) is backed
      by a book rule or by a decision a person made, never by an agent's decision alone

The script cannot tell whether a source really talks about the rule. The fresh reviewer judges that.

Exit 1 when any check finds something. Exit 2 on a missing file.
"""
import argparse
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
PLUGIN = os.path.dirname(SKILLS)
sys.path.insert(0, os.path.join(PLUGIN, "scripts"))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
from parse import parse  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402  (write-prd)

_spec = importlib.util.spec_from_file_location(
    "md_common", os.path.join(SKILLS, "make-decisions", "scripts", "common.py"))
_md_common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_md_common)
door_hits = _md_common.door_hits  # one home for door words: make-decisions DOOR_WORDS

HEADER = ["code", "what it does", "source"]
NONE_LINE = re.compile(r"^None:\s*\S", re.M)
DEC_ID = re.compile(r"^dec\.\d{4}-\d{2}-\d{2}\.[a-z0-9-]+$")
NO_SOURCE = {"", "none", "n/a", "-", "unknown", "agent"}
# book id shapes that can ask for a rule; a thing, action, page, state or open question cannot
SOURCE_SHAPES = {"rule", "field", "condition", "case", "keep", "history", "screen-text", "ripple", "partway",
                 "target", "duty", "cost", "control", "screen-case", "feature-row"}
DECIDED_BY = re.compile(r"^decided_by:\s*(.*)$", re.M)


def by_agent(decided_by):
    """True when no person made the decision."""
    who = (decided_by or "").strip().lower()
    return who in ("", "none") or re.search(r"\bagent\b", who) is not None


def cells(line):
    """Cells of a table line. A pipe inside backticks (`a || b`) or written as \\| is part of the cell."""
    out, cur, code = [], "", False
    s = line.strip()
    s = s[1:] if s.startswith("|") else s
    s = s[:-1] if s.endswith("|") and not s.endswith("\\|") else s
    i = 0
    while i < len(s):
        ch = s[i]
        if ch == "\\" and i + 1 < len(s) and s[i + 1] == "|":
            cur, i = cur + "|", i + 2
            continue
        if ch == "`":
            code = not code
        if ch == "|" and not code:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
        i += 1
    return out + [cur.strip()]


def read_rows(text):
    """The rows of the first table whose header is HEADER, or None when there is no such table."""
    lines = text.splitlines()
    for i, ln in enumerate(lines):
        if ln.strip().startswith("|") and [c.lower() for c in cells(ln)] == HEADER:
            rows = []
            for row in lines[i + 2:]:
                if not row.strip().startswith("|"):
                    break
                rows.append(dict(zip(HEADER, cells(row))))
            return rows
    return None


def check(rules_path, book_ids, decisions_dir):
    """[(check id, what is wrong)], empty when every rule has a real source."""
    text = open(rules_path).read()
    rows = read_rows(text)
    if rows is None:
        if NONE_LINE.search(text):
            return []
        return [("S1", f"{rules_path} has no '| code | what it does | source |' table and no 'None: <why>' line")]
    if not rows:
        return [("S1", f"{rules_path} has the table with no rows; a diff with no rule says 'None: <why>'")]
    faults = []
    for n, r in enumerate(rows, 1):
        where = r.get("code") or f"row {n}"
        if not r.get("code") or not r.get("what it does"):
            faults.append(("S2", f"row {n} does not name the code and what it does"))
        sources = [s.strip().strip("`") for s in re.split(r"[;,]\s*", r.get("source", ""))]
        sources = [s for s in sources if s]
        if not sources or any(s.lower() in NO_SOURCE for s in sources):
            faults.append(("S3", f"{where}: '{r.get('what it does', '')}' has no source. No book rule and no person "
                                 f"asked for it: take it out of the code, or ask the person (book-error)"))
            continue
        person_backed = False
        for s in sources:
            if DEC_ID.match(s):
                page = os.path.join(decisions_dir, s + ".md")
                if not os.path.exists(page):
                    faults.append(("S4", f"{where}: decision {s} has no page in {decisions_dir}"))
                    continue
                m = DECIDED_BY.search(open(page).read())
                person_backed |= not by_agent(m.group(1) if m else "")
            elif s not in book_ids:
                faults.append(("S4", f"{where}: the book defines no id '{s}'"))
            elif shape(s) == "question":
                faults.append(("S4", f"{where}: {s} is an open question, not an answer; ask the person (book-error)"))
            elif shape(s) not in SOURCE_SHAPES:
                faults.append(("S4", f"{where}: {s} is a {shape(s)} id, which names no rule; cite the rule, field, "
                                     f"case or decision that asks for this"))
            else:
                person_backed = True
        limit = [w for test, w in door_hits(r.get("what it does", "")) if test == "permissions"]
        if limit and not person_backed and not any(f[1].startswith(where + ":") for f in faults):
            faults.append(("S5", f"{where}: '{limit[0]}' is a limit, and only an agent's decision backs it. "
                                 f"A person decides a limit: ask them (book-error)"))
    return faults


def default_folder(name):
    try:
        import settings
        return str(settings.load().folder(name))
    except Exception:
        return None


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--rules", required=True, help="<slice-dir>/rules-in-code.md, written by the fresh reviewer")
    ap.add_argument("--book", help="the book folder (default: folders.book)")
    ap.add_argument("--decisions", help="the decision pages (default: <book>/decisions)")
    a = ap.parse_args(argv)
    book = a.book or default_folder("book")
    if not os.path.exists(a.rules):
        print(f"missing file: {a.rules}", file=sys.stderr)
        return 2
    if not book or not os.path.isdir(book):
        print(f"missing book folder: {book}", file=sys.stderr)
        return 2
    decisions = a.decisions or os.path.join(book, "decisions")
    faults = check(a.rules, set(parse(book)["defs"]), decisions)
    for cid, what in faults:
        print(f"{cid} block {what}")
    if not faults:
        print("ok: every rule in the code names a book id or a decision")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
