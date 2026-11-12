#!/usr/bin/env python3
"""Turns a findings file into candidate gap rows.

    python3 scripts/seed.py <findings file | findings folder>   prints the rows it would add, then a count

A findings folder holds one file per book part. It reads every *.md in it, sorted, and skips
README.md and the closed/ and logs/ folders. A bullet with an F- id gets the hint
<file>#<F-id>; a bullet without one gets <file>:<line>. The F- id is not part of the row id.

A findings file is the list of bugs people wrote down while writing the book.
Each finding is one bullet that starts with a bold word:

    - **privacy** History rows copy old and new values of personal fields. (people, members)

The bold words log and code-quality are not gaps and are skipped. The bold word picks the gap kind. A bold word not in KIND_OF becomes rule-differs, and the
word is kept in the hint, so no finding is lost. The words in brackets at the end are kept
as a hint too: they usually name the notes file that holds the source quote.
Bullets with no bold word are skipped. find.py --seed calls rows() below.

A bullet that names a rule, ripple, question or decision id find.py already has a
candidate for (directly, or through a question's `blocks` or a rule's `decision`) is
not seeded again: pass those ids as `known_ids` (todo.16). A bullet naming 2 or more
such ids holds more than one gap; it is split into one row per id (todo.16), so a
confirmer does not have to untangle several gaps hiding in one seed row.
"""
import os
import re
import sys

from common import row, UNPLACED

# bold word in the findings file -> gap kind. The confirm agent may change the kind.
KIND_OF = {
    "bug": "rule-differs", "mismatch": "rule-differs", "gap": "missing-action",
    "privacy": "privacy", "access": "access", "stale": "stale-code",
    "conflict": "rule-differs", "scale": "rule-differs",
    "missing-action": "missing-action", "missing-screen-control": "missing-screen-control",
    "rule-differs": "rule-differs", "ripple-differs": "ripple-differs", "part-way-differs": "part-way-differs",
    "stale-code": "stale-code", "missing-automation-file": "missing-automation-file",
    "book-error": "rule-differs",  # the book has no rule or a wrong one; the confirm agent may change the kind
}
# bold words that are not code-vs-book gaps: a pointer to a run log, and code that changes no behaviour
NOT_GAPS = {"log", "code-quality"}
SEVERITY_OF = {"privacy": "privacy"}
BULLET = re.compile(r"^\s*[-*] \*\*([a-z-]+)\*\*\s+(.*)$")
HINT = re.compile(r"\s*\(([^()]*)\)\s*$")
# a rule id, a ripple/part-way id (<action>~<link or state>), a question id or a decision id
REF_ID = re.compile(r"(?<![\w.])(?:[a-z][\w-]*(?:\.[a-z][\w-]*)*\.r\.[\w-]+"
                    r"|[a-z][\w-]*(?:\.[a-z][\w-]*)*~[a-z][\w-]*(?:\.[\w-]+)*"
                    r"|q\.[a-z][\w-]*|dec\.[\w.-]+)")

FINDING_ID = re.compile(r"\bF-\d{4}-\d{2}-\d{2}-[a-z0-9]+\b")
SKIP_IN_FOLDER = ("README.md",)
SKIP_DIRS_IN_FOLDER = ("closed", "logs")


def finding_files(path):
    """The files to read: the path itself, or every open findings file in a findings folder."""
    if os.path.isfile(path):
        return [path]
    out = []
    for name in sorted(os.listdir(path)):
        full = os.path.join(path, name)
        if name.endswith(".md") and name not in SKIP_IN_FOLDER and os.path.isfile(full):
            out.append(full)
    return out


def slug(text, words=6):
    w = re.findall(r"[a-z0-9]+", text.lower())
    return "-".join(w[:words]) or "finding"


def referenced_ids(text):
    """Every rule, ripple, part-way, question or decision id named in this bullet's text."""
    return sorted(set(REF_ID.findall(text or "")))


def rows(path, known_ids=None):
    known_ids = known_ids or set()
    out, seen = [], set()
    for file in finding_files(os.path.abspath(path)):
        section = ""
        with open(file) as fh:
            lines = fh.read().splitlines()
        for n, ln in enumerate(lines, 1):
            h = re.match(r"^#{2,4} (.*)", ln)
            if h:
                section = h.group(1).strip()
                continue
            m = BULLET.match(ln)
            if not m:
                continue
            word, text = m.group(1), m.group(2).strip()
            if word in NOT_GAPS:
                continue
            fid = FINDING_ID.search(text)
            text = FINDING_ID.sub("", text, count=1).lstrip(" ·").strip() if fid else text
            where = f"{file}#{fid.group(0)}" if fid else f"{file}:{n}"
            hm = HINT.search(text)
            owners = hm.group(1) if hm else ""
            what = HINT.sub("", text).strip() if hm else text
            refs = referenced_ids(what)
            if any(r in known_ids for r in refs):
                continue  # find.py already has a candidate for an id this bullet names
            targets = refs if len(refs) > 1 else [None]
            for target in targets:
                base = f"seed:{slug(what)}" + (f"-{slug(target, words=3)}" if target else "")
                rid, k = base, 2
                while rid in seen:
                    rid, k = f"{base}-{k}", k + 1
                seen.add(rid)
                also = [r for r in refs if r != target]
                hint = f"{where} · section: {section} · word: {word}" + \
                    (f" · also names: {', '.join(also)}" if also else "") + \
                    (f" · evidence in: {owners}" if owners else "")
                out.append(row(KIND_OF.get(word, "rule-differs"), "", UNPLACED,
                               "unknown: the confirm agent finds the target book row",
                               what, severity=SEVERITY_OF.get(word, "normal"),
                               found_by="seed", hint=hint, rid=rid))
    return out


TABLE_ROW = re.compile(r"^\s*\|(?!\s*:?-{3}).*\|\s*$")    # a table row that is not the |---| line


def unread(path):
    """One line per findings file whose findings seed.py cannot read (#228). Every step that reads findings
    (seed.py, close_findings.py, the id check) reads one bullet per finding, so a table of findings is seen
    by none of them. A table's first row is its header; every other row is counted."""
    out = []
    for file in finding_files(os.path.abspath(path)):
        with open(file) as fh:
            lines = fh.read().splitlines()
        table, rows_in_tables, bullets = False, 0, 0
        for ln in lines:
            if TABLE_ROW.match(ln):
                rows_in_tables += table      # the first row of a table is its header
                table = True
            else:
                table = table and bool(re.match(r"^\s*\|", ln))
            bullets += bool(BULLET.match(ln))
        if rows_in_tables:
            out.append(f"seed: {file} holds {rows_in_tables} table rows, and they are not seeded: a finding is one "
                       f"bullet that starts with a bold word. Write each row as a bullet with add_finding.py "
                       f"(templates/findings-README.md), then run again")
        elif not bullets and any(ln.strip() and not ln.startswith("#") for ln in lines):
            out.append(f"seed: {file} holds text but no bullet that starts with a bold word, so nothing in it is "
                       f"seeded (templates/findings-README.md)")
    return out


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    got = rows(sys.argv[1])
    for r in got:
        print(f"{r['id']}  [{r['kind']}]  {r['code_does'][:90]}")
    for line in unread(sys.argv[1]):
        print("warning:", line)
    print(f"{len(got)} findings would be seeded")
