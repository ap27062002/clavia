"""`/pm-loop answer <MAR>` -- Stage 1 of pm-loop (SKILL.md). Shows the PM the plain question and
the book's suggested option every time, even when the book already has a decided answer
(SKILL.md risk 1: never skip straight to "confirm?" with no text shown). Refuses a ticket that
names no question (SKILL.md "Must ask"; the old shape before `sync_atlas.py plan` was
fixed to always write one -- kept here as a planted test case so this skill never trusts the
live ticket to stay fixed).

    python3 answer.py show --ticket ticket.json --book <book>
    python3 answer.py record --ticket ticket.json --pick A [--about <book id>] --pm "<pm name>" \\
        --book <book> --slice <slice-id> --out-dir <dir> --date 2026-10-19

A ticket can hold several questions, one per decision (#920). `record` takes one pick per
question (`--about` names which), and moves the ticket out of Awaiting Customer only once every
question has its own answer. Both calls refuse a question whose rows need more than one book
question, naming each with its `who:`: one pick would give them all one reason.

Neither call talks to Atlas. Like `sync_atlas.py`, this is a pure function from a ticket read to
the exact next calls an agent must make: `show` only reads; `record` writes the PM's answer to a
small file and prints the comment text, the `sync_atlas.py decision` command to run, and the
status the ticket moves to (SKILL.md "Writes": "an Atlas comment with the choice; calls
`sync_atlas.py decision`... Atlas status moves to Dev Todo or Design Todo").

`record` also prints `clear_assignee` and `dev_category_field_update`: moving a ticket out of
Awaiting Customer hands it to a dev or designer, so the PM's own name must come off as assignee
and the Dev Category field must come off "Product" -- two facts `sync_atlas.py plan` set for
the PM's own queue that are now stale (#756).

`record` also prints `atlas_write_order`: make the `update_issue` call (status, assignee, Dev
Category) before the `create_comment` call, never after -- the comment bumps the ticket's
version, so a status move printed after it and made with the version `fetch_issue_details`
read fails with a version conflict every time (#798).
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


def load_ticket(path):
    data = common.read_json(path)
    issue = data.get("issue", data)
    text = common.tiptap_text(issue.get("description"))
    return issue, text


# The ticket's own version, read once by `fetch_issue_details`, is only good for one write.
# Printing the comment call before the status-move call used to mean: add the comment first
# (which bumps the ticket's version), then move the status with the version read before that
# comment -- the move always failed with a version conflict on its first try (#798). Moving
# the status (and clearing the assignee / Dev Category in the same `update_issue` call) first,
# then posting the comment last, needs no second read: nothing after the comment claims a
# version it changed. `atlas_write_order` says this in the printed output itself, so the order
# does not depend on where a key happens to sit in the JSON.
ATLAS_WRITE_ORDER = [
    "update_issue first: move_to_status, clear_assignee, dev_category_field_update "
    "(one call, the version from fetch_issue_details)",
    "create_comment last: comment_text -- posting it first bumps the version and causes a "
    "version conflict on the update_issue call above; nothing after the comment needs that "
    "version, so posting it last is always safe",
]


def refuse_no_question(identifier):
    sys.exit(
        f"refused: {identifier or '?'} names no question with lettered options "
        "`pm_question.py` can read back. Run `python3 ask.py --ticket <ticket.json> "
        "--book <book> --out <ticket.json>` first -- it drafts the two options from the "
        "ticket's own book rule id and writes them onto the ticket's description (#842). If "
        "the ticket also names no book rule id anywhere in its text, `ask.py`'s own refusal "
        "says exactly that, rather than this one leaving the missing part unnamed."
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
        "per row (`sync_atlas.py plan --update` rewrites a loader-filed ticket that way; "
        "`ask.py` drafts one per rule id for a hand-filed one), then ask each on its own."
    )


def cmd_show(args):
    issue, text, questions = load_questions(args)
    if args.book:
        for q in questions:
            refuse_if_two_decisions(args.book, text, q, issue.get("identifier"))
    print(json.dumps({
        "identifier": issue.get("identifier"),
        "title": issue.get("title"),
        "questions": [{"number": n + 1, **{k: q[k] for k in
                                          ("about", "question", "options", "book_answer_letter")}}
                      for n, q in enumerate(questions)],
    }, indent=2))


# A "Screen" line may name a control and still say in the same breath that nothing visible
# changes ("the fix is in what the submit handler trusts and stores, not a new control").
# Naming a screen is not the same fact as having something to design, and treating them as one
# sends a pure implementation ticket to a designer who has nothing to draw (design-loop's own
# rule: "a ticket with nothing visible to design skips straight to Dev Todo with a comment
# saying why"). Written in general words so it holds for any app's ticket.
# Deciding this from words alone has two failure directions, and both happened on real tickets.
# A closed list of exact phrases misses how people write it: "no new element" and
# "behaviour only" were not in the first list, so both reached a
# designer with nothing to draw. But a plain negation match
# over-reaches the other way: one ticket's line says BOTH "new control, since it does not exist
# today" AND "adds no new control there", because one control on it is new and another only
# changes behaviour. No lexical rule settles that one, so the script refuses it instead of
# guessing -- the same discipline is_ready.py uses for a point no file can answer.
VISIBLE_NOUN = r"(?:control|element|screen|ui|field|button|component|layout)s?"
# A book id like `screen.contents-index.edit-draft` carries the word "screen" without claiming
# anything about this ticket. Strip id-like tokens before matching, or every Screen line that
# cites its own control id reads as "something visible is new".
ID_TOKEN_RE = re.compile(r"\b[a-z][a-z-]*(?:\.[a-z0-9-]+)+\b", re.I)

# A negation, or a word that says the thing is unchanged, close in front of a word for a visible
# thing: "no new element", "not a ui change", "same Delete control" ("same" is not a
# negation, so a negation-only match read it as a new control and routed it to a designer).
NEGATED_VISIBLE_RE = re.compile(
    r"\b(?:not|no|never|without|same|unchanged|existing)\b[^.;]{0,24}?\b" + VISIBLE_NOUN + r"\b",
    re.I,
)
# the same word with no negation in front of it: "adds a new element", "new control"
ANY_VISIBLE_RE = re.compile(r"\b" + VISIBLE_NOUN + r"\b", re.I)

# Phrases that settle it for THIS ticket whatever else the line says: they state outright that
# nothing visible changes here, or that the visible part belongs to another ticket.
DECISIVE_NOTHING_TO_DESIGN = (
    "behaviour only",
    "behavior only",
    "backend-only",
    "backend only",
    "no screen",
    "nothing to design",
    "nothing visible",
    "refusal condition changes",
    "tracked in slice.",
    "tracked in another",
)

SCREEN_NONE = ("none", "n/a", "none needed", "no screen", "-")


def screen_from_text(text):
    """Returns (goes_to_design, matched_phrase).

    goes_to_design is True only when the ticket's own "Screen" line names something real AND
    does not itself say that nothing visible changes (SKILL.md "Where it hands off": a slice
    with a screen to change goes to Design Todo; one with nothing to design goes to Dev Todo).
    A real ticket writes "Screen" as its own bold line, with the control named on the next line
    (a hardBreak in the source Tiptap) -- "Screen: <control>" on one line is also accepted.

    matched_phrase is the words from NOTHING_TO_DESIGN that decided it, set only when the line
    names a control AND says nothing visible changes -- the two facts disagree, and the words
    win. `cmd_record` names this phrase in the Atlas comment it writes, so a PM reading the
    ticket sees why a named control still went to Dev Todo (#753 "name the matched phrase")."""
    lines = text.splitlines()
    for i, line in enumerate(lines):
        stripped = line.strip()
        if not stripped.lower().startswith("screen"):
            continue
        rest = stripped[len("screen"):].lstrip(": ").strip()
        if not rest and i + 1 < len(lines):
            rest = lines[i + 1].strip()
        if not rest or rest.lower() in SCREEN_NONE:
            return False, None
        low = ID_TOKEN_RE.sub(" ", rest.lower())
        for phrase in DECISIVE_NOTHING_TO_DESIGN:
            if phrase in low:
                return False, phrase

        negated = NEGATED_VISIBLE_RE.findall(low)
        negated_spans = [mm.span() for mm in NEGATED_VISIBLE_RE.finditer(low)]
        positive = [mm.group(0) for mm in ANY_VISIBLE_RE.finditer(low)
                     if not any(a <= mm.start() < b for a, b in negated_spans)]
        if negated_spans and positive:
            return None, (f"the Screen line says both that something visible is new "
                           f"({positive[0]!r}) and that nothing visible changes "
                           f"({NEGATED_VISIBLE_RE.search(low).group(0).strip()!r})")
        if negated_spans:
            return False, NEGATED_VISIBLE_RE.search(low).group(0).strip()
        return True, None
    return False, None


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


def release_or_wait(status, out_dir, identifier, questions):
    """The ticket leaves Awaiting Customer only once every question has its own answer file in
    out_dir. Until then only the comment is posted, and the questions still open are named."""
    still_open = [q["about"] or str(n + 1) for n, q in enumerate(questions)
                  if not os.path.isfile(answer_path_for(out_dir, identifier, questions, n))]
    if still_open:
        return {
            "move_to_status": None,
            "still_open": still_open,
            "clear_assignee": False,
            "dev_category_field_update": None,
            "atlas_write_order": [
                "create_comment only: comment_text. The ticket stays in Awaiting Customer "
                f"until every question has its own pick; still open: {still_open}"],
        }
    # `sync_atlas.py plan` put this ticket in the "Product" Dev Category and assigned it to
    # the PM so it would sit in their own Awaiting Customer queue. Answering it moves the
    # ticket out of the PM's hands into the dev/design queue, so both of those facts are now
    # stale: a PM left as assignee makes the ticket look already picked up when no dev or
    # designer has touched it, and "Product" is no longer the right Dev Category once a PM
    # is no longer the one who must act on it (#756, the two things a PM kept forgetting to
    # undo by hand when they moved a ticket to Dev Todo). `side` is not known at this point
    # (it is filled once `tasks.md` exists, same as `sync_atlas.py`'s own `dev_category_for`),
    # so this picks the same "unknown side" fallback that function already uses.
    return {
        "move_to_status": status,
        "still_open": [],
        "clear_assignee": True,
        "dev_category_field_update": {
            "fieldId": common.ATLAS_DEV_CATEGORY_FIELD,
            "optionIds": [common.ATLAS_DEV_CATEGORY_OPTION["UI+BE"]],
        },
        "atlas_write_order": ATLAS_WRITE_ORDER,
    }


def cmd_record(args):
    issue, text, questions = load_questions(args)
    identifier = issue.get("identifier", "ticket")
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
    goes_to_design, matched_phrase = screen_from_text(text)
    if goes_to_design is None:
        # The ticket's own Screen line says both things at once. No lexical rule settles it, so
        # the person says which, exactly as is_ready.py refuses to guess a point no file can
        # answer. Never defaulted either way: one default sends a designer to a ticket with
        # nothing to draw, the other sends a dev a screen nobody drew.
        if not args.status:
            sys.exit(
                f"refused: {matched_phrase}.\n"
                f"No rule over the words settles this one. Read the ticket's Screen line and "
                f"pass --status design-todo (something visible is new here) or --status "
                f"dev-todo (the visible part belongs to another ticket)."
            )
        status = args.status
        matched_phrase = f"{matched_phrase}; a person chose {status}"
    else:
        status = args.status or ("design-todo" if goes_to_design else "dev-todo")
    # When the Screen line names a control but its own words say nothing visible changes, the
    # words win over the named control (#753) -- say so in the comment, so a PM reading Atlas
    # sees why a ticket with a named control still went to Dev Todo.
    phrase_note = (f' (Screen names a control, but its own words say "{matched_phrase}" -- '
                    f"routed to {status}.)" if matched_phrase else "")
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
            **release_or_wait(status, args.out_dir, identifier, questions),
            "comment_text": (f"PM decision ({args.pm}, {args.date}){about_note}: picked {pick_letter}. "
                              f"{pick_text} This confirms the book's existing decision "
                              f"`{args.confirms}`; no new decision page is written.{phrase_note}"),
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
        "python3 <plugin>/skills/fix-group/scripts/sync_atlas.py decision "
        f"--book {args.book} --slice {args.slice} --question {question_id} "
        f'--pm "{args.pm}" --answer-file {answer_path} --date {args.date} '
        f'--options "{options_arg}"'
        + (f' --changes "{changes_arg}"' if changes_arg else "")
    )
    comment = (
        f"PM decision ({args.pm}, {args.date}){about_note}: off-menu answer, in the decider's "
        f"own words (none of this ticket's lettered options): {pick_text}{phrase_note}"
        if pick_letter is None else
        f"PM decision ({args.pm}, {args.date}){about_note}: picked {pick_letter}. {pick_text}{phrase_note}"
    )

    print(json.dumps({
        "ticket": issue.get("identifier"),
        "about": q["about"],
        "picked": pick_letter or "off-menu",
        "answer_file": answer_path,
        "sync_atlas_decision_command": sync_cmd,
        "rule_ids_named_by_the_ticket": rule_ids,
        "changes_passed": [c.strip() for c in changes_arg.split(",") if c.strip()],
        **release_or_wait(status, args.out_dir, identifier, questions),
        "comment_text": comment,
    }, indent=2))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    s = sub.add_parser("show")
    s.add_argument("--ticket", required=True)
    s.add_argument("--book", default="",
                   help="when given, show refuses a question whose rows need more than one "
                        "decision (#920), naming the book questions and who decides each")
    s.set_defaults(func=cmd_show)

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
    r.add_argument("--status", choices=["dev-todo", "design-todo"], default="",
                   help="the stage to move to. Only needed when the ticket's own Screen line "
                        "says both that something visible is new and that nothing visible "
                        "changes; record refuses rather than guess one")
    r.add_argument("--confirms", default="",
                   help="dec.<date>.<slug> this pick only confirms. Writes the PM's words and "
                        "the Atlas comment, and no second decision page")
    r.add_argument("--changes", default="",
                   help="comma-separated row ids this decision's choice changes; they go into "
                        "the decision block's `changes:` (check R16). Empty is allowed, never "
                        "guessed from the ticket")
    r.add_argument("--out-dir", required=True)
    r.add_argument("--date", required=True)
    r.set_defaults(func=cmd_record)

    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
