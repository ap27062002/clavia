#!/usr/bin/env python3
"""Hand a blocking review finding to the person, after the last review round.

    python3 scripts/open_finding.py <slice-dir> --finding rv2.01 [--finding rv2.02] --why "<why it is left open>"

It writes one row per finding to "## Open findings" in decisions-review.md:
    | finding | what | why left open |
"what" is the finding's evidence cell. The section is added at the end when it is missing.
A finding already in the section gets its row replaced, so running it twice changes nothing.
It refuses when decisions-review.md is not the last round (common.LAST_ROUND), when a finding is not in
the findings table, or when it is not blocking and open.
check.py --final (D16) then passes these findings and lists them in R8. review-pack shows them in its section 1.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import LAST_ROUND, OPEN_HEADER, OPEN_SECTION, REVIEW, join_row, md, read  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("slice_dir")
    ap.add_argument("--finding", action="append", required=True)
    ap.add_argument("--why", required=True)
    a = ap.parse_args()
    p = os.path.join(a.slice_dir, REVIEW)
    if not os.path.exists(p):
        sys.exit(f"no {REVIEW} in {a.slice_dir}")
    t = read(p)
    rnd = md.front_matter(t).get("round", "").strip()
    if rnd != str(LAST_ROUND):
        sys.exit(f"{REVIEW} is round {rnd or '?'}. Only round {LAST_ROUND} may hand a finding to the person. "
                 "Fix the finding and run the next round.")
    why = " ".join(a.why.split()).replace("|", "/")
    if not why:
        sys.exit("--why is empty")
    findings = {}
    for tb in md.tables(t):
        if tb["header"][:1] == ["id"] and "blocking" in tb["header"]:
            for r in tb["rows"]:
                findings[r["id"].strip()] = r
    rows = []
    for fid in a.finding:
        r = findings.get(fid)
        if not r:
            sys.exit(f"{fid} is not in the findings table of {REVIEW}")
        if r.get("blocking", "").strip() != "yes" or r.get("status", "").strip() != "open":
            sys.exit(f"{fid} is not blocking and open; only those go to the person")
        what = " ".join(r.get("evidence", "").split()).replace("|", "/")
        rows.append((fid, join_row([fid, what, why])))

    lines = t.rstrip("\n").split("\n")
    head = [i for i, ln in enumerate(lines) if re.match(rf"^##\s+(\d+\.\s*)?{OPEN_SECTION}\s*$", ln.strip(), re.I)]
    if not head:
        lines += ["", f"## {OPEN_SECTION}", join_row(OPEN_HEADER), join_row(["---"] * len(OPEN_HEADER))]
        head = [len(lines) - 3]
    start = head[0] + 1
    end = next((i for i in range(start, len(lines)) if lines[i].startswith("## ")), len(lines))
    body = lines[start:end]
    if not any(ln.strip().startswith("| finding |") for ln in body):
        body = [join_row(OPEN_HEADER), join_row(["---"] * len(OPEN_HEADER))]
    for fid, row in rows:
        at = [i for i, ln in enumerate(body) if ln.strip().startswith(f"| {fid} |")]
        if at:
            body[at[0]] = row
        else:
            last = max(i for i, ln in enumerate(body) if ln.strip().startswith("|"))
            body.insert(last + 1, row)
    lines[start:end] = body + ([""] if end < len(lines) else [])
    with open(p, "w") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"{REVIEW} {OPEN_SECTION}: {', '.join(f for f, _ in rows)}")


if __name__ == "__main__":
    main()
