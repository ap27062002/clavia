"""Carries one answer the PM already gave in the session onto the ticket that asked it. Only the
carry-in run calls it (`agents/carry-in.md` step 5); the PM answers on the session cards, never
here. Refuses a ticket that names no question (the old shape before `sync_atlas.py plan-feature` was
fixed to always write one -- kept here as a planted test case so this skill never trusts the
live ticket to stay fixed).

    python3 answer.py record --ticket ticket.json --pick A [--about <book id>] --pm "<pm name>" \\
        --book <book> --slice <slice-id> --out-dir <dir> --date 2026-10-19

A ticket can hold several questions, one per decision (#920). `record` takes one pick per
question (`--about` names which), and moves the ticket out of PM Todo only once every
question has its own answer. It refuses a question whose rows need more than one book
question, naming each with its `who:`: one pick would give them all one reason.

It never talks to Atlas. Like `sync_atlas.py`, this is a pure function from a ticket read to
the exact next calls an agent must make: `record` writes the PM's answer to a
small file and prints the comment text, the `sync_atlas.py decision` command to run, and the
status the ticket moves to (SKILL.md "Writes": Dev Todo for a build ticket, Done for a
question ticket).

`record` also prints `update_issues_item`: one item for the tracker's `update_issues` tool, by
name. It moves the status and, because moving a ticket out of PM Todo hands it to a
dev, clears the PM as assignee and moves the Dev Category off "Product" -- two
facts `sync_atlas.py plan-feature` set for the PM's own queue that are now stale (#756).

A question ticket (`pm_question.ticket_kind`: it only asks the PM, with no change list) has no
dev work: its "Done when" is the PM's pick, written into the book. So once every question has
its pick, it moves to Done, keeps the PM as assignee and Dev Category "Product" -- but only when
the book already holds the answer (`carry_in.problems`, the same check `carry_in.py check`
makes). The carry-in run calls `record` after it wrote the answer into the book, so the book can
be read here. If the book does not hold it yet, the ticket does not move, `not_in_book_yet` says
why, and `record` runs again once it does. A build ticket that waited on a PM question moves to
Dev Todo, as below.

A build ticket a dev already holds goes back to that dev. A ticket no dev has touched has the PM
as owner and Dev Category "Product" (`sync_atlas.py plan-feature` sets both). Any other Dev
Category means a dev moved it to PM Todo to ask the PM something (`sync_atlas.py
ask-pm`). Its owner and Dev Category stay as they are, and only the status moves. It goes back to
In Dev when `--history` (the tracker's `issue_history` reply, saved as a file) shows it was In Dev
just before PM Todo. With no history, `record` cannot know, says so in `history_note`,
and sends it to Dev Todo.

`record` also prints `atlas_write_order`: make the `update_issues` call before the
`create_comment` call, never after -- the comment bumps the ticket's version, so a status move
made after it with the version read before it fails with a version conflict (#798).
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import carry_in  # noqa: E402
import common  # noqa: E402
import pm_question  # noqa: E402
from parse import parse  # noqa: E402


def load_ticket(path):
    data = common.read_json(path)
    issue = data.get("issue", data)
    text = common.tiptap_text(issue.get("description"))
    return issue, text


# The ticket's own version, read once by `fetch_issue_details`, is only good for one write.
# Printing the comment call before the status-move call used to mean: add the comment first
# (which bumps the ticket's version), then move the status with the version read before that
# comment -- the move always failed with a version conflict on its first try (#798). Moving
# the status (and clearing the assignee / Dev Category in the same `update_issues` item) first,
# then posting the comment last, needs no second read: nothing after the comment claims a
# version it changed. `atlas_write_order` says this in the printed output itself, so the order
# does not depend on where a key happens to sit in the JSON.
ATLAS_WRITE_ORDER = [
    "update_issues first: update_issues_item (status, assignees, Dev Category in one item)",
    "create_comment last: comment_text -- posting it first bumps the version and causes a "
    "version conflict on the update_issues call above; nothing after the comment needs that "
    "version, so posting it last is always safe",
]


def refuse_no_question(identifier):
    sys.exit(
        f"refused: {identifier or '?'} names no question with lettered options "
        "`pm_question.py` can read back. Its question must be a book question first: write "
        "it as a `question` block on the rule's page, and `sync_atlas.py plan-feature --update --rewrite <ticket>` writes "
        "the lettered options onto the ticket. The PM then answers it on the session cards."
    )


def load_questions(args):
    issue, text = load_ticket(args.ticket)
    questions = pm_question.find_pm_questions(text)
    if not questions:
        refuse_no_question(issue.get("identifier"))
    return issue, text, questions


def book_questions_for(book, row_ids):
    """{q.<id>: who} for every book question that settles one of row_ids: the ones a rule
    block names in `questions: [...]`, and the ones whose own `blocks: [...]` names the row."""
    found = {q for qs in questions_of_rules(book, row_ids).values() for q in qs}
    who = {}
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            with open(os.path.join(root, name), encoding="utf-8", errors="replace") as fh:
                for block in re.findall(r"```question\n(.*?)```", fh.read(), re.S):
                    qid = re.search(r"^id:\s*(\S+)", block, re.M)
                    if not qid:
                        continue
                    blocks = re.search(r"^blocks:\s*\[([^\]]*)\]", block, re.M)
                    if blocks and set(b.strip() for b in blocks.group(1).split(",")) & set(row_ids):
                        found.add(qid.group(1))
                    w = re.search(r"^who:\s*(.+)$", block, re.M)
                    who[qid.group(1)] = w.group(1).strip() if w else "unknown"
    return {q: who.get(q, "unknown") for q in sorted(found)}


def refuse_if_two_decisions(book, text, question, identifier):
    """One ticket question gets one pick, and one pick writes one decision page. So the rows a
    question covers must all be settled by the same book question (#920: one "history rows"
    question covered a staff name and a contact's own values, which different people decide).
    The rows are the question's own `about` id, or, on an older one-question ticket that names
    none, every rule id in the ticket."""
    rows = [question["about"]] if question["about"] else sorted(set(RULE_ID_RE.findall(text)))
    settled_by = book_questions_for(book, rows)
    if len(settled_by) < 2:
        return
    named = ", ".join(f"{q} (who: {w})" for q, w in settled_by.items())
    whos = sorted(set(settled_by.values()))
    sys.exit(
        f"refused: {identifier or '?'} asks one question over rows that need "
        f"{len(settled_by)} decisions: {named}."
        + (f" They are not even decided by the same person: {whos}." if len(whos) > 1 else "")
        + " One pick would write one reason for all of them. Split it into one PM question "
        "per row (`sync_atlas.py plan-feature --update --rewrite <ticket>` rewrites the ticket that way), then ask each "
        "on its own."
    )


RULE_ID_RE = re.compile(r"\b([a-z0-9-]+(?:\.[a-z0-9-]+)*\.r\.[a-z0-9-]+)\b")


def default_question_id(slice_id):
    body = slice_id[len("slice."):] if slice_id.startswith("slice.") else slice_id
    return f"q.{body}"


def question_ids_in_book(book):
    """Every `q.<id>` the book itself carries. A decision answers a question that exists; a
    question id made up from the slice name is not one (this skill wrote
    dec.2026-10-19.form-fill-form-submit answering `q.form-fill-form-submit`, while the book's
    real open question on that rule was `q.form-submit-known-person`). General: a book's
    question ids are its own fact, never derivable from a ticket's slice name."""
    found = set()
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            with open(os.path.join(root, name), encoding="utf-8", errors="replace") as fh:
                for match in re.finditer(r"\bq\.[a-z0-9][a-z0-9-]*\b", fh.read()):
                    found.add(match.group(0))
    return found


def questions_of_rules(book, rule_ids):
    """The `questions: [...]` a book rule block names, for each rule id the ticket lists -- the
    candidates a PM answer may actually be settling."""
    out = {}
    for root, _dirs, files in os.walk(book):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
            for rid in rule_ids:
                if f"id: {rid}" not in text:
                    continue
                block = text.split(f"id: {rid}", 1)[1][:1200]
                match = re.search(r"questions:\s*\[([^\]]*)\]", block)
                if match:
                    qs = [q.strip() for q in match.group(1).split(",") if q.strip()]
                    if qs:
                        out[rid] = qs
    return out


def pick_question(questions, about, identifier):
    """The index of the one question this pick answers. A ticket with several questions holds
    several decisions, so `--about` must name which one; one pick never answers them all."""
    if len(questions) == 1 and not about:
        return 0
    for n, q in enumerate(questions):
        if about and about in (q["about"], str(n + 1)):
            return n
    labels = [q["about"] or str(n + 1) for n, q in enumerate(questions)]
    sys.exit(
        f"refused: {identifier or '?'} holds {len(questions)} question(s): {labels}. Pass "
        f"--about with one of them. Each question is its own decision and gets its own pick "
        f"(#920); run record once per question."
    )


def answer_path_for(out_dir, identifier, questions, n):
    if len(questions) == 1:
        return os.path.join(out_dir, f"{identifier}-answer.md")
    return os.path.join(out_dir, f"{identifier}-{questions[n]['about'] or n + 1}-answer.md")


def not_in_book_yet(book, question_id, confirms):
    """Why the book does not hold this answer yet, as a list (empty when it does). A pick that
    confirms a decision needs that decision page; a new answer needs its question carried in."""
    B = parse(book)
    if confirms:
        return [] if confirms in B["decisions"] else [f"the book has no decision page {confirms}"]
    if question_id not in B["questions"]:
        return [f"the book has no question block {question_id}, so it cannot show the answer"]
    return carry_in.problems(B, question_id, None)


def status_before_awaiting(history):
    """The status name a ticket had just before it last went to PM Todo, read from one
    `issue_history` reply (its `rows`, field `statusId`). None when the history does not say.
    A status the settings no longer name (an old PM status the board moved its tickets out of)
    is read past, to the status before it."""
    known = set(common.ATLAS_STATUS.values())
    rows = [r for r in (history or {}).get("rows") or [] if r.get("field") == "statusId"]
    target, before = common.ATLAS_STATUS["awaiting-pm"], float("inf")
    for _ in range(len(rows)):
        moves = [r for r in rows if r.get("newValue") == target and (r.get("occurredAt") or 0) < before]
        if not moves:
            return None
        last = max(moves, key=lambda r: r.get("occurredAt") or 0)
        if last.get("oldValue") in known or last.get("oldValue") is None:
            return last.get("oldValue")
        target, before = last.get("oldValue"), last.get("occurredAt") or 0
    return None


def answered_move(issue, kind, missing, history):
    """What happens to a ticket once every question on it has its pick.
    - a question ticket: Done, PM kept, Dev Category Product, once the book holds the answer;
    - a build ticket a dev holds (Dev Category not Product): back to that dev, owner and Dev
      Category kept, to In Dev when the history shows it came from In Dev, else Dev Todo;
    - a build ticket no dev has touched: Dev Todo, no owner, Dev Category UI+BE."""
    identifier = issue.get("identifier", "ticket")
    if kind == "question":
        if missing:
            return {
                "move_to_status": None,
                "not_in_book_yet": list(missing),
                "update_issues_item": None,
                "atlas_write_order": [
                    "create_comment only: comment_text. This question ticket goes to Done once "
                    "the book holds its answer; carry the answer in, then run record again"],
            }
        # Nothing is left for a dev, so the PM stays the assignee (no `assignees` key leaves
        # them as they are) and the Dev Category stays "Product".
        return {
            "move_to_status": "done",
            "not_in_book_yet": [],
            "update_issues_item": {
                "issue": identifier,
                "status": common.ATLAS_STATUS["done"],
                "customFields": [{"field": common.ATLAS_DEV_CATEGORY_FIELD,
                                  "value": common.ATLAS_DEV_CATEGORY_OPTION["Product"]}],
            },
            "atlas_write_order": ATLAS_WRITE_ORDER,
        }
    dev_category = issue.get("dev_category")
    if dev_category and dev_category != common.ATLAS_DEV_CATEGORY_OPTION["Product"]:
        # A dev holds it. No `assignees` and no Dev Category in the item keeps both as they are.
        if history is None:
            back_to, note = "dev-todo", ("no --history given, so record cannot tell if it was In "
                                         "Dev before PM Todo; it goes to Dev Todo")
        elif status_before_awaiting(history) == common.ATLAS_STATUS["in-dev"]:
            back_to, note = "in-dev", "the history shows it was In Dev before PM Todo"
        else:
            back_to, note = "dev-todo", ("the history does not show it was In Dev before "
                                         "PM Todo")
        return {
            "move_to_status": back_to,
            "history_note": note,
            "update_issues_item": {"issue": identifier, "status": common.ATLAS_STATUS[back_to]},
            "atlas_write_order": ATLAS_WRITE_ORDER,
        }
    # `sync_atlas.py plan-feature` put this ticket in the "Product" Dev Category and assigned it to
    # the PM so it would sit in their own PM Todo queue. Answering it moves the
    # ticket out of the PM's hands into the dev queue, so both of those facts are now
    # stale: a PM left as assignee makes the ticket look already picked up when no dev
    # has touched it, and "Product" is no longer the right Dev Category once a PM
    # is no longer the one who must act on it (#756). `side` is not known at this point
    # (it is filled once `tasks.md` exists, same as `sync_atlas.py`'s own `dev_category_for`),
    # so this picks the same "unknown side" fallback that function already uses.
    return {
        "move_to_status": "dev-todo",
        "update_issues_item": {
            "issue": identifier,
            "status": common.ATLAS_STATUS["dev-todo"],
            "assignees": [],
            "customFields": [{"field": common.ATLAS_DEV_CATEGORY_FIELD,
                              "value": common.ATLAS_DEV_CATEGORY_OPTION["UI+BE"]}],
        },
        "atlas_write_order": ATLAS_WRITE_ORDER,
    }


def release_or_wait(out_dir, identifier, questions, answered):
    """The ticket leaves PM Todo only once every question has its own answer file in
    out_dir. Until then only the comment is posted, and the questions still open are named.
    Then `answered` (from `answered_move`) says where it goes."""
    still_open = [q["about"] or str(n + 1) for n, q in enumerate(questions)
                  if not os.path.isfile(answer_path_for(out_dir, identifier, questions, n))]
    if still_open:
        return {
            "move_to_status": None,
            "still_open": still_open,
            "update_issues_item": None,
            "atlas_write_order": [
                "create_comment only: comment_text. The ticket stays in PM Todo "
                f"until every question has its own pick; still open: {still_open}"],
        }
    return {"still_open": [], **answered}


def cmd_record(args):
    issue, text, questions = load_questions(args)
    identifier = issue.get("identifier", "ticket")
    kind = pm_question.ticket_kind(text)
    history = common.read_json(args.history) if args.history else None
    n = pick_question(questions, args.about, identifier)
    q = questions[n]
    refuse_if_two_decisions(args.book, text, q, identifier)
    about_note = f" on `{q['about']}`" if len(questions) > 1 and q["about"] else ""

    # #797: a decider who answers off-menu -- a third path, in their own words, matching none
    # of the ticket's lettered options -- has no route through a step that only accepts one of
    # those letters. The old failure mode was either losing the real answer, or recording it as
    # the nearest letter with a fabricated reference, which misstates what was decided. Exactly
    # one of --pick or --own-words is required; neither is guessed from the other.
    if args.pick and args.own_words:
        sys.exit("refused: pass --pick for one of the ticket's own lettered options, or "
                  "--own-words for an answer that matches none of them -- never both (#797).")
    if not args.pick and not args.own_words:
        sys.exit('refused: pass --pick <letter> or --own-words "<the decider\'s own answer>".')

    if args.own_words:
        if args.confirms:
            sys.exit("refused: --own-words is a new answer, in the decider's own words -- "
                      "--confirms only applies to picking the ticket's own existing option, "
                      "so it does not apply here.")
        pick_letter, pick_text = None, args.own_words.strip()
    else:
        pick = next((o for o in q["options"] if o["letter"] == args.pick), None)
        if pick is None:
            sys.exit(f"'{args.pick}' is not one of this ticket's options: "
                      f"{[o['letter'] for o in q['options']]}. If the decider's real answer "
                      f"matches none of them, pass --own-words instead of guessing the "
                      f"nearest letter (#797).")
        pick_letter, pick_text = pick["letter"], pick["text"]

    rule_ids = sorted(set(RULE_ID_RE.findall(text)))
    answer_path = answer_path_for(args.out_dir, identifier, questions, n)

    # A PM pick is not always a new decision. When the ticket's own option A is marked
    # "(book's answer)", the book has already decided that door; picking A confirms it and
    # releases the slice to be built. Filing a new decision page for it would put one fact in
    # two homes (the book rules "one fact, one home") and answer a question that is already
    # answered. `--confirms <dec id>` is that path: the PM's words and the Atlas comment are
    # still written, no second decision page is.
    if args.confirms:
        os.makedirs(args.out_dir, exist_ok=True)
        with open(answer_path, "w", encoding="utf-8") as fh:
            fh.write(pick_text + "\n")
        print(json.dumps({
            "ticket": issue.get("identifier"),
            "about": q["about"],
            "picked": pick_letter,
            "confirms_existing_decision": args.confirms,
            "answer_file": answer_path,
            "rule_ids_named_by_the_ticket": rule_ids,
            **release_or_wait(args.out_dir, identifier, questions, answered_move(
                issue, kind, not_in_book_yet(args.book, None, args.confirms)
                if kind == "question" else (), history)),
            "comment_text": (f"PM decision ({args.pm}, {args.date}){about_note}: picked {pick_letter}. "
                              f"{pick_text} This confirms the book's existing decision "
                              f"`{args.confirms}`; no new decision page is written."),
            "decisions_taken_row": (f"| {args.confirms} | one-way | confirmed by the PM: "
                                     f"{pick_text[:100]} | {args.pm} "
                                     f"({issue.get('identifier')}) | "
                                     f"decisions/{args.confirms}.md |"),
            "sync_atlas_decision_command": None,
        }, indent=2))
        return

    known_qs = question_ids_in_book(args.book)
    question_id = args.question or default_question_id(args.slice)
    if question_id not in known_qs:
        candidates = questions_of_rules(args.book, rule_ids)
        flat = sorted({q for qs in candidates.values() for q in qs})
        sys.exit(
            f"refused: `{question_id}` is not a question this book carries, so a decision "
            f"answering it would answer nothing. Pass --question with one the book has.\n"
            f"The questions this ticket's own rules name: "
            f"{json.dumps(candidates, indent=2) if candidates else '(none)'}\n"
            f"flat: {flat}\n"
            f"If the pick only confirms a door the book already decided (the ticket's option "
            f"marked \"(book's answer)\"), pass --confirms <dec id> instead: the PM is "
            f"releasing the slice, not deciding something new."
        )

    os.makedirs(args.out_dir, exist_ok=True)
    with open(answer_path, "w", encoding="utf-8") as fh:
        fh.write(pick_text + "\n")

    # Every option the PM saw goes into the decision block: check K05 blocks a decision page
    # whose block has no `options:`, and R18 wants `chosen:` to be one whole option of that
    # list. For a lettered pick, that list is the ticket's own, never re-worded here. For an
    # off-menu answer (#797), the decider's own words are appended as a new option, so `chosen:`
    # is still one whole option of `options:` -- never a letter the decider did not choose, and
    # never dropped from the list a reader checks it against.
    option_texts = [o["text"] for o in q["options"]]
    if pick_letter is None:
        option_texts = option_texts + [pick_text]
    options_arg = "; ".join(option_texts)
    changes_arg = args.changes or ""
    sync_cmd = (
        "python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py decision "
        f"--book {args.book} --slice {args.slice} --question {question_id} "
        f'--pm "{args.pm}" --answer-file {answer_path} --date {args.date} '
        f'--options "{options_arg}"'
        + (f' --changes "{changes_arg}"' if changes_arg else "")
    )
    comment = (
        f"PM decision ({args.pm}, {args.date}){about_note}: off-menu answer, in the decider's "
        f"own words (none of this ticket's lettered options): {pick_text}"
        if pick_letter is None else
        f"PM decision ({args.pm}, {args.date}){about_note}: picked {pick_letter}. {pick_text}"
    )

    print(json.dumps({
        "ticket": issue.get("identifier"),
        "about": q["about"],
        "picked": pick_letter or "off-menu",
        "answer_file": answer_path,
        "sync_atlas_decision_command": sync_cmd,
        "rule_ids_named_by_the_ticket": rule_ids,
        "changes_passed": [c.strip() for c in changes_arg.split(",") if c.strip()],
        **release_or_wait(args.out_dir, identifier, questions, answered_move(
            issue, kind, not_in_book_yet(args.book, question_id, "")
            if kind == "question" else (), history)),
        "comment_text": comment,
    }, indent=2))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    r = sub.add_parser("record")
    r.add_argument("--ticket", required=True)
    r.add_argument("--about", default="",
                   help="the book id (or number) of the one question this pick answers. "
                        "Required when the ticket holds more than one question: record takes "
                        "one pick per question, never one pick for all")
    r.add_argument("--pick", default="",
                    help="one of the ticket's own lettered options. Exactly one of --pick or "
                         "--own-words is required")
    r.add_argument("--own-words", default="",
                    help="the decider's own answer, when it matches none of the ticket's "
                         "lettered options (#797). Never guessed as the nearest letter: writes "
                         "a new decision page whose options list is the ticket's own plus this "
                         "one, with chosen: this text verbatim. Not combinable with --pick or "
                         "--confirms")
    r.add_argument("--pm", required=True)
    r.add_argument("--book", required=True)
    r.add_argument("--slice", required=True)
    r.add_argument("--question", help="q.<id>; defaults to q.<slice without 'slice.'>. Must be "
                                      "a question the book itself carries, or record refuses")
    r.add_argument("--confirms", default="",
                   help="dec.<date>.<slug> this pick only confirms. Writes the PM's words and "
                        "the Atlas comment, and no second decision page")
    r.add_argument("--changes", default="",
                   help="comma-separated row ids this decision's choice changes; they go into "
                        "the decision block's `changes:` (check R16). Empty is allowed, never "
                        "guessed from the ticket")
    r.add_argument("--history", default="",
                   help="the tracker's issue_history reply for this ticket, saved as a file. A "
                        "build ticket a dev holds goes back to In Dev when it shows the ticket was "
                        "In Dev before PM Todo; without it, Dev Todo")
    r.add_argument("--out-dir", required=True)
    r.add_argument("--date", required=True)
    r.set_defaults(func=cmd_record)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
