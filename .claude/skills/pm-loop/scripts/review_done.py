"""`/pm-loop review-done` -- Stage 4 of pm-loop (SKILL.md). Tickets moved to Done this week,
each with the book id it closed and whether every proof's last round is pass. A script count
decides, never an agent's summary (the book rules "A script says done, never an agent"; LINE.md
"The PM reads proof-results.md's column, not a chat summary of it").

    python3 review_done.py --tickets tickets.json --work <work>

`tickets.json` is a `list_issues` read (status IN [<atlas.statuses.done>], fields customFields,
sorted by updated). A row holds the status name and custom fields by field name. A ticket with
no `review.md` in its slice folder at all is never shown as acceptable (SKILL.md "Stops") --
it goes to `no_evidence`, not `acceptable`. A ticket whose last-round proofs are not all `pass`
goes to `needs_fix`, with the failing proofs named.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402


def read_proof_results(path):
    """{proof_id: {round, result, evidence}}. The highest round per proof wins (LINE.md:
    "the row with the highest round is the one that counts"). None when the file is missing."""
    if not os.path.isfile(path):
        return None
    rows = {}
    with open(path, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line.startswith("|") or line.startswith("|---"):
                continue
            cells = [c.strip() for c in line.strip("|").split("|")]
            if len(cells) < 4:
                continue
            proof, rnd_text, result, evidence = cells[0], cells[1], cells[2], cells[3]
            if proof.lower() == "proof" or not re.match(r"^\d+$", rnd_text):
                continue
            rnd = int(rnd_text)
            if proof not in rows or rnd > rows[proof]["round"]:
                rows[proof] = {"round": rnd, "result": result, "evidence": evidence}
    return rows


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
        results_path = os.path.join(slice_dir, "proof-results.md")

        if not os.path.isfile(review_path):
            entry["reason"] = "no review.md -- never shown as acceptable with no proof trail"
            no_evidence.append(entry)
            continue

        results = read_proof_results(results_path)
        if results is None:
            entry["reason"] = "no proof-results.md"
            no_evidence.append(entry)
            continue

        entry["review_path"] = review_path
        entry["proof_results_path"] = results_path
        failing = {p: r for p, r in results.items() if r["result"] != "pass"}
        if failing:
            entry["failing"] = failing
            needs_fix.append(entry)
        else:
            entry["proofs"] = {p: r["evidence"] for p, r in results.items()}
            acceptable.append(entry)

    print(json.dumps(
        {"acceptable": acceptable, "needs_fix": needs_fix, "no_evidence": no_evidence},
        indent=2,
    ))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tickets", required=True)
    ap.add_argument("--work", required=True)
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
