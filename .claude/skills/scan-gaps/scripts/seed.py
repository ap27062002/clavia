#!/usr/bin/env python3
"""Turns a findings file into candidate gap rows.

    python3 scripts/seed.py <findings.md>        prints the rows it would add, then a count

A findings file is the list of bugs people wrote down while writing the book.
Each finding is one bullet that starts with a bold word:

    - **privacy** History rows copy old and new values of personal fields. (people, members)

The bold word picks the gap kind. A bold word not in KIND_OF becomes rule-differs, and the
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
}
SEVERITY_OF = {"privacy": "privacy"}
BULLET = re.compile(r"^\s*[-*] \*\*([a-z-]+)\*\*\s+(.*)$")
HINT = re.compile(r"\s*\(([^()]*)\)\s*$")
# a rule id, a ripple/part-way id (<action>~<link or state>), a question id or a decision id
REF_ID = re.compile(r"(?<![\w.])(?:[a-z][\w-]*(?:\.[a-z][\w-]*)*\.r\.[\w-]+"
                    r"|[a-z][\w-]*(?:\.[a-z][\w-]*)*~[a-z][\w-]*(?:\.[\w-]+)*"
                    r"|q\.[a-z][\w-]*|dec\.[\w.-]+)")


def slug(text, words=6):
    w = re.findall(r"[a-z0-9]+", text.lower())
    return "-".join(w[:words]) or "finding"


def referenced_ids(text):
    """Every rule, ripple, part-way, question or decision id named in this bullet's text."""
    return sorted(set(REF_ID.findall(text or "")))


def rows(path, known_ids=None):
    known_ids = known_ids or set()
    path = os.path.abspath(path)
    out, seen, section = [], set(), ""
    with open(path) as fh:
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
            hint = f"{path}:{n} · section: {section} · word: {word}" + \
                (f" · also names: {', '.join(also)}" if also else "") + \
                (f" · evidence in: {owners}" if owners else "")
            out.append(row(KIND_OF.get(word, "rule-differs"), "", UNPLACED,
                           "unknown: the confirm agent finds the target book row",
                           what, severity=SEVERITY_OF.get(word, "normal"),
                           found_by="seed", hint=hint, rid=rid))
    return out


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    got = rows(sys.argv[1])
    for r in got:
        print(f"{r['id']}  [{r['kind']}]  {r['code_does'][:90]}")
    print(f"{len(got)} findings would be seeded")
