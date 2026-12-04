#!/usr/bin/env python3
"""Joins candidates with what the confirm agents wrote, into the gap list and gaps.md.

    python3 scripts/join.py <gaps-dir> [--also <book>]

Reads <gaps-dir>/candidates.json and every <gaps-dir>/done/<part>.json.
The full list's folder (<work>/gaps, the default of find.py) writes its rows to <book>/data/gaps.json through
write-prd's data.py; its book is read from the folder's path (common.list_book). Any other folder (a scoped
run's, a night's scratch folder) writes its own <gaps-dir>/gaps.json. gaps.md is always written in <gaps-dir>.
--also: a scratch folder (one night's rows) is joined alone, but a drop there may say
"same as" a row of the main gap list; that row is looked up in this book's data/gaps.json too.
A row in done/ replaces the candidate with the same id. A done row with a new id is a gap
the agent found by itself, and is added. Run it again any time; it rebuilds both files.
A scoped run's own folder (<gaps>/only-<scope>/, from find.py --only) is joined the same way, with
the full list as --also. Then its checked rows are sent to the full list (to_full_list), because
every reader of the gap list reads <book>/data/gaps.json.
"""
import argparse
import glob
import os
import re
import sys
from collections import Counter

from common import (HAZARD_ID, KINDS, ROW_KEYS, SEVERITIES, cell, data, list_book, load_json, save_json,
                    scope_folder)

SAME_AS = re.compile(r"^\s*same[\s-]as\s+(\S+)", re.IGNORECASE)


def chunk_base(part_name):
    """todo.19: part-1-billing-3 -> part-1-billing: chunk.py's own chunks of one part."""
    return re.sub(r"-\d+$", "", part_name)


def no_reader(rows):
    """A trap's harm depends on what reads the value next, so a confirmed trap row must say (#208)."""
    return [f"{r['id']}: a confirmed trap row names no reader: say what reads the value next and what it does with it"
            for r in rows if r["id"].startswith(HAZARD_ID) and r.get("status") == "confirmed"
            and not str(r.get("reader") or "").strip()]


def to_live_id(r, renamed):
    """A done row written on a book id the book has since renamed, moved to the live id: its `book_id`, and the
    book id inside its row id (`<kind>:<old>`, `<kind>:<old>.<part>`, `<kind>:<old>@<site>`). A close a person made
    on the old id then closes the live candidate, and is not lost while that candidate opens again with no
    word (#266). `renamed` is find.py's {old id: live id} for this run. The old id is read from the row id too:
    write-prd's rename_ids.py moves `book_id` in done/ but keeps the row id, so after it `book_id` is already live."""
    kind, _, rest = (r.get("id") or "").partition(":")
    in_id = [o for o in renamed if rest == o or (rest.startswith(o) and rest[len(o):len(o) + 1] in (".", "@", "~"))]
    if in_id:
        old = max(in_id, key=len)
        r = dict(r, id=f"{kind}:{renamed[old]}{rest[len(old):]}")
    live = renamed.get(r.get("book_id") or "")
    return dict(r, book_id=live) if live else r


def done_rows(path):
    """The rows of one done/<part>.json: a list, or {"rows": [...]}."""
    got = load_json(path)
    return got.get("rows", []) if isinstance(got, dict) else got


def full_list(gaps_dir, cand):
    """The full list's folder when this is a scoped run's own folder (<gaps>/only-<scope>/), else None. A scoped
    run in a scratch folder (--out) is joined alone; whoever made it sends its rows on (lead-loop does)."""
    only = cand.get("only") or []
    return os.path.dirname(gaps_dir) if only and os.path.basename(gaps_dir) == scope_folder(only) else None


def to_full_list(gaps_dir, main, rows, head):
    """Sends a scoped run's checked rows to the full list, and joins it again (#227). Every reader of the gap list
    (check-today, dev-loop, lead-loop) reads <book>/data/gaps.json, so a row checked only in the scope's folder reached
    none of them. The rows go in <gaps>/done/<scope folder>.json, a file of this scope's own, so no other run's
    file is written over. A row a done file of the full list already holds keeps its home there: change it there.
    So a row closed there (`fixed: ...`) stays closed when the scope is joined again."""
    name = os.path.basename(gaps_dir) + ".json"
    path = os.path.join(main, "done", name)
    held = {r.get("id") for other in glob.glob(os.path.join(main, "done", "*.json")) for r in done_rows(other)}
    mine = done_rows(path) if os.path.exists(path) else []
    new = [r for r in rows if r.get("status") in ("confirmed", "dropped") and r["id"] not in held]
    if new:
        save_json(path, mine + new)
    book = list_book(main)
    if not new and not (book and os.path.isfile(data.path(book, "gaps"))):
        return []
    return [f"full list: {p}" for p in join(main, head={k: v for k, v in head.items() if k != "only"})]


