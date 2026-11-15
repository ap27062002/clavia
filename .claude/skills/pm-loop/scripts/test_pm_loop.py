#!/usr/bin/env python3
"""Fixture tests for pm-loop's scripts, with planted faults each must catch.

    python3 test_pm_loop.py

Exit 0 only when every real behaviour holds AND every planted fault is caught. Like
dev-loop's `test_sync_atlas.py`, every module is imported and called in-process, never run as a
subprocess with its exit code as the only signal.

The fixtures are a small "widget/gadget" sample, reused from `skills/dev-loop/fixtures/sync-atlas/`
(copied into `pm-loop/fixtures/work/gaps/gaps.json`, one row added). Atlas ids come from
`fixtures/product-book.json` (sample app Taskboard, fake ids). The test proves the general
rule, not a one-off fix.
"""
import contextlib
import io
import json
import os
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "product-book.json")  # a Taskboard sample, never a real file

# dev-loop's ticket scripts (`sync_atlas.py`, `slices_for.py`) import their shared file as
# `atlas_common`, so they never pick up pm-loop's own `common.py`.
FIX_GROUP_SCRIPTS = os.path.join(os.path.dirname(os.path.dirname(HERE)), "dev-loop", "scripts")
sys.path.insert(0, FIX_GROUP_SCRIPTS)
import sync_atlas  # noqa: E402
import slices_for  # noqa: E402
fix_group_common = sys.modules["atlas_common"]
sys.path.remove(FIX_GROUP_SCRIPTS)

sys.path.insert(0, HERE)
import common  # noqa: E402
import pm_question  # noqa: E402
import answer  # noqa: E402
import intake  # noqa: E402
import is_ready  # noqa: E402
import add_feature  # noqa: E402
import review_done  # noqa: E402
import read_ticket  # noqa: E402

FAILS = []


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def run_capturing(func, *args):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        func(*args)
    return buf.getvalue()


class Args:
    """Stands in for argparse's namespace. The defaults below are argparse's own defaults for
    the optional flags, so a test that does not name one sees exactly what the CLI would pass --
    not an AttributeError, and not a value the CLI could never produce."""

    DEFAULTS = {"changes": "", "confirms": "", "question": None,
                "title": None, "question_text": None, "reason": None, "slug": None,
                "force": False, "own_words": "", "about": "", "book": "", "root": ".", "history": ""}

    def __init__(self, **kw):
        self.__dict__.update(self.DEFAULTS)
        self.__dict__.update(kw)


def test_pm_question():
    text_with = (
        "What is wrong today\nsomething\n\nPM question\nMay we do X?\n"
        "A. Do X as the book decided. (book's answer)\nB. Do not do X.\n\nHow to check it\n1. ...\n"
    )
    q = pm_question.find_pm_question(text_with)
    check("a ticket with a PM question section is found", q is not None)
    check("option A is marked as the book's answer", q["book_answer_letter"] == "A")
    check("the marker text itself is stripped out of the option's own text",
          "(book's answer)" not in q["options"][0]["text"])
    check("both lettered options are kept, in order",
          [o["letter"] for o in q["options"]] == ["A", "B"])

    text_without = "What is wrong today\nsomething\n\nWhat it should do\nfix it\n\nHow to check it\n1. ...\n"
    check("a ticket with no PM question heading at all names no question",
          pm_question.find_pm_question(text_without) is None)

    text_heading_no_options = "PM question\nSomething to decide, but nobody wrote the options yet.\n\nHow to check it\n1. ...\n"
    check("a PM question heading with no lettered option still names no real question (planted fault)",
          pm_question.find_pm_question(text_heading_no_options) is None)

    # Planted fault: `sync_atlas.py`'s #841 fix appends provenance inside the same
    # parens as the marker -- "(book's answer -- decided by X)" -- so an exact
    # "(book's answer)" match stops firing the moment a decision names a decider. Without the
    # fix, book_answer_letter comes back None here.
    text_with_provenance = (
        "PM question\nMay we do X?\n"
        "A. Do X as the book decided. (book's answer -- decided by jordan@example.com; book "
        "cites mk:pages/x.md \"...\")\nB. Do not do X.\n\nHow to check it\n1. ...\n"
    )
    qp = pm_question.find_pm_question(text_with_provenance)
    check("a provenance-bearing book's-answer option is still found as the book's answer "
          "(planted fault)", qp is not None and qp["book_answer_letter"] == "A")
    check("the whole provenance-bearing marker is stripped out of the option's own text",
          "(book's answer" not in qp["options"][0]["text"])


def test_tiptap_text():
    doc = {"type": "doc", "content": [
        {"type": "paragraph", "content": [{"type": "text", "text": "hello"}]},
        {"type": "paragraph", "content": [
            {"type": "text", "text": "a"},
            {"type": "hardBreak"},
            {"type": "text", "text": "b"},
        ]},
    ]}
    text = common.tiptap_text(doc)
    check("tiptap_text joins text nodes across paragraphs", "hello" in text and "a" in text and "b" in text)
    check("tiptap_text turns a hardBreak into a line break", "a\nb" in text)
    check("tiptap_text of None is empty, never '{}'", common.tiptap_text(None) == "")
    check("tiptap_text accepts a plain string unchanged (pm-loop's own fixtures)",
          common.tiptap_text("plain text") == "plain text")


