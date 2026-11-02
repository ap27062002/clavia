#!/usr/bin/env python3
"""Joins candidates with what the confirm agents wrote, into gaps.json and gaps.md.

    python3 scripts/join.py <gaps-dir> [--also <main gaps.json>]

Reads <gaps-dir>/candidates.json and every <gaps-dir>/done/<part>.json.
--also: a scratch folder (one night's rows) is joined alone, but a drop there may say
"same as" a row of the main gap list; that row is looked up in this file too.
A row in done/ replaces the candidate with the same id. A done row with a new id is a gap
the agent found by itself, and is added. Run it again any time; it rebuilds both files.
"""
import argparse
import glob
import os
import re
import sys
from collections import Counter

from common import KINDS, ROW_KEYS, SEVERITIES, cell, load_json, save_json

SAME_AS = re.compile(r"^\s*same[\s-]as\s+(\S+)", re.IGNORECASE)


def chunk_base(part_name):
    """todo.19: part-1-billing-3 -> part-1-billing: chunk.py's own chunks of one part."""
    return re.sub(r"-\d+$", "", part_name)


def join(gaps_dir, also=None):
    cand = load_json(os.path.join(gaps_dir, "candidates.json"))
    also_rows = {r["id"]: r for r in load_json(also)["rows"]} if also else {}
    rows = {r["id"]: r for r in cand["rows"]}
    problems, owner = [], {}
    for path in sorted(glob.glob(os.path.join(gaps_dir, "done", "*.json"))):
        name = os.path.basename(path)
        got = load_json(path)
        got = got.get("rows", []) if isinstance(got, dict) else got
        for r in got:
            rid = r.get("id")
            if not rid:
                problems.append(f"{name}: a row has no id")
                continue
            if rid in owner and chunk_base(owner[rid][:-len(".json")]) != chunk_base(name[:-len(".json")]):
                problems.append(f"{rid}: written by both {owner[rid]} and {name}")
                continue
            # two chunks of one part (todo.3) can both touch an id their split put
            # on the border; the later chunk file wins, not a refused write (todo.19)
            owner[rid] = name
            old = rows.get(rid, {})
            rows[rid] = {k: r.get(k, old.get(k, "")) for k in ROW_KEYS}
            if "feature" not in r and "feature" not in old:
                del rows[rid]["feature"]    # confirmed before rows named a feature: check.py R3 lists it
    # a gap two confirmers both found can get dropped twice, each "same as" the
    # other, so neither is ever confirmed; list that instead of losing it (todo.19)
    same_as_unconfirmed = []
    for r in rows.values():
        if r.get("status") != "dropped":
            continue
        m = SAME_AS.match(r.get("reason") or "")
        if not m:
            continue
        ref = m.group(1).rstrip(".,;:")
        target = rows.get(ref) or also_rows.get(ref)
        if target is None:
            same_as_unconfirmed.append(f"{r['id']}: dropped as same as {ref}, which is not a row at all")
        elif target.get("status") != "confirmed":
            same_as_unconfirmed.append(f"{r['id']}: dropped as same as {ref}, which is '{target.get('status')}', not confirmed")
    problems += sorted(same_as_unconfirmed)
    head = {k: v for k, v in cand.items() if k != "rows"}
    out = sorted(rows.values(), key=lambda r: (SEVERITIES.index(r["severity"]) if r["severity"] in SEVERITIES else 99,
                                               r["part"], r["kind"], r["id"]))
    save_json(os.path.join(gaps_dir, "gaps.json"), dict(head, rows=out))
    with open(os.path.join(gaps_dir, "gaps.md"), "w") as fh:
        fh.write(markdown(head, out))
    return problems


def count_table(title, counter, order=None):
    keys = [k for k in (order or sorted(counter)) if counter.get(k)]
    if not keys:
        return f"No confirmed rows by {title} yet.\n"
    lines = [f"| {title} | rows |", "|---|---|"] + [f"| {k} | {counter[k]} |" for k in keys]
    return "\n".join(lines) + "\n"


def markdown(head, rows):
    conf = [r for r in rows if r["status"] == "confirmed"]
    cand = [r for r in rows if r["status"] == "candidate"]
    drop = [r for r in rows if r["status"] == "dropped"]
    out = ["# Gaps between the code and the target book", "",
           "Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.", "",
           f"- Target book: `{head.get('book')}`",
           f"- As-built book: `{head.get('as_built') or 'none'}`",
           f"- Inventory: `{head.get('inventory')}`",
           f"- Made: {head.get('made_at')}", "",
           f"**{len(conf)} confirmed, {len(cand)} still to check, {len(drop)} dropped.**", "",
           "## Counts", "",
           count_table("severity", Counter(r["severity"] for r in conf), SEVERITIES),
           count_table("kind", Counter(r["kind"] for r in conf), list(KINDS)),
           count_table("slice", Counter(r["slice"] for r in conf)),
           count_table("part", Counter(r["part"] for r in conf))]
    header = "| id | kind | book id | target says | code does | source | slice |\n|---|---|---|---|---|---|---|"
    for sev in SEVERITIES:
        group = [r for r in conf if r["severity"] == sev]
        if group:
            out += [f"## Confirmed: {sev} ({len(group)})", "", header]
            out += [f"| {cell(r['id'])} | {cell(r['kind'])} | {cell(r['book_id'])} | {cell(r['target_says'])} | "
                    f"{cell(r['code_does'])} | {cell(r['source'])} | {cell(r['slice'])} |" for r in group]
            out.append("")
    if cand:
        out += [f"## Still to check ({len(cand)})", "",
                "| id | kind | part | book id | code does | hint |", "|---|---|---|---|---|---|"]
        out += [f"| {cell(r['id'])} | {cell(r['kind'])} | {cell(r['part'])} | {cell(r['book_id'])} | "
                f"{cell(r['code_does'])} | {cell(r['hint'])} |" for r in cand]
        out.append("")
    if drop:
        out += [f"## Dropped ({len(drop)})", "", "| id | reason |", "|---|---|"]
        out += [f"| {cell(r['id'])} | {cell(r['reason'])} |" for r in drop]
        out.append("")
    return "\n".join(out)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gaps_dir")
    ap.add_argument("--also", help="the main gaps.json, when gaps_dir is a scratch folder")
    args = ap.parse_args()
    probs = join(os.path.abspath(args.gaps_dir), os.path.abspath(args.also) if args.also else None)
    for p in probs:
        print("problem:", p)
    print(f"wrote {args.gaps_dir}/gaps.json and gaps.md")
    sys.exit(1 if probs else 0)