def join(gaps_dir, also=None, head=None):
    """`head` is for a full list with no candidates.json yet: only scoped runs fed it, so it takes their head, and
    keeps it as a candidates.json of no rows, so check.py finds the book and inventory. `also`: the book whose
    data/gaps.json a "same as" drop may point into."""
    path = os.path.join(gaps_dir, "candidates.json")
    if not os.path.exists(path) and head is not None:
        save_json(path, dict(head, rows=[]))
    cand = load_json(path)
    main = full_list(gaps_dir, cand)
    if main and also is None:
        also = list_book(main)
    try:
        also_rows = {r["id"]: r for r in data.load(also, "gaps")} if also else {}
    except data.DataError as e:
        return [f"the main gap list cannot be read: {e}"]
    rows = {r["id"]: r for r in cand["rows"]}
    renamed = cand.get("renamed") or {}
    problems, owner, written_as = [], {}, {}
    for path in sorted(glob.glob(os.path.join(gaps_dir, "done", "*.json"))):
        name = os.path.basename(path)
        for r in done_rows(path):
            was = r.get("id")
            r = to_live_id(r, renamed)
            rid = r.get("id")
            if not rid:
                problems.append(f"{name}: a row has no id")
                continue
            if written_as.get(rid, (was,))[0] != was:
                # two rows written on different ids (a -> c and b -> c, or an old id and its live id) both moved
                # onto one live row: which one holds is a person's call, so neither replaces the other in silence
                first, where = written_as[rid]
                problems.append(f"{rid}: {where} row {first} and {name} row {was} both move onto it after a rename. "
                                f"Keep one: drop the other with a reason, or give it its own id")
                continue
            written_as[rid] = (was, name)
            if rid in owner and chunk_base(owner[rid][:-len(".json")]) != chunk_base(name[:-len(".json")]):
                problems.append(f"{rid}: written by both {owner[rid]} and {name}")
                continue
            # two chunks of one part (todo.3) can both touch an id their split put
            # on the border; the later chunk file wins, not a refused write (todo.19)
            owner[rid] = name
            old = rows.get(rid, {})
            if r.get("severity") == "money":
                r = dict(r, severity="one-way-door")   # money left the severity list (data.SEVERITIES): it is a one-way door
            rows[rid] = {k: r.get(k, old.get(k, "")) for k in ROW_KEYS}
            if "feature" not in r and "feature" not in old:
                del rows[rid]["feature"]    # confirmed before rows named a feature: check.py R3 lists it
            if not rows[rid]["reader"]:
                del rows[rid]["reader"]     # only a trap row names one
            if not rows[rid]["fixed_by"]:
                del rows[rid]["fixed_by"]   # only a fixed row names one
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
        # a scoped or scratch folder lists the target again as a candidate, while the main list holds it
        # confirmed: either copy being confirmed is enough, so the folder's own copy never hides it (#277)
        copies = [t for t in (rows.get(ref), also_rows.get(ref)) if t is not None]
        if not copies:
            same_as_unconfirmed.append(f"{r['id']}: dropped as same as {ref}, which is not a row at all")
        elif not any(t.get("status") == "confirmed" for t in copies):
            same_as_unconfirmed.append(f"{r['id']}: dropped as same as {ref}, which is '{copies[0].get('status')}', not confirmed")
    problems += sorted(same_as_unconfirmed)
    problems += sorted(no_reader(rows.values()))
    head = {k: v for k, v in cand.items() if k != "rows"}
    out = sorted(rows.values(), key=lambda r: (SEVERITIES.index(r["severity"]) if r["severity"] in SEVERITIES else 99,
                                               r["part"], r["kind"], r["id"]))
    book = list_book(gaps_dir)
    if book:
        # a row write-back closed (status fixed, fixed_by its change) lives only in data/gaps.json, not in done/:
        # keep it, so joining again never opens a gap that was fixed
        try:
            closed = {r["id"]: r for r in data.load(book, "gaps") if r.get("status") == "fixed"}
        except data.DataError:
            closed = {}
        out = [closed.pop(r["id"], r) for r in out] + list(closed.values())
        try:
            data.save(book, "gaps", out)
        except data.DataError as e:
            return problems + [f"{data.path(book, 'gaps')} not written: {e}"]
    else:
        save_json(os.path.join(gaps_dir, "gaps.json"), dict(head, rows=out))
    with open(os.path.join(gaps_dir, "gaps.md"), "w") as fh:
        fh.write(markdown(head, out))
    if main:
        problems += to_full_list(gaps_dir, main, out, head)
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
    ap.add_argument("--also", help="the book whose data/gaps.json is the main gap list, when gaps_dir is a scratch folder")
    args = ap.parse_args()
    gaps_dir = os.path.abspath(args.gaps_dir)
    probs = join(gaps_dir, os.path.abspath(args.also) if args.also else None)
    for p in probs:
        print("problem:", p)
    book = list_book(gaps_dir)
    print(f"wrote {data.path(book, 'gaps') if book else os.path.join(args.gaps_dir, 'gaps.json')} and "
          f"{os.path.join(args.gaps_dir, 'gaps.md')}")
    sys.exit(1 if probs else 0)
