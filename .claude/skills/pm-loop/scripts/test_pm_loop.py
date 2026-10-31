#!/usr/bin/env python3
"""Fixture tests for pm-loop's scripts, with planted faults each must catch.

    python3 test_pm_loop.py

Exit 0 only when every real behaviour holds AND every planted fault is caught. Like
fix-group's own test, every module is imported and called in-process, never run as a
subprocess with its exit code as the only signal.

The fixtures are a small "widget/gadget" sample, reused from `skills/fix-group/fixtures/`
(copied into `pm-loop/fixtures/work/gaps/gaps.json`, one row added). Atlas ids come from
`fixtures/product-book.json` (sample app Taskboard, fake ids). The test proves the general
rule, not a one-off fix.
"""
import contextlib
import io
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "product-book.json")  # a Taskboard sample, never a real file

# fix-group and pm-loop each have their own `common.py` and (for fix-group) `slices_for.py`.
# Both use a plain `import common` internally, so this test imports fix-group's modules first,
# while `sys.modules` has no `common` entry yet, and keeps its own reference to that module --
# then drops the cache entry before importing pm-loop's own `common.py`, so neither skill's
# `import common` statement silently resolves to the other skill's file.
FIX_GROUP_SCRIPTS = os.path.join(os.path.dirname(os.path.dirname(HERE)), "fix-group", "scripts")
sys.path.insert(0, FIX_GROUP_SCRIPTS)
import sync_atlas  # noqa: E402
import slices_for  # noqa: E402
fix_group_common = sys.modules["common"]
del sys.modules["common"]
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
import ask  # noqa: E402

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

    DEFAULTS = {"changes": "", "confirms": "", "status": "", "question": None,
                "title": None, "question_text": None, "reason": None, "slug": None,
                "force": False, "own_words": "", "about": "", "book": ""}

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

    # Planted fault: `sync_atlas.py`/`ask.py`'s #841 fix appends provenance inside the same
    # parens as the marker -- "(book's answer -- decided by X)" -- so an exact
    # "(book's answer)" match stops firing the moment a decision names a decider. Without the
    # fix, book_answer_letter comes back None here.
    text_with_provenance = (
        "PM question\nMay we do X?\n"
        "A. Do X as the book decided. (book's answer -- decided by jordan@example.com; book "
        "cites mk:pages/x.md:1 \"...\")\nB. Do not do X.\n\nHow to check it\n1. ...\n"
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


def test_answer_show_and_record():
    ticket_with_q = os.path.join(FIXTURES, "ticket-fix-1.json")
    ticket_no_q = os.path.join(FIXTURES, "ticket-fix-2-no-question.json")

    out = run_capturing(answer.cmd_show, Args(ticket=ticket_with_q))
    data = json.loads(out)
    check("show prints the question even though the book already has an answer",
          len(data["questions"]) == 1 and len(data["questions"][0]["question"]) > 0)
    check("show names the book's answer letter", data["questions"][0]["book_answer_letter"] == "A")

    raised = False
    try:
        answer.cmd_show(Args(ticket=ticket_no_q))
    except SystemExit:
        raised = True
    check("show refuses a ticket that names no question (the old shape, planted here)", raised)

    with tempfile.TemporaryDirectory() as td:
        out = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="A", pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                 slice="slice.widget-delete", question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="widget.widget-delete.r.in-use", confirms="", status=""),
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
        check("a ticket whose own Screen line names a control moves to Design Todo, not Dev Todo",
              data["move_to_status"] == "design-todo")
        # #756: a ticket leaving Awaiting Customer must stop looking like the PM's own, both
        # as its assignee and as its Dev Category -- a version that only moves the status and
        # leaves the PM assigned with "Product" still set is the planted fault this catches.
        # #69: the write is one update_issues item, by name. A version that prints the old
        # one-by-one update_issue shape (fieldId, optionIds) is the planted fault this catches.
        check("record prints one update_issues item by name: status, no assignee, Dev Category UI+BE",
              data["update_issues_item"] == {
                  "issue": "FIX-1", "status": "Design Todo", "assignees": [],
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
                                    date="2026-10-19", changes="", confirms="", status=""))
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

        # Planted fault: a Screen line may name a control and still say nothing visible changes.
        # A version that reads only "is the Screen line non-empty" sends a pure implementation
        # ticket to a designer with nothing to draw (it was once moved to Design Todo in error).
        out3 = run_capturing(
            answer.cmd_record,
            Args(ticket=os.path.join(FIXTURES, "ticket-fix-3-nothing-to-design.json"),
                 pick="A", pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                 slice="slice.widget-delete", question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="widget.widget-delete.r.in-use", confirms="", status=""),
        )
        data3 = json.loads(out3)
        check("a Screen line that says 'not a new control' goes to Dev Todo, not Design Todo",
              data3["move_to_status"] == "dev-todo")
        # Planted faults: the first fix for #753 was a closed list of exact phrases, and real
        # tickets do not use only those words. "no new element" and "behaviour only" both named
        # a control and both meant nothing to design, and both routed to the design stage. A
        # version that goes back to matching whole phrases must fail here.
        for fixture, why in (("ticket-fix-4-no-new-element.json", "no new element"),
                              ("ticket-fix-5-behaviour-only.json", "behaviour only"),
                              # "same" is not a negation, so a negation-only match read
                              # "same Delete control" as a NEW control and sent it to a designer.
                              ("ticket-fix-7-same-control.json", "same Delete control")):
            outp = run_capturing(
                answer.cmd_record,
                Args(ticket=os.path.join(FIXTURES, fixture), pick="A", pm="pat@example.com",
                     book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                     question="q.widget-delete-in-use", out_dir=td, date="2026-10-19",
                     changes="", confirms="", status=""),
            )
            datap = json.loads(outp)
            check(f"a Screen line saying '{why}' goes to Dev Todo, not Design Todo",
                  datap["move_to_status"] == "dev-todo")

        # Planted fault: a ticket's own Screen line says BOTH that a control is new and that
        # another one is not, because one of each is on the ticket. No rule over the words
        # settles it, so record must refuse rather than default either way -- a default sends a
        # designer to a ticket with nothing to draw, or a dev to a screen nobody drew.
        raised = ""
        try:
            answer.cmd_record(Args(ticket=os.path.join(FIXTURES, "ticket-fix-6-both-ways.json"),
                                    pick="A", pm="pat@example.com",
                                    book=os.path.join(FIXTURES, "book"),
                                    slice="slice.widget-delete", question="q.widget-delete-in-use",
                                    out_dir=td, date="2026-10-19", changes="", confirms="",
                                    status=""))
        except SystemExit as exc:
            raised = str(exc)
        check("a Screen line that says both things at once is refused, never defaulted",
              "says both" in raised and "--status" in raised)

        out6 = run_capturing(
            answer.cmd_record,
            Args(ticket=os.path.join(FIXTURES, "ticket-fix-6-both-ways.json"), pick="A",
                 pm="pat@example.com", book=os.path.join(FIXTURES, "book"),
                 slice="slice.widget-delete", question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="", confirms="", status="design-todo"),
        )
        data6 = json.loads(out6)
        check("a person's own --status is used, and the comment says a person chose it",
              data6["move_to_status"] == "design-todo"
              and "a person chose design-todo" in data6["comment_text"])

        # A book id like screen.contents-index.edit-draft carries the word "screen" without
        # claiming anything. Planted fault: a version that matches inside ids makes almost every
        # ticket ambiguous, since every Screen line cites its own control id.
        check("a control id in the Screen line is not read as a claim that something is new",
              answer.screen_from_text(
                  "Screen\nDelete on the row menu (screen.widget-list.delete) - no new control"
              )[0] is False)

        # And the other way: a Screen line that really does add something visible still goes to
        # the design stage, so the generalised match cannot swallow every ticket.
        check("a Screen line naming a real new element still goes to Design Todo",
              answer.screen_from_text(
                  "Screen\nAdds a new element: the holder list under the refusal")[0] is True)

        check("record passes the rows the choice changes through to sync_atlas (check R16)",
              data3["changes_passed"] == ["widget.widget-delete.r.in-use"])
        # #753, requirement 3: when a named control and the line's own words disagree, the
        # comment names the matched phrase, so a PM reading Atlas sees why.
        check("the comment names the exact phrase that moved it to Dev Todo",
              "not a new control" in data3["comment_text"])

        # Planted fault: a ticket whose Screen line names a control with nothing that disagrees
        # must get no phrase note at all -- a version that always appends one would be noise on
        # every ordinary design ticket.
        out1 = run_capturing(
            answer.cmd_record,
            Args(ticket=ticket_with_q, pick="A", pm="pat@example.com",
                 book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                 question="q.widget-delete-in-use", out_dir=td,
                 date="2026-10-19", changes="widget.widget-delete.r.in-use", confirms="", status=""),
        )
        data1 = json.loads(out1)
        check("a Screen line with a real control and no disagreeing words gets no phrase note",
              "Screen names a control" not in data1["comment_text"])

        raised = False
        try:
            answer.cmd_record(Args(ticket=ticket_with_q, pick="Z", pm="pat@example.com",
                                    book=os.path.join(FIXTURES, "book"), slice="slice.widget-delete",
                                    question="q.widget-delete-in-use", out_dir=td,
                                    date="2026-10-19", changes="", confirms="", status=""))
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
                 changes="", confirms="", status=""),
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
    check("widget-delete: no is yes only once its open ripple row is fixed (planted: it is still open)",
          out_delete.startswith("slice.widget-delete: no"))
    check("the open ripple row is named by book id, not just a count",
          "widget.delete~holder.l.widget" in out_delete)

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


