"""`/pm-loop` with no argument -- Stage 0 of pm-loop (SKILL.md). Lists the PM's Awaiting
Customer tickets in the book-gaps project (`atlas.project_name`), oldest first, each with its plain question,
or flagged as naming none yet. Read-only: a script count decides the grouping, never an agent's
word (LINE.md rule 3).

    python3 intake.py --issues issues.json [--details ticket1.json ticket2.json ...]

`issues.json` is one `fetch_issues` read: scope "project", scopeId pm-loop's project id,
`filters: statusKey IN [awaiting_customer]`, sorted oldest first. `--details` are
`fetch_issue_details` reads, one per row -- `fetch_issues` rows carry no description
(atlas-data-conventions, "Payload sizes": each full row already carries a lot; the description
is read separately only for the rows pm-loop is about to show a question for).
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402
import pm_question  # noqa: E402


def row_identifier(row):
    props = row.get("properties", row)
    return props.get("identifier")


def cmd_run(args):
    issues_data = common.read_json(args.issues)
    rows = issues_data.get("rows", issues_data if isinstance(issues_data, list) else [])

    details_by_id = {}
    for path in args.details or []:
        data = common.read_json(path)
        issue = data.get("issue", data)
        ident = issue.get("identifier")
        if ident:
            details_by_id[ident] = issue

    has_question, no_question, no_book_id = [], [], []
    for row in rows:
        props = row.get("properties", row)
        identifier = props.get("identifier")
        book_id = common.book_id_of_row(props)
        if not book_id:
            no_book_id.append(identifier)
            continue

        issue = details_by_id.get(identifier)
        entry = {
            "identifier": identifier,
            "title": props.get("title"),
            "book_id": book_id,
            "created": props.get("createdTime"),
        }
        if issue is None:
            entry["note"] = "no --details read for this ticket; pass fetch_issue_details"
            no_question.append(entry)
            continue

        text = common.tiptap_text(issue.get("description"))
        qs = pm_question.find_pm_questions(text)
        q = qs[0] if qs else None
        if q is None:
            entry["note"] = "names no question -- run `/pm-loop ask " + identifier + "` first"
            no_question.append(entry)
        else:
            entry["question"] = q["question"]
            entry["options"] = q["options"]
            entry["book_answer_letter"] = q["book_answer_letter"]
            entry["questions"] = qs
            has_question.append(entry)

    out = {
        "has_question": has_question,
        "no_question": no_question,
        "no_book_id": no_book_id,
        "counts": {
            "has_question": len(has_question),
            "no_question": len(no_question),
            "no_book_id": len(no_book_id),
            "total": len(rows),
        },
    }
    print(json.dumps(out, indent=2))
    if no_book_id:
        print(
            f"\n{len(no_book_id)} ticket(s) have no Book id field -- flagged, not silently "
            "skipped (SKILL.md Stage 0 'Stops').",
            file=sys.stderr,
        )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--issues", required=True)
    ap.add_argument("--details", nargs="*", default=[])
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
