#!/usr/bin/env python3
"""N1 of the nightly run: find.py on tonight's feature, the new gap candidates, and the checked rows.

    python3 new_candidates.py find --book <book> --report <work>/nightly/<date>/report.json -- <find.py flags>
    python3 new_candidates.py count --scratch <work>/nightly/<date>/gaps --book <book> \
        --report <work>/nightly/<date>/report.json
    python3 new_candidates.py todo --scratch <work>/nightly/<date>/gaps --book <book>
    python3 new_candidates.py keep --scratch <work>/nightly/<date>/gaps --book <book> \
        --work <work> --report <work>/nightly/<date>/report.json

--book: the book whose data/gaps.json is the full gap list.

`find` reads tonight's feature from report.json (N0 wrote it) and runs scan-gaps' find.py on
<book> with the flags after `--` (they must name `--out`), plus one `--only` per id of the
feature: the feature id, each of its actions, each action it borrows (pick_feature.py) and each of
their things. Each flag is its own
argument, so no shell has to split a list. Then it keeps, in <out>/candidates.json, only the rows
whose home feature is tonight's (pick_feature.py's home_feature), and the seeded rows with no book
id that find.py kept because they name one of those ids. A thing's own rows go to the feature of
its first action, or, for a thing with no such action, to the first feature its page lists, else
the first feature of its part. So two features never both take a row.

When the inventory names an older version of a file than one on disk, `find` refuses (exit 1) and
names the code reader command: gaps judged against old code are already fixed, or wrong. It reads
that fact from `old_inventory` in find.py's candidates.json (one line per such item), never from
find.py's warning text, so a change to the words cannot turn the refusal off. N1 runs the code
reader first, so this happens only when that step was skipped.

`count` counts the candidates in the scratch candidates.json whose id is not in the gap list. It
sets counts.new_candidates in report.json, so a re-run gives the same number. It never writes
to <work>/gaps/ or the book.

`todo` rewrites the scratch todo/ folder so it holds only the new candidates, one file per part
(`unplaced` for a seeded row). The confirm agents then never spend time on a row the list has.

`keep` reads the scratch gaps.json that scan-gaps' join.py wrote after the confirm agents, and
copies the new rows that were checked (confirmed or dropped, never a row still `candidate`), with
the rows an agent added, into <work>/gaps/done/<feature>-nightly-<date>-confirmed.json, whole
rows, so join.py can add them to <book>/data/gaps.json. A dropped row is kept too, so the same
lead is not checked again. It sets counts.confirmed_gaps, counts.dropped_candidates and
counts.candidates_left. A re-run writes the same file.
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


def _pick_feature():
    spec = importlib.util.spec_from_file_location("nightly_pick_feature", os.path.join(HERE, "pick_feature.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _list_ids(book):
    """The ids of the full gap list, <book>/data/gaps.json. A book with no list stops, as a missing file did."""
    data = _scan_common().data
    if not os.path.isfile(data.path(book, "gaps")):
        raise ValueError(f"no gap rows: {data.path(book, 'gaps')} does not exist")
    return {r.get("id") for r in data.load(book, "gaps")}


def _rows(path):
    with open(path, encoding="utf-8") as fh:
        got = json.load(fh)
    rows = got.get("rows") if isinstance(got, dict) else got
    if not isinstance(rows, list):
        raise ValueError(f"{path} has no rows list")
    return rows


def _report(path, *keys):
    with open(path, encoding="utf-8") as fh:
        rep = json.load(fh)
    if not isinstance(rep, dict) or any(not rep.get(k) for k in keys):
        raise ValueError(f"{path} has no {' or '.join(keys)}: run N0 (pick_feature.py) first")
    return [rep[k] for k in keys]


def only_ids(B, feature, pf):
    """The --only prefixes for find.py: the feature id, its actions, the actions it borrows from other
    features, and their things. keep_feature then drops a borrowed action's rows homed elsewhere."""
    return [feature] + pf.feature_actions(B, feature) + pf.borrowed_actions(B, feature) + pf.feature_things(B, feature)


def keep_feature(candidates_json, B, feature, pf):
    """Drops the rows whose home feature (pick_feature's home_feature) is another one. A row with
    no book id stays: find.py kept it because its text names one of tonight's ids.
    Returns how many stayed."""
    homes = pf.thing_homes(B)
    with open(candidates_json, encoding="utf-8") as fh:
        got = json.load(fh)
    got["rows"] = [r for r in got.get("rows") or []
                   if not r.get("book_id") or pf.home_feature(B, r["book_id"], homes) == feature]
    _scan_common().save_json(candidates_json, got)
    return len(got["rows"])


