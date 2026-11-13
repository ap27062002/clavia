#!/usr/bin/env python3
"""Fixture tests for lead-loop's own scripts, with the four planted faults the brief named:
double close refused, close of a non-Done ticket refused, drift found, missing ticket found.

    python3 test_lead_loop.py

Exit 0 only when every real behaviour holds AND every planted fault is caught (the test
imports each module in-process and calls it directly, not by subprocess exit code, so a
planted fault is a wrong constant or a wrong branch).
"""
import importlib.util
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "product-book.json")  # a Taskboard sample, never a real file
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


common = _load("lead_loop_common", os.path.join(HERE, "common.py"))
reconcile = _load("lead_loop_reconcile", os.path.join(HERE, "reconcile.py"))
close_done = _load("lead_loop_close_done", os.path.join(HERE, "close_done.py"))
dispatch = _load("lead_loop_dispatch", os.path.join(HERE, "dispatch.py"))

FAILS = []


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def commit_all(work, when):
    """Commit the work folder in a git repo of its own, at this time, so a gap row has a first commit."""
    env = dict(os.environ, GIT_AUTHOR_DATE=when, GIT_COMMITTER_DATE=when)

    def git(*args):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *args], cwd=work, env=env,
                       check=True, capture_output=True)
    if not os.path.isdir(os.path.join(work, ".git")):
        git("init", "-q")
    git("add", "-A")
    git("commit", "-q", "--allow-empty", "-m", "rows")


def fresh_work():
    """A scratch copy of fixtures/work, so every test starts from the same 4-slice state
    (widget-delete, widget-clone, widget-archive, widget-export all `confirmed`) and no test
    can see another test's writes. Its rows were first committed before every ticket's doneAt."""
    if not WORK_COMMITTED:  # built once: 3 git calls, then a plain copy for every test
        first = os.path.join(tempfile.mkdtemp(prefix="lead-loop-first-"), "work")
        shutil.copytree(os.path.join(FIXTURES, "work"), first)
        commit_all(first, "2026-10-01T00:00:00Z")
        WORK_COMMITTED.append(first)
    td = tempfile.mkdtemp(prefix="lead-loop-test-")
    work = os.path.join(td, "work")
    shutil.copytree(WORK_COMMITTED[0], work, symlinks=True)
    return work


WORK_COMMITTED = []


def write_rows(work, rows):
    """Replace the work folder's gap rows, the way scan-gaps writes them: done/ first, then join."""
    with open(os.path.join(work, "gaps", "done", "part-9-fixture.json"), "w", encoding="utf-8") as fh:
        json.dump(rows, fh, indent=1)
    close_done.scan_gaps_join.join(os.path.join(work, "gaps"))


def atlas_issues():
    with open(os.path.join(FIXTURES, "atlas-issues.json"), encoding="utf-8") as fh:
        return json.load(fh)


