"""`/pm-loop review-done` -- Stage 4 of pm-loop (SKILL.md). Tickets moved to Done this week,
each with the book id it closed and whether the slice is done. The done rule is prove's, the
same one `record_runs.py` uses: every agreed row of the slice in the book's
`data/proofs.json` has `last run` (from runs.json) = `pass <date> <evidence>`, the evidence is a file that exists or a
link, the date is on or after the slice's release, and no rule of the slice waits for a row. A script count decides, never an agent's summary.

    python3 review_done.py --tickets tickets.json --work <work> --book <book> [--root <repo root>]

`tickets.json` is a `list_issues` read (status IN [<atlas.statuses.done>], fields customFields,
sorted by updated). A row holds the status name and custom fields by field name.
- `acceptable`: the slice is done and has a `review.md`.
- `needs_fix`: a row's last run is a fail. The failing rows are named.
- `no_evidence`: no slice id on the ticket, no `review.md`, no agreed row, a row still draft, a
  rule with no row, a row not run, a pass whose evidence file is gone, or a pass from before the slice's
  release (an older slice's run). `reason` says which.
Evidence paths in a row are from the repo root (`--root`, default the current folder).
"""
import argparse
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402

PROVE_COMMON = os.path.join(common.SKILLS, "prove", "scripts", "common.py")


def load_prove():
    """prove's common.py under its own name: every skill has a common.py, so a plain import is ambiguous."""
    spec = importlib.util.spec_from_file_location("prove_common", PROVE_COMMON)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


prove = load_prove()


def slice_rows(book, slice_dir):
    """The slice's rows from the book's proof rows (prove's slice_proofs): the one reader of them."""
    return prove.slice_proofs(prove.parse(os.path.abspath(book)), book, slice_dir)


def not_ready(found):
    """Why a slice has no complete set of agreed rows, or ''."""
    if found["draft"]:
        return "rows not agreed yet: " + ", ".join(found["draft"])
    if found["no_proof"]:
        return "rules with no agreed row: " + ", ".join(found["no_proof"])
    if not found["proofs"]:
        return "no agreed row in the book's data/proofs.json for this slice"
    return ""


def cmd_run(args):
    tickets = common.read_json(args.tickets)
    rows = tickets.get("rows", tickets if isinstance(tickets, list) else [])

    acceptable, needs_fix, no_evidence = [], [], []
    for row in rows:
        identifier = row.get("key")
        book_id = common.ticket_book_id(row)
        slice_id = book_id if book_id and book_id.startswith("slice.") else None

        entry = {"identifier": identifier, "title": row.get("title"), "book_id": book_id}

        if not slice_id:
            entry["reason"] = "no slice.<id> Book id on this ticket"
            no_evidence.append(entry)
            continue

        slice_dir = os.path.join(args.work, "slices", slice_id)
        review_path = os.path.join(slice_dir, "review.md")

        if not os.path.isfile(review_path):
            entry["reason"] = "no review.md -- never shown as acceptable with no proof trail"
            no_evidence.append(entry)
            continue

        found = slice_rows(args.book, slice_dir)
        entry["review_path"] = review_path
        ok, why = prove.done(found["proofs"], args.root, found["counts_from"])
        failing = {pid: w for pid, w in why.items()
                   if prove.run_of(found["proofs"][pid].get("last run"))[0] == "fail"}
        if failing:
            entry["failing"] = failing
            needs_fix.append(entry)
        elif not_ready(found) or not ok:
            entry["reason"] = not_ready(found) or "; ".join(f"{pid}: {w}" for pid, w in why.items())
            no_evidence.append(entry)
        else:
            entry["proofs"] = {pid: prove.run_of(r.get("last run"))[2] for pid, r in found["proofs"].items()}
            acceptable.append(entry)

    print(json.dumps(
        {"acceptable": acceptable, "needs_fix": needs_fix, "no_evidence": no_evidence},
        indent=2,
    ))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tickets", required=True)
    ap.add_argument("--work", required=True)
    ap.add_argument("--book", required=True)
    ap.add_argument("--root", default=".", help="the repo root; evidence paths in the book's proofs page are from it")
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
