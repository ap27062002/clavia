#!/usr/bin/env python3
"""N1 of the nightly run: find.py on one part, the new gap candidates, and the checked rows.

    python3 new_candidates.py find --book <book> --part <part> -- <find.py flags>
    python3 new_candidates.py count --scratch <work>/nightly/<date>/gaps --gaps <work>/gaps/gaps.json \
        --part <part> --report <work>/nightly/<date>/report.json
    python3 new_candidates.py todo --scratch <work>/nightly/<date>/gaps --gaps <work>/gaps/gaps.json --part <part>
    python3 new_candidates.py keep --scratch <work>/nightly/<date>/gaps --gaps <work>/gaps/gaps.json \
        --part <part> --work <work> --date <date> --report <work>/nightly/<date>/report.json

`find` runs scan-gaps' find.py on <book> with the flags after `--`, plus one `--only <thing>`
per thing folder under <book>/<part>/ (a thing's folder name is its id, so it is the prefix of
every id on its pages). Each flag is its own argument, so no shell has to split a list.
A part with no thing folders is refused, so find.py never runs on the whole book by mistake.

`count` reads the candidates.json that find.py wrote in the scratch folder, and counts the
candidates whose id is not in gaps.json, in this part or unplaced (a seeded finding that
names a thing of the part). It sets counts.new_candidates in report.json, so a re-run gives
the same number. It never writes to <work>/gaps/.

`todo` rewrites the scratch todo/ folder so it holds only the new candidates: todo/<part>.json
and todo/unplaced.json. The confirm agents then never spend time on a row gaps.json already has.

`keep` reads the scratch gaps.json that scan-gaps' join.py wrote after the confirm agents, and
copies the new rows that were checked (confirmed or dropped, never a row still `candidate`), with the
rows an agent added and the seeded rows it placed in another part, into
<work>/gaps/done/<part>-nightly-<date>-confirmed.json, whole rows, so join.py can add them to
<work>/gaps/gaps.json. A dropped row is kept too, so the same lead is not checked again. It sets
counts.confirmed_gaps, counts.dropped_candidates and counts.candidates_left. A re-run writes the
same file.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
FIND_PY = os.path.join(HERE, "..", "..", "scan-gaps", "scripts", "find.py")


def _scan_common():
    spec = importlib.util.spec_from_file_location(
        "nightly_scan_common", os.path.join(HERE, "..", "..", "scan-gaps", "scripts", "common.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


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


def _set_counts(report, **counts):
    rep = {}
    if os.path.exists(report):
        with open(report, encoding="utf-8") as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError(f"{report} is not a JSON object")
    rep.setdefault("counts", {}).update(counts)
    with open(report, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)


def count(scratch, gaps_json, part, report):
    ids = new_ids(scratch, gaps_json, part)
    _set_counts(report, new_candidates=len(ids))
    return ids


def todo(scratch, gaps_json, part):
    """Only the new candidates go to the confirm agents: todo/<part>.json and todo/unplaced.json."""
    ids = set(new_ids(scratch, gaps_json, part))
    rows = [r for r in _rows(os.path.join(scratch, "candidates.json")) if r.get("id") in ids]
    folder = os.path.join(scratch, "todo")
    os.makedirs(folder, exist_ok=True)
    for name in os.listdir(folder):
        if name.endswith(".json"):
            os.remove(os.path.join(folder, name))
    written = {}
    for name in (part, "unplaced"):
        mine = [r for r in rows if r.get("part") == name]
        if mine:
            with open(os.path.join(folder, f"{name}.json"), "w", encoding="utf-8") as fh:
                json.dump(mine, fh, indent=1)
            written[name] = len(mine)
    return written


def done_path(work, part, date):
    return os.path.join(work, "gaps", "done", f"{part}-nightly-{date}-confirmed.json")


def keep(scratch, gaps_json, part, work, date, report):
    """Copies the checked new rows into <work>/gaps/done/, whole, and counts them."""
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        raise ValueError(f"date {date!r} is not yyyy-mm-dd")
    path = done_path(work, part, date)
    # a re-run after join.py: the rows this file wrote are in gaps.json now, and still ours
    mine = {r.get("id") for r in _rows(path)} if os.path.exists(path) else set()
    known = {r.get("id") for r in _rows(gaps_json)} - mine
    joined = os.path.join(scratch, "gaps.json")
    if not os.path.exists(joined):
        raise ValueError(f"{joined} is missing: run scan-gaps' join.py on the scratch folder first")
    # what tonight sent to the confirm agents; a seeded row they place can move to any part
    cands = _rows(os.path.join(scratch, "candidates.json"))
    candidate_ids = {r.get("id") for r in cands}
    sent = {r.get("id") for r in cands if r.get("part") in (part, "unplaced")} - known
    new = [r for r in _rows(joined) if r.get("id") and r["id"] not in known
           and (r["id"] in sent or r["id"] not in candidate_ids)]  # or a row an agent added
    checked = [r for r in new if r.get("status") in ("confirmed", "dropped")]
    _scan_common().save_json(path, {"rows": checked})
    got = {"confirmed_gaps": sum(r["status"] == "confirmed" for r in checked),
           "dropped_candidates": sum(r["status"] == "dropped" for r in checked),
           "candidates_left": len(new) - len(checked)}
    _set_counts(report, **got)
    return got


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    o = sub.add_parser("find")
    o.add_argument("--book", required=True)
    o.add_argument("--part", required=True)
    o.add_argument("find_flags", nargs=argparse.REMAINDER, help="-- then find.py's own flags")
    c = sub.add_parser("count")
    for k in ("--scratch", "--gaps", "--part", "--report"):
        c.add_argument(k, required=True)
    t = sub.add_parser("todo")
    for k in ("--scratch", "--gaps", "--part"):
        t.add_argument(k, required=True)
    k_ = sub.add_parser("keep")
    for k in ("--scratch", "--gaps", "--part", "--work", "--date", "--report"):
        k_.add_argument(k, required=True)
    a = ap.parse_args()
    if a.cmd in ("todo", "keep"):
        try:
            if a.cmd == "todo":
                got = todo(a.scratch, a.gaps, a.part)
                print(", ".join(f"{n} new candidates in todo/{p}.json" for p, n in got.items()) or "0 new candidates")
            else:
                got = keep(a.scratch, a.gaps, a.part, a.work, a.date, a.report)
                print(f"{got['confirmed_gaps']} confirmed, {got['dropped_candidates']} dropped, "
                      f"{got['candidates_left']} left unchecked -> {done_path(a.work, a.part, a.date)}")
        except (OSError, ValueError) as e:
            print(f"refused: {e}")
            sys.exit(1)
    elif a.cmd == "find":
        names = things(a.book, a.part)
        if not names:
            print(f"refused: {os.path.join(a.book, a.part)} has no thing folders")
            sys.exit(1)
        flags = a.find_flags[1:] if a.find_flags[:1] == ["--"] else a.find_flags
        only = [w for n in names for w in ("--only", n)]
        sys.exit(subprocess.run([sys.executable, FIND_PY, a.book, *flags, *only]).returncode)
    else:
        try:
            ids = count(a.scratch, a.gaps, a.part, a.report)
        except (OSError, ValueError) as e:
            print(f"refused: {e}")
            sys.exit(1)
        print(f"{len(ids)} new gap candidates")
