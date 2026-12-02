"""Proof rows as one dict per row with the columns of PROOFS_COLS, read from and written to the book's data.

The rows live in <book>/data/proofs.json and their runs in <book>/data/runs.json (data.py). prove, doctor-prd and
dev-loop read a row by its columns (`expected`, `oracle`, `last run`, `test case`), so this module is the one place
that turns a data row into those columns and back. None of them opens a data file itself.

    read_rows(book)                      {proof id: row}; {} with no proof rows
    set_cells(book, {pid: {col: value}}) change cells of rows; `last run` adds runs. Returns rows changed
    put_rows(book, rows)                 add or replace rows given by their columns (a new book, a test)

A row's columns:
  proves     its proves list, joined by ", "
  oracle     the where of each check, in order, once each ("stored, screen")
  last run   `<pass or fail> <date> <evidence>` from runs.json: fail when a check's newest run failed, pass when
             every check has a pass since the row was agreed (data.proof_result), else "not run". The date and
             evidence are the newest run's.
  test case  the Test Studio case id, or NO_CASE_YET
  source     the row's source; an agreed row's source ends with `agreed hash <hash>`, as prove reads it
"""
import collections
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import data  # noqa: E402
from parse import NO_CASE_YET, PROOFS_COLS  # noqa: E402

NOT_RUN = "not run"
RUN = re.compile(r"^(pass|fail)\s+(\d{4}-\d{2}-\d{2})\s+(\S.*)$")
AGREED_HASH = re.compile(r";?\s*agreed hash [0-9a-f]{16}")
# the parts of an expected cell written "screen: ...; stored: ..."
WHERE_SEGMENT = re.compile(r"(?:^|;\s+)((?:screen|stored|api|run)(?:/(?:screen|stored|api|run))*|fail if)\s*:\s*",
                           re.I)


def checks_of(row):
    """(checks, unknown words): the oracle cell split into checks. Each check gets its own 'where: ...' part of
    expected when expected is written that way, else the whole expected text."""
    expected = (row.get("expected") or "").strip()
    body = expected[1:-1] if len(expected) > 1 and expected[0] == expected[-1] == '"' else expected
    parts = collections.defaultdict(list)
    marks = list(WHERE_SEGMENT.finditer(body))
    if marks and marks[0].start() == 0:
        for m, nxt in zip(marks, marks[1:] + [None]):
            seg = body[m.end(): nxt.start() if nxt else len(body)].strip()
            for w in m.group(1).lower().split("/"):
                parts[w].append(seg)
    out, unknown = [], []
    for w in (x.strip() for x in (row.get("oracle") or "").split(",")):
        if w in data.WHERE:
            out.append({"where": w, "what": "; ".join(parts[w]) if parts.get(w) else body})
        elif w:
            unknown.append(w)
    return out, unknown


def _load(book, kind):
    return data.load(book, kind) if os.path.isfile(data.path(book, kind)) else []


def last_run(row, runs):
    """The `last run` cell of a data row: what the runs say, whatever the row's agreed date (prove's done rule
    and render.result_of apply the date). fail when a check's newest run failed, pass when every check has run
    and passed, else not run."""
    mine = sorted((r for r in runs if r["proof"] == row["id"]), key=lambda r: r["time"])
    if not mine:
        return NOT_RUN
    newest_of = {}
    for r in mine:
        newest_of[r["where"]] = r
    wheres = list(dict.fromkeys(c["where"] for c in row["checks"]))
    if any(newest_of.get(w, {}).get("result") == "fail" for w in wheres):
        result = "fail"
    elif all(w in newest_of for w in wheres):
        result = "pass"
    else:
        return NOT_RUN
    newest = mine[-1]
    return f"{result} {newest['time'][:10]} {', '.join(newest['evidence']) or '-'}"


def as_columns(row, runs):
    wheres = list(dict.fromkeys(c["where"] for c in row["checks"]))
    source = row.get("source") or ""
    if row.get("agreed"):
        source = (source + "; " if source else "") + f"agreed hash {row['agreed']['hash']}"
    return {"id": row["id"], "proves": ", ".join(row["proves"]), "setup": row["setup"], "action": row["action"],
            "expected": row["expected"], "oracle": ", ".join(wheres), "status": row["status"],
            "last run": last_run(row, runs), "test case": row.get("test_case") or NO_CASE_YET, "source": source,
            "feature": row["feature"]}


def read_rows(book):
    """{proof id: row in the columns of PROOFS_COLS, plus `feature`}. {} when the book has no proof rows."""
    runs = _load(book, "runs")
    return {r["id"]: as_columns(r, runs) for r in _load(book, "proofs")}


# each field of a data row, and the columns it is made from. A field whose columns did not change keeps its old value.
FIELD_COLS = {"feature": ("feature",), "proves": ("proves",), "setup": ("setup",), "action": ("action",),
              "expected": ("expected",), "checks": ("expected", "oracle"), "status": ("status",),
              "test_case": ("test case",), "source": ("source",), "agreed": ("status", "source")}