def test_answer_record():
    ticket_with_q = os.path.join(FIXTURES, "ticket-fix-1.json")
    ticket_no_q = os.path.join(FIXTURES, "ticket-fix-2-no-question.json")

    raised = False
    try:
        answer.cmd_record(Args(ticket=ticket_no_q, pick="A", pm="pat@example.com", about="",
                               book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                               out_dir=tempfile.mkdtemp(), date="2026-10-19"))
    except SystemExit:
        raised = True
    check("record refuses a ticket that names no question (the old shape, planted here)", raised)

    with tempfile.TemporaryDirectory() as td:
        out = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="A", pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                 slice="slice.widget-delete", question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="widget.widget-delete.r.in-use", confirms=""),
        )
        data = json.loads(out)
        check("record writes the PM's own words to an answer file",
              os.path.isfile(data["answer_file"]))
        with open(data["answer_file"]) as fh:
            saved = fh.read()
        check("the saved answer is the picked option's own text, not the letter",
              "book decided" in saved)
        check("record's sync_atlas command names the PM as --pm, for decided_by",
              '--pm "pat@example.com"' in data["sync_atlas_decision_command"])
        check("record names the book's real question id, not one made up from the slice",
              "--question q.widget-delete-in-use" in data["sync_atlas_decision_command"])
        check("record passes every option the PM saw to sync_atlas (check K05 wants `options:`)",
              '--options "' in data["sync_atlas_decision_command"]
              and "Keep today's behaviour" in data["sync_atlas_decision_command"])
        check("an answered ticket moves to Dev Todo, even when its Screen line names a control",
              data["move_to_status"] == "dev-todo")
        # #756: a ticket leaving Awaiting Customer must stop looking like the PM's own, both
        # as its assignee and as its Dev Category -- a version that only moves the status and
        # leaves the PM assigned with "Product" still set is the planted fault this catches.
        # #69: the write is one update_issues item, by name. A version that prints the old
        # one-by-one update_issue shape (fieldId, optionIds) is the planted fault this catches.
        check("record prints one update_issues item by name: status, no assignee, Dev Category UI+BE",
              data["update_issues_item"] == {
                  "issue": "FIX-1", "status": "Dev Todo", "assignees": [],
                  "customFields": [{"field": "Dev Category", "value": "UI+BE"}]})

        # #798: posting the comment before moving the status bumps the ticket's version, so a
        # status move made with the version read before the comment always conflicts on its
        # first try. `atlas_write_order` must say update_issues (status) comes before
        # create_comment, explicitly -- a planted fault that drops this key, or reverses the
        # order inside it, must fail here.
        check("record names an explicit Atlas write order, not left to field position",
              "atlas_write_order" in data and len(data["atlas_write_order"]) == 2)
        order_text = " ".join(data["atlas_write_order"])
        check("the Atlas write order puts update_issues (the status move) before create_comment",
              -1 < order_text.find("update_issues") < order_text.find("create_comment"))
        check("the write order names this as the reason, so an agent cannot reverse it by accident",
              "version conflict" in order_text)

        # Planted fault: the derived `q.<slice>` id need not exist in the book. A version that
        # files a decision answering a question the book does not carry must fail here -- the
        # decision would answer nothing (the book's real question on that rule was
        # q.form-submit-known-person, not q.form-fill-form-submit).
        raised = ""
        try:
            answer.cmd_record(Args(ticket=ticket_with_q, pick="A", pm="pat@example.com",
                                    book=os.path.join(FIXTURES, "book"),
                                    slice="slice.widget-delete", question=None, out_dir=td,
                                    date="2026-10-19", changes="", confirms=""))
        except SystemExit as exc:
            raised = str(exc)
        check("a question id the book does not carry is refused, never filed as an answer",
              "is not a question this book carries" in raised)
        check("the refusal names the questions the ticket's own rules point at",
              "q.widget-delete-in-use" in raised)

        # A pick that only confirms a door the book already decided writes no second decision
        # page (the book rules "one fact, one home"). Planted fault: a version that always files a
        # new decision duplicates the existing one, and answers an already-answered question --
        # a real mistake seen once.
        outc = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="A", pm="pat@example.com",
                 book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                 question=None, out_dir=td, date="2026-10-19", changes="",
                 confirms="dec.test.widget-delete-good"),
        )
        datac = json.loads(outc)
        check("a pick that only confirms an existing decision writes no sync_atlas decision call",
              datac["sync_atlas_decision_command"] is None)
        check("the confirmation names the decision it confirms, in the comment and the ledger row",
              "dec.test.widget-delete-good" in datac["comment_text"]
              and "dec.test.widget-delete-good" in datac["decisions_taken_row"])
        check("a confirmation still writes the PM's own words to an answer file",
              os.path.isfile(datac["answer_file"]))
        check("a confirmation also clears the PM as assignee and moves Dev Category off Product",
              datac["update_issues_item"]["assignees"] == []
              and datac["update_issues_item"]["customFields"]
              == [{"field": "Dev Category", "value": "UI+BE"}])

        out1 = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="A", pm="pat@example.com",
                 book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                 question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="widget.widget-delete.r.in-use", confirms=""),
        )
        data1 = json.loads(out1)
        check("record passes the rows the choice changes through to sync_atlas (check R16)",
              data1["changes_passed"] == ["widget.widget-delete.r.in-use"])

        raised = False
        try:
            answer.cmd_record(Args(ticket=ticket_with_q, pick="Z", pm="pat@example.com",
                                    book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                                    question="q.widget-delete-in-use", out_dir=td,
                                    date="2026-10-19", changes="", confirms=""))
        except SystemExit as exc:
            raised = True
            off_menu_hint = str(exc)
        check("picking a letter the ticket never offered is refused, not guessed", raised)
        check("the refusal points at --own-words, rather than leaving the PM stuck",
              "--own-words" in off_menu_hint)

        # #797: a decider who picks a third path, in their own words, matching none of the
        # ticket's lettered options. The old failure mode was either losing the real answer or
        # recording it as the nearest letter with a fabricated reference. A planted fault that
        # goes back to requiring --pick, or that records the off-menu text under a letter the
        # decider never chose, must fail every check below.
        out_off = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="", own_words="Neither A nor B: lock it for 30 "
                 "minutes, then allow the delete.", pm="pat@example.com",
                 book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                 question="q.widget-delete-in-use", out_dir=td, date="2026-10-19",
                 changes="", confirms=""),
        )
        data_off = json.loads(out_off)
        check("an off-menu answer is never recorded under a letter the decider did not choose",
              data_off["picked"] == "off-menu")
        check("the comment carries the decider's own words, not a fabricated letter's text",
              "Neither A nor B: lock it for 30 minutes" in data_off["comment_text"]
              and "off-menu answer" in data_off["comment_text"])
        check("the answer file holds the decider's own words verbatim",
              open(data_off["answer_file"]).read().strip()
              == "Neither A nor B: lock it for 30 minutes, then allow the delete.")
        check("the off-menu answer is appended to the options sync_atlas sees (check R18: "
              "chosen must be one whole option of options)",
              "Neither A nor B: lock it for 30 minutes, then allow the delete."
              in data_off["sync_atlas_decision_command"]
              and "Keep today's behaviour" in data_off["sync_atlas_decision_command"])

        raised_both = False
        try:
            answer.cmd_record(Args(ticket=ticket_with_q, pick="A", own_words="something else",
                                    pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                                    slice="slice.widget-delete", out_dir=td, date="2026-10-19"))
        except SystemExit:
            raised_both = True
        check("passing both --pick and --own-words is refused, never one silently winning",
              raised_both)

        raised_combo = False
        try:
            answer.cmd_record(Args(ticket=ticket_with_q, pick="", own_words="something else",
                                    pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                                    slice="slice.widget-delete", out_dir=td, date="2026-10-19",
                                    confirms="dec.test.widget-delete-good"))
        except SystemExit:
            raised_combo = True
        check("--own-words with --confirms is refused: an off-menu answer is a new decision, "
              "not a confirmation of an existing one", raised_combo)


