#!/usr/bin/env python3
"""Turns the book's open findings into candidate gap rows.

    python3 scripts/seed.py <book>   prints the rows it would add, then a count

The findings are the rows of <book>/data/findings.json (write-prd's data.py), the bugs people wrote down
while writing the book. Only open rows are read: a fixed or dropped finding is closed. Each row's kind picks
the gap kind. The kinds log and code-quality are not gaps and are skipped. A kind not in KIND_OF becomes
rule-differs, and the kind is kept in the hint, so no finding is lost. The words in brackets at the end of
its text are kept as a hint too: they usually name the notes file that holds the source quote. The hint names
the finding's F- id; the F- id is not part of the row id. find.py --seed calls rows() below.
A findings file data.py refuses stops the run with its faults, so no finding is skipped with no word (#228).

A finding that names a rule, ripple, question or decision id find.py already has a
candidate for (directly, or through a question's `blocks` or a rule's `decision`) is
not seeded again: pass those ids as `known_ids` (todo.16). A finding naming 2 or more
such ids holds more than one gap; it is split into one row per id (todo.16), so a
confirmer does not have to untangle several gaps hiding in one seed row.
"""
import re
import sys

from common import UNPLACED, data, row

# a finding's kind -> gap kind. The confirm agent may change the kind.
KIND_OF = {
    "bug": "rule-differs", "mismatch": "rule-differs", "gap": "missing-action",
    "privacy": "privacy", "access": "access", "stale": "stale-code",
    "conflict": "rule-differs", "scale": "rule-differs",
    "missing-action": "missing-action", "missing-screen-control": "missing-screen-control",
    "rule-differs": "rule-differs", "ripple-differs": "ripple-differs", "part-way-differs": "part-way-differs",
    "stale-code": "stale-code", "missing-automation-file": "missing-automation-file",
    "book-error": "rule-differs",  # the book has no rule or a wrong one; the confirm agent may change the kind
}
# kinds that are not code-vs-book gaps: a pointer to a run log, and code that changes no behaviour
NOT_GAPS = {"log", "code-quality"}
SEVERITY_OF = {"privacy": "privacy"}
HINT = re.compile(r"\s*\(([^()]*)\)\s*$")
# a rule id, a ripple/part-way id (<action>~<link or state>), a question id or a decision id
REF_ID = re.compile(r"(?<![\w.])(?:[a-z][\w-]*(?:\.[a-z][\w-]*)*\.r\.[\w-]+"
                    r"|[a-z][\w-]*(?:\.[a-z][\w-]*)*~[a-z][\w-]*(?:\.[\w-]+)*"
                    r"|q\.[a-z][\w-]*|dec\.[\w.-]+)")


def slug(text, words=6):
    w = re.findall(r"[a-z0-9]+", text.lower())
    return "-".join(w[:words]) or "finding"


def referenced_ids(text):
    """Every rule, ripple, part-way, question or decision id named in this finding's text."""
    return sorted(set(REF_ID.findall(text or "")))


def rows(book, known_ids=None):
    """Candidate rows from the open findings of <book>/data/findings.json. Raises data.DataError on a file
    data.py refuses."""
    known_ids = known_ids or set()
    out, seen = [], set()
    for f in sorted(data.load(book, "findings"), key=lambda f: f["id"]):
        word = f["kind"]
        if f["status"] != "open" or word in NOT_GAPS:
            continue
        text = " ".join(str(f["text"]).split())
        where = f"findings.json#{f['id']}"
        hm = HINT.search(text)
        owners = hm.group(1) if hm else ""
        what = HINT.sub("", text).strip() if hm else text
        refs = referenced_ids(what)
        if any(r in known_ids for r in refs):
            continue  # find.py already has a candidate for an id this finding names
        targets = refs if len(refs) > 1 else [None]
        for target in targets:
            base = f"seed:{slug(what)}" + (f"-{slug(target, words=3)}" if target else "")
            rid, k = base, 2
            while rid in seen:
                rid, k = f"{base}-{k}", k + 1
            seen.add(rid)
            also = [r for r in refs if r != target]
            hint = f"{where} · part: {f['part']} · word: {word}" + \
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
    try:
        got = rows(sys.argv[1])
    except data.DataError as e:
        print(f"refused: {e}")
        sys.exit(1)
    for r in got:
        print(f"{r['id']}  [{r['kind']}]  {r['code_does'][:90]}")
    print(f"{len(got)} findings would be seeded")
