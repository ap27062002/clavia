#!/usr/bin/env python3
"""The one reader and writer of every data file under <book>/data/.

Each kind of script-written fact is one JSON file, `<book>/data/<kind>.json`, shaped
`{"kind": "<kind>", "rows": [...]}`, one row per id. This module is the only code that opens
those files. Every other script imports `load`, `save` and `set_row`, and an agent writes a row
with `python3 data.py set <book> <kind> --json '<row>'`. A row that does not fit its spec is
refused on read and on write, so a file never holds a row no reader can use.

    python3 data.py check <book>                       one line per kind, exit 1 on any fault
    python3 data.py set <book> <kind> --json '<row>'   add or replace one row; --json - reads it from stdin
    python3 data.py get <book> <kind> <id> [--full]    print one row; a ticket's reach as counts unless --full

The shapes are in builder/data-shape.md. `spec(kind)` is their one home in code.
"""
import argparse
import json
import os
import sys

WHERE = ("screen", "stored", "api", "run")
# what a ticket's reach row names: a book row, a code file, a caller of a changed automation, or a
# file that holds the same code shape as the bug (the hunt for brothers)
REACH_KINDS = ("row", "file", "caller", "pattern")
# a gap row's severity. The one list: sync_atlas maps each one to a tracker option and a priority.
SEVERITIES = ("one-way-door", "law", "privacy", "part-way", "normal")

# kind -> required fields, optional fields, enum fields, id prefix. A row may hold no other field.
SPECS = {
    "proofs": {
        "id": "proof.",
        "required": ["id", "feature", "proves", "setup", "action", "expected", "checks", "status"],
        "optional": ["agreed", "test_case", "source"],
        "enums": {"status": ("draft", "agreed")},
    },
    "runs": {
        "id": "run.",
        "required": ["id", "proof", "where", "result", "time", "evidence", "by"],
        "optional": [],
        "enums": {"where": WHERE, "result": ("pass", "fail")},
    },
    "answers": {
        "id": "ans.",
        "required": ["id", "question", "level", "answer", "by", "date"],
        "optional": [],
        "enums": {"level": ("main", "edge")},
    },
    "gaps": {
        "id": "",
        "required": ["id", "kind", "book_id", "part", "status"],
        "optional": ["code_does", "feature", "found_by", "hint", "keep_near", "level", "reason", "severity",
                     "slice", "source", "target_says", "fixed_by", "reader"],
        "enums": {"status": ("candidate", "confirmed", "dropped", "fixed"), "severity": SEVERITIES},
    },
    "findings": {
        "id": "F-",
        "required": ["id", "kind", "part", "text", "found_by", "date", "status"],
        "optional": ["feature", "options", "becomes"],
        "enums": {"kind": ("gap", "stale", "mismatch", "book-error", "access", "proof", "bug", "privacy", "log",
                           "code-quality", "doubt", "note", "conflict", "scale", "question", "other"),
                  "status": ("open", "fixed", "dropped")},
    },
    "lessons": {
        "id": "todo.",
        "required": ["id", "skill", "step", "what", "smallest_fix", "evidence", "date", "status"],
        "optional": ["issue", "fault", "reason", "slice"],
        "enums": {"status": ("open", "filed", "fixed", "not fixing")},
    },
    "states": {
        "id": "state.",
        "required": ["id", "screen", "state", "rows"],
        "optional": ["na"],
        "enums": {"state": ("normal", "empty", "error", "deleted-item", "long-content")},
    },
    "tickets": {
        "id": "",
        "required": ["id", "kind", "feature", "rules", "proofs", "reach", "waits_on", "questions"],
        "optional": [],
        "enums": {"kind": ("feature", "bug")},
    },
    "health": {
        "id": "health.",
        "required": ["id", "date", "since", "numbers"],
        "optional": ["book"],
        "enums": {},
    },
}

KINDS = tuple(SPECS)


class DataError(Exception):
    pass


def spec(kind):
    if kind not in SPECS:
        raise DataError(f"no such kind {kind!r}; kinds are {', '.join(KINDS)}")
    return SPECS[kind]


def path(book, kind):
    spec(kind)
    return os.path.join(book, "data", f"{kind}.json")


# ---- checks ---------------------------------------------------------------------------------