def test_read_ticket():
    """#755: no step of the loop needs a hand-written input file. Fed the TipTap rich-text an
    Atlas `fetch_issue_details` result really carries, `read_ticket.py` must write the same
    small ticket file every pm-loop step already reads, with the description already plain
    text -- the "question reader" (`pm_question.py`) must read it back unchanged."""
    atlas_result = common.read_json(os.path.join(FIXTURES, "atlas-result-fix-9.json"))
    ticket = read_ticket.ticket_from_atlas_result(atlas_result)

    check("the written ticket keeps the real identifier", ticket["issue"]["identifier"] == "FIX-9")
    check("the rich-text description comes out as one plain string, not a TipTap dict",
          isinstance(ticket["issue"]["description"], str))
    check("the plain description still has the PM question heading",
          "PM question" in ticket["issue"]["description"])

    with tempfile.TemporaryDirectory() as td:
        out_path = os.path.join(td, "ticket.json")
        run_capturing(read_ticket.cmd_run,
                      Args(in_path=os.path.join(FIXTURES, "atlas-result-fix-9.json"), out=out_path))
        check("read_ticket.py writes the ticket file to --out", os.path.isfile(out_path))

        # The round trip: load_ticket (every step's own reader) and find_pm_question (the
        # question reader) must read the written file back unchanged -- the same question and
        # options a hand-written fixture of this ticket would give.
        issue, text = answer.load_ticket(out_path)
        q = pm_question.find_pm_question(text)
        check("the question reader finds the real question in the file read_ticket.py wrote",
              q is not None and "two widgets share a name" in q["question"])
        check("both lettered options came through, in order",
              [o["letter"] for o in q["options"]] == ["A", "B"])
        check("the book's answer marker survived the round trip",
              q["book_answer_letter"] == "A")

    # Planted fault: an input with no "issue" carrying an identifier is refused, never written
    # as a ticket file with a missing or guessed identifier.
    raised = False
    try:
        read_ticket.ticket_from_atlas_result({"not_an_issue": {}})
    except SystemExit:
        raised = True
    check("a result with no identifier at all is refused, not written as a blank ticket", raised)


def test_intake():
    out = run_capturing(
        intake.cmd_run,
        Args(issues=os.path.join(FIXTURES, "issues.json"),
             details=[os.path.join(FIXTURES, "ticket-fix-1.json"),
                      os.path.join(FIXTURES, "ticket-fix-2-no-question.json")]),
    )
    data = json.loads(out)
    check("intake puts the ticket with a real PM question in has_question",
          any(e["identifier"] == "FIX-1" for e in data["has_question"]))
    check("intake puts the ticket with no question in no_question (planted fault case)",
          any(e["identifier"] == "FIX-2" for e in data["no_question"]))
    check("intake flags a ticket with no Book id at all, never silently drops it",
          "FIX-3" in data["no_book_id"])
    check("intake's counts add up to the input row count",
          data["counts"]["total"] == 3)
    check("intake with no --book adds no book-question lists (old calls unchanged)",
          "nothing_owed" not in data and "open_not_on_ticket" not in data)

    # #34 planted fault: a rule keeps its `questions:` link after the question is answered.
    # Intake read only the ticket's own text, so a ticket whose one question was answered
    # still sat with the PM, and an open question on no ticket was never seen.
    issues = os.path.join(FIXTURES, "issues-book-questions.json")
    details = [os.path.join(FIXTURES, "ticket-fix-20-answered.json"),
               os.path.join(FIXTURES, "ticket-fix-21-open.json")]
    without = json.loads(run_capturing(intake.cmd_run, Args(issues=issues, details=details)))
    check("planted: without --book, the answered ticket is wrongly still in has_question",
          any(e["identifier"] == "FIX-20" for e in without["has_question"]))
    data = json.loads(run_capturing(intake.cmd_run, Args(issues=issues, details=details,
                                                         book=os.path.join(FIXTURES, "book"))))
    check("with --book, a ticket whose rule links one answered question is nothing owed",
          [e["identifier"] for e in data["nothing_owed"]] == ["FIX-20"]
          and not any(e["identifier"] == "FIX-20" for e in data["has_question"]))
    check("with --book, a ticket with a really open question still counts as having a question",
          [e["identifier"] for e in data["has_question"]] == ["FIX-21"]
          and data["has_question"][0]["book_questions"] == {"q.task-archive-tell-watchers": "open"})
    check("with --book, an open question no ticket carries is listed",
          "q.task-archive-project-closed" in data["open_not_on_ticket"])
    check("with --book, an open question a ticket carries is not listed as on no ticket",
          "q.task-archive-tell-watchers" not in data["open_not_on_ticket"])
    check("with --book, an answered question is never listed as open",
          "q.task-archive-open-comments" not in data["open_not_on_ticket"])