def from_columns(cols, old=None):
    """A data row from a row given by its columns. `old` is the data row it replaces, if any.
    The columns cannot hold every field (oracle names each where once, and every check's what comes from
    expected), so a field of old whose columns are the same as old's columns is kept exactly as it was."""
    base = as_columns(old, []) if old else {}
    changed = {c for c in cols if c not in ("id", "last run") and cols[c] != base.get(c)}
    keep = {f for f, cs in FIELD_COLS.items() if old and not changed & set(cs)}
    checks = old["checks"] if "checks" in keep else None
    if checks is None:
        checks, unknown = checks_of(cols)
        if unknown:
            raise data.DataError(f"{cols['id']}: oracle names {', '.join(unknown)}, which is no check kind")
    source = cols.get("source", "")
    m = re.search(r"agreed hash ([0-9a-f]{16})", source)
    row = dict(old or {})
    row.update({"id": cols["id"].strip(), "feature": cols.get("feature") or (old or {}).get("feature") or "",
                "proves": [p.strip() for p in re.split(r"[,\s]+", cols.get("proves", "")) if p.strip()],
                "setup": cols.get("setup", ""), "action": cols.get("action", ""), "expected": cols.get("expected", ""),
                "checks": checks, "status": cols.get("status", "draft").strip(),
                "test_case": None if (cols.get("test case") or NO_CASE_YET).strip() in (NO_CASE_YET, "")
                else cols["test case"].strip(),
                "source": AGREED_HASH.sub("", source).strip()})
    if row["status"] == "agreed":
        old_agreed = row.get("agreed") or {}
        h = m.group(1) if m else old_agreed.get("hash") or fresh_hash(book_of_row, row)
        row["agreed"] = {"by": old_agreed.get("by", "prove"), "date": old_agreed.get("date", "2000-01-01"), "hash": h}
    else:
        row["agreed"] = None
    for f in keep:
        if f in old:
            row[f] = old[f]
        else:
            row.pop(f, None)
    return row


book_of_row = None   # set by put_rows: the book whose rules a fresh hash covers


def fresh_hash(book, row):
    """The agreed hash of a row agreed with none written, as convert.py makes it."""
    import render
    from parse import parse
    return render.row_hash(parse(book), row)


def runs_of_cell(row, cell, by):
    """The runs a `last run` cell says: one per check, all with its result. [] for not run."""
    m = RUN.match((cell or "").strip())
    if not m:
        return []
    result, day, evidence = m.group(1), m.group(2), m.group(3).strip()
    time = f"{day}T00:00:00+00:00"
    return [{"id": f"run.{row['id']}.{w}.{time}", "proof": row["id"], "where": w, "result": result, "time": time,
             "evidence": [e.strip() for e in evidence.split(", ") if e.strip() and e.strip() != "-"], "by": by}
            for w in dict.fromkeys(c["where"] for c in row["checks"])]


def put_rows(book, rows, by="prove", clear=()):
    """Add or replace rows given by their columns. A `last run` cell that says pass or fail adds its runs. The
    rows named in `clear` lose their old runs first (a `last run` set back to not run)."""
    global book_of_row
    book_of_row = book
    proofs = {r["id"]: r for r in _load(book, "proofs")}
    runs = [r for r in _load(book, "runs") if r["proof"] not in set(clear)]
    for cols in rows:
        row = from_columns(cols, proofs.get(cols["id"].strip()))
        proofs[row["id"]] = row
        new = runs_of_cell(row, cols.get("last run"), by)
        ids = {r["id"] for r in new}
        runs = [r for r in runs if r["id"] not in ids] + new
    data.save(book, "proofs", list(proofs.values()))
    if runs or os.path.isfile(data.path(book, "runs")):
        data.save(book, "runs", runs)


def put_table(book, lines, by="prove"):
    """put_rows from markdown table lines in the columns of PROOFS_COLS, like `| proof.x | rule.id | ... |`."""
    import md
    rows = []
    for ln in lines:
        cells = md.split_row(ln)
        if len(cells) != len(PROOFS_COLS):
            raise data.DataError(f"a row has {len(cells)} cells, not {len(PROOFS_COLS)}: {ln[:60]}")
        rows.append(dict(zip(PROOFS_COLS, cells)))
    put_rows(book, rows, by)


def set_cells(book, cells_by_pid, by="prove"):
    """Change cells of the named rows: {proof id: {column: value}}. Returns how many rows changed. A row that is
    not in data/proofs.json is left out of the count."""
    have = read_rows(book)
    changed, clear = [], []
    for pid, cells in cells_by_pid.items():
        if (cells.get("last run") or "").strip() == NOT_RUN:
            clear.append(pid)
        if pid not in have:
            continue
        new = dict(have[pid], **cells)
        if new != have[pid]:
            changed.append(new if "last run" in cells else dict(new, **{"last run": NOT_RUN}))
    if changed:
        put_rows(book, changed, by, clear)
    return len(changed)


assert set(PROOFS_COLS) <= {"id", "proves", "setup", "action", "expected", "oracle", "status", "last run",
                            "test case", "source"}
