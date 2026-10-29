"""`/pm-loop` with no argument -- Stage 0 of pm-loop (SKILL.md). Lists the PM's Awaiting
Customer tickets in the book-gaps project (`atlas.project_name`), oldest first, each with its plain question,
or flagged as naming none yet. Read-only: a script count decides the grouping, never an agent's
word (LINE.md rule 3).

    python3 intake.py --issues issues.json [--details ticket1.json ticket2.json ...] [--book <book>]

`issues.json` is one `fetch_issues` read: scope "project", scopeId pm-loop's project id,
`filters: statusKey IN [awaiting_customer]`, sorted oldest first. `--details` are
`fetch_issue_details` reads, one per row -- `fetch_issues` rows carry no description
(atlas-data-conventions, "Payload sizes": each full row already carries a lot; the description
is read separately only for the rows pm-loop is about to show a question for).

`--book` (optional) also reads the book's own question pages. A rule keeps its `questions:` link
after the question is answered, so a link alone never means the ticket waits. With `--book`,
intake reads each named question's own `status`:
- a ticket whose named questions are all answered goes to `nothing_owed`, not to the PM;
- every open question that no ticket in this read carries is listed in `open_not_on_ticket`.
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402
import pm_question  # noqa: E402
from answer import RULE_ID_RE  # noqa: E402 -- the rule id pattern is answer.py's own fact

BOOK_SCRIPTS = os.path.normpath(os.path.join(HERE, "..", "..", "write-prd", "book", "scripts"))
QUESTION_ID_RE = re.compile(r"\b(q\.[a-z0-9][a-z0-9-]*)\b")


def read_book_questions(book):
    """(rules, questions) from the book, read by write-prd's own reader (parse.py), never a
    second one. Each is a dict id -> block fields."""
    if BOOK_SCRIPTS not in sys.path:
        sys.path.insert(0, BOOK_SCRIPTS)
    import md  # noqa: E402
    import parse  # noqa: E402
    B = parse.parse(book)
    return B["rules"], B["questions"], md.as_list


def questions_named(text, rules, questions, as_list):
    """Every book question one ticket's text points at: the questions its rule ids link to (a
    rule's `questions:`, or a question's `blocks:` naming the rule), plus any question id it
    names itself. Sorted, no repeats."""
    named = set(QUESTION_ID_RE.findall(text))
    for rid in set(RULE_ID_RE.findall(text)):
        named.update(as_list((rules.get(rid) or {}).get("questions")))
    for qid, q in questions.items():
        if set(as_list(q.get("blocks"))) & set(RULE_ID_RE.findall(text)):
            named.add(qid)
    return sorted(named)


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

    book = getattr(args, "book", "") or ""
    rules, questions, as_list = read_book_questions(book) if book else ({}, {}, None)

    has_question, no_question, no_book_id, nothing_owed = [], [], [], []
    carried = set()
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
        if book:
            named = questions_named((props.get("title") or "") + "\n" + text, rules, questions, as_list)
            carried.update(named)
            # A question the book has no block for is not answered: it counts as open.
            entry["book_questions"] = {qid: (questions.get(qid) or {}).get("status", "not in book")
                                       for qid in named}
            if named and all(st == "answered" for st in entry["book_questions"].values()):
                entry["note"] = ("nothing owed: every book question this ticket names is answered "
                                 "-- carry the answer in, do not ask the PM again")
                nothing_owed.append(entry)
                continue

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
    if book:
        open_not_on_ticket = sorted(qid for qid, q in questions.items()
                                    if q.get("status") == "open" and qid not in carried)
        out["nothing_owed"] = nothing_owed
        out["open_not_on_ticket"] = open_not_on_ticket
        out["counts"]["nothing_owed"] = len(nothing_owed)
        out["counts"]["open_not_on_ticket"] = len(open_not_on_ticket)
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
    ap.add_argument("--book", default="", help="the book folder; reads each named question's own status")
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
