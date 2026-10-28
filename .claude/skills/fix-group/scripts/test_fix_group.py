#!/usr/bin/env python3
"""Fixture tests for fix-group's scripts, with planted faults each must catch.

    python3 test_fix_group.py

Exit 0 only when every real behaviour holds AND every planted fault is caught by at least one
assertion (the test imports the module and calls it directly, in-process, so a planted fault
is a wrong constant or a wrong branch, not a subprocess exit code).
"""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "product-book.json")  # a Taskboard sample, never a real file
sys.path.insert(0, HERE)
import common  # noqa: E402
import slices_for  # noqa: E402
import sync_atlas  # noqa: E402

FIXTURE_WORK = os.path.join(os.path.dirname(HERE), "fixtures", "work")
FIXTURE_BOOK = os.path.join(os.path.dirname(HERE), "fixtures", "book")

FAILS = []


def _raises_shape_error(**kwargs):
    try:
        sync_atlas.check_slice_shape(**kwargs)
    except sync_atlas.ShapeError:
        return True
    return False


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def main():
    # ---- slices_for.py: grouping, module isolation, dropped rows -----------------------
    grouped = common.slices_in_module(FIXTURE_WORK, "widget")
    check("widget module has exactly 3 slices (delete, clone, privacy)",
          set(grouped) == {"slice.widget-delete", "slice.widget-clone", "slice.widget-privacy"})
    check("a dropped gap row never appears in any slice's group",
          all(r["id"] != "rule-differs:widget.update.r.dropped-status"
              for rows in grouped.values() for r in rows))
    check("the gadget module's own slice never leaks into widget's group",
          "slice.gadget-delete" not in grouped)
    check("widget-delete keeps both its gaps (part-way and normal)",
          len(grouped["slice.widget-delete"]) == 2)

    # ---- severity and needs_pm: the worst gap decides the whole slice -------------------
    check("widget-delete's severity is part-way (its worst gap), not normal",
          common.slice_severity(grouped["slice.widget-delete"]) == "part-way")
    check("widget-delete needs a PM answer because one of its gaps is part-way",
          common.slice_needs_pm(grouped["slice.widget-delete"]) is True)
    check("widget-clone needs no PM answer: every one of its gaps is normal",
          common.slice_needs_pm(grouped["slice.widget-clone"]) is False)
    check("widget-privacy needs a PM answer: privacy is a door severity",
          common.slice_needs_pm(grouped["slice.widget-privacy"]) is True)

    # ---- slices_from_ids: a module hint must not silently drop a real slice -------------
    by_id = slices_for.slices_from_ids(FIXTURE_WORK, ["slice.widget-clone"])
    check("slices_from_ids finds the one slice asked for",
          list(by_id) == ["slice.widget-clone"])

    # ---- atlas title resolution: a title with no [slice.*] must be skipped, not guessed --
    with tempfile.TemporaryDirectory() as td:
        titles_path = os.path.join(td, "titles.json")
        with open(titles_path, "w") as fh:
            json.dump({
                "TB-1": "[slice.widget-clone] widget clone",
                "TB-2": "a title with no book id at all",
            }, fh)
        resolved = slices_for.slices_from_atlas_titles(FIXTURE_WORK, titles_path)
        check("a title with no [slice.*] resolves to nothing, never a guess",
              list(resolved) == ["slice.widget-clone"])

    # ---- sync_atlas.py plan: idempotent, correct fields, correct Dev Category ----------
    result = slices_for.to_result("widget", grouped)
    gaps_by_id = {r["id"]: r for r in common.gaps_rows(FIXTURE_WORK)}

    calls_fresh = sync_atlas.plan_calls("widget", result, {}, "proj-1", "test", gaps_by_id)
    creates = [c for c in calls_fresh if c["tool"] == "create_issue"]
    check("a fresh plan creates one parent issue plus one per slice (1 + 3 = 4)",
          len(creates) == 4)
    check("every create_issue call carries an idempotencyKey",
          all("idempotencyKey" in c["args"] for c in creates))

    parent_book_id = common.book_id_of("module", "widget")
    slice_book_id = common.book_id_of("slice", "slice.widget-delete")
    existing = {parent_book_id: "issue-parent", slice_book_id: "issue-delete"}
    calls_second = sync_atlas.plan_calls("widget", result, existing, "proj-1", "test", gaps_by_id)
    creates2 = [c for c in calls_second if c["tool"] == "create_issue"]
    updates2 = [c for c in calls_second if c["tool"] == "update_issue"]
    check("a slice already in Atlas (by book_id) is updated, never re-created",
          slice_book_id not in [c["args"].get("customFields", [{}])[0].get("textValue")
                                 for c in creates2] and
          any(c["args"]["issueId"] == "issue-delete" for c in updates2))
    check("re-running plan with the same existing map creates only the still-missing issues",
          len(creates2) == 2)  # widget-clone and widget-privacy, not widget-delete or the parent

    delete_call = next(c for c in calls_second if c["args"].get("issueId") == "issue-delete")
    sev_field = next(f for f in delete_call["args"]["customFieldValues"]
                      if f["customFieldId"] == common.ATLAS_SEVERITY_FIELD)
    check("widget-delete's severity field is set to part-way, not its first or last gap's",
          sev_field["optionIds"] == [common.ATLAS_SEVERITY_OPTION["part-way"]])

    clone_create = next(c for c in creates2
                         if any(f.get("textValue") == common.book_id_of("slice", "slice.widget-clone")
                                for f in c["args"]["customFields"] if "textValue" in f))
    dev_cat = next(f for f in clone_create["args"]["customFields"]
                   if f["fieldId"] == common.ATLAS_DEV_CATEGORY_FIELD)
    check("a slice needing no PM answer never gets Dev Category Product",
          dev_cat["optionIds"] != [common.ATLAS_DEV_CATEGORY_OPTION["Product"]])

    privacy_create = next(c for c in creates2
                           if any(f.get("textValue") == common.book_id_of("slice", "slice.widget-privacy")
                                  for f in c["args"]["customFields"] if "textValue" in f))
    dev_cat_p = next(f for f in privacy_create["args"]["customFields"]
                      if f["fieldId"] == common.ATLAS_DEV_CATEGORY_FIELD)
    check("a slice that needs a PM answer gets Dev Category Product",
          dev_cat_p["optionIds"] == [common.ATLAS_DEV_CATEGORY_OPTION["Product"]])

    # The fixture's book part ("part-9-fixture") is not one of the settings fixture's 4 parts, so
    # area_option_for must leave Area unset rather than invent a mapping -- this is the planted
    # fault: a version that falls back to a default area instead of `None` must fail here.
    area_field = next((f for f in delete_call["args"]["customFieldValues"]
                        if f["customFieldId"] == common.ATLAS_AREA_FIELD), None)
    check("an unmapped book part leaves Area unset, never a guessed default",
          area_field is None)

    check("area_option_for returns the Labels option for part-4-segments",
          common.area_option_for([{"part": "part-4-labels"}]) ==
          common.ATLAS_AREA_OPTION_BY_PART["part-4-labels"])
    check("area_option_for refuses to pick one area when a slice's gaps span two parts",
          common.area_option_for([{"part": "part-4-labels"}, {"part": "part-1-projects"}]) is None)

    # ---- sync_atlas.py decision: writes once, refuses to clobber ------------------------
    with tempfile.TemporaryDirectory() as td:
        book = os.path.join(td, "book")
        os.makedirs(os.path.join(book, "decisions"))
        answer_path = os.path.join(td, "answer.md")
        with open(answer_path, "w") as fh:
            fh.write("refuse the delete and name each holder")

        class Args:
            pass
        a = Args()
        a.book, a.slice, a.question, a.pm = book, "slice.widget-delete", "q.widget-delete-in-use", "pat@example.com"
        a.answer_file, a.title, a.question_text, a.reason, a.slug = answer_path, None, None, None, None
        a.date, a.force = "2026-10-19", False
        a.options = ("refuse the delete and name each holder; "
                     "delete it anyway and clear each holder's link")
        a.changes = "widget.delete.r.in-use, widget.c.in-use"

        import io
        import contextlib
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            sync_atlas.cmd_decision(a)
        out = json.loads(buf.getvalue())
        check("a decision file is written under <book>/decisions/",
              os.path.isfile(out["decision_file"]))
        with open(out["decision_file"]) as fh:
            text = fh.read()
        check("the decision file names the PM as decided_by, never an agent",
              "decided_by: pat@example.com" in text)
        check("the decision file is a one-way door (a PM answer, not a two-way default)",
              "door: one-way" in text)

        raised = False
        try:
            sync_atlas.cmd_decision(a)
        except SystemExit:
            raised = True
        check("writing the same decision twice without --force is refused, not silently overwritten",
              raised)

        # Planted fault: a decision block with no `options:`/`changes:` key fails the book's own
        # check K05, which blocks the whole book -- so the decision could never be filed. A
        # version of the template that drops either key must fail here.
        check("the decision block carries every option the decider saw (check K05 wants "
              "`options:`)",
              "options: [refuse the delete and name each holder; "
              "delete it anyway and clear each holder's link]" in text)
        check("the decision block carries the rows its choice changes (check K05 wants "
              "`changes:`)",
              "changes: [widget.delete.r.in-use, widget.c.in-use]" in text)
        check("`chosen:` is one whole option of `options:` (check R18)",
              "chosen: refuse the delete and name each holder" in text)

        # Planted fault: writing a decision with no options at all must be refused outright,
        # never written as a file the book's check rejects.
        b = Args()
        for k, v in vars(a).items():
            setattr(b, k, v)
        b.options, b.slug, b.force = "", "widget-delete-no-options", False
        raised = False
        try:
            sync_atlas.cmd_decision(b)
        except SystemExit:
            raised = True
        check("a decision with no --options is refused, not written as a K05-failing file",
              raised)

        # Planted fault: a chosen answer that is not one of the options is refused (check R18).
        c = Args()
        for k, v in vars(a).items():
            setattr(c, k, v)
        c.options, c.slug = "something else entirely", "widget-delete-mismatch"
        raised = False
        try:
            sync_atlas.cmd_decision(c)
        except SystemExit:
            raised = True
        check("a `chosen:` that is not one whole option of `options:` is refused (check R18)",
              raised)

        # Planted fault (#754): a decision page is checked against every key check.py's K05
        # treats as blocking, not only `options:`. Build the real decision text, then drop one
        # required key line out of it the way a changed template could -- missing_decision_keys
        # must still catch it.
        good_text = text
        dropped = "\n".join(ln for ln in good_text.splitlines() if not ln.startswith("door:"))
        check("a complete decision block is missing no required key",
              sync_atlas.missing_decision_keys(good_text) == [])
        check("a decision block with its 'door:' line dropped is caught before it is written",
              sync_atlas.missing_decision_keys(dropped) == ["door"])
        check("text with no decision block at all is every required key, missing",
              sync_atlas.missing_decision_keys("no block here") == sync_atlas.decision_required_keys())

    # ---- team-ready shape: check_slice_shape refuses each old miss ---------
    good_body = "\n".join(f"**{h}**\nsomething" for h in sync_atlas.REQUIRED_BODY_SECTIONS)

    raised = False
    try:
        sync_atlas.check_slice_shape(
            book_id="slice.widget-clone", title="widget clone [slice.widget-clone]",
            body=good_body, has_project=False, status="dev-todo",
            needs_pm=False, is_screen_change=False,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a sub-issue call with no projectId is refused, never printed (the ~110-ticket miss)",
          raised)

    raised = False
    try:
        sync_atlas.check_slice_shape(
            book_id="slice.widget-clone", title="[slice.widget-clone] widget clone",
            body=good_body, has_project=True, status="dev-todo",
            needs_pm=False, is_screen_change=False,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a title with the book id first is refused; plain words must come first",
          raised)

    raised = False
    try:
        sync_atlas.check_slice_shape(
            book_id="slice.widget-clone", title="widget clone [slice.widget-clone]",
            body="**Gaps in this slice**\n- `widget.clone.r.name-unique`: something",
            has_project=True, status="dev-todo", needs_pm=False, is_screen_change=False,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a body with nothing but a gap list is refused, never a ticket on its own", raised)

    raised = False
    try:
        sync_atlas.check_slice_shape(
            book_id="slice.widget-screen", title="widget screen [slice.widget-screen]",
            body=good_body, has_project=True, status="dev-todo",
            needs_pm=False, is_screen_change=True,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a screen-changing slice sent to Dev Todo instead of Design Todo is refused", raised)

    check("a PM-needing slice not sent to Awaiting Customer is refused",
          _raises_shape_error(book_id="slice.widget-privacy", title="widget privacy [slice.widget-privacy]",
                               body=good_body, has_project=True, status="dev-todo",
                               needs_pm=True, is_screen_change=False))

    check("a clean call (project set, plain-words-first title, full body, right status) passes",
          not _raises_shape_error(book_id="slice.widget-clone", title="widget clone [slice.widget-clone]",
                                   body=good_body, has_project=True, status="dev-todo",
                                   needs_pm=False, is_screen_change=False))

    # ---- common.touches_screen / status_for_slice: the real signal plan_calls uses ----------
    check("common.touches_screen is true for a missing-screen-control row (a screen gap)",
          common.touches_screen([{"book_id": "screen.gadget-editor.rename-button"}]) is True)
    check("common.touches_screen is false for a plain backend rule row",
          common.touches_screen([{"book_id": "widget.clone.r.name-unique"}]) is False)
    check("status_for_slice: a PM door always wins over a screen change",
          common.status_for_slice(True, True) == "awaiting-pm")
    check("status_for_slice: a screen change with no PM door goes to design-todo, never dev-todo",
          common.status_for_slice(False, True) == "design-todo")
    check("status_for_slice: neither door nor screen is plain dev-todo",
          common.status_for_slice(False, False) == "dev-todo")

    # ---- plan_calls, end to end: gadget-rename (a real screen gap, no PM door) ---------------
    gadget_grouped = common.slices_in_module(FIXTURE_WORK, "gadget")
    gadget_result = slices_for.to_result("gadget", gadget_grouped)
    gadget_gaps_by_id = {r["id"]: r for r in common.gaps_rows(FIXTURE_WORK)}
    gadget_calls = sync_atlas.plan_calls("gadget", gadget_result, {}, "proj-1", "test", gadget_gaps_by_id)
    rename_create = next(
        c for c in gadget_calls if c["tool"] == "create_issue"
        and any(f.get("textValue") == "slice.gadget-rename"
                for f in c["args"].get("customFields", []) if "textValue" in f))
    check("gadget-rename (a real screen gap, no PM door) is filed as Design Todo, never Dev Todo",
          rename_create["args"]["statusId"] == common.ATLAS_STATUS["design-todo"])
    check("every slice create_issue call carries a projectId, the exact ~110-ticket miss",
          all("projectId" in c["args"] for c in gadget_calls if c["tool"] == "create_issue"))
    check("gadget-rename's title has plain words first, the book id last",
          rename_create["args"]["title"] == "gadget rename [slice.gadget-rename]")
    for section in sync_atlas.REQUIRED_BODY_SECTIONS:
        check(f"gadget-rename's body carries the '{section}' section",
              section in rename_create["args"]["description"])
    check("a screen change's 'How to check it' names its screen-rows.md with address, input and exact text",
          "slices/slice.gadget-rename/screen-rows.md" in rename_create["args"]["description"]
          and "start address" in rename_create["args"]["description"])
    widget_delete_create = next(c for c in creates if any(
        f.get("textValue") == "slice.widget-delete" for f in c["args"].get("customFields", []) if "textValue" in f))
    check("a backend-only change's 'How to check it' names no screen rows",
          "screen-rows.md" not in widget_delete_create["args"]["description"])

    delete_create = next(
        c for c in gadget_calls if c["tool"] == "create_issue"
        and any(f.get("textValue") == "slice.gadget-delete"
                for f in c["args"].get("customFields", []) if "textValue" in f))
    check("gadget-delete (a plain backend gap, no screen, no PM door) is filed as Dev Todo",
          delete_create["args"]["statusId"] == common.ATLAS_STATUS["dev-todo"])

    # ---- plan --update: a ticket already past Dev Todo never has its status moved back ------
    existing_rich = {
        common.book_id_of("module", "gadget"): {"issueId": "issue-parent-g"},
        common.book_id_of("slice", "slice.gadget-rename"): {"issueId": "issue-rename", "status": "in-dev"},
        common.book_id_of("slice", "slice.gadget-delete"): {"issueId": "issue-delete-g", "status": "dev-todo"},
    }
    update_calls = sync_atlas.plan_calls("gadget", gadget_result, existing_rich, "proj-1", "test",
                                          gadget_gaps_by_id, update=True)
    rename_update = next(c for c in update_calls if c["args"].get("issueId") == "issue-rename")
    check("a slice already moved to In Dev keeps its status untouched, even with --update",
          "statusId" not in rename_update["args"])
    check("that same call still carries a projectId (project is always brought into shape)",
          rename_update["args"].get("projectId") == "proj-1")
    delete_update = next(c for c in update_calls if c["args"].get("issueId") == "issue-delete-g")
    check("a slice still sitting in Dev Todo gets its status re-asserted under --update",
          "statusId" in delete_update["args"])

    no_update_calls = sync_atlas.plan_calls("gadget", gadget_result, existing_rich, "proj-1", "test",
                                             gadget_gaps_by_id, update=False)
    rename_no_update = next(c for c in no_update_calls if c["args"].get("issueId") == "issue-rename")
    check("without --update, status is never touched on an existing ticket at all",
          "statusId" not in rename_no_update["args"])

    # ---- pm_question_for with --book: the live decision wins, provenance is labelled --------
    # (#841: a gap row's own paraphrase drifted from a decision made after it was written, and
    # was shown to a PM unlabeled; #845: a recommendation picked by an automated step under a
    # delegation was shown with the same wording as one a named person actually decided.)
    delete_slice = {"slice": "slice.widget-delete",
                    "gaps": [r["id"] for r in grouped["slice.widget-delete"]],
                    "needs_pm": True, "severity": "part-way"}
    privacy_slice = {"slice": "slice.widget-privacy",
                      "gaps": [r["id"] for r in grouped["slice.widget-privacy"]],
                      "needs_pm": True, "severity": "privacy"}

    pmq_no_book = sync_atlas.pm_question_for(delete_slice, gaps_by_id)
    check("with no --book, option A is exactly the gap row's own paraphrase, unlabeled",
          pmq_no_book[0]["options"][0]["text"] ==
          "Build it as the book decided: A widget that anything names cannot be deleted. "
          "(book's answer)")

    pmq_with_book = sync_atlas.pm_question_for(delete_slice, gaps_by_id, book=FIXTURE_BOOK)
    check("with --book, option A reads the live decision's chosen text, not the gap row's "
          "paraphrase (the fixture decision deliberately uses different wording)",
          "Block the delete and name every holder of the widget." in pmq_with_book[0]["options"][0]["text"]
          and "A widget that anything names cannot be deleted" not in pmq_with_book[0]["options"][0]["text"])
    check("option A names the person who decided it",
          "decided by jordan@example.com" in pmq_with_book[0]["options"][0]["text"])
    check("option A cites the book's own reference quote, so the PM can check it",
          "mk:pages/fixture/widget-in-use.md:12" in pmq_with_book[0]["options"][0]["text"])
    check("the question text itself also carries the live decision, not the stale paraphrase",
          "Block the delete and name every holder of the widget." in pmq_with_book[0]["question"])

    pmq_privacy_book = sync_atlas.pm_question_for(privacy_slice, gaps_by_id, book=FIXTURE_BOOK)
    check("a recommendation decided by 'agent' is labelled as not reviewed by a named person, "
          "never shown with the plain '(book's answer)' wording a person-made pick gets",
          "recommended by an automated step, not yet reviewed by a named person"
          in pmq_privacy_book[0]["options"][0]["text"])

    # ---- #920: two door rows in one slice get two questions, never one over both ----------
    # A staff name in an audit row and a contact's own values in an activity row share a
    # mechanism and need different answers. Before the fix this slice got one question, its
    # option A borrowed from the first decided row, and an option C "do some but not others".
    two_door_slice = {"slice": "slice.widget-mixed",
                      "gaps": ["rule-differs:widget.delete.r.in-use-locks",
                               "rule-differs:widget.delete.r.name-shown",
                               "privacy:widget.history.audit"],
                      "needs_pm": True, "severity": "privacy"}
    two_qs = sync_atlas.pm_question_for(two_door_slice, gaps_by_id)
    check("a slice with two door rows gets one question per door row, in gap order "
          "(the normal row gets none)",
          [q["book_id"] for q in two_qs] == ["widget.delete.r.in-use-locks", "widget.history.audit"])
    check("each question's 'keep today' option is its own row's code, not the first row's",
          two_qs[1]["options"][1]["text"] ==
          "Keep today's behaviour: the whole record, including the email, is copied into history")
    check("each question's 'book's answer' is its own row's, not a borrowed one",
          "masks the owner's email" in two_qs[1]["options"][0]["text"])
    check("no question offers 'do some of this slice's gaps but not others'",
          all(len(q["options"]) == 2 for q in two_qs))
    check("each question's text starts with its own book id, so a reader can tell them apart",
          two_qs[1]["question"].startswith("`widget.history.audit`:"))
    desc_two = sync_atlas.slice_description("widget", two_door_slice, gaps_by_id)
    check("the ticket body carries one PM question heading per question",
          desc_two.count("**PM question**") == 2)

    # ---- a missing Atlas key stops with a plain message, never a guessed id --------------
    with tempfile.TemporaryDirectory() as td:
        empty = os.path.join(td, "product-book.json")
        with open(empty, "w") as fh:
            json.dump({"app": {"name": "Taskboard"}}, fh)
        saved = os.environ["PRODUCT_BOOK_SETTINGS"]
        os.environ["PRODUCT_BOOK_SETTINGS"] = empty
        try:
            msgs = []
            for read in (lambda: common.ATLAS_TEAM_ID,
                         lambda: common.ATLAS_STATUS["dev-todo"],
                         lambda: common.ATLAS_SEVERITY_FIELD):
                try:
                    read()
                    msgs.append("")
                except SystemExit as stop:
                    msgs.append(str(stop))
        finally:
            os.environ["PRODUCT_BOOK_SETTINGS"] = saved
        check("a missing atlas.team_id stops and names the key and fetch_teams",
              "atlas.team_id" in msgs[0] and "fetch_teams" in msgs[0])
        check("a missing status id stops and names the key and fetch_statuses",
              "atlas.statuses" in msgs[1] and "fetch_statuses" in msgs[1])
        check("a missing field id stops and names the key and fetch_custom_fields",
              "atlas.fields.severity" in msgs[2] and "fetch_custom_fields" in msgs[2])

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
