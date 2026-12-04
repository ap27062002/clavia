#!/usr/bin/env python3
"""Resolve a module name, slice ids, or Atlas issue titles to the slices a batch must run.

    python3 slices_for.py --work <work> --module task-list
    python3 slices_for.py --work <work> --slice slice.task-list-clone,slice.task-list-delete
    python3 slices_for.py --work <work> --atlas-titles titles.json   # {key: title}

The gap rows are read from <book>/data/gaps.json (`--book`, default folders.book).

`--atlas-titles` reads a small JSON file of {issue_key: issue_title} (an agent makes this with
list_issues; this script has no network call of its own, so it never guesses an Atlas fact). A
title holding `[slice.<id>]` resolves to that slice; a title with no bracket is skipped and
printed to stderr, so a caller can see an issue that cannot be resolved.

Prints one JSON object to stdout:
    {
      "module": "<module, if known>",
      "slices": [
        {"slice": "slice.x", "level": "main", "gaps": [...], "severity": "normal", "needs_pm": false,
         "rules": 3, "waits_on": []},
        {"slice": "slice.x-edge", "level": "edge", "gaps": [...], "severity": "part-way", "needs_pm": true,
         "rules": 1, "waits_on": ["q.x"]}
      ],
      "later": ["<edge tickets of a feature still at depth small, with --book>"],
      "too_big": [{"slice": "slice.y", "rules": 31}]
    }

With --book, each slice also says how many book rules it reaches (`rules`) and which open one-way
questions block them (`waits_on`). A slice that waits on one needs the PM (`needs_pm` true). A slice
that reaches more than levels.TICKET_RULES_CAP rules is not in `slices`: it is in `too_big`, to be
split in the book first. Both rules live in write-prd's levels.py. Without --book none of this is
known: `rules` and `waits_on` are left out, and `too_big` is empty.

Exit 1 when a named slice or module has no confirmed gap rows (nothing to run).
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import atlas_common as common  # noqa: E402

TITLE_RE = re.compile(r"\[(slice\.[a-z0-9-]+)\]")


def slices_from_module(work, module, book=None):
    grouped = common.slices_in_module(work, module, book=book)
    if not grouped:
        sys.exit(f"no confirmed gaps for module {module!r} in {common.gaps_book(work, book)}/data/gaps.json")
    return grouped


def slices_from_ids(work, slice_ids, book=None):
    out = {}
    all_rows = common.gaps_rows(work, None, book)
    for sid in slice_ids:
        rows = common.levels.slice_rows(all_rows, sid, ("confirmed",), slice_ids)
        if not rows:
            sys.exit(f"no confirmed gaps for slice {sid!r} in {common.gaps_book(work, book)}/data/gaps.json")
        out[sid] = rows
    return out


def slices_from_atlas_titles(work, titles_path, book=None):
    with open(titles_path, encoding="utf-8") as fh:
        titles = json.load(fh)
    slice_ids = []
    for key, title in titles.items():
        m = TITLE_RE.search(title)
        if not m:
            print(f"slices_for: cannot resolve Atlas issue {key} (title has no [slice.*]): {title}",
                  file=sys.stderr)
            continue
        slice_ids.append(m.group(1))
    if not slice_ids:
        sys.exit("no Atlas title resolved to a slice id")
    return slices_from_ids(work, slice_ids, book)


def module_of_tickets(work, grouped, book=None):
    """The one module these tickets' slices sit under, or None when they sit under two. Each slice is
    placed by all its rows (`slice_module`), as filing places it, never by one ticket's rows."""
    rows = common.gaps_rows(work, None, book)
    slices = {r["slice"] for mine in grouped.values() for r in mine}
    modules = {common.slice_module([r for r in rows if r.get("slice") == sid]) for sid in slices}
    return modules.pop() if len(modules) == 1 else None


def to_result(module, grouped, book=None):
    """One entry per ticket: a slice's main rows, and '<slice>-edge' for its edge rows (write-prd's
    levels.py). With the book, an edge ticket whose feature is still at depth small waits in `later`;
    a ticket that reaches too many book rules goes to `too_big`; a ticket whose rules a waiting
    one-way question blocks gets `waits_on` and needs the PM."""
    depths = common.levels.feature_depths(book) if book else {}
    B = common.parsed_book(book) if book else None
    slices, later, too_big = [], [], []
    for sid, rows in grouped.items():
        level = common.levels.ticket_level(sid, rows)
        if level == "edge" and not all(common.levels.edge_open(r, depths) for r in rows):
            later.append(sid)
            continue
        entry = {
            "slice": sid,
            "level": level,
            "gaps": [r["id"] for r in rows],
            "severity": common.slice_severity(rows),
            "needs_pm": common.slice_needs_pm(rows, book),
        }
        if B is not None:
            rules = len(common.levels.slice_rules(B, rows))
            if rules > common.levels.TICKET_RULES_CAP:
                too_big.append({"slice": sid, "rules": rules})
                continue
            entry["rules"] = rules
            entry["waits_on"] = common.levels.slice_waits_on(B, rows)
            entry["needs_pm"] = entry["needs_pm"] or bool(entry["waits_on"])
        slices.append(entry)
    slices.sort(key=lambda s: s["slice"])
    return {"module": module, "slices": slices, "later": sorted(later),
            "too_big": sorted(too_big, key=lambda t: t["slice"])}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", required=True)
    ap.add_argument("--module")
    ap.add_argument("--slice", help="comma-separated slice ids")
    ap.add_argument("--atlas-titles", help="path to a {key: title} JSON file")
    ap.add_argument("--book", help="the book, whose data/gaps.json holds the gap rows, so an edge ticket of a feature still at depth small waits, a ticket "
                                   "on too many rules is too big, and a ticket on an unanswered one-way question waits; "
                                   "default: folders.book in product-book.json")
    args = ap.parse_args()
    args.book = args.book or common.book_folder()

    if sum(bool(x) for x in (args.module, args.slice, args.atlas_titles)) != 1:
        sys.exit("pass exactly one of --module, --slice, --atlas-titles")

    if args.module:
        grouped = slices_from_module(args.work, args.module, args.book)
        module = args.module
    elif args.slice:
        ids = [s.strip() for s in args.slice.split(",") if s.strip()]
        grouped = slices_from_ids(args.work, ids, args.book)
        module = module_of_tickets(args.work, grouped, args.book)
    else:
        grouped = slices_from_atlas_titles(args.work, args.atlas_titles, args.book)
        module = module_of_tickets(args.work, grouped, args.book)

    print(json.dumps(to_result(module, grouped, args.book), indent=2))


if __name__ == "__main__":
    main()