def main():
    # ---- reconcile.py: missing-in-Atlas, ticket-with-no-gap-row, status drift -----------
    work = fresh_work()
    report = reconcile.build_report(
        "widget",
        common.all_gaps_rows(work),
        atlas_issues(),
        {},  # no slices.md yet, same as a real app today
    )
    check("a slice with gap rows and no matching Atlas issue is found (missing_in_atlas)",
          report["missing_in_atlas"] == ["slice.widget-clone"])
    check("an Atlas issue whose slice has zero gap rows, ever, is found (ticket_no_gap_row)",
          report["ticket_no_gap_row"] == ["TB-905"])
    check("Atlas Done + gap row still open is reported as drift, for both affected slices",
          {d["slice"] for d in report["status_drift"]} == {"slice.widget-delete", "slice.widget-archive"})
    check("a slice that is in-dev in Atlas with an open gap is NOT drift -- that is the normal, "
          "in-progress state, not a disagreement",
          "slice.widget-export" not in {d["slice"] for d in report["status_drift"]})
    check("every row reconcile could not check (no slices.md yet) says 'unchecked', never "
          "'closed' or 'open' guessed from nothing",
          all(r["book_status"] == "unchecked" for r in report["rows"]))

    # planted fault, from a real run: a slice whose only rows
    # are scan-gaps candidates REJECTED as duplicates ("same as rule-differs:...") was never
    # real gap work -- it must never be reported missing_in_atlas, and must never be told
    # "load this into Atlas". A version that treats "every row dropped" as "closed" (fixed)
    # the same as "every row dropped because it was never a real gap" would report it as a
    # load candidate -- the exact bug a real form-module run produced (11 false positives).
    rejected_rows = common.all_gaps_rows(work) + [{
        "id": "seed:duplicate-of-another-slice", "book_id": "widget.r.dup", "part": "p",
        "slice": "slice.widget-rejected", "status": "dropped", "severity": "normal",
        "target_says": "", "code_does": "", "source": "",
        "reason": "same as rule-differs:widget.delete.r.in-use-locks", "found_by": "f", "kind": "k",
    }]
    rejected_report = reconcile.build_report("widget", rejected_rows, atlas_issues(), {})
    check("a slice whose only rows are rejected scan-gaps candidates (never confirmed) is "
          "NEVER reported missing_in_atlas -- there is no real work to load",
          "slice.widget-rejected" not in rejected_report["missing_in_atlas"])
    rejected_row = next(r for r in rejected_report["rows"] if r["slice"] == "slice.widget-rejected")
    check("that slice still shows up in the full row list (so a person can see it was "
          "considered and rejected, not forgotten), with gaps_status 'rejected', not "
          "'closed' -- it was never confirmed work, so it was never fixed either",
          rejected_row["gaps_status"] == "rejected")

    # the same slice, but with an Atlas ticket pointed at it (someone loaded it by mistake,
    # or it predates this rule): it must show as ticket_no_gap_row, same as a ticket with
    # literally zero gap rows -- both mean "nothing behind this ticket", for a person to drop.
    rejected_with_ticket = reconcile.build_report(
        "widget", rejected_rows,
        atlas_issues() + [{"key": "TB-920", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-rejected"}}],
        {},
    )
    check("an Atlas ticket pointed at a rejected-only slice is reported ticket_no_gap_row",
          "TB-920" in rejected_with_ticket["ticket_no_gap_row"])

    # planted fault (#95): a slice whose only rows are dropped as fixed is finished work. No
    # sync makes a ticket for it, so it is not listed as missing a ticket.
    fixed_only_rows = common.all_gaps_rows(work) + [{
        "id": "seed:fixed-by-hand", "book_id": "widget.r.old", "part": "p",
        "slice": "slice.widget-fixed", "status": "dropped", "severity": "normal",
        "target_says": "", "code_does": "", "source": "",
        "reason": "fixed: by hand (2026-10-01)", "found_by": "f", "kind": "k",
    }]
    fixed_report = reconcile.build_report("widget", fixed_only_rows, atlas_issues(), {})
    check("a slice whose rows are all dropped (fixed or rejected) is never listed as "
          "missing a ticket; only a slice with a confirmed row is",
          fixed_report["missing_in_atlas"] == ["slice.widget-clone"])

    # planted fault: a reconcile that only ever checked Atlas-says-Done-gap-still-open and
    # never the other direction would miss a gap closed outside the line. Prove the rule
    # function itself covers it (even though this fixture has no such row today).
    other_direction = reconcile.build_report(
        "widget",
        [{"id": "x", "book_id": "widget.ghost", "part": "p", "slice": "slice.widget-ghost",
          "status": "dropped", "severity": "normal", "target_says": "", "code_does": "",
          "source": "", "reason": "fixed: by hand, outside the line", "found_by": "f", "kind": "k"}],
        [{"key": "TB-999", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-ghost"}}],
        {},
    )
    check("a gap closed with Atlas never reaching Done is also drift, not only the Done-but-open case",
          len(other_direction["status_drift"]) == 1 and
          other_direction["status_drift"][0]["slice"] == "slice.widget-ghost")

    # ---- close_done.py: real close, idempotent, refuses a non-Done ticket ---------------
    work2 = fresh_work()
    first = close_done.run(work2, atlas_issues(), "2026-10-19")
    closed_slices = {c["slice"] for c in first["closed"]}
    check("close-done closes the Done tickets' gap rows (widget-delete, widget-archive)",
          closed_slices == {"slice.widget-delete", "slice.widget-archive"})
    check("close-done NEVER closes a row whose ticket is not Done (widget-export, in-dev)",
          "slice.widget-export" not in closed_slices and first["skipped_not_done"] == ["TB-904"])
    check("a Done ticket with no gap row at all is reported, never silently treated as closed",
          first["no_gap_rows"] == ["TB-905"])

    rows_after_first = common.rows_by_slice(common.all_gaps_rows(work2))
    check("the row is actually written as dropped, with the ticket key and date in the reason",
          rows_after_first["slice.widget-delete"][0]["status"] == "dropped" and
          rows_after_first["slice.widget-delete"][0]["reason"] == "fixed: TB-901 (2026-10-19)")

    second = close_done.run(work2, atlas_issues(), "2026-10-19")
    check("double close is refused: a second run closes nothing new",
          second["closed"] == [])
    check("double close is reported as already_closed, not silently dropped and not an error",
          {a["slice"] for a in second["already_closed"]} == {"slice.widget-delete", "slice.widget-archive"})

    rows_after_second = common.rows_by_slice(common.all_gaps_rows(work2))
    check("a second run never rewrites the already-closed row's reason a second time",
          rows_after_second["slice.widget-delete"][0]["reason"] == "fixed: TB-901 (2026-10-19)")

    # planted fault: closing with a DIFFERENT date must still be a no-op, proving close-done
    # checks "already closed by this ticket", not "already closed today".
    third = close_done.run(work2, atlas_issues(), "2099-01-01")
    check("idempotency holds even when the run date changes: still no new closes",
          third["closed"] == [])

    # a ticket moved from in-dev to Done later must still close correctly on the next run
    work3 = fresh_work()
    issues3 = json.loads(json.dumps(atlas_issues()))
    for i in issues3:
        if i["key"] == "TB-904":
            i["status"] = "Done"
            i["doneAt"] = "2026-10-19T00:00:00Z"
    moved = close_done.run(work3, issues3, "2026-10-20")
    check("a ticket that moves to Done between runs closes on the run where it is Done",
          any(c["key"] == "TB-904" for c in moved["closed"]))

    # ---- dispatch.py: suggest only, grouped by area, never an owner already set ---------
    ready = dispatch.build([
        {"key": "TB-910", "title": "[slice.widget-clone] widget clone", "status": "Dev Todo",
         "customFields": {"Area": "Labels"}},
        {"key": "TB-911", "title": "[slice.widget-rename] widget rename", "status": "Dev Todo",
         "assignees": ["pat"]},
        {"key": "TB-912", "title": "[slice.widget-export] widget export", "status": "Design Todo"},
        {"key": "TB-913", "title": "[slice.widget-archive] widget archive", "status": "Done"},
    ])
    check("a ticket with an owner already set is never listed, even if it is Dev Todo",
          all(r["key"] != "TB-911" for rows in ready["by_area"].values() for r in rows))
    check("a Done ticket is never listed as ready to dispatch",
          all(r["key"] != "TB-913" for rows in ready["by_area"].values() for r in rows))
    check("an unowned ticket in the old Design Todo status is listed as Dev Todo work, never lost",
          ready["total"] == 2 and any(r["key"] == "TB-912" and r["status"] == "dev-todo"
                                      for rows in ready["by_area"].values() for r in rows))
    check("dispatch groups by area, falling back to '(no area)' rather than dropping the row",
          "(no area)" in ready["by_area"])

    # ---- reconcile.py: ticket_text_drift -- a ticket's frozen text vs. the book now (#795) -
    FIXTURE_BOOK = os.path.join(FIXTURES, "book")

    retired_ticket = ("Filed against widget.delete.r.old-name. Please confirm the gate still "
                       "holds.")
    drift = reconcile.ticket_text_drift_of(retired_ticket, FIXTURE_BOOK)
    check("a ticket citing an id the book now only carries in old_ids is reported, with the "
          "live id the book moved it to",
          drift is not None and drift["retired_ids_cited"] ==
          [{"cited": "widget.delete.r.old-name", "live_id": "widget.delete"}])
    check("citing a retired id alone reports no decision contradiction -- there is no live "
          "rule to compare a 'book's answer' option against",
          drift["contradicts_live_decision"] == [])

    stale_pm_question = (
        "About widget.delete.r.in-use-locks.\n\n**PM question**\n"
        "Build it as the book decided, or keep today's behaviour?\n"
        "A. Build it as the book decided: Only block the delete when the widget is active "
        "(book's answer -- decided by jordan@example.com)\n"
        "B. Keep today's behaviour: allow the delete."
    )
    stale_drift = reconcile.ticket_text_drift_of(stale_pm_question, FIXTURE_BOOK)
    check("a ticket's frozen 'book's answer' option that no longer matches the book's "
          "CURRENT decision for the rule it cites is reported as contradicting it",
          stale_drift is not None and len(stale_drift["contradicts_live_decision"]) == 1 and
          stale_drift["contradicts_live_decision"][0]["rule_id"] == "widget.delete.r.in-use-locks" and
          stale_drift["contradicts_live_decision"][0]["book_now_says"] ==
          "Block the delete and name every holder of the widget.")
    check("that same ticket's cited id is itself still live, so it is never listed as retired",
          stale_drift["retired_ids_cited"] == [])

    # A provenance phrase inside the same parens as the marker -- "(book's answer -- decided
    # by X)" -- must still be read as the book's own answer by pm_question.py's
    # `is_book_answer` flag, which `_book_answer_option` reads straight. Before pm_question.py's
    # fix, its exact "(book's answer)" match missed this and the contradiction below would
    # have gone unreported.
    check("the stale-answer case above is caught even though option A's marker carries "
          "provenance text, not the bare '(book's answer)' phrase",
          "(book's answer -- decided by" in stale_pm_question and
          len(stale_drift["contradicts_live_decision"]) == 1)

    fresh_pm_question = stale_pm_question.replace(
        "Only block the delete when the widget is active",
        "Block the delete and name every holder of the widget.",
    )
    fresh_drift = reconcile.ticket_text_drift_of(fresh_pm_question, FIXTURE_BOOK)
    check("a ticket whose 'book's answer' option still matches the live decision is never "
          "reported as drift",
          fresh_drift is None)

    # #920: a ticket holds one question per decision. Each question is checked against its
    # own rule's decision, never the first question's option against every cited rule.
    two_questions = (
        "About widget.clone.r.name-unique and widget.delete.r.in-use-locks.\n\n"
        "**PM question**\n`widget.clone.r.name-unique`: clone names.\n"
        "A. Build it as the book decided: a clone needs a new name (book's answer)\n"
        "B. Keep today's behaviour: any name.\n\n"
        "**PM question**\n`widget.delete.r.in-use-locks`: deletes.\n"
        "A. Build it as the book decided: Block the delete and name every holder of the "
        "widget. (book's answer)\nB. Keep today's behaviour: allow the delete."
    )
    check("on a two-question ticket, each question is checked against its own rule's "
          "decision only, so a fresh ticket reports no drift (planted fault)",
          reconcile.ticket_text_drift_of(two_questions, FIXTURE_BOOK) is None)

    # #96: a rule decided under the floor decision shares one general `chosen` sentence with
    # every other such rule. A ticket quoting the rule's own text is not drift.
    floor_ticket = (
        "About widget.delete.r.recycle-bin.\n\n**PM question**\n`widget.delete.r.recycle-bin`: kept?\n"
        "A. Build it as the book decided: If a widget is deleted, then the system shall keep it "
        "in the recycle bin for 30 days. (book's answer -- decided by jordan@example.com)\n"
        "B. Keep today's behaviour: delete at once."
    )
    check("a rule decided under the floor decision raises no drift when the ticket quotes the "
          "rule's own text",
          reconcile.ticket_text_drift_of(floor_ticket, FIXTURE_BOOK) is None)
    stale_floor_drift = reconcile.ticket_text_drift_of(floor_ticket.replace("30 days", "7 days"), FIXTURE_BOOK)
    check("a floor-decided rule whose ticket quotes old rule text is still reported, "
          "against the rule's own text, not the floor sentence",
          stale_floor_drift is not None and
          stale_floor_drift["contradicts_live_decision"][0]["book_now_says"] ==
          "If a widget is deleted, then the system shall keep it in the recycle bin for 30 days.")

    check("with no --book given, ticket_text_drift is never computed -- a copy this run "
          "cannot check is not reported as agreeing or disagreeing",
          reconcile.ticket_text_drift_of(stale_pm_question, None) is None)

    drift_report = reconcile.build_report(
        "widget", common.all_gaps_rows(fresh_work()),
        [{"key": "TB-920", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-ghost-2"},
          "description": stale_pm_question}],
        {}, book=FIXTURE_BOOK,
    )
    check("build_report wires ticket_text_drift into the full reconcile report, keyed by "
          "the issue's own Atlas key",
          drift_report["ticket_text_drift"] == [{"atlas_key": "TB-920", **stale_drift}])
    hash_report = reconcile.build_report(
        "widget", common.all_gaps_rows(fresh_work()),
        [{"key": "TB-921", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-ghost-2"},
          "description": {"length": 2400, "sha256": "0" * 64, "head": "The start."}}],
        {}, book=FIXTURE_BOOK,
    )
    check("planted: a long text given only as a hash is unchecked, never a crash", hash_report["ticket_text_drift"] == [])
    no_book_report = reconcile.build_report(
        "widget", common.all_gaps_rows(fresh_work()),
        [{"key": "TB-921", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-ghost-3"},
          "description": stale_pm_question}],
        {},
    )
    check("build_report with no --book reports an empty ticket_text_drift list, not a crash",
          no_book_report["ticket_text_drift"] == [])

    # ---- reconcile.py: blocking_check -- the document set's own check, with an owner (#799) -
    LEAD_LOOP_DIR = os.path.dirname(HERE)
    check_report = os.path.join(FIXTURES, "check-report.json")
    blocking = reconcile.blocking_report(check_report, book=LEAD_LOOP_DIR)
    check("a tracked page the check failed on gets the last commit that touched it named "
          "against it, not just a bare count",
          blocking["checked"] and blocking["blocking_count"] == 2 and
          next(i["last_touched_by"] for i in blocking["items"] if i["path"] == "SKILL.md") is not None)
    check("a failing path that does not exist under --book is reported with no owner, "
          "never a guess",
          next(i["last_touched_by"] for i in blocking["items"] if i["path"] == "no-such-page.md") is None)
    check("with no --check-report given, blocking_check is simply unchecked, not zero-and-clean",
          reconcile.blocking_report(None)["checked"] is False)

    # ---- #69: a list-tool row reconciles and closes the same as the old row shape ----------
    check("planted: a list-tool row (status 'Dev Todo', field 'Book id') reads as dev-todo and its slice",
          common.ticket_status_key({"status": "Dev Todo"}) == "dev-todo"
          and common.ticket_book_id({"customFields": {"Book id": "slice.widget-delete"}}) == "slice.widget-delete")
    check("a status name not in atlas.statuses reports unknown:<name>, not a crash",
          common.ticket_status_key({"status": "Backlog"}) == "unknown:Backlog")
    check("dispatch groups by the Area field's option name",
          "Labels" in ready["by_area"])

    # ---- #71: closing 1 row changes only that row's lines ----------------------------------
    work4 = fresh_work()
    done_file = os.path.join(work4, "gaps", "done", "part-9-fixture.json")
    before_lines = open(done_file, encoding="utf-8").read().splitlines()
    close_done.run(work4, [i for i in atlas_issues() if i["key"] == "TB-901"],
                   "2026-10-19")
    after_lines = open(done_file, encoding="utf-8").read().splitlines()
    changed = [(a, b) for a, b in zip(before_lines, after_lines) if a != b]
    check(f"planted: closing 1 row changes only its status and reason lines, not the file's indent "
          f"or escaping ({len(changed)} lines changed, {len(before_lines)} -> {len(after_lines)})",
          len(before_lines) == len(after_lines) and len(changed) == 2
          and all('"status"' in a or '"reason"' in a for a, _ in changed))

    # ---- #72: a gap row with no slice is listed on its own, never as a slice ---------------
    no_slice_rows = common.all_gaps_rows(fresh_work()) + [{
        "id": "rule-differs:widget.r.loose", "book_id": "widget.r.loose", "part": "p", "slice": "",
        "status": "dropped", "severity": "normal", "reason": "code does what the target says", "kind": "rule-differs",
    }]
    no_slice_report = reconcile.build_report("widget", no_slice_rows, atlas_issues(), {})
    check("planted: a gap row with no slice is in rows_with_no_slice, and no report row has an empty slice",
          no_slice_report.get("rows_with_no_slice") == ["rule-differs:widget.r.loose"]
          and all(r["slice"] for r in no_slice_report["rows"]))

    test_reconcile_by_feature()
    test_reconcile_places_a_slice_as_filing_does()
    test_edge_ticket_with_no_book()
    test_not_filed_yet_has_no_ticket()
    test_ticket_holds_what_filing_gave_it()
    test_close_only_rows_older_than_done()
    test_row_opened_on_slice_after_done()
    test_row_reached_a_branch_late()
    test_history_cannot_be_read()
    test_new_app()

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


SKILLS = os.path.dirname(os.path.dirname(HERE))
SAMPLE_BOOK = os.path.join(SKILLS, "write-prd", "book", "scripts", "fixtures", "sample-book")
TITLES = {"slice.add-and-remind": "Add a task and get one reminder when it is due",
          "slice.project-archive": "Put a project away so it takes no new tasks",
          "slice.project-archive-edge": "Putting a project away stops the notes still to send",
          "slice.project-create": "Create a project to hold tasks",
          "slice.task-complete": "Mark a task done",
          "slice.label-delete": "Delete a label and take it off every task"}


def test_reconcile_by_feature():
    """Filing groups by feature and a feature's slices can hold rows of two things. Reconcile must read
    the same group: a Done ticket of either thing is seen, and another feature's slice is not missing."""
    def row(rid, book_id, slice_id, feature, level="main"):
        return {"id": rid, "kind": "rule-differs", "book_id": book_id, "slice": slice_id, "status": "confirmed",
                "severity": "normal", "part": "part-1-work", "feature": feature, "level": level}

    rows = [row("a", "task.add.r.one", "slice.task-add", "feat.tasks.scope.add"),
            row("b", "label.add.r.two", "slice.label-add", "feat.tasks.scope.add"),
            row("c", "label.edit.r.three", "slice.label-edit", "feat.labels.scope.edit"),
            row("d", "task.add.r.four", "slice.task-add", "feat.tasks.scope.add", level="edge"),
            row("e", "task.move.r.five", "slice.task-move", "feat.tasks.scope.move")]
    tickets = [{"key": "TB-1", "status": "Dev Todo", "customFields": {"Book id": "feat.tasks"}},
               {"key": "TB-2", "status": "Dev Todo", "customFields": {"Book id": "slice.task-add"}},
               {"key": "TB-3", "status": "Done", "customFields": {"Book id": "slice.label-add"}}]
    report = reconcile.build_report(None, rows, tickets, {}, feature="feat.tasks")
    check(f"planted: a feature run reports only its own unfiled slice as missing, never another feature's "
          f"(got {report['missing_in_atlas']})", report["missing_in_atlas"] == ["slice.task-add-edge", "slice.task-move"])
    check(f"planted: a feature run sees the drift on a slice of its second thing (got {report['status_drift']})",
          [d["slice"] for d in report["status_drift"]] == ["slice.label-add"])
    check("planted: another feature's slice is not a row of this feature's report",
          "slice.label-edit" not in [r["slice"] for r in report["rows"]])
    no_home = [row("f", "task.tag.r.six", "slice.task-tag", None), row("g", "task.pin.r.seven", "slice.task-pin", None)]
    grouped = reconcile.build_report(None, rows + no_home,
                                     [{"key": "TB-4", "status": "Done", "customFields": {"Book id": "slice.task-tag"}}],
                                     {}, feature="no-feature")
    check(f"planted: --feature no-feature reads the group plan-feature files, its drift and its missing slice "
          f"(got {grouped['status_drift']}, {grouped['missing_in_atlas']})",
          [d["slice"] for d in grouped["status_drift"]] == ["slice.task-tag"]
          and grouped["missing_in_atlas"] == ["slice.task-pin"])


def gap(rid, slice_id, level="main", status="confirmed", reason="", feature="feat.tasks.scope.add", book_id=None):
    """One gap row of the Taskboard sample, in the shape scan-gaps' join.py writes."""
    return {"id": rid, "kind": "rule-differs", "book_id": book_id or f"task.add.r.{rid}", "part": "part-1-work",
            "target_says": "It should.", "code_does": "It does not.", "source": "be:x.json", "severity": "normal",
            "slice": slice_id, "feature": feature, "level": level, "status": status, "reason": reason,
            "found_by": "fixture", "hint": "", "keep_near": ""}


def ticket(key, slice_id, status="Dev Todo", **more):
    return dict({"key": key, "status": status, "customFields": {"Book id": slice_id}}, **more)


def small_book(td):
    """A book whose one feature, feat.tasks, is at depth small."""
    book = os.path.join(td, "book")
    os.makedirs(os.path.join(book, "part-1-work"))
    with open(os.path.join(book, "part-1-work", "feature-tasks.md"), "w", encoding="utf-8") as fh:
        fh.write("---\nid: feat.tasks\nkind: feature\ntitle: Tasks\ndepth: small\nstatus: draft\n---\n")
    return book


def test_reconcile_places_a_slice_as_filing_does():
    """PLANTED: a slice with 1 confirmed task row and 2 rejected label rows. Filing reads confirmed rows, so it
    files the slice under task. Reconcile must place it there too, by the same rule, not by every row."""
    def row(rid, book_id, status):
        return {"id": rid, "kind": "rule-differs", "book_id": book_id, "slice": "slice.task-add", "status": status,
                "severity": "normal", "part": "part-1-work", "feature": "feat.tasks.scope.add", "level": "main"}
    rows = [row("a", "task.add.r.one", "confirmed"),
            row("b", "label.delete.r.a", "rejected"), row("c", "label.delete.r.b", "rejected")]
    task, label = (reconcile.build_report(m, rows, [], {}) for m in ("task", "label"))
    check(f"planted: a task run lists the slice it must file as one of its rows "
          f"(got missing {task['missing_in_atlas']}, rows {[r['slice'] for r in task['rows']]})",
          task["missing_in_atlas"] == ["slice.task-add"] and [r["slice"] for r in task["rows"]] == ["slice.task-add"])
    check(f"planted: a label run does not show a slice it never files (got {[r['slice'] for r in label['rows']]})",
          label["rows"] == [] and label["missing_in_atlas"] == [])
    confirmed = [r for r in rows if r["status"] == "confirmed"]
    check("a slice's module is the same whether a script passes every row or only the confirmed ones",
          common.slices_on_module(rows, "task") == common.slices_on_module(confirmed, "task") == {"slice.task-add"})


def test_edge_ticket_with_no_book():
    """With no book, depth is unknown, and filing files every edge ticket. So reconcile must call one
    with no Atlas issue missing. Hiding it hides a real gap from every caller that has no book."""
    rows = [gap("a", "slice.a", level="edge")]
    for name, report in (("no scope", reconcile.build_report(None, rows, [], {})),
                         ("--module", reconcile.build_report("task", rows, [], {})),
                         ("--feature", reconcile.build_report(None, rows, [], {}, feature="feat.tasks"))):
        check(f"planted: with no book and {name}, an edge ticket with no Atlas issue is missing "
              f"(got {report['missing_in_atlas']})", report["missing_in_atlas"] == ["slice.a"])


def test_not_filed_yet_has_no_ticket():
    """not_filed_yet means filing holds a ticket back. A ticket already in Atlas has been filed."""
    td = tempfile.mkdtemp(prefix="lead-loop-test-")
    try:
        book = small_book(td)
        rows = [gap("e", "slice.e", level="edge"), gap("f", "slice.f", level="edge")]
        rows += [gap(f"big{n}", "slice.big") for n in range(11)] + [gap(f"wide{n}", "slice.wide") for n in range(11)]
        report = reconcile.build_report(None, rows, [ticket("TB-2", "slice.e"), ticket("TB-3", "slice.wide")], {},
                                        book=book, feature="feat.tasks")
        check(f"planted: a held back ticket with an Atlas issue is not listed as not filed yet "
              f"(got {report['not_filed_yet']})",
              report["not_filed_yet"] == [{"slice": "slice.f", "why": "later"}, {"slice": "slice.big", "why": "too big"}])
        keys = {r["slice"]: r["atlas_key"] for r in report["rows"]}
        check("the row of a held back ticket still shows its Atlas issue",
              keys["slice.e"] == "TB-2" and keys["slice.wide"] == "TB-3")
    finally:
        shutil.rmtree(td, ignore_errors=True)


def test_ticket_holds_what_filing_gave_it():
    """A row dropped as never real has no say in a slice's tickets. A real row keeps its ticket when
    another row of the slice closes. Reconcile, close-done and filing must all read this one answer."""
    edge = gap("edge", "slice.c", level="edge")

    rejected = gap("main", "slice.c", status="dropped", reason="same as other")
    report = reconcile.build_report(None, [rejected, edge], [ticket("TB-1", "slice.c")], {})
    check(f"planted: a main row dropped as a duplicate leaves the edge row on the plain ticket "
          f"(got {report['ticket_no_gap_row']}, {report['status_drift']}, {report['missing_in_atlas']})",
          report["ticket_no_gap_row"] == [] and report["status_drift"] == [] and report["missing_in_atlas"] == [])

    fixed = gap("main", "slice.c", status="dropped", reason="fixed: PF-1 (chg.2026-11-01.add)")
    report = reconcile.build_report(None, [fixed, edge], [ticket("TB-1", "slice.c")], {})
    check(f"planted: older filing may have put the edge row on an open plain ticket, so this is not drift "
          f"(got {report['status_drift']}, {report['ticket_no_gap_row']})",
          report["status_drift"] == [] and report["ticket_no_gap_row"] == [])

    report = reconcile.build_report(None, [fixed, edge], [ticket("TB-1", "slice.c", "Done"),
                                                          ticket("TB-2", "slice.c-edge")], {})
    check(f"planted: main ticket Done and edge ticket open, after the main row closed, is no drift and no lost ticket "
          f"(got {report['status_drift']}, {report['ticket_no_gap_row']}, {report['missing_in_atlas']})",
          report["status_drift"] == [] and report["ticket_no_gap_row"] == [] and report["missing_in_atlas"] == [])

    report = reconcile.build_report(None, [fixed, edge], [ticket("TB-1", "slice.c", "Done")], {})
    check(f"planted: a Done main ticket never takes the edge row: the edge row still needs a ticket "
          f"(got {report['missing_in_atlas']}, {report['status_drift']})",
          report["missing_in_atlas"] == ["slice.c-edge"] and report["status_drift"] == [])

    report = reconcile.build_report(None, [fixed, edge], [ticket("TB-1", "slice.c"), ticket("TB-2", "slice.c-edge")], {})
    check(f"planted: once the edge ticket is on file, a closed main row with an open plain ticket is true drift "
          f"(got {report['status_drift']})", [d["atlas_key"] for d in report["status_drift"]] == ["TB-1"])

    report = reconcile.build_report(None, [rejected, edge], [ticket("TB-1", "slice.c"), ticket("TB-2", "slice.c-edge")], {})
    check(f"planted: a main row dropped after both tickets were filed leaves the plain ticket with no gap row "
          f"(got {report['ticket_no_gap_row']})", report["ticket_no_gap_row"] == ["TB-1"])
    report = reconcile.build_report(None, [rejected, edge], [ticket("TB-1", "slice.c"), ticket("TB-2", "slice.c-edge")], {},
                                    feature="feat.tasks")
    check(f"a feature run still shows the edge ticket that holds the edge row (got {report['rows']})",
          {r["atlas_key"] for r in report["rows"]} == {"TB-1", "TB-2"} and report["ticket_no_gap_row"] == ["TB-1"])

    done_at = "2026-11-02T00:00:00Z"
    work = fresh_work()
    write_rows(work, [rejected, edge])
    commit_all(work, "2026-11-01T00:00:00Z")
    out = close_done.run(work, [ticket("TB-1", "slice.c", "Done", doneAt=done_at)], "2026-11-03")
    check(f"planted: a plain ticket that holds the edge row closes it when Done (got {out['closed']})",
          [c["row"] for c in out["closed"]] == ["edge"])

    work = fresh_work()
    write_rows(work, [rejected, edge])
    commit_all(work, "2026-11-01T00:00:00Z")
    out = close_done.run(work, [ticket("TB-1", "slice.c", "Done", doneAt=done_at), ticket("TB-2", "slice.c-edge")],
                         "2026-11-03")
    check(f"planted: with an edge ticket on file, the plain ticket reaching Done leaves the edge row open "
          f"(got {out['closed']})", out["closed"] == [])

    work = fresh_work()
    write_rows(work, [fixed, edge])
    commit_all(work, "2026-11-01T00:00:00Z")
    out = close_done.run(work, [ticket("TB-1", "slice.c", "Done", doneAt=done_at)], "2026-11-03")
    check(f"planted: a Done plain ticket on a slice with real main rows never closes the edge row "
          f"(got {out['closed']})", out["closed"] == [])


def test_close_only_rows_older_than_done():
    """A ticket can only have fixed a row that existed when it reached Done (#196)."""
    work = fresh_work()
    old, new = gap("old", "slice.c"), gap("new", "slice.c")
    write_rows(work, [old])
    commit_all(work, "2026-11-01T00:00:00Z")
    write_rows(work, [old, new])
    commit_all(work, "2026-11-05T00:00:00Z")
    done = ticket("TB-1", "slice.c", "Done", doneAt="2026-11-03T00:00:00Z")

    report = reconcile.build_report(None, common.all_gaps_rows(work), [done], {}, work=work)
    check(f"planted: reconcile lists a row newer than its Done ticket as needing its own ticket "
          f"(got {report['needs_own_ticket']})",
          [(n["row"], n["atlas_key"]) for n in report["needs_own_ticket"]] == [("new", "TB-1")])

    out = close_done.run(work, [dict(done, doneAt=None)], "2026-11-06")
    check(f"planted: a Done ticket with no Done time closes nothing and asks for its time "
          f"(got {out['closed']}, {out['needs_done_time']})", out["closed"] == [] and out["needs_done_time"] == ["TB-1"])

    out = close_done.run(work, [done], "2026-11-06")
    check(f"planted: a row older than the Done time closes (got {out['closed']})",
          [c["row"] for c in out["closed"]] == ["old"])
    check(f"planted: a row first committed after the Done time stays open and is listed (got {out['newer_than_done']})",
          [(n["row"], n["key"]) for n in out["newer_than_done"]] == [("new", "TB-1")])
    statuses = {r["id"]: r["status"] for r in common.all_gaps_rows(work)}
    check(f"the new row is still confirmed in gaps.json (got {statuses})",
          statuses == {"old": "dropped", "new": "confirmed"})

    report = reconcile.build_report(None, common.all_gaps_rows(work), [done], {}, work=work)
    check(f"planted: a Done ticket whose only open row is newer is not drift, it needs a ticket "
          f"(got {report['status_drift']}, {report['needs_own_ticket']})",
          report["status_drift"] == [] and [n["row"] for n in report["needs_own_ticket"]] == ["new"])
    report = reconcile.build_report(None, common.all_gaps_rows(work), [dict(done, doneAt=None)], {}, work=work)
    check(f"with no Done time the row is unchecked, and still shows as drift (got {report['status_drift']})",
          [d["atlas_key"] for d in report["status_drift"]] == ["TB-1"] and report["needs_own_ticket"] == [])

    uncommitted = gap("loose", "slice.c")
    write_rows(work, [dict(old, status="dropped", reason="fixed: TB-1 (2026-11-06)"), new, uncommitted])
    out = close_done.run(work, [done], "2026-11-06")
    check(f"planted: a row with no commit yet joined after the last commit, so it stays open (got {out['newer_than_done']})",
          "loose" in [n["row"] for n in out["newer_than_done"]] and out["closed"] == [])


def test_row_opened_on_slice_after_done():
    """The row id joined the list in January and the ticket reached Done in March. What counts is when
    the row opened on this slice: a row that opened here in April was not fixed by that ticket."""
    done = ticket("TB-1", "slice.c", "Done", doneAt="2026-03-15T00:00:00Z")
    open_row = gap("r", "slice.c")
    closed_row = dict(open_row, status="dropped", reason="fixed: TB-0 (2026-02-01)")
    newer = [("moved from another slice", [("2026-01-10", gap("r", "slice.other")), ("2026-04-10", open_row)]),
             ("changed from rejected to confirmed",
              [("2026-01-10", dict(open_row, status="dropped", reason="same as other")), ("2026-04-10", open_row)]),
             ("found again after a fix before Done",
              [("2026-01-10", open_row), ("2026-02-01", closed_row), ("2026-04-10", open_row)]),
             ("found again after a fix after Done",
              [("2026-01-10", open_row), ("2026-04-01", closed_row), ("2026-04-10", open_row)]),
             ("moved away and back after Done",
              [("2026-01-10", open_row), ("2026-04-01", gap("r", "slice.other")), ("2026-04-10", open_row)])]
    for name, history in newer:
        work = fresh_work()
        for day, row in history:
            write_rows(work, [row])
            commit_all(work, day + "T00:00:00Z")
        report = reconcile.build_report(None, common.all_gaps_rows(work), [done], {}, work=work)
        check(f"planted: {name}: reconcile says it needs its own ticket (got {report['needs_own_ticket']})",
              [n["row"] for n in report["needs_own_ticket"]] == ["r"] and report["status_drift"] == [])
        out = close_done.run(work, [done], "2026-11-06")
        check(f"planted: {name}: the row stays open (got {out['closed']}, {out['newer_than_done']})",
              out["closed"] == [] and [n["row"] for n in out["newer_than_done"]] == ["r"])

    older = [("open on this slice since January", [("2026-01-10", open_row), ("2026-04-10", open_row)]),
             ("moved here before Done", [("2026-01-10", gap("r", "slice.other")), ("2026-02-10", open_row)])]
    for name, history in older:
        work = fresh_work()
        for day, row in history:
            write_rows(work, [row])
            commit_all(work, day + "T00:00:00Z")
        out = close_done.run(work, [done], "2026-11-06")
        check(f"{name}: the ticket closes the row (got {out['closed']})", [c["row"] for c in out["closed"]] == ["r"])


def test_row_reached_a_branch_late():
    """A row on main in January, Done in March, and a person who branched earlier merges main in April. The
    row was open on main at Done, so the ticket could have fixed it. A row that joined main only after Done
    is still newer, however old its commit on a side branch."""
    done = ticket("TB-1", "slice.c", "Done", doneAt="2026-03-15T00:00:00Z")
    row = gap("r", "slice.c")

    def git(work, when, *args):
        env = dict(os.environ, GIT_AUTHOR_DATE=when, GIT_COMMITTER_DATE=when)
        return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *args], cwd=work, env=env,
                              capture_output=True, text=True)

    def main_and_person(default="main"):
        main = fresh_work()
        git(main, "2026-10-01T00:00:00Z", "branch", "-M", default)
        person = main + "-person"
        git(os.path.dirname(main), "2026-10-01T00:00:00Z", "clone", "-q", "file://" + main, person)
        git(person, "2026-10-01T00:00:00Z", "checkout", "-q", "-b", "person")
        return main, person

    def merge_main(person, when, default="main", rows=None):
        """The person's `git pull` with a merge. `rows` settles a clash in the list, as a person would."""
        git(person, when, "fetch", "-q", "origin")
        git(person, when, "merge", "-q", "--no-ff", "--no-commit", f"origin/{default}")
        if rows:
            write_rows(person, rows)
        commit_all(person, when)

    def on_main_in_january(default):
        main, person = main_and_person(default)
        write_rows(main, [row])
        commit_all(main, "2026-01-10T00:00:00Z")
        merge_main(person, "2026-04-10T00:00:00Z", default)
        return person

    def person_changed_the_list_too():
        main, person = main_and_person()
        write_rows(person, [gap("mine", "slice.other")])
        commit_all(person, "2026-02-10T00:00:00Z")
        write_rows(main, [row])
        commit_all(main, "2026-01-10T00:00:00Z")
        merge_main(person, "2026-04-10T00:00:00Z", rows=[row, gap("mine", "slice.other")])
        return person

    for name, make in [("the person never touched the list", lambda: on_main_in_january("main")),
                       ("a default branch with another name", lambda: on_main_in_january("trunk")),
                       ("the person changed the list in February", person_changed_the_list_too)]:
        person = make()
        report = reconcile.build_report(None, common.all_gaps_rows(person), [done], {}, work=person)
        check(f"planted: {name}: a row on main before Done needs no new ticket, and shows as drift "
              f"(got {report['needs_own_ticket']}, {report['status_drift']})",
              report["needs_own_ticket"] == [] and [d["atlas_key"] for d in report["status_drift"]] == ["TB-1"])
        out = close_done.run(person, [done], "2026-11-06")
        check(f"planted: {name}: the ticket closes the row (got {out['closed']}, {out['newer_than_done']})",
              [c["row"] for c in out["closed"]] == ["r"] and out["newer_than_done"] == [])

    def side_branch_merged_after_done():
        main, person = main_and_person()
        git(main, "2026-01-10T00:00:00Z", "checkout", "-q", "-b", "side")
        write_rows(main, [row])
        commit_all(main, "2026-01-10T00:00:00Z")
        git(main, "2026-04-10T00:00:00Z", "checkout", "-q", "main")
        git(main, "2026-04-10T00:00:00Z", "merge", "-q", "--no-ff", "--no-edit", "side")
        merge_main(person, "2026-05-10T00:00:00Z")
        return main, person

    def moved_here_on_main_after_done():
        main, person = main_and_person()
        write_rows(main, [gap("r", "slice.other")])
        commit_all(main, "2026-01-10T00:00:00Z")
        write_rows(main, [row])
        commit_all(main, "2026-04-10T00:00:00Z")
        merge_main(person, "2026-05-10T00:00:00Z")
        return main, person

    for name, make in [("a row that joined main from a side branch after Done", side_branch_merged_after_done),
                       ("a row moved to this slice on main after Done", moved_here_on_main_after_done)]:
        for where, work in zip(("main", "the person's branch"), make()):
            out = close_done.run(work, [done], "2026-11-06")
            check(f"{name}, read on {where}: it stays open and is newer (got {out['closed']}, {out['newer_than_done']})",
                  out["closed"] == [] and [n["row"] for n in out["newer_than_done"]] == ["r"])


def test_history_cannot_be_read():
    """When git cannot show the row's history, "I could not read it" is not "this row is newer". A row
    from January must not get a new ticket, so it is not closed and not called newer."""
    done = ticket("TB-1", "slice.c", "Done", doneAt="2026-03-15T00:00:00Z")
    row = gap("r", "slice.c")

    def january_work():
        work = fresh_work()
        write_rows(work, [row])
        return work

    def no_git():
        work = january_work()
        shutil.rmtree(os.path.join(work, ".git"))
        return work

    def ignored_folder():
        work = no_git()
        with open(os.path.join(work, ".gitignore"), "w", encoding="utf-8") as fh:
            fh.write("gaps/\n")
        commit_all(work, "2026-01-10T00:00:00Z")
        return work

    def one_commit_clone():
        work = january_work()
        commit_all(work, "2026-01-10T00:00:00Z")
        write_rows(work, [row, gap("other", "slice.other")])
        commit_all(work, "2026-04-10T00:00:00Z")
        clone = work + "-clone"
        subprocess.run(["git", "clone", "-q", "--depth", "1", "file://" + work, clone], check=True, capture_output=True)
        return clone

    def folder_moved():
        work = no_git()
        repo = os.path.dirname(work)
        commit_all(repo, "2026-01-10T00:00:00Z")
        moved = os.path.join(repo, "moved")
        os.rename(work, moved)
        commit_all(repo, "2026-04-10T00:00:00Z")
        return moved

    def not_committed():
        work = fresh_work()   # its last commit is from October
        write_rows(work, [row])
        return work

    def broken_commit():
        work = january_work()
        commit_all(work, "2026-01-10T00:00:00Z")
        with open(os.path.join(work, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
            fh.write("<<<<<<< a merge left in the file")
        commit_all(work, "2026-04-10T00:00:00Z")
        write_rows(work, [row])
        commit_all(work, "2026-04-11T00:00:00Z")
        return work

    done_in_november = dict(done, doneAt="2026-11-01T00:00:00Z")
    for name, make, ticket_done in [("no git repo", no_git, done), ("an ignored gaps folder", ignored_folder, done),
                                    ("a depth-1 clone", one_commit_clone, done),
                                    ("a work folder moved after Done", folder_moved, done),
                                    ("a commit whose list cannot be read", broken_commit, done),
                                    ("a row with no commit and no commit after Done", not_committed, done_in_november)]:
        work = make()
        out = close_done.run(work, [ticket_done], "2026-11-06")
        check(f"planted: {name}: the row is not closed and not called newer, and the report says why "
              f"(got {out['closed']}, {out['newer_than_done']}, {out['needs_row_history']})",
              out["closed"] == [] and out["newer_than_done"] == []
              and [n["row"] for n in out["needs_row_history"]] == ["r"] and out["needs_row_history"][0]["why"])
        report = reconcile.build_report(None, common.all_gaps_rows(work), [ticket_done], {}, work=work)
        check(f"planted: {name}: reconcile asks for no new ticket, and it still shows as drift "
              f"(got {report['needs_own_ticket']}, {report['status_drift']})",
              report["needs_own_ticket"] == [] and [d["atlas_key"] for d in report["status_drift"]] == ["TB-1"])

    clone = one_commit_clone()
    write_rows(clone, [row, gap("other", "slice.other"), gap("later", "slice.c")])
    out = close_done.run(clone, [done], "2026-11-06")
    check(f"in a depth-1 clone, a row its one commit does not hold is still newer, and the other row is still unread "
          f"(got {out['newer_than_done']}, {out['needs_row_history']})",
          [n["row"] for n in out["newer_than_done"]] == ["later"] and [n["row"] for n in out["needs_row_history"]] == ["r"])

    clone = one_commit_clone()
    subprocess.run(["git", "fetch", "-q", "--unshallow"], cwd=clone, check=True, capture_output=True)
    out = close_done.run(clone, [done], "2026-11-06")
    check(f"with the full history fetched, the same row closes (got {out['closed']})",
          [c["row"] for c in out["closed"]] == ["r"])


def test_new_app():
    """A new app: the Taskboard sample book, no code, no inventory. Stage 1 (scan-gaps) and stage 2
    (sync, by feature) turn the book into tickets with no person step: one per slice for the main
    level, none for an edge level still closed, the edge ticket once edge opens, and none twice."""
    tmp = tempfile.mkdtemp(prefix="lead-loop-new-app-")
    try:
        book, work = os.path.join(tmp, "prd"), os.path.join(tmp, "prd-work")
        shutil.copytree(SAMPLE_BOOK, book)
        feature_page = os.path.join(book, "part-1-work", "feature-tasks.md")
        with open(feature_page) as fh:
            text = fh.read()
        with open(feature_page, "w") as fh:
            fh.write(text.replace("depth: full", "depth: small"))
        settings_path = os.path.join(tmp, "product-book.json")
        shutil.copy(os.path.join(SKILLS, "dev-loop", "fixtures", "sync-atlas", "product-book.json"), settings_path)
        env = dict(os.environ, PRODUCT_BOOK_SETTINGS=settings_path)
        live = os.path.join(SKILLS, "dev-loop", "fixtures", "sync-atlas", "live-fields.json")
        os.makedirs(os.path.join(work, "gaps"))
        with open(os.path.join(work, "gaps", "titles.json"), "w") as fh:
            json.dump(TITLES, fh)

        def run(script, *args):
            p = subprocess.run([sys.executable, os.path.join(SKILLS, script), *args], cwd=tmp,
                               capture_output=True, text=True, env=env)
            return p.returncode, p.stdout, p.stderr

        def scan():
            found = run("scan-gaps/scripts/find.py", book, "--inventory", os.path.join(work, "inventory.json"))
            checked = run("scan-gaps/scripts/check.py", os.path.join(work, "gaps"))
            return found[0] == 0 and checked[0] == 0, found[1] + found[2] + checked[1]

        filed = []

        def sync():
            """Stage 2 for every feature; its calls are applied, as Atlas would list the tickets after."""
            made = []
            for feature in ("feat.tasks", "feat.labels"):
                existing = os.path.join(tmp, "existing.json")
                with open(existing, "w") as fh:
                    json.dump(filed, fh)
                code, out, err = run("dev-loop/scripts/sync_atlas.py", "plan-feature", "--work", work, "--book", book,
                                     "--feature", feature, "--project-id", "proj-1", "--existing", existing,
                                     "--live-fields", live)
                if code:
                    return None, err
                for call in json.loads(out):
                    made += [(call["tool"], i) for i in call["args"].get("issues", call["args"].get("updates", []))]
            for tool, i in made:
                fields = {f["field"]: f["value"] for f in i.get("customFields", [])}
                if tool == "create_issues":
                    filed.append({"key": f"TB-{len(filed) + 1}", "status": "Dev Todo", "title": i["title"],
                                  "description": i["description"], "project": "proj-1", "priority": i.get("priority"),
                                  "customFields": fields})
                else:
                    ticket = next(t for t in filed if t["key"] == i["issue"])
                    ticket.update({k: v for k, v in i.items() if k in ("title", "description", "priority")})
                    ticket["customFields"].update(fields)
            return made, ""

        def book_ids(made):
            return {dict((f["field"], f["value"]) for f in i["customFields"])["Book id"]
                    for tool, i in made if tool == "create_issues"}

        ok, out = scan()
        check("new app: scan-gaps writes and passes a gap list from the book alone, with no code", ok)
        with open(os.path.join(work, "gaps", "gaps.json")) as fh:
            gaps = json.load(fh)
        main_slices = {r["slice"] for r in gaps["rows"] if common.fix_group_common.levels.gap_level(r) == "main"}
        check("new app: the gap list has a made_at, so /next-step's gaps step sees the scan", bool(gaps.get("made_at")))

        made, err = sync()
        ids = book_ids(made or [])
        check(f"new app: the first sync makes one ticket per feature and one per slice of main rules "
              f"(got {sorted(ids)}; {err.strip()})",
              made is not None and ids == {"feat.tasks", "feat.labels"} | main_slices and len(main_slices) == 5)
        check("new app: no ticket for an edge rule while its feature is at depth small",
              not any(i.endswith("-edge") for i in ids))

        report = reconcile.build_report(None, common.all_gaps_rows(work), filed, {}, book=book, feature="feat.tasks")
        check(f"planted: an edge ticket held back while its feature is at depth small is not missing "
              f"(got {report['missing_in_atlas']}, {report['not_filed_yet']})",
              report["missing_in_atlas"] == []
              and report["not_filed_yet"] == [{"slice": "slice.project-archive-edge", "why": "later"}])

        made, _ = sync()
        check("new app: a second sync makes nothing twice", made == [])
        ok, _ = scan()
        made, _ = sync()
        check("new app: scanning again and syncing again still makes nothing twice", ok and made == [])

        code, _, err = run("write-prd/book/scripts/open_edge.py", book, "--feature", "feat.tasks")
        ok, _ = scan()
        made, _ = sync()
        check(f"new app: once edge opens, the next sync makes only the edge ticket (got {sorted(book_ids(made or []))})",
              code == 0 and ok and book_ids(made or []) == {"slice.project-archive-edge"})
        made, _ = sync()
        check("new app: after edge opens, a second sync still makes nothing twice", made == [])

        for feature in ("feat.tasks", "feat.labels"):
            report = reconcile.build_report(None, common.all_gaps_rows(work), filed, {}, book=book, feature=feature)
            check(f"planted: tickets filed by feature all match when reconcile reads {feature} the same way "
                  f"(got {report['missing_in_atlas']}, {report['ticket_no_gap_row']}, {report['not_filed_yet']})",
                  report["missing_in_atlas"] == [] and report["ticket_no_gap_row"] == []
                  and report["not_filed_yet"] == [])
        report = reconcile.build_report(None, common.all_gaps_rows(work), filed, {})
        check(f"planted: an edge ticket is never a ticket with no gap row, and nothing is missing "
              f"(got {report['ticket_no_gap_row']}, {report['missing_in_atlas']})",
              report["ticket_no_gap_row"] == [] and report["missing_in_atlas"] == [])
        main_key = next(t["key"] for t in filed if t["customFields"]["Book id"] == "slice.project-archive")
        commit_all(work, "2026-11-01T00:00:00Z")
        done = [dict(t, status="Done", doneAt="2026-11-02T00:00:00Z") for t in filed if t["key"] == main_key]
        close_done.run(work, done, "2026-11-03")
        rows = {r["id"]: r["status"] for r in common.all_gaps_rows(work)}
        check(f"planted: the main ticket reaching Done closes its main rows and leaves the edge row open (got {rows})",
              rows["missing-action:project.archive"] == "dropped"
              and rows["missing-action:project.archive.r.stop-reminders"] == "confirmed")
        tickets_now = [dict(t, status="Done") if t["key"] == main_key else t for t in filed]
        report = reconcile.build_report(None, common.all_gaps_rows(work), tickets_now, {}, book=book)
        check(f"planted: after the main row closes, both tickets of the slice still match their rows "
              f"(got {report['ticket_no_gap_row']}, {report['status_drift']}, {report['missing_in_atlas']})",
              report["ticket_no_gap_row"] == [] and report["status_drift"] == [] and report["missing_in_atlas"] == [])
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
