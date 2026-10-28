#!/usr/bin/env python3
"""N1 of the nightly run: the --only list for a part, and the count of new gap candidates.

    python3 new_candidates.py only --book <book> --part <part>
    python3 new_candidates.py count --scratch <work>/nightly/<date>/gaps --gaps <work>/gaps/gaps.json \
        --part <part> --report <work>/nightly/<date>/report.json

`only` prints `--only <thing> --only <thing> ...` on one line, one per thing folder under
<book>/<part>/ (a thing's folder name is its id, so it is the prefix of every id on its pages).
A part with no thing folders is refused, so find.py never runs on the whole book by mistake.

`count` reads the candidates.json that find.py wrote in the scratch folder, and counts the
candidates whose id is not in gaps.json, in this part or unplaced (a seeded finding that
names a thing of the part). It sets counts.new_candidates in report.json, so a re-run gives
the same number. It never writes to <work>/gaps/. A person confirms the candidates later,
with a full scan-gaps run.
"""
import argparse
import json
import os
import sys


def things(book, part):
    folder = os.path.join(book, part)
    if not os.path.isdir(folder):
        return []
    return sorted(n for n in os.listdir(folder) if os.path.isdir(os.path.join(folder, n)) and not n.startswith("."))


def _rows(path):
    with open(path, encoding="utf-8") as fh:
        got = json.load(fh)
    rows = got.get("rows") if isinstance(got, dict) else got
    if not isinstance(rows, list):
        raise ValueError(f"{path} has no rows list")
    return rows


def new_ids(scratch, gaps_json, part):
    known = {r.get("id") for r in _rows(gaps_json)}
    return sorted(r["id"] for r in _rows(os.path.join(scratch, "candidates.json"))
                  if r.get("id") and r["id"] not in known and r.get("part") in (part, "unplaced"))


def count(scratch, gaps_json, part, report):
    ids = new_ids(scratch, gaps_json, part)
    rep = {}
    if os.path.exists(report):
        with open(report, encoding="utf-8") as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError(f"{report} is not a JSON object")
    rep.setdefault("counts", {})["new_candidates"] = len(ids)
    with open(report, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)
    return ids


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    o = sub.add_parser("only")
    o.add_argument("--book", required=True)
    o.add_argument("--part", required=True)
    c = sub.add_parser("count")
    for k in ("--scratch", "--gaps", "--part", "--report"):
        c.add_argument(k, required=True)
    a = ap.parse_args()
    if a.cmd == "only":
        names = things(a.book, a.part)
        if not names:
            print(f"refused: {os.path.join(a.book, a.part)} has no thing folders")
            sys.exit(1)
        print(" ".join(f"--only {n}" for n in names))
    else:
        try:
            ids = count(a.scratch, a.gaps, a.part, a.report)
        except (OSError, ValueError) as e:
            print(f"refused: {e}")
            sys.exit(1)
        print(f"{len(ids)} new gap candidates")