def _row_faults(kind, row):
    """Every fault of one row, as plain sentences. Empty means the row fits."""
    s = spec(kind)
    f = []
    if not isinstance(row, dict):
        return [f"a row of {kind} is not an object"]
    rid = row.get("id")
    if not isinstance(rid, str) or not rid.strip():
        return [f"a row of {kind} has no id"]
    if s["id"] and not rid.startswith(s["id"]):
        f.append(f"{rid}: id does not start with {s['id']!r}")
    for k in s["required"]:
        if k not in row:
            f.append(f"{rid}: missing {k}")
    for k in row:
        if k not in s["required"] and k not in s["optional"]:
            f.append(f"{rid}: unknown field {k!r}")
    for k, allowed in s["enums"].items():
        if k in row and row[k] not in allowed:
            f.append(f"{rid}: {k} is {row[k]!r}, not one of {', '.join(allowed)}")
    for k in ("proves", "checks", "evidence", "rules", "proofs", "reach", "waits_on", "options", "rows"):
        if k in row and not isinstance(row[k], list):
            f.append(f"{rid}: {k} must be a list")
    f += _kind_faults(kind, row, rid)
    return f


def _kind_faults(kind, row, rid):
    f = []
    if kind == "proofs":
        checks = row.get("checks") if isinstance(row.get("checks"), list) else []
        if not checks:
            f.append(f"{rid}: a proof row needs at least one check (where and what)")
        for c in checks:
            if not isinstance(c, dict) or c.get("where") not in WHERE or not str(c.get("what", "")).strip():
                f.append(f"{rid}: each check is {{where: one of {', '.join(WHERE)}, what: words}}")
                break
        if row.get("status") == "agreed":
            a = row.get("agreed")
            if not isinstance(a, dict) or not all(str(a.get(k, "")).strip() for k in ("by", "date", "hash")):
                f.append(f"{rid}: an agreed row needs agreed {{by, date, hash}}")
    elif kind == "answers":
        if str(row.get("by", "")).strip().lower() in ("", "agent"):
            f.append(f"{rid}: an answer is given by a named person, never by an agent")
    elif kind == "gaps":
        if row.get("status") == "fixed" and not str(row.get("fixed_by", "")).strip():
            f.append(f"{rid}: a fixed gap names the ticket that fixed it (fixed_by)")
    elif kind == "findings":
        if row.get("status") in ("fixed", "dropped") and not str(row.get("becomes", "")).strip():
            f.append(f"{rid}: a finding that is {row['status']} says what it became (becomes)")
    elif kind == "lessons":
        if row.get("status") == "filed" and not row.get("issue"):
            f.append(f"{rid}: a filed lesson names its issue number")
        if row.get("status") == "fixed" and not str(row.get("fault", "")).strip():
            f.append(f"{rid}: a fixed lesson names the planted fault that proves the fix")
        if row.get("status") == "not fixing" and not str(row.get("reason", "")).strip():
            f.append(f"{rid}: a lesson not fixed says why (reason)")
    elif kind == "tickets":
        for r in row.get("reach") or []:
            if not isinstance(r, dict) or r.get("kind") not in REACH_KINDS or r.get("from") not in ("book", "code") \
                    or not str(r.get("what", "")).strip() or not str(r.get("why", "")).strip():
                f.append(f"{rid}: each reach row is {{kind: one of {', '.join(REACH_KINDS)}, what, why, from: book or code}}")
                break
        q = row.get("questions")
        if not isinstance(q, dict) or not all(isinstance(q.get(k), int) for k in ("shown", "answered")):
            f.append(f"{rid}: questions is {{shown: n, answered: n}}")
    return f


def faults(kind, rows):
    """Every fault in a list of rows, including duplicate ids."""
    f = []
    seen = set()
    for row in rows:
        f += _row_faults(kind, row)
        rid = row.get("id") if isinstance(row, dict) else None
        if rid in seen:
            f.append(f"{rid}: id used twice")
        seen.add(rid)
    return f


def cross_faults(data):
    """Faults between files: a run or a ticket naming a proof that does not exist."""
    f = []
    proofs = {r["id"] for r in data.get("proofs", [])}
    for r in data.get("runs", []):
        if r.get("proof") not in proofs:
            f.append(f"{r['id']}: names proof {r.get('proof')!r}, which is not in proofs.json")
    for t in data.get("tickets", []):
        for p in t.get("proofs") or []:
            if p not in proofs:
                f.append(f"{t['id']}: names proof {p!r}, which is not in proofs.json")
    return f


