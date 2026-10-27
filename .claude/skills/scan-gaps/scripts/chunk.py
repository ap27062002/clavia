#!/usr/bin/env python3
"""Step 2 helper: splits a big todo/<part>.json into chunks of at most <n> rows.

    python3 scripts/chunk.py <gaps-dir> [--max 60]

SKILL.md says to split a part over 60 candidates "into two halves by thing", but a
real run can have 200 to 900 candidates in one part. Doing that split by hand took a
script of its own, every time. This is that script, always.

Rows of one thing (the `book_id`'s thing, or the row's `slice` when it has no book id
yet) are kept in the same chunk, so one agent sees every candidate of a thing together.
A thing with more rows than --max on its own is still cut into pieces of exactly --max,
so one giant thing can never grow a chunk past the limit.

Writes todo/<part>-<n>.json for every part whose todo/<part>.json holds more than --max
rows, removes that single file, and removes any todo/<part>-<n>.json chunk files already
there (a rerun after find.py never leaves a stale chunk from a smaller run).
A part at or under --max is left as todo/<part>.json, untouched.
Python 3 standard library only. Nothing is started; files are only read and written.
"""
import argparse
import glob
import os
import re
import sys

from common import load_json, save_json, thing_of


def group_key(r):
    """The thing to chunk by: the book id's thing, else the slice's thing word,
    else 'unplaced' (a seeded row with neither yet)."""
    bid = (r.get("book_id") or "").strip()
    if bid:
        t = thing_of(bid)
        if t:
            return t
    sl = (r.get("slice") or "").strip()
    if sl.startswith("slice."):
        words = sl[len("slice."):].split("-")
        if words and words[0]:
            return words[0]
    return "unplaced"


def chunks(rows, maximum):
    """Rows in thing-sized groups, in file order; a group over the limit is cut
    into same-size pieces so no chunk ever holds more than `maximum` rows."""
    groups = {}
    order = []
    for r in rows:
        k = group_key(r)
        if k not in groups:
            groups[k] = []
            order.append(k)
        groups[k].append(r)
    out, cur = [], []
    for k in order:
        g = groups[k]
        if len(g) > maximum:
            if cur:
                out.append(cur)
                cur = []
            for i in range(0, len(g), maximum):
                out.append(g[i:i + maximum])
            continue
        if len(cur) + len(g) > maximum:
            out.append(cur)
            cur = []
        cur += g
    if cur:
        out.append(cur)
    return out


def run(gaps_dir, maximum):
    todo = os.path.join(gaps_dir, "todo")
    written, removed = [], []
    for path in sorted(glob.glob(os.path.join(todo, "*.json"))):
        name = os.path.basename(path)[:-len(".json")]
        if re.fullmatch(r".+-\d+", name):
            continue  # an existing chunk; cleared below if its part is re-chunked, else left
        rows = load_json(path)
        if len(rows) <= maximum:
            continue
        for old in glob.glob(os.path.join(todo, f"{name}-*.json")):
            os.remove(old)
            removed.append(os.path.basename(old))
        for n, group in enumerate(chunks(rows, maximum), 1):
            out_path = os.path.join(todo, f"{name}-{n}.json")
            save_json(out_path, group)
            written.append(os.path.basename(out_path))
        os.remove(path)
        removed.append(os.path.basename(path))
    return written, removed


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gaps_dir")
    ap.add_argument("--max", type=int, default=60)
    args = ap.parse_args()
    written, removed = run(args.gaps_dir, args.max)
    if not written:
        print(f"no part has more than {args.max} rows; nothing chunked")
        return
    for r in removed:
        print(f"removed todo/{r}")
    for w in written:
        print(f"wrote todo/{w}")


if __name__ == "__main__":
    main()
