#!/usr/bin/env python3
"""Stage 4 of lead-loop: close-done. For every Atlas sub-issue that is in Done, marks the
matching gap rows fixed in `<book>/data/gaps.json`, with the ticket key and the date, so
Atlas reaching Done is what finally closes the gap that ticket was opened for — nothing else
in the line does this today (the book rules' "one fact, one home": this is the one place a ticket
status is ever allowed to change a gap row).

It never hand-edits `data/gaps.json`: like every other scan-gaps write, it changes the row in the
`<work>/gaps/done/<part>.json` file that holds it, then runs scan-gaps' own `join.py` to rebuild
`data/gaps.json` and `gaps.md` from `done/`. `<work>/gaps` must be the full list's folder of `<book>`
(its candidates.json names that book), or it refuses.

    python3 close_done.py --book <book> --work <work> --atlas-issues issues.json --date 2026-10-19

issues.json: the same rows `reconcile.py` reads: the tickets as the tracker's list tool
returns them (`list_issues` with field customFields), each with a `key`, a `status` name and
its Book id custom field. A Done ticket also needs `doneAt`, the ISO time it last reached Done.
The list tool does not return it: run once, read `issue_history` for each ticket in
`needs_done_time`, add `doneAt` to issues.json, and run again. A first run lists only Done
tickets that have open rows, so it saves reading every ticket's history.

Rules, each with its own planted-fault test in `test_lead_loop.py`:
- **Never closes a row whose ticket is not Done.** An issue whose status is anything else is
  skipped and listed in `skipped_not_done`, not an error.
- **Idempotent.** A row already dropped with `fixed: <this ticket>` in its reason is left
  alone and listed in `already_closed`, not re-closed and not an error. A double run changes
  nothing the second time.
- **A Done ticket with no gap row at all** (not even a dropped one — a ticket closed by hand,
  with no code change behind it) is never silently treated as closed: it is listed in
  `no_gap_rows`, the exact drift case lead-loop.md's stage 4 was built for.
- **Never closes a row newer than the ticket's Done time.** A ticket can only have fixed a row
  that was open on its slice when it reached Done and has stayed open there since. A row that
  opened there later (new, moved from another slice, confirmed late, or found again after a fix)
  stays open and is listed in `newer_than_done`; reconcile lists it as needing its own ticket.
- **Never guesses a row's history.** When git cannot say, the row stays open and is listed in
  `needs_row_history` with why. It is not called newer, so it never gets a second ticket by mistake.
- **Never guesses a Done time.** A Done ticket with open rows and no `doneAt` closes nothing and
  is listed in `needs_done_time`.

Prints one JSON report: `{closed: [...], already_closed: [...], skipped_not_done: [...],
no_gap_rows: [...], newer_than_done: [...], needs_done_time: [...], needs_row_history: [...],
missing_owner: [...], not_joined: [...]}`. `not_joined` holds join.py's problems: when join.py could not
write `data/gaps.json`, the `closed` rows are closed only in their done/ files until it runs clean.
Exit 0 always — a locked-out slice is a report, never a crash. Only a book and work folder that do not
belong together, or a gap list that cannot be read, exit 1 with one `refused:` line.
"""
import argparse
import glob
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _load_common():
    # See reconcile.py's own copy of this loader for why: three skills each have a file
    # named common.py, and a plain `import common` would make whichever one wins hide the
    # other two. Loading this one under a name nothing else uses keeps `from common import
    # ...` (scan-gaps' own join.py, imported below) resolving to scan-gaps' common.py.
    spec = importlib.util.spec_from_file_location("lead_loop_common", os.path.join(HERE, "common.py"))
    mod = importlib.util.module_from_spec(spec)
    sys.modules["lead_loop_common"] = mod
    spec.loader.exec_module(mod)
    return mod


common = _load_common()

SCAN_GAPS_SCRIPTS = os.path.join(os.path.dirname(os.path.dirname(HERE)), "scan-gaps", "scripts")
if SCAN_GAPS_SCRIPTS not in sys.path:
    sys.path.insert(0, SCAN_GAPS_SCRIPTS)
import join as scan_gaps_join  # noqa: E402  (scan-gaps)
from common import list_book, load_json, save_json  # noqa: E402  (scan-gaps: the one format of a done/ file)


def fixed_reason(ticket_key, date):
    return f"fixed: {ticket_key} ({date})"


def find_owning_done_file(gaps_dir, row_id):
    """The `done/<part>.json` file that holds this row id, or None. lead-loop never guesses
    which file owns a row -- it scans, the same way scan-gaps' own join.py does, because a
    row can move between chunk files across scan-gaps runs (scan-gaps' own join.py comment,
    todo.19)."""
    for path in sorted(glob.glob(os.path.join(gaps_dir, "done", "*.json"))):
        data = load_json(path)
        rows = data.get("rows", data) if isinstance(data, dict) else data
        for r in rows:
            if r.get("id") == row_id:
                return path
    return None