def test_review_done():
    out = run_capturing(review_done.cmd_run,
                         Args(tickets=os.path.join(FIXTURES, "tickets-done.json"),
                              work=os.path.join(FIXTURES, "work")))
    data = json.loads(out)
    check("widget-delete's last round (round 2, pass) is what counts, not round 1's fail",
          any(e["identifier"] == "FIX-10" for e in data["acceptable"]))
    check("widget-clone's one failing proof puts it in needs_fix, never acceptable",
          any(e["identifier"] == "FIX-11" for e in data["needs_fix"]))
    check("widget-privacy has no review.md at all -- never shown as acceptable (planted fault)",
          any(e["identifier"] == "FIX-12" for e in data["no_evidence"]))
    check("acceptable never includes a ticket from needs_fix or no_evidence",
          {e["identifier"] for e in data["acceptable"]}.isdisjoint(
              {e["identifier"] for e in data["needs_fix"] + data["no_evidence"]}))


def test_sync_atlas_pm_question():
    grouped = fix_group_common.slices_in_module(os.path.join(FIXTURES, "work"), "widget")
    gaps_by_id = {r["id"]: r for r in fix_group_common.gaps_rows(os.path.join(FIXTURES, "work"))}

    result = slices_for.to_result("widget", grouped)
    delete_slice = next(s for s in result["slices"] if s["slice"] == "slice.widget-delete")
    clone_slice = next(s for s in result["slices"] if s["slice"] == "slice.widget-clone")

    pmqs_delete = sync_atlas.pm_question_for(delete_slice, gaps_by_id)
    check("a slice with two door rows and one normal row gets one question per door row, never "
          "one question over both (#920), and never none",
          [q["book_id"] for q in pmqs_delete]
          == ["widget.delete.r.in-use-locks", "widget.delete~holder.l.widget"])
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
    check("pm_question.py reads back every question sync_atlas.py just wrote, each about its "
          "own row",
          [q["about"] for q in read_back]
          == ["widget.delete.r.in-use-locks", "widget.delete~holder.l.widget"]
          and all(q["book_answer_letter"] == "A" for q in read_back))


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

    msg = refusal(answer.cmd_show, Args(ticket=bundled, book=book))
    check("show refuses one question over rows that two book questions settle (planted fault)",
          msg is not None and "q.widget-history-staff-name (who: product owner)" in msg
          and "q.widget-history-contact-values (who: privacy lead)" in msg)
    check("that refusal says the two are not decided by the same person",
          msg is not None and "not even decided by the same person" in msg)

    with tempfile.TemporaryDirectory() as td:
        msg = refusal(answer.cmd_record, Args(
            ticket=bundled, pick="A", pm="pat@example.com", book=book,
            slice="slice.widget-history", question="q.widget-history-staff-name",
            out_dir=td, date="2026-10-25"))
        check("record refuses one pick that would answer two book questions (planted fault)",
              msg is not None and "need 2 decisions" in msg)
        check("record wrote no answer file for the refused pick", os.listdir(td) == [])

    data = json.loads(run_capturing(answer.cmd_show, Args(ticket=split, book=book)))
    check("show prints both questions of a split ticket, each about its own rule",
          [q["about"] for q in data["questions"]]
          == ["widget.widget-history.r.staff-name", "widget.widget-history.r.contact-values"])

    clean = run_capturing(answer.cmd_show, Args(ticket=os.path.join(FIXTURES, "ticket-fix-1.json"),
                                                book=book))
    check("the clean shape (one question, one book question, one who) is not refused",
          len(json.loads(clean)["questions"]) == 1)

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


