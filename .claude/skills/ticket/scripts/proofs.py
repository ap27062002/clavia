#!/usr/bin/env python3
"""The proof rows of a ticket: which rules have none, agreeing rows, and rows gone stale.

    python3 proofs.py missing <book> --ticket <id>
    python3 proofs.py agree <book> <proof ids> --by <name> [--inventory <inventory.json>] [--backend <dir>]
    python3 proofs.py stale <book>

missing: each rule of the ticket with no agreed row, then each proof row of the ticket that is a draft
or stale. A row sent back by the reviewer stays a draft, so it is listed until it is agreed or dropped. A row proves a rule when its proves list names the
rule, or a ripple or part-way id of it (the way render.py counts "rules with a proof row"). A stale row
is not agreed. Exit 1 when any.
agree: refuses a row that names an id the book does not define (as check.py K03 does), or that
check_fields refuses. Else it sets status
agreed and agreed {by, date, hash}. The hash is render.row_hash, so it always matches the pages.
A row already agreed with the same hash is left alone. --inventory defaults to <work>/inventory.json
from product-book.json.
stale: every agreed row whose hash no longer matches its words and its rules' sentences. Exit 1 when any.
"""
import argparse
import datetime
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "..", "write-prd", "book", "scripts"))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
import check_fields  # noqa: E402
import data  # noqa: E402
import parse  # noqa: E402
import render  # noqa: E402
import settings  # noqa: E402


def ticket_of(book, tid):
    for t in data.load(book, "tickets"):
        if t["id"] == tid:
            return t
    raise data.DataError(f"no ticket {tid} in tickets.json")


def rules_of(B, row):
    return set(render.common.rules_of_row(B, render.book_row(row)))


def is_agreed(B, row):
    return row["status"] == "agreed" and not render.is_stale(B, row)


def missing(B, proofs, ticket):
    """What stands between the ticket and agreed proof rows: one line per rule with no agreed row, then
    one line per proof row of the ticket that is a draft or stale. check_pr prints these same lines."""
    out = []
    for rid in ticket["rules"]:
        mine = [r for r in proofs if rid in rules_of(B, r)]
        if any(is_agreed(B, r) for r in mine):
            continue
        has = [f"{r['id']} ({'stale' if r['status'] == 'agreed' else r['status']})" for r in mine]
        out.append(f"{rid}: no agreed proof row" + (f"; has {', '.join(has)}" if has else ""))
    rules = set(ticket["rules"])
    for r in proofs:
        if r["id"] not in ticket["proofs"] and not rules_of(B, r) & rules:
            continue
        if r["status"] != "agreed":
            out.append(f"{r['id']}: is {r['status']}, not agreed")
        elif render.is_stale(B, r):
            out.append(f"{r['id']}: is stale; agree it again")
    return out


def stale(B, proofs):
    return [f"{r['id']}: agreed by {r['agreed']['by']} on {r['agreed']['date']}, and its words or its rules' "
            "sentences changed since" for r in proofs if render.is_stale(B, r)]


def default_inventory():
    work = settings.load().folder("work")
    return os.path.join(str(work), "inventory.json") if work else None


def agree(book, ids, by, inventory=None, backend=None, today=None):
    """(lines, refused). Each id is agreed, left alone, or refused with its check_fields lines."""
    B = parse.parse(book)
    proofs = {r["id"]: r for r in data.load(book, "proofs")}
    lines, refused = [], False
    for pid in ids:
        row = proofs.get(pid)
        if row is None:
            lines.append(f"{pid}: no such proof row")
            refused = True
            continue
        h = render.row_hash(B, row)
        if row["status"] == "agreed" and row["agreed"]["hash"] == h:
            lines.append(f"{pid}: already agreed, left alone")
            continue
        bad = [f"{i} is not an id the book defines (check.py K03 would block it)"
               for i in dict.fromkeys(x for v in row["proves"] + [row["setup"], row["action"], row["expected"]]
                                      for x in parse.ids_in(str(v))) if parse.unknown_id(B, i)]
        bad += check_fields.faults(book, inventory, backend, [pid], B=B)
        if bad:
            lines += [f"{pid}: not agreed: {b}" for b in bad]
            refused = True
            continue
        date = today or datetime.date.today().isoformat()
        data.set_row(book, "proofs", dict(row, status="agreed", agreed={"by": by, "date": date, "hash": h}))
        lines.append(f"{pid}: agreed by {by} on {date}")
    return lines, refused


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    m = sub.add_parser("missing"); m.add_argument("book"); m.add_argument("--ticket", required=True)
    g = sub.add_parser("agree"); g.add_argument("book"); g.add_argument("ids", nargs="+")
    g.add_argument("--by", required=True); g.add_argument("--inventory"); g.add_argument("--backend")
    s = sub.add_parser("stale"); s.add_argument("book")
    a = ap.parse_args(argv)
    try:
        if a.cmd == "missing":
            B = parse.parse(a.book)
            out = missing(B, data.load(a.book, "proofs"), ticket_of(a.book, a.ticket))
            print("\n".join(out) if out else f"every rule and every proof row of {a.ticket} is agreed")
            return 1 if out else 0
        if a.cmd == "stale":
            out = stale(parse.parse(a.book), data.load(a.book, "proofs"))
            print("\n".join(out) if out else "no agreed row is stale")
            return 1 if out else 0
        lines, refused = agree(a.book, check_fields.split_ids(a.ids), a.by.strip(),
                               a.inventory or default_inventory(), a.backend)
        print("\n".join(lines))
        return 1 if refused else 0
    except data.DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
