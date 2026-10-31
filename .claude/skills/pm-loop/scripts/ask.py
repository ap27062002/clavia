"""`/pm-loop ask <MAR>` -- named in `answer.py`'s refusal and in SKILL.md's old "What is left"
as not built; now built (#842).

A ticket filed by hand, rather than by `sync_atlas.py plan`, often states its question only as
prose, with no lettered options. Every later step (`answer.py show`/`record`) reads lettered
options or refuses -- before this script, a whole batch of hand-filed tickets had to be given
options by hand outside any checked step, with nothing checking the result (#842's own
incident: 13 of 13 tickets refused, redone by hand, three rounds of questions to the PM).

    python3 ask.py --ticket ticket.json --book <book> --out ticket.json

Drafts the same two-option shape `sync_atlas.py`'s `pm_question_for` writes for a loader-filed
ticket -- option A the book's answer (marked, with its own provenance when the book has
already decided it -- #841, #845), option B "keep today's behaviour" -- but from the ticket's
own book rule ids directly, since a hand-filed ticket has no gap row to read one from. Each
rule id the book carries gets its own question, never one for all of them (#920). For a
rule the book has not decided yet, the two options are "Yes"/"No" against the open question's
own words from the thing page's own table, never invented wording.

Writes the drafted questions onto the ticket's own description and refuses to write anything
`pm_question.py` cannot read straight back -- the same shared definition both `ask.py` and
`answer.py` read, never two. The pick itself stays the PM's call; this step only makes a pick
possible to record.

Refuses, naming exactly what is missing, rather than guessing: a ticket that already carries
lettered options (nothing to draft -- run `answer.py show`), and a ticket naming no book rule
id at all anywhere in its text (there is nothing in the book to draft from; a person must add
the real id by hand).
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
from answer import load_ticket, RULE_ID_RE  # noqa: E402 -- the ticket shape and the rule id
                                              # pattern are answer.py's own facts; never a
                                              # second copy of either (the book rules "one fact,
                                              # one home").

HEADING_RE_TEMPLATE = r"^####\s*{}\s*[·-]\s*(.+)$"


def _rule_block(text, rule_id):
    """The fenced ```rule block's own body for rule_id, or '' when the id's page has none
    (an id only named in a heading, with no block yet)."""
    needle = f"id: {rule_id}\n"
    idx = text.find(needle)
    if idx == -1:
        return ""
    end = text.find("\n```", idx)
    return text[idx:end] if end != -1 else text[idx:idx + 2000]


def question_for_rule(book, rule_id):
    """One {question, options, rule_id} for a single rule id, read from the book's own page --
    never from a gap row, since a hand-filed ticket has none. None when the book carries no
    page naming this id at all (heading or fenced block)."""
    heading_re = re.compile(HEADING_RE_TEMPLATE.format(re.escape(rule_id)), re.M)
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            heading = heading_re.search(text)
            block = _rule_block(text, rule_id)
            if heading is None and not block:
                continue
            title = heading.group(1).strip() if heading else rule_id

            status_m = re.search(r"^status:\s*(\S+)", block, re.M)
            status = status_m.group(1) if status_m else None
            decision_m = re.search(r"^decision:\s*(\S+)", block, re.M)
            decision_id = (decision_m.group(1)
                            if decision_m and decision_m.group(1) != "none" else None)

            book_answer, decided_by = title, None
            if decision_id:
                dmeta = common.fix_group_sync_atlas.decision_meta(book, decision_id)
                if dmeta:
                    if dmeta.get("chosen"):
                        book_answer = dmeta["chosen"]
                    decided_by = dmeta.get("decided_by")

            if status == "decided" or decision_id:
                provenance = ""
                if decided_by is not None:
                    dby = decided_by.strip().lower()
                    provenance = (
                        " -- recommended by an automated step, not yet reviewed by a named "
                        "person" if dby in ("", "agent", "none") else f" -- decided by {decided_by}"
                    )
                question = (f"The book's rule `{rule_id}` ({title}). Build it as the book "
                            f"decided, or keep today's behaviour?")
                options = [
                    {"letter": "A", "text": f"Build it as the book decided: {book_answer} "
                                             f"(book's answer{provenance})"},
                    {"letter": "B", "text": "Keep today's behaviour: do not build this rule yet."},
                ]
            else:
                # The book has not decided this one yet -- there is no "book's answer" to
                # recommend. Use the open question's own words from the thing page's own
                # table (`| q.<id> | <door> | <words> |`), never invented wording.
                words = None
                q_match = re.search(r"^questions:\s*\[([^\]]*)\]", block, re.M)
                qids = ([qq.strip() for qq in q_match.group(1).split(",") if qq.strip()]
                        if q_match else [])
                for qid in qids:
                    row = re.search(rf"\|\s*{re.escape(qid)}\s*\|[^|]*\|\s*([^|]+)\|", text)
                    if row:
                        words = row.group(1).strip()
                        break
                question = words or f"The book's rule `{rule_id}` ({title}) is still an open question."
                options = [
                    {"letter": "A", "text": f"Yes -- {title}"},
                    {"letter": "B", "text": "No -- do not add this rule."},
                ]
            return {"question": f"`{rule_id}`: {question}", "options": options, "rule_id": rule_id}
    return None


