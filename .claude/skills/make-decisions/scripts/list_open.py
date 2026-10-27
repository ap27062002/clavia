#!/usr/bin/env python3
"""Step 1 of make-decisions: list the open work of one slice.

    python3 scripts/list_open.py <slice-dir> --book <book-dir> [--reference <dir>] [--ref-alias <alias>]

Reads <slice-dir>/cases.md and hard-parts.md (from decide-cases, S2). Prints, for each open question:
the case rows and hard parts that name it, the door S2 gave it, its ask, and the reference pages a
search on its words finds. The agent must open every page listed before it may write "silent".
Also prints kept hard parts that go to another step, and hard parts with no place (a fault in S2).
It writes nothing.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (candidate_pages, default_ref_alias, open_work, parse, read_cases, read_hard_parts,  # noqa: E402
                    reference_root, topic_words)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--reference")
    ap.add_argument("--ref-alias", default=None)
    a = ap.parse_args()
    cases_p = os.path.join(a.slice_dir, "cases.md")
    if not os.path.exists(cases_p):
        sys.exit(f"no cases.md in {a.slice_dir}. Run decide-cases (S2) first.")
    cases = read_cases(cases_p)
    hard = read_hard_parts(os.path.join(a.slice_dir, "hard-parts.md"))
    if cases["todo"]:
        sys.exit(f"cases.md still has {len(cases['todo'])} todo rows ({cases['todo'][:5]}). S2 is not finished.")
    a.ref_alias = a.ref_alias or default_ref_alias()
    B = parse(a.book)
    root = reference_root(a.book, B["aliases"], a.ref_alias, a.reference)
    work, elsewhere, homeless = open_work(cases, hard)
    print(f"reference root: {root}")
    print(f"open questions: {len(work)}  (S2 one-way: {sum(1 for w in work.values() if w['s2_door'] == 'one-way')})")
    for q, w in work.items():
        words = topic_words(w["rows"] + w["hps"] + [q])
        print(f"\n{q}  [S2 door: {w['s2_door'] or 'not given'}]")
        print(f"  ask: {w['ask'] or '(no question block in cases.md section 8)'}")
        print(f"  rows: {', '.join(w['rows']) or 'none'}")
        print(f"  hard parts: {', '.join(w['hps']) or 'none'}")
        print(f"  search words: {', '.join(sorted(words))}")
        pages = candidate_pages(root, words)
        print("  reference pages to open first:" + ("" if pages else " none found; search the docs by hand"))
        for p in pages:
            print(f"    {a.ref_alias}:{p}")
    if elsewhere:
        print("\nkept hard parts that go to another step (no outcome needed here):")
        for h, b in elsewhere.items():
            print(f"  {h}: {b}")
    if homeless:
        print(f"\nFAULT in S2: kept hard parts with no 'becomes': {homeless}")


if __name__ == "__main__":
    main()
