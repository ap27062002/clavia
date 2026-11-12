#!/usr/bin/env python3
"""For the decision reviewer: write each two-way decision page of a slice with its door hidden.

    python3 scripts/blind_doors.py <slice-dir> --book <book-dir> [--decisions <dir>]

Writes <slice-dir>/blind-doors/<decision id>.md: the page without its door, door_tests and decided_by lines,
and with every "one-way" or "two-way" word replaced by "[door hidden]". The reviewer answers the 7 door tests
on these copies first, in decisions-review.md "## Blind door tests", and only then reads the maker's tests.
The second run's reviewer could not do this: the tests sat in the same block as the choice (e2e2.34).

Every fresh review starts here (step 5), so this is where a passed review is closed. When decisions-review.md left
no blocking finding open (it passed, or its last round handed them to the person), the outcomes it judged were
done. A new review then judges changed outcomes (a carried-in answer, the D27 re-run), so it starts at round 1:
the passed review and its earlier rounds move into <slice>/agreed/ (the plugin's scripts/review_rounds.py close,
as write-proofs' agree does). A review with a blocking finding still open is part way: the next round goes on
from it, and the round cap holds (#244). The passed review stays in place until then, because review-pack reads
its Open findings and dev-loop expects the file.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (BLIND_DIR, LAST_ROUND, REVIEW, blind_text, md, open_blocking, read, read_cases,  # noqa: E402
                    read_decisions, review_findings, slice_id_of)
import review_rounds  # noqa: E402  (the plugin's scripts/, on the path common.py sets)


def close_passed_review(slice_dir):
    """Move a passed decisions-review.md and its earlier rounds into <slice>/agreed/, so the new review starts at
    round 1. Returns the folder it moved to, or None when there is no review or it still has a blocking finding
    open (review_rounds.round_faults says so)."""
    p = os.path.join(slice_dir, REVIEW)
    if not os.path.isfile(p):
        return None
    t = read(p)
    rnd, bad = review_rounds.round_of(md.front_matter(t).get("round"))
    findings, handed = review_findings(t)
    faults, _ = review_rounds.round_faults(p, rnd, LAST_ROUND, open_blocking(findings), handed, "")
    if bad or faults:
        return None
    return review_rounds.close(p, rnd)


def write_blind(slice_dir, dec_dir):
    cases = read_cases(os.path.join(slice_dir, "cases.md"))
    sid = slice_id_of(slice_dir, cases["fm"])
    out_dir = os.path.join(slice_dir, BLIND_DIR)
    os.makedirs(out_dir, exist_ok=True)
    wrote = []
    for d in read_decisions(dec_dir, sid):
        if d["block"].get("door", "").strip() != "two-way":
            continue
        did = d["block"].get("id", d["name"][:-3]).strip()
        p = os.path.join(out_dir, did + ".md")
        with open(p, "w") as fh:
            fh.write(blind_text(d["text"]))
        wrote.append(p)
    return wrote


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--decisions")
    a = ap.parse_args()
    closed = close_passed_review(a.slice_dir)
    if closed:
        print(f"the last review passed, so it is closed: moved to {closed}; this review is round 1")
    wrote = write_blind(a.slice_dir, a.decisions or os.path.join(a.book, "decisions"))
    print(f"wrote {len(wrote)} blind copies in {os.path.join(a.slice_dir, BLIND_DIR)}")


if __name__ == "__main__":
    main()
