"""design-loop check-build: judges build-match.md, never the screen itself.

The agent opens the built screen and measures it against the spec, state by
state, and writes one diff row per difference (state, property, spec, build,
fix site). This script is the gate: the table must end up empty, or every
row left must be explicitly "accepted — <reason>" (done when the list is empty, or each row left is
accepted — never self-certified).

Usage:
    python3 check_build.py <slice-dir>
"""
import argparse
import os
import sys

import common


def check(slice_dir):
    path = os.path.join(slice_dir, "build-match.md")
    if not os.path.exists(path):
        return ["build-match.md does not exist"]
    text = common.read(path)
    lines = [l for l in text.splitlines() if l.strip().startswith("|")]
    problems = []
    if len(lines) <= 2:
        return []  # header + separator only: the diff table is empty, pass
    for line in lines[2:]:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 5:
            problems.append("row %r has fewer than 5 columns" % (cells,))
            continue
        fix_site = cells[4]
        if not fix_site.lower().startswith("accepted") or "—" not in fix_site and "-" not in fix_site:
            problems.append(
                "state %r, property %r is an open diff with no accepted reason: %r"
                % (cells[0], cells[1], fix_site)
            )
            continue
        # must carry real words after the dash, not just "accepted —"
        reason = fix_site.split("—", 1)[-1].split("-", 1)[-1].strip()
        if len(reason) < 3:
            problems.append("state %r, property %r is accepted with no real reason" % (cells[0], cells[1]))
    return problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    args = ap.parse_args()
    problems = check(args.slice_dir)
    if problems:
        for p in problems:
            print("FAIL: %s" % p)
        sys.exit(1)
    print("CLEAN")
    sys.exit(0)


if __name__ == "__main__":
    main()