def close_rows(gaps_dir, row_ids, ticket_key, date):
    """Sets status=dropped, reason='fixed: <ticket> (<date>)' on each row, in the done/
    file that owns it. Returns the row ids actually changed (skips a row with no owning
    file, reporting it rather than crashing -- a row in data/gaps.json with no done/ file behind
    it is itself a book-keeping bug worth seeing, not something to paper over)."""
    changed = []
    missing_owner = []
    by_file = {}
    for rid in row_ids:
        path = find_owning_done_file(gaps_dir, rid)
        if not path:
            missing_owner.append(rid)
            continue
        by_file.setdefault(path, []).append(rid)

    for path, ids in by_file.items():
        data = load_json(path)
        is_dict = isinstance(data, dict)
        rows = data["rows"] if is_dict else data
        for r in rows:
            if r.get("id") in ids:
                r["status"] = "dropped"
                r["reason"] = fixed_reason(ticket_key, date)
                changed.append(r["id"])
        save_json(path, data)
    return changed, missing_owner


def already_closed_by(row, ticket_key):
    return row.get("status") == "dropped" and row.get("reason", "").startswith(f"fixed: {ticket_key} ")


def run(book, work, atlas_issues, date):
    gaps_dir = os.path.join(work, "gaps")
    joins_to = list_book(gaps_dir)
    if not joins_to or os.path.realpath(joins_to) != os.path.realpath(book):
        raise ValueError(f"{gaps_dir} is not the full gap list of {book}: its candidates.json names "
                         f"{joins_to or 'no book whose work folder it is'}, so join.py would not write {book}/data/gaps.json")
    all_rows = common.all_gaps_rows(book)

    closed, already_closed, skipped_not_done, no_gap_rows = [], [], [], []
    missing_owner_report, newer_than_done, needs_done_time, needs_row_history = [], [], [], []
    filed = {common.ticket_book_id(i) for i in atlas_issues}
    history = common.RowHistory(book)

    for issue in atlas_issues:
        bid = common.ticket_book_id(issue)
        sid = common.slice_of_book_id(bid)
        if not sid:
            continue
        key = issue.get("key")
        status = common.ticket_status_key(issue)

        if status != "done":
            skipped_not_done.append(key)
            continue

        rows = common.slice_rows(all_rows, sid, filed=filed)
        if not rows:
            no_gap_rows.append(key)
            continue

        to_close = []
        for r in rows:
            if r.get("status") == "confirmed":
                to_close.append(r)
            elif already_closed_by(r, key):
                already_closed.append({"slice": sid, "key": key, "row": r["id"]})
            # a row dropped for any other reason (confirmed-but-dropped by scan-gaps itself,
            # or fixed by an earlier, different ticket) is never reopened or reclaimed here --
            # close-done only ever adds "fixed", it never removes one.

        done_at = common.done_time(issue)
        if to_close and not done_at:
            needs_done_time.append(key)
            continue
        older = []
        for r in to_close:
            answer, why = history.against_done(r, done_at)
            if answer == common.OLDER:
                older.append(r["id"])
            elif answer == common.NEWER:
                newer_than_done.append({"slice": sid, "key": key, "row": r["id"]})
            else:
                needs_row_history.append({"slice": sid, "key": key, "row": r["id"], "why": why})

        if older:
            changed, missing_owner = close_rows(gaps_dir, older, key, date)
            closed.extend({"slice": sid, "key": key, "row": rid} for rid in changed)
            missing_owner_report.extend({"slice": sid, "key": key, "row": rid} for rid in missing_owner)

    not_joined = scan_gaps_join.join(gaps_dir) if closed else []

    return {
        "closed": closed,
        "already_closed": already_closed,
        "skipped_not_done": skipped_not_done,
        "no_gap_rows": no_gap_rows,
        "newer_than_done": newer_than_done,
        "needs_done_time": needs_done_time,
        "needs_row_history": needs_row_history,
        "missing_owner": missing_owner_report,
        # join.py's problems: when it could not write data/gaps.json, the rows in `closed` are closed in their
        # done/ files only, and the list still shows them open until the problem is fixed and join.py runs again
        "not_joined": not_joined,
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--book", required=True, help="the book whose data/gaps.json holds the gap rows")
    ap.add_argument("--work", required=True, help="the work folder whose gaps/done/ files hold the rows")
    ap.add_argument("--atlas-issues", required=True)
    ap.add_argument("--date", required=True)
    args = ap.parse_args()

    atlas_issues = common.read_json(args.atlas_issues)
    try:
        report = run(args.book, args.work, atlas_issues, args.date)
    except (OSError, ValueError, common.data.DataError) as e:
        print(f"refused: {e}")
        sys.exit(1)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