def test_is_ready():
    work = os.path.join(FIXTURES, "work")
    book = os.path.join(FIXTURES, "book")

    out_good = run_capturing(is_ready.cmd_run, Args(work=work, book=book, slice="slice.widget-clone",
                                                      check_blocking=None))
    check("widget-clone (no PM door, no open ripple) is not blocked by points 3 or 7",
          "3." not in out_good.split("missing:")[-1] if "missing:" in out_good else True)

    out_delete = run_capturing(is_ready.cmd_run, Args(work=work, book=book, slice="slice.widget-delete",
                                                        check_blocking=None))
    check("widget-delete's main ticket is not held back by its edge ripple row",
          "3. no open ripple rows" in out_delete)
    out_edge = run_capturing(is_ready.cmd_run, Args(work=work, book=book, slice="slice.widget-delete-edge",
                                                      check_blocking=None))
    check("widget-delete-edge: no is yes only once its open ripple row is fixed (planted: it is still open)",
          out_edge.startswith("slice.widget-delete-edge: no"))
    check("the open ripple row is named by book id, not just a count",
          "widget.delete~holder.l.widget" in out_edge)

    out_privacy = run_capturing(is_ready.cmd_run, Args(work=work, book=book, slice="slice.widget-privacy",
                                                         check_blocking=None))
    check("widget-privacy's decision is decided_by 'agent' -- is-ready must say no, never yes "
          "(the book rules: a one-way door is decided by a person, never an agent)",
          out_privacy.startswith("slice.widget-privacy: no"))
    check("the reason names the bad decision file", "decided_by" in out_privacy)

    raised = False
    try:
        is_ready.cmd_run(Args(work=work, book=book, slice="slice.nonexistent", check_blocking=None))
    except SystemExit:
        raised = True
    check("a slice with no gap rows at all refuses rather than printing a guessed yes", raised)

    check("point 8 passes when every rule of the slice has an agreed row in the book",
          "8. every rule of the slice has an agreed row: proof.widget-clone-name-unique" in out_good)
    check("planted: widget-delete-edge has no slice folder, so no agreed row, and point 8 says so",
          "8. no agreed row" in out_edge)
    root, work8, book8 = fresh_work_and_book()
    edit_page(book8, "| agreed | fail 2026-11-03", "| draft | fail 2026-11-03")
    out = run_capturing(is_ready.cmd_run, Args(work=work8, book=book8, slice="slice.widget-clone", check_blocking=None))
    check("planted: a draft row of the slice stops point 8, and the row is named",
          out.startswith("slice.widget-clone: no") and "8. rows not agreed yet: proof.widget-clone-name-unique" in out)
    edit_page(book8, "proof.widget-clone-name-unique | widget.clone.r.name-unique", "proof.widget-clone-name-unique | widget.clone.r.other")
    out = run_capturing(is_ready.cmd_run, Args(work=work8, book=book8, slice="slice.widget-clone", check_blocking=None))
    check("planted: a rule of the slice that no agreed row proves stops point 8, and the rule is named",
          "8. rules with no agreed row: widget.clone.r.name-unique" in out)
    shutil.rmtree(root)


def test_add_feature():
    book = os.path.join(FIXTURES, "book")
    out = run_capturing(add_feature.cmd_check, Args(book=book, change_note="chg.test.ok", skip_check_py=True))
    check("a change note with no unknown row, run with --skip-check-py, is ready", out.startswith("ready"))

    raised = False
    try:
        add_feature.cmd_check(Args(book=book, change_note="chg.test.open-door", skip_check_py=True))
    except SystemExit:
        raised = True
    check("a change note that still has an unknown row is refused, never let through (planted fault)", raised)

    raised = False
    try:
        add_feature.cmd_check(Args(book=book, change_note="chg.test.does-not-exist", skip_check_py=True))
    except SystemExit:
        raised = True
    check("a feature with no change note yet is refused, not silently treated as ready", raised)


def fresh_work_and_book():
    """A copy of the fixture's work and book folders. Evidence paths in the book's proofs page are from the copy's root."""
    root = tempfile.mkdtemp(prefix="pm-loop-test-")
    for name in ("work", "book"):
        shutil.copytree(os.path.join(FIXTURES, name), os.path.join(root, name))
    return root, os.path.join(root, "work"), os.path.join(root, "book")


def edit_page(book, old, new):
    page = os.path.join(book, "proofs.md")
    with open(page, encoding="utf-8") as fh:
        text = fh.read()
    assert old in text, old
    with open(page, "w", encoding="utf-8") as fh:
        fh.write(text.replace(old, new, 1))


def done_buckets(root, work, book):
    out = run_capturing(review_done.cmd_run, Args(tickets=os.path.join(FIXTURES, "tickets-done.json"),
                                                  work=work, book=book, root=root))
    data = json.loads(out)
    return {name: {e["identifier"]: e for e in data[name]} for name in ("acceptable", "needs_fix", "no_evidence")}


