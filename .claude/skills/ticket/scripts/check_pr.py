#!/usr/bin/env python3
"""The PR check: a PR names its ticket, stays inside the ticket's reach, and its proof rows are agreed.

    python3 check_pr.py <book> --files <a file of changed paths, one per line, or a comma list>
                        --body <pr body file>
                        [--ticket <id>] [--inventory <inventory.json>] [--backend <dir>]

1. The PR body names a ticket id from tickets.json, or --ticket gives it.
2. Every changed code file (under folders.backend or folders.frontend of product-book.json) is in
   the ticket's reach (a reach row of kind file, caller or pattern, what = the repo path), or the body has a
   line "outside reach: <path>: <why>". An export file's version (`_<n>.json`) is not compared, since
   each save of an automation gets a new one.
3. Every rule of the ticket has an agreed row, and every proof row of the ticket (its proofs list and
   each row that proves one of its rules) is agreed and not stale.
4. check_fields passes on those rows. A row whose check names no field is only counted: most old rows
   are like that, and no gate blocks a merge unless it stops real harm (builder/developers.md).
Prints one line per fault, exit 1 on any.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check_fields  # noqa: E402
import proofs  # noqa: E402
from proofs import data, parse, settings  # noqa: E402

OUTSIDE = re.compile(r"^\s*[-*]?\s*outside reach:\s*(\S+?)\s*:\s*(\S.*)$", re.I | re.M)
VERSION = re.compile(r"_\d+\.json$")
CODE_KINDS = ("file", "caller", "pattern")   # the reach rows that name a code file


def same_file(path):
    return VERSION.sub(".json", path.strip().removeprefix("./"))


def code_prefixes():
    s = settings.load()
    return [n.rstrip("/") + "/" for k in ("backend", "frontend") for n in s.folder_names(k)]


def ticket_named(body, tickets):
    for t in tickets:
        if re.search(rf"(?<![\w-]){re.escape(t['id'])}(?![\w-])", body):
            return t["id"]
    return None


def check(book, files, body, ticket_id=None, inventory=None, backend=None):
    tickets = data.load(book, "tickets")
    tid = ticket_id or ticket_named(body, tickets)
    if not tid:
        return ["the PR body names no ticket (an id from tickets.json); add it, or pass --ticket"]
    ticket = next((t for t in tickets if t["id"] == tid), None)
    if ticket is None:
        return [f"{tid}: no such ticket in tickets.json"]
    out = []
    reach = {same_file(r["what"]) for r in ticket["reach"] if r["kind"] in CODE_KINDS}
    why = {same_file(p): w for p, w in OUTSIDE.findall(body)}
    prefixes = code_prefixes()
    for f in files:
        if not any(f.startswith(p) for p in prefixes):
            continue
        if same_file(f) not in reach and same_file(f) not in why:
            out.append(f"{f}: outside the reach of {tid}; add a body line 'outside reach: {f}: <why>'")
    B = parse.parse(book)
    rows = data.load(book, "proofs")
    out += proofs.missing(B, rows, ticket)
    rules = set(ticket["rules"])
    mine = [r for r in rows if r["id"] in ticket["proofs"] or proofs.rules_of(B, r) & rules]
    if mine:
        out += check_fields.faults(book, inventory, backend, [r["id"] for r in mine], B=B, need_fields=False)
    return out


def rows_naming_no_field(book, inventory, backend, ticket):
    """The ticket's rows with a run, api or stored check that names no field: told, never refused."""
    lines = check_fields.faults(book, inventory, backend, ticket["proofs"]) if ticket["proofs"] else []
    return sorted({ln.split(":")[0] for ln in lines if check_fields.NO_FIELD in ln})


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("--files", required=True)
    ap.add_argument("--body", required=True)
    ap.add_argument("--ticket")
    ap.add_argument("--inventory")
    ap.add_argument("--backend")
    a = ap.parse_args(argv)
    if os.path.isfile(a.files):
        with open(a.files, encoding="utf-8") as fh:
            files = [x.strip() for x in fh if x.strip()]
    else:
        files = [x.strip() for x in a.files.split(",") if x.strip()]
    with open(a.body, encoding="utf-8") as fh:
        body = fh.read()
    try:
        bad = check(a.book, files, body, a.ticket, a.inventory or proofs.default_inventory(), a.backend)
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1
    for line in bad:
        print(line)
    if not bad:
        try:
            quiet = rows_naming_no_field(a.book, a.inventory or proofs.default_inventory(), a.backend,
                                         proofs.ticket_of(a.book, a.ticket or ticket_named(body, data.load(a.book, "tickets"))))
        except (data.DataError, TypeError):
            quiet = []
        if quiet:
            print(f"note: {len(quiet)} proof rows of the ticket check no field a script can read: {', '.join(quiet)}")
    if not bad:
        print("the PR names its ticket, stays in its reach, and its proof rows are agreed and carried")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
