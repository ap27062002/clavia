#!/usr/bin/env python3
"""Picks the rows the fresh reviewer must re-check, from the folder's gap list (data/gaps.json for the full list).

    python3 scripts/pick_sample.py <gaps-dir> --round <n> [--share 0.2]

Takes at least 20% of the confirmed rows of each part, at least 1 per part, at random,
then adds 1 row for every slice that has none in the pick yet.
The round number seeds the random pick, so a rerun picks the same rows.
The reviewer does not choose its own rows, so it cannot pick only the easy ones.
Writes <gaps-dir>/review/sample-round-<n>.json and prints the ids.
"""
import argparse
import math
import os
import random

from common import list_rows, save_json


def pick(rows, share, seed):
    rnd = random.Random(seed)
    by_part = {}
    for r in rows:
        if r.get("status") == "confirmed":
            by_part.setdefault(r["part"], []).append(r)
    out = []
    for part in sorted(by_part):
        rs = sorted(by_part[part], key=lambda r: r["id"])
        out += rnd.sample(rs, max(1, math.ceil(len(rs) * share)))
    # at least 1 row per slice: a scoped run must re-check the slice it works on
    got = {r["id"] for r in out}
    by_slice = {}
    for part in sorted(by_part):
        for r in sorted(by_part[part], key=lambda r: r["id"]):
            by_slice.setdefault(r.get("slice") or "", []).append(r)
    for sid in sorted(by_slice):
        rs = by_slice[sid]
        if not any(r["id"] in got for r in rs):
            r = rnd.choice(rs)
            out.append(r)
            got.add(r["id"])
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gaps_dir")
    ap.add_argument("--round", type=int, required=True)
    ap.add_argument("--share", type=float, default=0.2)
    args = ap.parse_args()
    rows = list_rows(args.gaps_dir)
    got = pick(rows, args.share, args.round)
    path = os.path.join(args.gaps_dir, "review", f"sample-round-{args.round}.json")
    save_json(path, got)
    total = sum(1 for r in rows if r.get("status") == "confirmed")
    print(f"picked {len(got)} of {total} confirmed rows -> {path}")
    for r in got:
        print(f"  {r['id']}")


if __name__ == "__main__":
    main()