def test_ask():
    """#842: a ticket filed by hand states its question only as prose, with no lettered
    options, so `answer.py show`/`record` refuse it -- the step named in SKILL.md's old "What
    is left" as not built. `ask.py` drafts the two options from the ticket's own book rule id
    and writes them onto the ticket's description; the planted faults below are the ones the
    real incident hit: no rule id anywhere in the ticket, and a ticket that already has
    options (nothing to draft, and drafting again would duplicate the question)."""
    book = os.path.join(FIXTURES, "book")

    hand_filed = os.path.join(FIXTURES, "ticket-fix-8-hand-filed-no-options.json")
    issue_before, text_before = answer.load_ticket(hand_filed)
    check("the fixture itself names no lettered options yet (that is the bug being fixed)",
          pm_question.find_pm_question(text_before) is None)

    with tempfile.TemporaryDirectory() as td:
        out_path = os.path.join(td, "ticket-with-options.json")
        out = run_capturing(ask.cmd_run, Args(ticket=hand_filed, book=book, out=out_path))
        data = json.loads(out)
        check("ask.py writes the amended ticket to --out", os.path.isfile(out_path))
        check("ask.py names which rule id it drafted the question from",
              data["drafted_from_rules"] == ["widget.widget-delete.r.in-use"])
        # #69: the write is one update_issues item by name, carrying the amended text. A
        # version that only names the old one-by-one update_issue tool fails here.
        issue_written = json.load(open(out_path))["issue"]
        check("ask.py prints the update_issues item that writes the amended description",
              data["update_issues_item"] == {"issue": issue_written["identifier"],
                                             "description": issue_written["description"]})

        issue_after, text_after = answer.load_ticket(out_path)
        drafted = pm_question.find_pm_question(text_after)
        check("the drafted question round-trips through pm_question.py's own reader",
              drafted is not None and len(drafted["options"]) == 2)
        check("option A is marked as the book's answer, the same marker a loader-filed "
              "ticket's option A carries",
              drafted["book_answer_letter"] == "A")
        check("the ticket's own identifier and title are kept, only the description changes",
              issue_after["identifier"] == issue_before["identifier"]
              and issue_after["title"] == issue_before["title"])

        # The whole point: a step that used to refuse this exact ticket now accepts it.
        show_out = run_capturing(answer.cmd_show, Args(ticket=out_path))
        check("answer.py show, which refused the original ticket, accepts the drafted one",
              json.loads(show_out)["questions"][0]["book_answer_letter"] == "A")

        # Planted fault: a ticket with no book rule id anywhere in its text has nothing to
        # draft from. A version that invents generic options anyway, instead of refusing,
        # must fail this check.
        no_rule_id = os.path.join(FIXTURES, "ticket-fix-2-no-question.json")
        raised_no_id = False
        try:
            ask.cmd_run(Args(ticket=no_rule_id, book=book, out=os.path.join(td, "x.json")))
        except SystemExit as exc:
            raised_no_id = True
            no_id_msg = str(exc)
        check("a ticket naming no book rule id at all is refused, not given invented options",
              raised_no_id)
        check("the refusal names that the rule id is what is missing",
              "no book rule id" in no_id_msg)

        # Planted fault: a ticket that already has options must not be drafted again --
        # drafting a second question onto an already-answerable ticket would duplicate it.
        already_has_options = os.path.join(FIXTURES, "ticket-fix-1.json")
        raised_dup = False
        try:
            ask.cmd_run(Args(ticket=already_has_options, book=book,
                              out=os.path.join(td, "y.json")))
        except SystemExit as exc:
            raised_dup = True
            dup_msg = str(exc)
        check("a ticket that already carries lettered options is refused, never re-drafted",
              raised_dup)
        check("that refusal points at answer.py show, since there is nothing to draft",
              "answer.py show" in dup_msg)

        # #920 planted fault: a hand-filed ticket naming two rules got one question drafted
        # from the first rule only, so the second decision was never asked.
        two_rules = os.path.join(td, "two-rules.json")
        with open(two_rules, "w") as fh:
            json.dump({"issue": {"identifier": "FIX-12", "title": "history rows",
                                 "description": "About widget.widget-history.r.staff-name and "
                                                "widget.widget-history.r.contact-values."}}, fh)
        two_out = os.path.join(td, "two-rules-out.json")
        run_capturing(ask.cmd_run, Args(ticket=two_rules, book=book, out=two_out))
        _issue, two_text = answer.load_ticket(two_out)
        check("ask.py drafts one question per rule id the ticket names, never one for all",
              [q["about"] for q in pm_question.find_pm_questions(two_text)]
              == ["widget.widget-history.r.contact-values", "widget.widget-history.r.staff-name"])


def main():
    test_pm_question()
    test_tiptap_text()
    test_answer_show_and_record()
    test_read_ticket()
    test_intake()
    test_is_ready()
    test_add_feature()
    test_review_done()
    test_sync_atlas_pm_question()
    test_one_question_one_decision()
    test_ask()

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
