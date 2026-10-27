"""Reads the one PM question a ticket's own description carries.

This is the fix for the "some PM tickets name no question" gap (the old
shape, named in pm-loop's SKILL.md). A ticket's description, once Tiptap is walked into plain text
(`common.tiptap_text`), carries its question under a "PM question" line, as lettered options
("A. ...", "B. ..."), with "(book's answer)" marking the option the book already recommends
(the same marker `sync_atlas.py plan` now writes -- see `pm_question_for` there). A ticket with
no "PM question" line, or one with no lettered option under it, names no real question:
`find_pm_question` returns None, and `answer.py` must refuse, never guess one (SKILL.md
"Must ask").
"""
import re

OPTION_RE = re.compile(r"^\s*([A-Z])\.\s+(.*)$")
# `sync_atlas.py plan` and `ask.py` both write "(book's answer)" when the book has no named
# decider yet, but append provenance inside the same parens once one exists -- e.g.
# "(book's answer -- decided by jordan@example.com; book cites pm:...)" (#841, #845). Matching
# only the exact closed phrase missed every provenance-bearing option; match the whole
# parenthetical instead, so the marker still fires however much is written inside it.
BOOK_ANSWER_RE = re.compile(r"\(book's answer[^)]*\)")


def find_pm_question(text):
    """None if the ticket names no question. Otherwise:
    {question, options: [{letter, text, is_book_answer}], book_answer_letter}.
    `book_answer_letter` is None when no option carries the marker -- the caller shows every
    option with no default picked, never guessing which one is the book's."""
    lines = text.splitlines()

    def plain(line):
        """Strip markdown emphasis (sync_atlas.py writes "**PM question**") so a heading
        match does not depend on which side wrote the markdown."""
        return line.strip().strip("*").strip().lower()

    try:
        start = next(i for i, line in enumerate(lines) if plain(line).startswith("pm question"))
    except StopIteration:
        return None

    question_lines = []
    options = []
    i = start + 1
    while i < len(lines):
        line = lines[i]
        match = OPTION_RE.match(line)
        if match:
            letter, body = match.group(1), match.group(2).strip()
            is_book_answer = bool(BOOK_ANSWER_RE.search(body))
            body = BOOK_ANSWER_RE.sub("", body).strip()
            options.append({"letter": letter, "text": body, "is_book_answer": is_book_answer})
        elif not line.strip():
            pass  # a blank line between options (Tiptap's own paragraph/listItem breaks) never ends the list
        elif options:
            break  # the first non-blank, non-option line after options start ends the question block
        elif plain(line).startswith("how to check it"):
            break
        elif line.strip():
            question_lines.append(line.strip())
        i += 1

    if not options:
        return None  # a "PM question" heading with no lettered option names no real question

    book_answer_letter = next((o["letter"] for o in options if o["is_book_answer"]), None)
    return {
        "question": " ".join(question_lines).strip(),
        "options": options,
        "book_answer_letter": book_answer_letter,
    }
