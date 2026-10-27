#!/usr/bin/env python3
"""Shows one automation's code node bodies, with their own line numbers, and checks a quote.

    python3 scripts/show_code.py <automation.json> [--check "quote"]

A source cell is `alias:path:line "quote"`. The quote must be exactly on that one raw
line of the file, and hold no double quote (the `SRC` regex in `common.py`). A saved
automation's JSON almost always has a double quote on every line, and a Code by
UnifyApps node keeps its own code as a JSON string or a list of line strings inside
that JSON, so "line 212 of the file" is rarely "line 3 of the code a person reads",
and a quote that looks like one line of the code can really cross a line break the
JSON puts in a different place (or not at all). This script prints each code node's
body split the way a person reads it, numbered on its own, so a confirmer can pick
real one-line, no-quote-mark words before writing a source cell. --check reports
whether a candidate quote would even be usable.
Python 3 standard library only. Reads one file.
"""
import argparse
import json
import re
import sys


def code_nodes(path):
    """[(node id, title, lines)] for every node whose inputs hold code: a plain
    string (split on \\n) or a list of line strings, whichever the node uses."""
    with open(path) as fh:
        data = json.load(fh)
    entity = data.get("entity") if isinstance(data.get("entity"), dict) else data
    nodes = entity.get("nodes") or []
    out = []
    for n in nodes:
        inp = n.get("inputs") or {}
        code = inp.get("code")
        if isinstance(code, str) and code.strip():
            lines = code.splitlines()
        elif isinstance(code, list) and code:
            lines = [str(x) for x in code]
        else:
            continue
        out.append((n.get("id", "?"), n.get("title") or n.get("name") or "", lines))
    return out


def quote_ok(quote):
    """A quote a source cell can use: not empty, and no double quote in it."""
    return bool(quote) and '"' not in quote


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("automation_file")
    ap.add_argument("--check", help="a candidate quote: reported with its own line, and whether it is usable")
    args = ap.parse_args()
    nodes = code_nodes(args.automation_file)
    if not nodes:
        print("no code node found in this file")
    found = False
    for node_id, title, lines in nodes:
        print(f"--- node {node_id}{f' ({title})' if title else ''} ---")
        for i, raw in enumerate(lines, 1):
            mark = ""
            if args.check and args.check in raw:
                found = True
                mark = "  <-- here" if quote_ok(args.check) else "  <-- here, but it holds a double quote: not a usable quote"
            print(f"  code line {i}: {raw}{mark}")
    if args.check:
        if not quote_ok(args.check):
            print(f'"{args.check}" holds a double quote; the source regex cannot match it. Pick words with none.')
        elif not found:
            print(f'"{args.check}" was not found on one line of any code node in this file.')


if __name__ == "__main__":
    main()