def find(book, report, flags):
    (feature,) = _report(report, "feature")
    if "--out" not in flags:
        raise ValueError("find.py's flags must name --out <work>/nightly/<date>/gaps")
    out = flags[flags.index("--out") + 1]
    pf = _pick_feature()
    B = pf.parse.parse(book)
    only = [w for i in only_ids(B, feature, pf) for w in ("--only", i)]
    got = subprocess.run([sys.executable, FIND_PY, book, *flags, *only], capture_output=True, text=True, errors="replace")
    sys.stdout.write(got.stdout)
    sys.stderr.write(got.stderr)
    if got.returncode != 0:
        return got.returncode
    with open(os.path.join(out, "candidates.json"), encoding="utf-8") as fh:
        stale = json.load(fh).get("old_inventory") or []
    if stale:
        inv = flags[flags.index("--inventory") + 1] if "--inventory" in flags else "<work>/inventory.json"
        print(f"refused: the inventory names an older version than the code on disk, for {len(stale)} items, so "
              f"tonight's gaps would be judged against old code. Run the code reader first, then N1 again: "
              f"python3 <plugin>/skills/write-prd/readers/unifyapps/read.py --out {os.path.dirname(inv) or '.'} --previous {inv}")
        return 1
    print(f"{keep_feature(os.path.join(out, 'candidates.json'), B, feature, pf)} candidates of {feature}")
    return 0


def new_ids(scratch, book):
    known = _list_ids(book)
    return sorted(r["id"] for r in _rows(os.path.join(scratch, "candidates.json"))
                  if r.get("id") and r["id"] not in known)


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


def count(scratch, book, report):
    ids = new_ids(scratch, book)
    _set_counts(report, new_candidates=len(ids))
    return ids


def todo(scratch, book):
    """Only the new candidates go to the confirm agents: one todo/<part>.json per part."""
    ids = set(new_ids(scratch, book))
    rows = [r for r in _rows(os.path.join(scratch, "candidates.json")) if r.get("id") in ids]
    folder = os.path.join(scratch, "todo")
    os.makedirs(folder, exist_ok=True)
    for name in os.listdir(folder):
        if name.endswith(".json"):
            os.remove(os.path.join(folder, name))
    written = {}
    for r in rows:
        written.setdefault(r.get("part") or "unplaced", []).append(r)
    for name, mine in written.items():
        with open(os.path.join(folder, f"{name}.json"), "w", encoding="utf-8") as fh:
            json.dump(mine, fh, indent=1)
    return {name: len(mine) for name, mine in sorted(written.items())}


def done_path(work, feature, date):
    return os.path.join(work, "gaps", "done", f"{feature}-nightly-{date}-confirmed.json")


def keep(scratch, book, work, report):
    """Copies the checked new rows into <work>/gaps/done/, whole, and counts them."""
    feature, date = _report(report, "feature", "date")
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        raise ValueError(f"date {date!r} is not yyyy-mm-dd")
    path = done_path(work, feature, date)
    # a re-run after join.py: the rows this file wrote are in data/gaps.json now, and still ours
    mine = {r.get("id") for r in _rows(path)} if os.path.exists(path) else set()
    known = _list_ids(book) - mine
    joined = os.path.join(scratch, "gaps.json")
    if not os.path.exists(joined):
        raise ValueError(f"{joined} is missing: run scan-gaps' join.py on the scratch folder first")
    candidate_ids = {r.get("id") for r in _rows(os.path.join(scratch, "candidates.json"))}
    sent = candidate_ids - known
    new = [r for r in _rows(joined) if r.get("id") and r["id"] not in known
           and (r["id"] in sent or r["id"] not in candidate_ids)]  # or a row an agent added
    checked = [r for r in new if r.get("status") in ("confirmed", "dropped")]
    _scan_common().save_json(path, {"rows": checked})
    got = {"confirmed_gaps": sum(r["status"] == "confirmed" for r in checked),
           "dropped_candidates": sum(r["status"] == "dropped" for r in checked),
           "candidates_left": len(new) - len(checked), "path": path}
    _set_counts(report, **{k: v for k, v in got.items() if k != "path"})
    return got


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    o = sub.add_parser("find")
    o.add_argument("--book", required=True)
    o.add_argument("--report", required=True)
    o.add_argument("find_flags", nargs=argparse.REMAINDER, help="-- then find.py's own flags")
    c = sub.add_parser("count")
    for k in ("--scratch", "--book", "--report"):
        c.add_argument(k, required=True)
    t = sub.add_parser("todo")
    for k in ("--scratch", "--book"):
        t.add_argument(k, required=True)
    k_ = sub.add_parser("keep")
    for k in ("--scratch", "--book", "--work", "--report"):
        k_.add_argument(k, required=True)
    a = ap.parse_args()
    try:
        if a.cmd == "find":
            flags = a.find_flags[1:] if a.find_flags[:1] == ["--"] else a.find_flags
            sys.exit(find(a.book, a.report, flags))
        elif a.cmd == "count":
            print(f"{len(count(a.scratch, a.book, a.report))} new gap candidates")
        elif a.cmd == "todo":
            got = todo(a.scratch, a.book)
            print(", ".join(f"{n} new candidates in todo/{p}.json" for p, n in got.items()) or "0 new candidates")
        else:
            got = keep(a.scratch, a.book, a.work, a.report)
            print(f"{got['confirmed_gaps']} confirmed, {got['dropped_candidates']} dropped, "
                  f"{got['candidates_left']} left unchecked -> {got['path']}")
    except (OSError, ValueError, _scan_common().data.DataError) as e:
        print(f"refused: {e}")
        sys.exit(1)