# ---- read and write -------------------------------------------------------------------------

def load(book, kind):
    """The rows of one kind, checked. A missing file is an empty list."""
    p = path(book, kind)
    if not os.path.exists(p):
        return []
    with open(p, encoding="utf-8") as fh:
        try:
            d = json.load(fh)
        except json.JSONDecodeError as e:
            raise DataError(f"{p}: not valid JSON ({e})")
    if not isinstance(d, dict) or d.get("kind") != kind or not isinstance(d.get("rows"), list):
        raise DataError(f"{p}: must be {{\"kind\": \"{kind}\", \"rows\": [...]}}")
    f = faults(kind, d["rows"])
    if f:
        raise DataError(f"{p}: {len(f)} faults\n  " + "\n  ".join(f[:5]))
    return d["rows"]


def save(book, kind, rows):
    """Write the rows, sorted by id, one row per line with sorted keys. Refuses a bad row."""
    f = faults(kind, rows)
    if f:
        raise DataError(f"refusing to write {kind}: {len(f)} faults\n  " + "\n  ".join(f[:5]))
    p = path(book, kind)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    lines = [json.dumps(r, ensure_ascii=False, sort_keys=True) for r in sorted(rows, key=lambda r: r["id"])]
    text = '{"kind": "%s", "rows": [\n%s\n]}\n' % (kind, ",\n".join(lines))
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        fh.write(text)
    os.replace(tmp, p)


def set_row(book, kind, row):
    """Add or replace one row by id."""
    rows = [r for r in load(book, kind) if r.get("id") != row.get("id")]
    rows.append(row)
    save(book, kind, rows)
    return row


def load_all(book):
    return {k: load(book, k) for k in KINDS}


def check(book):
    """[(kind, count or None, faults)] for every kind, plus ("cross", None, faults)."""
    out, data = [], {}
    for k in KINDS:
        try:
            data[k] = load(book, k)
            out.append((k, len(data[k]), []))
        except DataError as e:
            out.append((k, None, [str(e)]))
    out.append(("cross", None, cross_faults(data)))
    return out


# ---- the one rule of done -------------------------------------------------------------------

def proof_result(row, runs):
    """pass, fail or not run, for one proof row, from runs.json.

    A row passes when every one of its checks has a pass later than the row's agreed date and no
    later fail. A fail on any check is fail. Anything else is not run. A draft row is never run."""
    if row.get("status") != "agreed":
        return "not run"
    since = row["agreed"]["date"]
    mine = [r for r in runs if r["proof"] == row["id"] and r["time"][:10] >= since]
    result = "pass"
    for c in row["checks"]:
        here = sorted((r for r in mine if r["where"] == c["where"]), key=lambda r: r["time"])
        if not here:
            result = "not run"
            continue
        if here[-1]["result"] == "fail":
            return "fail"
    return result


# ---- command line ---------------------------------------------------------------------------

def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("check"); c.add_argument("book")
    s = sub.add_parser("set"); s.add_argument("book"); s.add_argument("kind", choices=KINDS)
    s.add_argument("--json", required=True, help="the row, as one JSON object, or - to read it from stdin")
    g = sub.add_parser("get"); g.add_argument("book"); g.add_argument("kind", choices=KINDS); g.add_argument("id")
    g.add_argument("--full", action="store_true", help="print a ticket's reach rows, not only their counts")
    a = ap.parse_args(argv)
    try:
        if a.cmd == "check":
            bad = 0
            for kind, n, f in check(a.book):
                if f:
                    bad += 1
                    print(f"{kind} FAULT " + " | ".join(f[:5]))
                elif kind != "cross":
                    print(f"{kind} ok {n} rows")
            return 1 if bad else 0
        if a.cmd == "set":
            row = json.loads(sys.stdin.read() if a.json == "-" else a.json)
            set_row(a.book, a.kind, row)
            print(f"{a.kind} {row['id']} written")
            return 0
        if a.cmd == "get":
            for r in load(a.book, a.kind):
                if r["id"] == a.id:
                    if a.kind == "tickets" and not a.full:
                        r = dict(r, reach={k: sum(1 for x in r["reach"] if x["kind"] == k) for k in REACH_KINDS})
                    print(json.dumps(r, ensure_ascii=False, indent=2))
                    return 0
            print(f"no {a.kind} row {a.id}", file=sys.stderr)
            return 1
    except DataError as e:
        print(f"refused: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
