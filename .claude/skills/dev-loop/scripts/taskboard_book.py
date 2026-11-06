"""A copy of write-prd's sample book (Taskboard) with edits, for the ticket tests. Tests only.

    book = copy_book([ONE_WAY_QUESTION])                # an open main one-way question on task.remind.r.mail-fails
    book = copy_book(more_main_rules(9))                 # task.remind then holds 11 main rules (it has 2)

An edit is (page, old text, new text) and must match the page, so a book that changes breaks the test loudly.
"""
import os
import shutil
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
SAMPLE_BOOK = os.path.join(HERE, "..", "..", "write-prd", "book", "scripts", "fixtures", "sample-book")

TASK_REMIND = "part-1-work/task/remind.md"
LABEL_ABOUT = "part-2-labels/label/00-about.md"

# q.remind-retry blocks task.remind.r.mail-fails. In the sample book it is a two-way edge question.
ONE_WAY_QUESTION = (TASK_REMIND, "door: two-way\nlevel: edge\n", "door: one-way\nlevel: main\n")
TWO_WAY_QUESTION = (TASK_REMIND, "level: edge\n", "level: main\n")
ANSWERED = (TASK_REMIND, "status: open\nanswer: none", "status: answered\nanswer: try again")
# q.label-source blocks label.l.source. The labels feature is at depth small, so its edge questions wait.
LABEL_ONE_WAY_EDGE = (LABEL_ABOUT, "default_if_no_answer: they stay as they are\ndoor: two-way\nlevel: edge\n",
                      "default_if_no_answer: they stay as they are\ndoor: one-way\nlevel: edge\n")


def more_main_rules(n):
    """Edits that put n more main rules on task.remind, in front of its first rule."""
    blocks = ""
    for i in range(n):
        rid = f"task.remind.r.extra-{i}"
        blocks += (f"#### {rid} · Extra rule {i}\n**When** the job runs, **the system shall** do one more thing.\n\n"
                   f"```rule\nid: {rid}\nears: event\nuses: [task.f.reminder-state]\ncases: [outside]\n"
                   "states: [task.s.reminder-due]\nstatus: decided\ndecision: none\nquestions: []\n"
                   "examples: []\nproofs: []\nsources:\n  - app:server/reminders.py \"sent\"\n```\n\n")
    return [(TASK_REMIND, "#### task.remind.r.send-once ·", blocks + "#### task.remind.r.send-once ·")]


def copy_book(edits=()):
    """A new folder holding the sample book with each edit made. Returns the book folder."""
    book = os.path.join(tempfile.mkdtemp(), "book")
    shutil.copytree(SAMPLE_BOOK, book)
    for page, old, new in edits:
        path = os.path.join(book, page)
        with open(path, encoding="utf-8") as f:
            text = f.read()
        assert old in text, f"{page} no longer holds {old!r}"
        with open(path, "w", encoding="utf-8") as f:
            f.write(text.replace(old, new, 1))
    return book