def draft_questions(book, text):
    """One question for each of this ticket's own rule ids that the book carries a page for,
    never one question for all of them: each rule is its own decision (#920), the same rule
    `pm_question_for` follows for a slice's door gap rows. [] when none of them resolve."""
    drafted = (question_for_rule(book, rid) for rid in sorted(set(RULE_ID_RE.findall(text))))
    return [d for d in drafted if d]


def cmd_run(args):
    issue, text = load_ticket(args.ticket)

    if pm_question.find_pm_question(text) is not None:
        sys.exit(
            f"refused: {issue.get('identifier') or '?'} already carries a PM question with "
            "lettered options -- there is nothing to draft. Run `answer.py show` directly."
        )

    rule_ids = sorted(set(RULE_ID_RE.findall(text)))
    if not rule_ids:
        sys.exit(
            f"refused: {issue.get('identifier') or '?'} names no book rule id (a "
            "`<thing>.<verb>.r.<slug>`-shaped id) anywhere in its text, so there is nothing in "
            "the book to draft an option from. Add the real book id to the ticket by hand, or "
            "write its PM question directly."
        )

    drafted = draft_questions(args.book, text)
    if not drafted:
        sys.exit(
            f"refused: none of this ticket's own rule ids ({rule_ids}) have a page in "
            f"{args.book} -- there is nothing to draft an option from. Check the id is "
            "spelled the way the book spells it."
        )

    lines = [text.rstrip()]
    for d in drafted:
        lines += ["", "**PM question**", d["question"],
                  *[f"{o['letter']}. {o['text']}" for o in d["options"]]]
    new_text = "\n".join(lines) + "\n"

    # Refuse to write a ticket this skill's own next step would also refuse -- the shape this
    # writes must be exactly the shape `pm_question.py` reads, never a close copy of it.
    read_back = pm_question.find_pm_questions(new_text)
    if [q["about"] for q in read_back] != [d["rule_id"] for d in drafted]:
        sys.exit("refused: the drafted question did not round-trip through pm_question.py's "
                  "own reader; nothing was written. This is a bug in ask.py, not the ticket.")

    new_issue = dict(issue)
    new_issue["description"] = new_text
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump({"issue": new_issue}, fh, indent=2)
        fh.write("\n")

    print(json.dumps({
        "ticket": issue.get("identifier"),
        "drafted_from_rules": [d["rule_id"] for d in drafted],
        "out": args.out,
        "update_issues_item": {"issue": issue.get("identifier"), "description": new_text},
        "atlas_write": ("update_issues with update_issues_item, which sets the ticket's "
                         "description to the amended text -- then read it back with "
                         "`answer.py show` before recording a pick"),
    }, indent=2))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ticket", required=True)
    ap.add_argument("--book", required=True)
    ap.add_argument("--out", required=True)
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