def test_review_done():
    out = run_capturing(review_done.cmd_run,
                         Args(tickets=os.path.join(FIXTURES, "tickets-done.json"),
                              work=os.path.join(FIXTURES, "work"), book=os.path.join(FIXTURES, "book"),
                              root=FIXTURES))
    data = json.loads(out)
    check("widget-delete's two rows both pass with evidence that exists, so it is acceptable",
          any(e["identifier"] == "FIX-10" for e in data["acceptable"]))
    check("widget-clone's one failing row puts it in needs_fix, never acceptable",
          any(e["identifier"] == "FIX-11" for e in data["needs_fix"]))
    check("the failing row is named",
          "proof.widget-clone-name-unique" in next(e for e in data["needs_fix"] if e["identifier"] == "FIX-11")["failing"])
    check("widget-privacy has no review.md at all -- never shown as acceptable (planted fault)",
          any(e["identifier"] == "FIX-12" for e in data["no_evidence"]))
    check("acceptable never includes a ticket from needs_fix or no_evidence",
          {e["identifier"] for e in data["acceptable"]}.isdisjoint(
              {e["identifier"] for e in data["needs_fix"] + data["no_evidence"]}))

    root, work, book = fresh_work_and_book()
    gone = os.path.join(root, "work", "slices", "slice.widget-delete", "evidence", "r2-p.01.md")
    os.remove(gone)
    b = done_buckets(root, work, book)
    check("planted: a pass whose evidence file is gone is no_evidence, not acceptable",
          "FIX-10" in b["no_evidence"] and "no evidence" in b["no_evidence"]["FIX-10"]["reason"])
    shutil.rmtree(root)

    root, work, book = fresh_work_and_book()
    edit_page(book, "pass 2026-11-03 work/slices/slice.widget-delete/evidence/r2-p.01.md",
              "pass 2026-11-03 https://atlas.example/files/1")
    check("a pass with a link as evidence is acceptable", "FIX-10" in done_buckets(root, work, book)["acceptable"])
    edit_page(book, "pass 2026-11-03 https://atlas.example/files/1", "fail 2026-11-03 https://atlas.example/files/1")
    b = done_buckets(root, work, book)
    check("planted: a fail is needs_fix, and the row is named",
          "proof.widget-delete-in-use" in b["needs_fix"].get("FIX-10", {}).get("failing", {}))
    edit_page(book, "fail 2026-11-03 https://atlas.example/files/1", "not run")
    b = done_buckets(root, work, book)
    check("planted: a row that is not run is no_evidence", "not run" in b["no_evidence"].get("FIX-10", {}).get("reason", ""))
    edit_page(book, "| not run | TS-1 |", "| pass 2026-11-03 work/slices/slice.widget-delete/evidence/r2-p.01.md | TS-1 |")
    check("planted: after the rows pass again the ticket is acceptable", "FIX-10" in done_buckets(root, work, book)["acceptable"])
    edit_page(book, "| agreed | pass 2026-11-03 work/slices/slice.widget-delete/evidence/r1-p.02.md", "| draft | pass 2026-11-03 work/slices/slice.widget-delete/evidence/r1-p.02.md")
    b = done_buckets(root, work, book)
    check("planted: a row of the slice that is still draft is no_evidence, and the row is named",
          "proof.widget-delete-name-shown" in b["no_evidence"].get("FIX-10", {}).get("reason", ""))
    shutil.rmtree(root)

    root, work, book = fresh_work_and_book()
    with open(os.path.join(book, "proofs.md"), encoding="utf-8") as fh:
        lines = [ln for ln in fh.read().split("\n") if not ln.startswith("| proof.widget-delete-name-shown")]
    with open(os.path.join(book, "proofs.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    b = done_buckets(root, work, book)
    check("planted: a rule of the slice with no row is no_evidence, and the rule is named",
          "widget.widget-delete.r.name-shown" in b["no_evidence"].get("FIX-10", {}).get("reason", ""))
    shutil.rmtree(root)

    # a later slice on the same rules, released after the passes, that ran nothing is not done from the old passes
    root, work, book = fresh_work_and_book()
    sdir = os.path.join(root, "work", "slices", "slice.widget-delete")
    with open(os.path.join(sdir, "release.md"), "w", encoding="utf-8") as fh:
        fh.write("---\nslice: slice.widget-delete\nreleased_at: 2026-12-01T10:00:00Z\n---\n")
    b = done_buckets(root, work, book)
    check("planted: passes from before the slice's release are no_evidence, not acceptable",
          "FIX-10" in b["no_evidence"] and "before this slice's release" in b["no_evidence"]["FIX-10"]["reason"])
    edit_page(book, "pass 2026-11-03", "pass 2026-12-02")
    edit_page(book, "pass 2026-11-03", "pass 2026-12-02")
    check("a pass after the release (a nightly run) makes the ticket acceptable again",
          "FIX-10" in done_buckets(root, work, book)["acceptable"])
    shutil.rmtree(root)

    # a proof write-back added after prove runs in the next slice; review-pack lists it apart, and so does done
    root, work, book = fresh_work_and_book()
    sdir = os.path.join(root, "work", "slices", "slice.widget-delete")
    with open(os.path.join(sdir, "write-back-start.json"), "w", encoding="utf-8") as fh:
        json.dump({"proofs": ["proof.widget-delete-in-use", "proof.widget-delete-name-shown"]}, fh)
    with open(os.path.join(book, "proofs.md"), "a", encoding="utf-8") as fh:
        fh.write('| proof.widget-delete-in-use-twice | widget.widget-delete.r.in-use | "W-1 is named by G-1 and G-2" | '
                 '"actor.member presses Delete on W-1 on screen.widget-list" | "screen: names G-1 and G-2; fail if: W-1 '
                 'is deleted" | screen | draft | not run | none yet | n/a: from bug.x |\n')
    check("planted: a draft row write-back added after prove does not keep the ticket out of acceptable",
          "FIX-10" in done_buckets(root, work, book)["acceptable"])
    edit_page(book, "| screen | draft | not run | none yet | n/a: from bug.x |", "| screen | agreed | not run | none yet | n/a: from bug.x |")
    check("planted: nor does the same row once agreed, before it has run",
          "FIX-10" in done_buckets(root, work, book)["acceptable"])
    shutil.rmtree(root)


def test_sync_atlas_pm_question():
    grouped = fix_group_common.slices_in_module(os.path.join(FIXTURES, "work"), "widget")
    gaps_by_id = {r["id"]: r for r in fix_group_common.gaps_rows(os.path.join(FIXTURES, "work"))}

    result = slices_for.to_result("widget", grouped)
    delete_slice = next(s for s in result["slices"] if s["slice"] == "slice.widget-delete")
    edge_slice = next(s for s in result["slices"] if s["slice"] == "slice.widget-delete-edge")
    clone_slice = next(s for s in result["slices"] if s["slice"] == "slice.widget-clone")

    pmqs_delete = sync_atlas.pm_question_for(delete_slice, gaps_by_id)
    pmqs_edge = sync_atlas.pm_question_for(edge_slice, gaps_by_id)
    check("a slice with a main door row, an edge door row and a normal row becomes 2 tickets, "
          "each asking one question per door row it holds (#920), never none",
          [q["book_id"] for q in pmqs_delete] == ["widget.delete.r.in-use-locks"]
          and [q["book_id"] for q in pmqs_edge] == ["widget.delete~holder.l.widget"]
          and delete_slice["level"] == "main" and edge_slice["level"] == "edge")
    pmq_delete = pmqs_delete[0]
    check("option A is always the book's answer, first",
          pmq_delete["options"][0]["letter"] == "A" and "(book's answer)" in pmq_delete["options"][0]["text"])
    check("option B is always keep today's behaviour",
          "today" in pmq_delete["options"][1]["text"].lower())
    check("no option C 'do some gaps but not others': each question is one decision (#920)",
          len(pmq_delete["options"]) == 2)

    pmq_clone = sync_atlas.pm_question_for(clone_slice, gaps_by_id)
    check("a slice that needs no PM answer gets no PM question at all", pmq_clone == [])

    desc = sync_atlas.slice_description("widget", delete_slice, gaps_by_id)
    check("the slice's own Atlas description literally carries the PM question heading",
          "**PM question**" in desc)
    desc_clone = sync_atlas.slice_description("widget", clone_slice, gaps_by_id)
    check("a slice needing no PM answer carries no PM question heading",
          "**PM question**" not in desc_clone)

    # The round-trip: what sync_atlas.py writes, pm_question.py must be able to read back.
    read_back = pm_question.find_pm_questions(desc)
    read_back_edge = pm_question.find_pm_questions(sync_atlas.slice_description("widget", edge_slice, gaps_by_id))
    check("pm_question.py reads back every question sync_atlas.py just wrote, each about its "
          "own row",
          [q["about"] for q in read_back] == ["widget.delete.r.in-use-locks"]
          and [q["about"] for q in read_back_edge] == ["widget.delete~holder.l.widget"]
          and all(q["book_answer_letter"] == "A" for q in read_back + read_back_edge))


def test_one_question_one_decision():
    """#920: one "history rows" question covered a staff name in an audit row and a contact's
    own values in an activity row. One answer came back for two decisions that different
    people make. The fixture book settles the two rows with two questions whose `who:` differ."""
    book = os.path.join(FIXTURES, "book")
    bundled = os.path.join(FIXTURES, "ticket-fix-10-one-question-two-rows.json")
    split = os.path.join(FIXTURES, "ticket-fix-11-two-questions.json")

    def refusal(func, args):
        try:
            run_capturing(func, args)
        except SystemExit as exc:
            return str(exc)
        return None

    with tempfile.TemporaryDirectory() as td:
        msg = refusal(answer.cmd_record, Args(
            ticket=bundled, pick="A", pm="pat@example.com", book=book,
            slice="slice.widget-history", question="q.widget-history-staff-name",
            out_dir=td, date="2026-10-25"))
        check("record refuses one pick that would answer two book questions (planted fault)",
              msg is not None and "need 2 decisions" in msg
              and "q.widget-history-staff-name (who: product owner)" in msg
              and "q.widget-history-contact-values (who: privacy lead)" in msg)
        check("that refusal says the two are not decided by the same person",
              msg is not None and "not even decided by the same person" in msg)
        check("record wrote no answer file for the refused pick", os.listdir(td) == [])

    with tempfile.TemporaryDirectory() as td:
        common_args = dict(ticket=split, pm="pat@example.com", book=book,
                           slice="slice.widget-history", out_dir=td, date="2026-10-25")
        msg = refusal(answer.cmd_record, Args(pick="A", question="q.widget-history-staff-name",
                                              **common_args))
        check("record on a two-question ticket with no --about refuses and names both",
              msg is not None and "widget.widget-history.r.contact-values" in msg)

        first = json.loads(run_capturing(answer.cmd_record, Args(
            pick="A", about="widget.widget-history.r.staff-name",
            question="q.widget-history-staff-name", **common_args)))
        check("the first answer posts its comment but does not move the ticket yet",
              first["move_to_status"] is None and first["update_issues_item"] is None
              and first["still_open"] == ["widget.widget-history.r.contact-values"])
        check("the first answer's comment names the question it answers",
              "on `widget.widget-history.r.staff-name`" in first["comment_text"])

        second = json.loads(run_capturing(answer.cmd_record, Args(
            pick="A", about="widget.widget-history.r.contact-values",
            question="q.widget-history-contact-values", **common_args)))
        check("each question writes its own decision, with its own question id",
              "--question q.widget-history-contact-values" in second["sync_atlas_decision_command"]
              and first["answer_file"] != second["answer_file"])
        check("once every question has its own pick, the ticket moves on",
              second["move_to_status"] == "dev-todo"
              and second["update_issues_item"]["status"] == "Dev Todo"
              and second["still_open"] == [])


def test_question_ticket_goes_to_done():
    """A question ticket (`sync_atlas.py ticket`, kind "question") is done once the PM picks an
    option and the book says it. Moving it to Dev Todo put it in the dev queue with nothing to
    build. A build ticket that waited on a PM question still goes to Dev Todo."""
    # The ticket text is made by the same function that writes it into the tracker, so a change
    # to its headings fails here, not on a real ticket.
    body = sync_atlas.ticket_body({
        "kind": "question", "why": "People archive tasks that still have open comments.",
        "question": "May a task with open comments be archived?",
        "options": ["yes, keep the comments", "no, refuse the archive"],
        "done_when": ["The PM picks an option", "The archive page in the book says it"],
        "book": ["task.task-archive.r.open-comments"]})
    check("a ticket with a Question for the PM section and no change list is a question ticket",
          pm_question.ticket_kind(body) == "question")
    with open(os.path.join(FIXTURES, "ticket-fix-1.json")) as fh:
        build_text = json.load(fh)["issue"]["description"]
    check("a slice ticket with What is wrong today and a PM question is a build ticket",
          pm_question.ticket_kind(build_text) == "build")
    check("a written build ticket with What changes is a build ticket",
          pm_question.ticket_kind(sync_atlas.ticket_body({
              "kind": "build", "why": "w", "change": ["c"], "done_when": ["d"]})) == "build")
    check("the Question for the PM section is read as the ticket's question",
          [o["letter"] for o in pm_question.find_pm_questions(body)[0]["options"]] == ["A", "B"])

    with tempfile.TemporaryDirectory() as td:
        book = os.path.join(td, "book")
        shutil.copytree(os.path.join(FIXTURES, "book"), book)
        ticket = os.path.join(td, "ticket.json")
        with open(ticket, "w") as fh:
            json.dump({"issue": {"identifier": "FIX-30", "description": body}}, fh)
        args = dict(ticket=ticket, pick="A", pm="pat@example.com", book=book,
                    slice="slice.task-archive", question="q.task-archive-open-comments",
                    date="2026-11-15")

        # The fixture question is answered, but its rule still says unknown: the answer is not
        # carried into the book yet, so the ticket must not move.
        held = json.loads(run_capturing(answer.cmd_record, Args(out_dir=os.path.join(td, "a"), **args)))
        check("a question ticket whose answer is not in the book yet does not move",
              held["move_to_status"] is None and held["update_issues_item"] is None)
        check("it says what is still missing in the book",
              any("task.task-archive.r.open-comments" in p for p in held["not_in_book_yet"]))

        page = os.path.join(book, "part-1-things", "task", "task-archive.md")
        with open(page) as fh:
            text = fh.read()
        with open(page, "w") as fh:
            fh.write(text.replace("id: task.task-archive.r.open-comments\nstatus: unknown",
                                  "id: task.task-archive.r.open-comments\nstatus: decided"))
        done = json.loads(run_capturing(answer.cmd_record, Args(out_dir=os.path.join(td, "b"), **args)))
        check("a question ticket whose answer is in the book moves to Done",
              done["move_to_status"] == "done" and done["not_in_book_yet"] == [])
        check("it keeps the PM as assignee and Dev Category Product",
              done["update_issues_item"] == {
                  "issue": "FIX-30", "status": "Done",
                  "customFields": [{"field": "Dev Category", "value": "Product"}]})

        built = json.loads(run_capturing(answer.cmd_record, Args(
            ticket=os.path.join(FIXTURES, "ticket-fix-1.json"), pick="A", pm="pat@example.com",
            book=book, slice="slice.widget-delete", question="q.widget-delete-in-use",
            out_dir=os.path.join(td, "c"), date="2026-11-15")))
        check("a build ticket waiting on a PM question still moves to Dev Todo",
              built["move_to_status"] == "dev-todo"
              and built["update_issues_item"]["status"] == "Dev Todo")


def test_dev_ticket_goes_back_to_its_dev():
    """A dev moved their build ticket to Awaiting Customer to ask the PM something. The answer
    sends it back to that dev: owner and Dev Category kept, and In Dev when the history shows it
    came from In Dev. A ticket no dev has touched (Dev Category Product) still gets the old move."""
    result = {"issue": {"identifier": "FIX-40", "title": "t", "description": "d"},
              "assignees": [{"name": "Sam Okoro"}],
              "customFields": [{"name": "Dev Category", "value": {"options": [{"label": "UI"}]}}]}
    read = read_ticket.ticket_from_atlas_result(result)["issue"]
    check("the ticket read keeps its assignees and Dev Category",
          read["assignees"] == ["Sam Okoro"] and read["dev_category"] == "UI")

    with open(os.path.join(FIXTURES, "ticket-fix-1.json")) as fh:
        slice_ticket = json.load(fh)
    with tempfile.TemporaryDirectory() as td:
        def record(dev_category, history=None):
            ticket = dict(slice_ticket["issue"], dev_category=dev_category, assignees=["Sam Okoro"])
            path = os.path.join(td, f"ticket-{dev_category}.json")
            with open(path, "w") as fh:
                json.dump({"issue": ticket}, fh)
            hist = ""
            if history is not None:
                hist = os.path.join(td, "history.json")
                with open(hist, "w") as fh:
                    json.dump({"rows": history}, fh)
            out = os.path.join(td, f"out-{dev_category}-{len(history or [])}")
            return json.loads(run_capturing(answer.cmd_record, Args(
                ticket=path, pick="A", pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                slice="slice.widget-delete", question="q.widget-delete-in-use", out_dir=out,
                date="2026-11-15", history=hist)))

        from_dev = [{"field": "statusId", "oldValue": "In Dev", "newValue": "Awaiting Customer",
                     "occurredAt": 2},
                    {"field": "statusId", "oldValue": "Dev Todo", "newValue": "In Dev", "occurredAt": 1}]
        back = record("UI", from_dev)
        check("a dev's ticket that came from In Dev goes back to In Dev",
              back["move_to_status"] == "in-dev")
        check("its owner and Dev Category are kept: only the status moves",
              back["update_issues_item"] == {"issue": "FIX-1", "status": "In Dev"})
        no_history = record("UI")
        check("with no history, a dev's ticket goes to Dev Todo and says why",
              no_history["move_to_status"] == "dev-todo"
              and no_history["update_issues_item"] == {"issue": "FIX-1", "status": "Dev Todo"}
              and "no --history" in no_history["history_note"])
        from_todo = record("BE", [{"field": "statusId", "oldValue": "Dev Todo",
                                   "newValue": "Awaiting Customer", "occurredAt": 1}])
        check("a dev's ticket that came from Dev Todo goes back to Dev Todo, owner kept",
              from_todo["update_issues_item"] == {"issue": "FIX-1", "status": "Dev Todo"})
        # The whole loop: the dev asks with `sync_atlas.py ask-pm`, the PM answers, and the
        # answer sends the ticket back to In Dev.
        row = {"key": "FIX-41", "status": "In Dev",
               "description": sync_atlas.with_notes("**What is wrong today**\n- No watcher hears.")}
        asked = sync_atlas.ask_pm_calls(row, os.path.join(FIXTURES, "book"), "q.task-archive-tell-watchers")
        asked_path = os.path.join(td, "asked.json")
        with open(asked_path, "w") as fh:
            json.dump({"issue": {"identifier": "FIX-41", "dev_category": "UI", "assignees": ["Sam Okoro"],
                                 "description": asked[0]["args"]["updates"][0]["description"]}}, fh)
        hist = os.path.join(td, "history-41.json")
        with open(hist, "w") as fh:
            json.dump({"rows": from_dev}, fh)
        loop = json.loads(run_capturing(answer.cmd_record, Args(
            ticket=asked_path, pick="A", pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
            slice="slice.task-archive", question="q.task-archive-tell-watchers",
            out_dir=os.path.join(td, "loop"), date="2026-11-15", history=hist)))
        check("a question a dev asked with ask-pm, once answered, sends the ticket back to In Dev",
              loop["update_issues_item"] == {"issue": "FIX-41", "status": "In Dev"})
        untouched = record("Product", from_dev)
        check("a ticket no dev has touched still goes to Dev Todo with no owner and UI+BE",
              untouched["update_issues_item"] == {
                  "issue": "FIX-1", "status": "Dev Todo", "assignees": [],
                  "customFields": [{"field": "Dev Category", "value": "UI+BE"}]})


SAMPLE_BOOK = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts", "fixtures", "sample-book")


def test_ask_order():
    """The queue asks main before edge, one-way doors first, and takes turns across features.
    The sample book's labels feature is at depth small, so its edge questions wait in `later`."""
    import next_questions
    with tempfile.TemporaryDirectory() as pm:
        out = next_questions.pick(SAMPLE_BOOK, pm)
    ids = [r["id"] for r in out["ready"]]
    check("main questions come before edge ones, the main one-way door first",
          ids == ["q.project-history-personal", "q.erase-law", "q.project-restore",
                  "q.done-while-sending", "q.remind-retry"])
    check("the edge questions of a feature at depth small wait in later, not in ready",
          out["later"] == ["q.label-scope-archived", "q.label-source"])
    a = {"level": "edge", "door": "two-way"}
    turns = next_questions.ask_order([dict(a, id="e1", feature="feat.emails"), dict(a, id="e2", feature="feat.emails"),
                                      dict(a, id="e3", feature="feat.emails"), dict(a, id="p1", feature="feat.pages"),
                                      dict(a, id="p2", feature="feat.pages")])
    check("inside one level and door, features take turns, each in its own order",
          [i["id"] for i in turns] == ["e1", "p1", "e2", "p2", "e3"])


def test_groups():
    """Each question goes to one answering group; an engineer answers engineering questions, and a
    person outside a question's groups is refused once product-book.json names people."""
    import shutil
    import groups
    import next_questions
    import save_answer
    built_in = list(groups.BUILT_IN)
    check("an old free-text who counts by its first word",
          groups.question_groups({"who": "product owner with legal"}, built_in + ["legal"]) == ["product"])
    check("a who list keeps its order, the answering group first",
          groups.question_groups({"who": "[engineering, legal]"}, built_in + ["legal"]) == ["engineering", "legal"])
    check("tech lead is an engineer in any app",
          groups.question_groups({"who": "tech lead"}, built_in) == ["engineering"])
    check("a group the app does not have sends the question to product, never to nobody",
          groups.question_groups({"who": "[legal]"}, built_in) == ["product"]
          and groups.question_groups({"who": "privacy owner"}, built_in) == ["product"])
    saved_env = os.environ["PRODUCT_BOOK_SETTINGS"]
    with tempfile.TemporaryDirectory() as tmp:
        book = os.path.join(tmp, "sample-book")
        shutil.copytree(SAMPLE_BOOK, book)
        remind = os.path.join(book, "part-1-work", "task", "remind.md")
        with open(remind) as f:
            text = f.read()
        with open(remind, "w") as f:
            f.write(text.replace("level: edge\nwho: product owner", "level: edge\nwho: [engineering]", 1))
        pm = os.path.join(tmp, "pm")
        out = next_questions.pick(book, pm, only=["engineering"])
        check("with --group engineering, only the engineering question is ready",
              [r["id"] for r in out["ready"]] == ["q.remind-retry"] and out["by_group"].get("engineering") == 1)
        check("the product queue no longer holds the engineering question",
              "q.remind-retry" not in [r["id"] for r in next_questions.pick(book, pm, only=["product"])["ready"]])
        try:
            with open(os.path.join(tmp, "product-book.json"), "w") as f:
                json.dump({"people": {"product": ["Ana Lima"], "engineering": ["Sam Okoro"]}}, f)
            os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(tmp, "product-book.json")
            refused = False
            try:
                save_answer.save(book, pm, "q.remind-retry", "Ana Lima", "2026-11-02", own_words="try again")
            except save_answer.Refused:
                refused = True
            check("planted: a PM answering an engineering question is refused once people are named", refused)
            with open(os.path.join(tmp, "product-book.json"), "w") as f:
                json.dump({"people": {"product": [], "engineering": []}}, f)
            check("groups with no names yet refuse nobody",
                  groups.may_answer(groups.load(book), {"who": "[engineering]"}, "Ana Lima") is None)
            with open(os.path.join(tmp, "product-book.json"), "w") as f:
                json.dump({"people": {"product": ["Ana Lima"], "engineering": ["Sam Okoro"]}}, f)
            check("the engineer may answer it",
                  save_answer.save(book, pm, "q.remind-retry", "Sam Okoro", "2026-11-02", own_words="try again") == "try again")
        finally:
            os.environ["PRODUCT_BOOK_SETTINGS"] = saved_env


def main():
    test_ask_order()
    test_groups()
    test_pm_question()
    test_tiptap_text()
    test_answer_record()
    test_read_ticket()
    test_intake()
    test_is_ready()
    test_add_feature()
    test_review_done()
    test_sync_atlas_pm_question()
    test_one_question_one_decision()
    test_question_ticket_goes_to_done()
    test_dev_ticket_goes_back_to_its_dev()

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
