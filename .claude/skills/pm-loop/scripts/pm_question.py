"""Reads the PM questions a ticket's own description carries.

This is the fix for the "some PM tickets name no question" gap (the old
shape, named in pm-loop's SKILL.md). A ticket's description, once Tiptap is walked into plain text
(`common.tiptap_text`), carries each question under its own "PM question" line, as lettered
options ("A. ...", "B. ..."), with "(book's answer)" marking the option the book already
recommends (the same marker `sync_atlas.py plan-feature` writes -- see `pm_question_for` there). A ticket
with no "PM question" line, or one with no lettered option under it, names no real question:
`find_pm_questions` returns [], and `answer.py` must refuse, never guess one (SKILL.md
"Must ask").

A ticket can hold more than one decision, so it can hold more than one question (#920). Each
question's text starts with the one book id it is about, in backticks (`` `<id>`: ... ``); that
id is the question's `about`. An older ticket's single question names no id and has `about: None`.

`sync_atlas.py` writes two kinds of ticket (`TICKET_KINDS`), and the heading names its own:
a slice ticket asks under "PM question", and a written question ticket (`sync_atlas.py ticket`,
kind "question") asks under "Question for the PM". Both are read here. `ticket_kind` tells the
two kinds apart from the same headings, so the reader adds no field the writer does not write.
"""
import re

OPTION_RE = re.compile(r"^\s*([A-Z])\.\s+(.*)$")
# `sync_atlas.py plan-feature` writes "(book's answer)" when the rule has no decision yet, and
# appends provenance inside the same parens when an automated step picked it -- e.g.
# "(book's answer -- recommended by an automated step, ...; book cites pm:...)" (#841, #845).
# An older ticket may still say "decided by <person>" there. Matching
# only the exact closed phrase missed every provenance-bearing option; match the whole
# parenthetical instead, so the marker still fires however much is written inside it.
BOOK_ANSWER_RE = re.compile(r"\(book's answer[^)]*\)")
ABOUT_RE = re.compile(r"^`([^`\s]+)`")

# The headings `sync_atlas.py` writes: `slice_description` for a slice ticket, `ticket_body` for
# a written ticket. A question heading starts a question; a change heading means a dev has work.
QUESTION_HEADINGS = ("pm question", "question for the pm")
CHANGE_HEADINGS = ("what is wrong today", "what changes")


def _plain(line):
    """Strip markdown emphasis (sync_atlas.py writes "**PM question**") so a heading match does
    not depend on which side wrote the markdown."""
    return line.strip().strip("*").strip().lower()


def _read_block(lines, start):
    """The question under the heading at lines[start], or None when it has no lettered option."""
    question_lines = []
    options = []
    for line in lines[start + 1:]:
        match = OPTION_RE.match(line)
        if match:
            letter, body = match.group(1), match.group(2).strip()
            is_book_answer = bool(BOOK_ANSWER_RE.search(body))
            body = BOOK_ANSWER_RE.sub("", body).strip()
            options.append({"letter": letter, "text": body, "is_book_answer": is_book_answer})
        elif not line.strip():
            pass  # a blank line between options (Tiptap's own paragraph/listItem breaks) never ends the list
        elif options or _plain(line).startswith(("how to check it",) + QUESTION_HEADINGS):
            break
        else:
            question_lines.append(line.strip())

    if not options:
        return None  # a "PM question" heading with no lettered option names no real question

    question = " ".join(question_lines).strip()
    about = ABOUT_RE.match(question)
    return {
        "about": about.group(1) if about else None,
        "question": question,
        "options": options,
        "book_answer_letter": next((o["letter"] for o in options if o["is_book_answer"]), None),
    }


def find_pm_questions(text):
    """Every question the ticket names, in order: [{about, question, options: [{letter, text,
    is_book_answer}], book_answer_letter}]. [] when it names none. `book_answer_letter` is None
    when no option carries the marker -- the caller shows every option with no default picked,
    never guessing which one is the book's."""
    lines = text.splitlines()
    starts = [i for i, line in enumerate(lines) if _plain(line).startswith(QUESTION_HEADINGS)]
    return [q for q in (_read_block(lines, i) for i in starts) if q]


def find_pm_question(text):
    """The ticket's first question, or None. For callers that only need to know a question
    exists; a caller that records answers reads `find_pm_questions`."""
    questions = find_pm_questions(text)
    return questions[0] if questions else None


def ticket_kind(text):
    """"question" when the ticket only asks the PM: it has a "Question for the PM" section and no
    change list. Its own "Done when" is the PM's pick written into the book, so no dev works on it.
    "build" for every other ticket, a slice ticket with a "PM question" included: a dev builds
    it once the PM answers."""
    heads = [_plain(line) for line in text.splitlines()]
    if any(h.startswith(CHANGE_HEADINGS) for h in heads):
        return "build"
    return "question" if any(h.startswith("question for the pm") for h in heads) else "build"
