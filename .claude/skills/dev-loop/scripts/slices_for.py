#!/usr/bin/env python3
"""Resolve a module name, slice ids, or Atlas issue titles to the slices a batch must run.

    python3 slices_for.py --work <work> --module task-list
    python3 slices_for.py --work <work> --slice slice.task-list-clone,slice.task-list-delete
    python3 slices_for.py --work <work> --atlas-titles titles.json   # {key: title}

`--atlas-titles` reads a small JSON file of {issue_key: issue_title} (an agent makes this with
list_issues; this script has no network call of its own, so it never guesses an Atlas fact). A
title holding `[slice.<id>]` resolves to that slice; a title with no bracket is skipped and
printed to stderr, so a caller can see an issue that cannot be resolved.

Prints one JSON object to stdout:
    {
      "module": "<module, if known>",
      "slices": [
        {"slice": "slice.x", "level": "main", "gaps": [...], "severity": "normal", "needs_pm": false},
        {"slice": "slice.x-edge", "level": "edge", "gaps": [...], "severity": "part-way", "needs_pm": true}
      ],
      "later": ["<edge tickets of a feature still at depth small, with --book>"]
    }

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


def slices_from_module(work, module):
    grouped = common.slices_in_module(work, module)
    if not grouped:
        sys.exit(f"no confirmed gaps for module {module!r} in {work}/gaps/gaps.json")
    return grouped


def slices_from_ids(work, slice_ids):
    out = {}
    all_rows = common.gaps_rows(work)
    for sid in slice_ids:
        rows = common.levels.slice_rows(all_rows, sid)
        if not rows:
            sys.exit(f"no confirmed gaps for slice {sid!r} in {work}/gaps/gaps.json")
        out[sid] = rows
    return out


def slices_from_atlas_titles(work, titles_path):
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
    return slices_from_ids(work, slice_ids)


def to_result(module, grouped, book=None):
    """One entry per ticket: a slice's main rows, and '<slice>-edge' for its edge rows (write-prd's
    levels.py). With the book, an edge ticket whose feature is still at depth small waits in `later`."""
    depths = common.levels.feature_depths(book) if book else {}
    slices, later = [], []
    for sid, rows in grouped.items():
        level = common.levels.ticket_level(sid, rows)
        if level == "edge" and not all(common.levels.edge_open(r, depths) for r in rows):
            later.append(sid)
            continue
        slices.append({
            "slice": sid,
            "level": level,
            "gaps": [r["id"] for r in rows],
            "severity": common.slice_severity(rows),
            "needs_pm": common.slice_needs_pm(rows),
        })
    slices.sort(key=lambda s: s["slice"])
    return {"module": module, "slices": slices, "later": sorted(later)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", required=True)
    ap.add_argument("--module")
    ap.add_argument("--slice", help="comma-separated slice ids")
    ap.add_argument("--atlas-titles", help="path to a {key: title} JSON file")
    ap.add_argument("--book", help="the book, so an edge ticket of a feature still at depth small waits")
    args = ap.parse_args()

    if sum(bool(x) for x in (args.module, args.slice, args.atlas_titles)) != 1:
        sys.exit("pass exactly one of --module, --slice, --atlas-titles")

    if args.module:
        grouped = slices_from_module(args.work, args.module)
        module = args.module
    elif args.slice:
        ids = [s.strip() for s in args.slice.split(",") if s.strip()]
        grouped = slices_from_ids(args.work, ids)
        modules = {common.module_of(r["book_id"]) for rows in grouped.values() for r in rows}
        module = modules.pop() if len(modules) == 1 else None
    else:
        grouped = slices_from_atlas_titles(args.work, args.atlas_titles)
        modules = {common.module_of(r["book_id"]) for rows in grouped.values() for r in rows}
        module = modules.pop() if len(modules) == 1 else None

    print(json.dumps(to_result(module, grouped, args.book), indent=2))


if __name__ == "__main__":
    main()
