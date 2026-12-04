#!/usr/bin/env python3
"""Drop the open gap rows of every feature a decision takes out of scope.

    python3 drop_out_rows.py <book> <gaps-dir> [--decision <dec id>]

A decision that turns a feature's scope row to `out` lists that row id in its `changes`. Its gap
rows in <gaps-dir> that are still open (candidate or confirmed) then have no work left to do. This
sets each one to `dropped`, reason `out of scope: <decision id>`, in the done/ file that holds it
(or done/out-of-scope.json, for a row only candidates.json has). Then scan-gaps join.py rebuilds
gaps.json. Nothing edits gaps.json by hand. scan-gaps G12 blocks an open row whose feature is not
in scope; this drops it at the moment of the decision, so the row never waits for that check.

--decision carries one decision only. With no --decision, every decision in the book is read.
A second run finds nothing left to drop.
"""
import argparse
import glob
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402
from parse import parse  # noqa: E402

# scan-gaps owns the gap list and its join; it lives beside write-prd.
GAP_SCRIPTS = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(HERE))), "scan-gaps", "scripts")
OPEN = ("candidate", "confirmed")
OWN_FILE = "out-of-scope.json"


def reason(dec):
    return f"out of scope: {dec}"


def out_features(B, only=None):
    """{scope row id: decision id} for each scope row marked out that a decision's `changes` lists."""
    got = {}
    for did, d in sorted(B["decisions"].items()):
        if only and did != only:
            continue
        for rid in md.as_list(d.get("changes")):
            row = B["scope_rows"].get(rid)
            if row and row["in or out"].strip() == "out":
                got[rid] = did
    return got


def load_json(path):
    with open(path) as f:
        return json.load(f)


def save_json(path, data):
    with open(path, "w") as f:
        json.dump(data, f, indent=2)
        f.write("\n")


def join(gaps_dir):
    res = subprocess.run([sys.executable, os.path.join(GAP_SCRIPTS, "join.py"), gaps_dir], capture_output=True, text=True)
    return res.returncode, (res.stdout + res.stderr).strip()


def drop_rows(gaps_dir, want):
    """Write status dropped and its reason for each {row id: reason}, in the done/ file that holds it."""
    done_dir = os.path.join(gaps_dir, "done")
    os.makedirs(done_dir, exist_ok=True)
    left = dict(want)
    for path in sorted(glob.glob(os.path.join(done_dir, "*.json"))):
        data = load_json(path)
        lst = data.get("rows", []) if isinstance(data, dict) else data
        hit = False
        for r in lst:
            if r.get("id") in left:
                r["status"], r["reason"] = "dropped", left.pop(r["id"])
                hit = True
        if hit:
            save_json(path, data)
    if left:
        cand = {r["id"]: r for r in load_json(os.path.join(gaps_dir, "candidates.json")).get("rows", [])}
        own = os.path.join(done_dir, OWN_FILE)
        data = load_json(own) if os.path.isfile(own) else {"rows": []}
        for gid, why in left.items():
            data["rows"].append(dict(cand.get(gid, {"id": gid}), status="dropped", reason=why, found_by="write-prd"))
        save_json(own, data)


def drop_out_rows(book, gaps_dir, only=None):
    """Drop every open gap row whose feature a decision took out. Returns [(row id, reason)]."""
    out = out_features(parse(book), only)
    if not out:
        return []
    code, msg = join(gaps_dir)          # gaps.json must hold every row before we read it
    if code:
        raise SystemExit(f"scan-gaps join.py failed: {msg}")
    # join.py writes the full list to the book's data/gaps.json; a scoped or scratch folder keeps its own gaps.json
    import data
    own = os.path.join(gaps_dir, "gaps.json")
    rows = load_json(own).get("rows", []) if os.path.isfile(own) else data.load(book, "gaps")
    want = {r["id"]: reason(out[r["feature"]]) for r in rows
            if r.get("status") in OPEN and (r.get("feature") or "").strip() in out}
    if want:
        drop_rows(gaps_dir, want)
        code, msg = join(gaps_dir)
        if code:
            raise SystemExit(f"scan-gaps join.py failed: {msg}")
    return sorted(want.items())


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("gaps_dir")
    ap.add_argument("--decision", help="carry this decision only")
    a = ap.parse_args(argv)
    if not os.path.isfile(os.path.join(a.gaps_dir, "candidates.json")):
        print(f"no gap list at {a.gaps_dir}: nothing to drop")
        return 0
    got = drop_out_rows(a.book, a.gaps_dir, a.decision)
    for rid, why in got:
        print(f"dropped {rid}: {why}")
    print(f"{len(got)} open gap rows dropped")
    return 0


if __name__ == "__main__":
    sys.exit(main())
