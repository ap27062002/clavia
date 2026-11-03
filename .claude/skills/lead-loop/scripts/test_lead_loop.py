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


def fresh_work():
    """A scratch copy of fixtures/work, so every test starts from the same 4-slice state
    (widget-delete, widget-clone, widget-archive, widget-export all `confirmed`) and no test
    can see another test's writes."""
    td = tempfile.mkdtemp(prefix="lead-loop-test-")
    work = os.path.join(td, "work")
    shutil.copytree(os.path.join(FIXTURES, "work"), work)
    return work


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

        report = reconcile.build_report(None, common.all_gaps_rows(work), filed, {})
        check(f"planted: an edge ticket is never a ticket with no gap row, and nothing is missing "
              f"(got {report['ticket_no_gap_row']}, {report['missing_in_atlas']})",
              report["ticket_no_gap_row"] == [] and report["missing_in_atlas"] == [])
        main_key = next(t["key"] for t in filed if t["customFields"]["Book id"] == "slice.project-archive")
        done = [dict(t, status="Done") for t in filed if t["key"] == main_key]
        close_done.run(work, done, "2026-11-03")
        rows = {r["id"]: r["status"] for r in common.all_gaps_rows(work)}
        check(f"planted: the main ticket reaching Done closes its main rows and leaves the edge row open (got {rows})",
              rows["missing-action:project.archive"] == "dropped"
              and rows["missing-action:project.archive.r.stop-reminders"] == "confirmed")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
