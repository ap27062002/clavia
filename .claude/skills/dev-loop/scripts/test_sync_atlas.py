#!/usr/bin/env python3
"""Fixture tests for `sync_atlas.py` and `slices_for.py`, with planted faults each must catch.

    python3 test_sync_atlas.py

Exit 0 only when every real behaviour holds AND every planted fault is caught by at least one
assertion (the test imports the module and calls it directly, in-process, so a planted fault
is a wrong constant or a wrong branch, not a subprocess exit code).
"""
import json
import os
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "sync-atlas", "product-book.json")  # a Taskboard sample, never a real file
sys.path.insert(0, HERE)
import atlas_common as common  # noqa: E402
import slices_for  # noqa: E402
import sync_atlas  # noqa: E402

FIXTURE_WORK = os.path.join(os.path.dirname(HERE), "fixtures", "sync-atlas", "work")
FIXTURE_BOOK = os.path.join(os.path.dirname(HERE), "fixtures", "sync-atlas", "book")

FAILS = []


def _raises_shape_error(**kwargs):
    try:
        sync_atlas.check_slice_shape(**kwargs)
    except sync_atlas.ShapeError:
        return True
    return False


def field(item, constant):
    """One custom field's value on a planned create or update item."""
    name = common.atlas_setting(constant)
    return next((f["value"] for f in item.get("customFields", []) if f["field"] == name), None)


def item_for(items, book_id):
    return next(i for i in items if field(i, "ATLAS_BOOK_ID_FIELD") == book_id)


def ticket(key, book_id, status="Dev Todo", **rest):
    """A ticket as the list tool returns it: status by name, custom fields by field name."""
    return dict({"key": key, "status": status, "customFields": {"Book id": book_id}}, **rest)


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

    fresh = sync_atlas.plan_calls("widget", result, [], "proj-1", "test", gaps_by_id)
    creates = fresh["creates"]
    check("a fresh plan creates one parent issue plus one per slice (1 + 3 = 4)",
          len(creates) == 4 and fresh["updates"] == [])
    check("every create carries an idempotencyKey", all("idempotencyKey" in c for c in creates))

    parent_book_id = common.book_id_of("module", "widget")
    slice_book_id = common.book_id_of("slice", "slice.widget-delete")
    existing = [ticket("TB-1", parent_book_id), ticket("TB-2", slice_book_id)]
    second = sync_atlas.plan_calls("widget", result, existing, "proj-1", "test", gaps_by_id)
    creates2, updates2 = second["creates"], second["updates"]
    check("a slice already in Atlas (by its Book id field) is updated, never re-created",
          all(field(c, "ATLAS_BOOK_ID_FIELD") != slice_book_id for c in creates2)
          and any(u["issue"] == "TB-2" for u in updates2))
    check("re-running plan with the same tickets creates only the still-missing issues",
          len(creates2) == 2)  # widget-clone and widget-privacy, not widget-delete or the parent

    delete_update = next(u for u in updates2 if u["issue"] == "TB-2")
    check("widget-delete's severity is set to part-way by its option name, not its first or last gap's",
          field(delete_update, "ATLAS_SEVERITY_FIELD") == common.ATLAS_SEVERITY_OPTION["part-way"] == "Part-way")

    clone_create = item_for(creates2, common.book_id_of("slice", "slice.widget-clone"))
    check("a slice needing no PM answer never gets Dev Category Product",
          field(clone_create, "ATLAS_DEV_CATEGORY_FIELD") != common.ATLAS_DEV_CATEGORY_OPTION["Product"])
    privacy_create = item_for(creates2, common.book_id_of("slice", "slice.widget-privacy"))
    check("a slice that needs a PM answer gets Dev Category Product",
          field(privacy_create, "ATLAS_DEV_CATEGORY_FIELD") == common.ATLAS_DEV_CATEGORY_OPTION["Product"])
    check("a new slice under a parent made in the same run points at the parent made first",
          clone_create["parent"] == "TB-1" and fresh["creates"][1]["parent"] == sync_atlas.NEW_PARENT)

    # The fixture's book part ("part-9-fixture") is not one of the settings fixture's 4 parts, so
    # area_option_for must leave Area unset rather than invent a mapping -- this is the planted
    # fault: a version that falls back to a default area instead of `None` must fail here.
    check("an unmapped book part leaves Area unset, never a guessed default",
          field(item_for(creates, slice_book_id), "ATLAS_AREA_FIELD") is None)

    # ---- levels: a slice's main rows build while its edge rows wait (write-prd levels.py) ----
    clone_row = next(r for r in common.gaps_rows(FIXTURE_WORK) if r["slice"] == "slice.widget-clone")
    move_main = dict(clone_row, id="rule-differs:widget.move.r.keeps-name", slice="slice.widget-move",
                     book_id="widget.move.r.keeps-name", feature="feat.widgets.scope.move")
    move_edge = dict(clone_row, id="ripple-differs:widget.move~holder.l.widget", slice="slice.widget-move",
                     book_id="widget.move~holder.l.widget", kind="ripple-differs", severity="one-way-door",
                     feature="feat.widgets.scope.move")
    move_grouped = common.levels.ticket_slices([move_main, move_edge])
    check("a slice with a main row and an edge row becomes two tickets, the edge one '<slice>-edge'",
          {k: [r["id"] for r in v] for k, v in move_grouped.items()}
          == {"slice.widget-move": [move_main["id"]], "slice.widget-move-edge": [move_edge["id"]]})
    move_plan = sync_atlas.plan_calls("widget", slices_for.to_result("widget", move_grouped), [], "proj-1", "test",
                                      {r["id"]: r for r in (move_main, move_edge)})
    move_main_create = item_for(move_plan["creates"], "slice.widget-move")
    move_edge_create = item_for(move_plan["creates"], "slice.widget-move-edge")
    check("the main ticket goes to Dev Todo at high priority while the edge door waits for its answer",
          move_main_create["status"] == common.ATLAS_STATUS["dev-todo"] and move_main_create["priority"] == "high")
    check("the edge ticket waits for the PM, below every main ticket",
          move_edge_create["status"] == common.ATLAS_STATUS["awaiting-pm"] and move_edge_create["priority"] == "medium")
    check("a main door ticket comes before a main ticket with no door",
          common.ticket_priority("main", "law") == "urgent" and common.ticket_priority("edge", "normal") == "low")
    with tempfile.TemporaryDirectory() as td:
        os.makedirs(os.path.join(td, "part-1-widgets"))
        with open(os.path.join(td, "part-1-widgets", "feature-widgets.md"), "w") as fh:
            fh.write("---\nid: feat.widgets\nkind: feature\ntitle: Widgets\ndepth: small\nstatus: draft\n---\n")
        small = slices_for.to_result("widget", move_grouped, book=td)
        check("with the feature at depth small, the edge ticket waits in later and is not filed",
              [s["slice"] for s in small["slices"]] == ["slice.widget-move"] and small["later"] == ["slice.widget-move-edge"])
    check("a slice whose rows are all one level keeps its own id, so no old ticket is left behind",
          set(common.levels.ticket_slices([move_edge])) == {"slice.widget-move"})
    rule_edge = dict(move_main, id="rule-differs:widget.move.r.limit", book_id="widget.move.r.limit", level="edge")
    check("a plain rule row that scan-gaps gave its rule's level edge goes to the edge ticket",
          {k: [r["id"] for r in v] for k, v in common.levels.ticket_slices([move_main, rule_edge]).items()}
          == {"slice.widget-move": [move_main["id"]], "slice.widget-move-edge": [rule_edge["id"]]})
    check("a privacy row stays main even when its rule says edge",
          common.levels.gap_level(dict(rule_edge, severity="privacy")) == "main")

    # ---- #70: an unchanged ticket gets no update; a parent gets only its slice list -------
    clone_book_id = common.book_id_of("slice", "slice.widget-clone")
    as_read = [dict(ticket(c.get("key", f"TB-{n}"), field(c, "ATLAS_BOOK_ID_FIELD"), status=c.get("status", "In Dev")),
                    title=c["title"], description=c["description"], priority=c.get("priority"), project=c["project"],
                    customFields={f["field"]: f["value"] for f in c["customFields"]})
               for n, c in enumerate(fresh["creates"], 1) if field(c, "ATLAS_BOOK_ID_FIELD") != clone_book_id]
    parent_row = next(r for r in as_read if r["customFields"]["Book id"] == parent_book_id)
    parent_row["description"] = "**2 slices, 3 confirmed gaps.**"
    one_new = sync_atlas.plan_calls("widget", result, as_read, "proj-1", "test", gaps_by_id)
    check(f"planted: 2 unchanged slices and 1 new one give 1 create and 1 parent update "
          f"({len(one_new['creates'])} creates, {len(one_new['updates'])} updates)",
          [field(c, "ATLAS_BOOK_ID_FIELD") for c in one_new["creates"]] == [clone_book_id]
          and [u["issue"] for u in one_new["updates"]] == [parent_row["key"]])
    check("the parent update changes only its slice list (the description)",
          set(one_new["updates"][0]) == {"issue", "description"})

    # ---- #69: a list-tool row (status name, field by name) is read the same as before ----
    check("planted: a list-tool row with status 'Dev Todo' reads as dev-todo",
          common.ticket_status_key({"status": "Dev Todo"}) == "dev-todo"
          and common.ticket_status_key({"status": "awaiting customer"}) == "awaiting-pm")
    check("a status name not in atlas.statuses is unknown:<name>, not a crash",
          common.ticket_status_key({"status": "Backlog"}) == "unknown:Backlog")
    check("planted: a list-tool row's Book id field is read by its name",
          common.ticket_book_id(ticket("TB-3", "slice.widget-clone")) == "slice.widget-clone")

    # ---- batch_calls: a new parent first, then tens of creates and fifties of updates ----
    many = {"creates": [{"title": "parent"}] + [{"title": f"c{i}", "parent": sync_atlas.NEW_PARENT} for i in range(23)],
            "updates": [{"issue": f"TB-{i}"} for i in range(120)]}
    calls = sync_atlas.batch_calls(many)
    sizes = [(c["tool"], len(c["args"].get("issues") or c["args"].get("updates"))) for c in calls]
    check(f"planted: 1 new parent, 23 creates and 120 updates are 7 batch calls ({sizes})",
          sizes == [("create_issues", 1), ("create_issues", 10), ("create_issues", 10), ("create_issues", 3),
                    ("update_issues", 50), ("update_issues", 50), ("update_issues", 20)])

    check("area_option_for returns the Labels option for part-4-segments",
          common.area_option_for([{"part": "part-4-labels"}]) ==
          common.ATLAS_AREA_OPTION_BY_PART["part-4-labels"])
    check("area_option_for refuses to pick one area when a slice's gaps span two parts",
          common.area_option_for([{"part": "part-4-labels"}, {"part": "part-1-projects"}]) is None)

    # ---- sync_atlas.py plan --live-fields: a name copied once from the board must still be live ----
    # (#6: the "Bug" choice was dropped on the board; all 53 creates were refused by the tracker)
    live_path = os.path.join(os.path.dirname(HERE), "fixtures", "sync-atlas", "live-fields.json")

    def live(change=None):
        pages = json.load(open(live_path))
        if change:
            change(pages)
        return common.settings_not_live(pages)

    def drop_option(field_name, label):
        def change(pages):
            for page in pages:
                for f in page["fields"]:
                    if f["name"] == field_name:
                        f["options"] = [o for o in f["options"] if o["label"] != label]
        return change

    def archive_option(field_name, label):
        def change(pages):
            for page in pages:
                for f in page["fields"]:
                    for o in f["options"] if f["name"] == field_name else []:
                        o["archived"] = o["archived"] or o["label"] == label
        return change

    check("live fields: the Taskboard settings are all live", live() == [])
    gone = live(drop_option("Category", "Bug"))
    check("live fields: a dropped 'Bug' choice is refused, by name and key",
          len(gone) == 1 and "'Bug'" in gone[0] and "atlas.options.category.Bug" in gone[0])
    check("live fields: an archived choice is refused",
          any("'Product'" in x for x in live(archive_option("Dev Category", "Product"))))
    check("live fields: a field the team moved away from is refused",
          any("field 'Category'" in x for x in live(lambda pages: pages[1]["fields"].pop())))
    check("live fields: a read that stopped before its last page is refused",
          any("hasMore" in x for x in live(lambda pages: pages.pop())))
    check("live fields: a cut-short page is refused",
          any("truncated" in x for x in live(lambda pages: pages[0]["truncated"].update(options=True))))
    check("live fields: a file that is not the custom-fields reply is refused",
          common.settings_not_live({"issues": []}) != [])
    # end to end: plan prints no call at all while a name is not live
    with tempfile.TemporaryDirectory() as d:
        pages = json.load(open(live_path))
        drop_option("Category", "Bug")(pages)
        bad_live = os.path.join(d, "live.json")
        json.dump(pages, open(bad_live, "w"))
        slices_json = os.path.join(d, "slices.json")
        json.dump({"module": "widget", "slices": []}, open(slices_json, "w"))
        import subprocess
        p = subprocess.run([sys.executable, os.path.join(HERE, "sync_atlas.py"), "plan", "--work", FIXTURE_WORK,
                            "--slices-json", slices_json, "--project-id", "proj-1", "--live-fields", bad_live],
                           capture_output=True, text=True)
        check("live fields: plan refuses and prints no call when 'Bug' is not live",
              p.returncode != 0 and p.stdout == "" and "atlas.options.category.Bug" in p.stderr)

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
    gadget_plan = sync_atlas.plan_calls("gadget", gadget_result, [], "proj-1", "test", gadget_gaps_by_id)
    rename_create = item_for(gadget_plan["creates"], "slice.gadget-rename")
    check("gadget-rename (a real screen gap, no PM door) is filed as Design Todo, never Dev Todo",
          rename_create["status"] == common.ATLAS_STATUS["design-todo"] == "Design Todo")
    check("every create carries a project, the exact ~110-ticket miss",
          all(c.get("project") == "proj-1" for c in gadget_plan["creates"]))
    check("gadget-rename's title has plain words first, the book id last",
          rename_create["title"] == "gadget rename [slice.gadget-rename]")
    for section in sync_atlas.REQUIRED_BODY_SECTIONS:
        check(f"gadget-rename's body carries the '{section}' section",
              section in rename_create["description"])
    check("a screen change's 'How to check it' names its screen-rows.md with address, input and exact text",
          "slices/slice.gadget-rename/screen-rows.md" in rename_create["description"]
          and "start address" in rename_create["description"])
    widget_delete_create = item_for(creates, "slice.widget-delete")
    check("a backend-only change's 'How to check it' names no screen rows",
          "screen-rows.md" not in widget_delete_create["description"])

    delete_create = item_for(gadget_plan["creates"], "slice.gadget-delete")
    check("gadget-delete (a plain backend gap, no screen, no PM door) is filed as Dev Todo",
          delete_create["status"] == common.ATLAS_STATUS["dev-todo"])

    # ---- plan --update: a ticket already past Dev Todo never has its status moved back ------
    gadget_tickets = [
        ticket("TB-20", common.book_id_of("module", "gadget")),
        ticket("TB-21", "slice.gadget-rename", status="In Dev"),
        ticket("TB-22", "slice.gadget-delete", status="Design Todo"),
    ]
    with_update = sync_atlas.plan_calls("gadget", gadget_result, gadget_tickets, "proj-1", "test",
                                        gadget_gaps_by_id, update=True)["updates"]
    rename_update = next(u for u in with_update if u["issue"] == "TB-21")
    check("a slice already moved to In Dev keeps its status untouched, even with --update",
          "status" not in rename_update)
    check("that same update still sets a project the ticket does not have",
          rename_update.get("project") == "proj-1")
    delete_update = next(u for u in with_update if u["issue"] == "TB-22")
    check("a slice still in a status plan sets itself is moved to the right one under --update",
          delete_update.get("status") == "Dev Todo")
    no_update = sync_atlas.plan_calls("gadget", gadget_result, gadget_tickets, "proj-1", "test",
                                      gadget_gaps_by_id, update=False)["updates"]
    check("without --update, status is never touched on an existing ticket at all",
          all("status" not in u for u in no_update))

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
          'mk:pages/fixture/widget-in-use.md "' in pmq_with_book[0]["options"][0]["text"])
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

    # ---- ticket: one ticket by hand, plain on top --------------------------------------------
    good = {
        "kind": "build",
        "title": "Only the owner can delete a task list",
        "why": "Today anyone on the board can delete a task list that holds other people's tasks, and the tasks are lost.",
        "change": ["The owner and a board admin can delete a list.", "Anyone else is refused and nothing is deleted."],
        "done_when": ["Signed in as a member who is not the owner, Delete is refused and the list stays."],
        "now": "Not started.",
        "details": ["The delete runs in the Delete List automation."],
        "book": ["widget.delete.r.in-use-locks"],
    }

    def refused(t, book=None):
        try:
            sync_atlas.ticket_call(t, book=book)
        except sync_atlas.ShapeError as e:
            return str(e)
        return ""

    call = sync_atlas.ticket_call(good, book=FIXTURE_BOOK)
    item = call["args"]["issues"][0]
    check("a plain ticket becomes one create_issues call", call["tool"] == "create_issues" and not refused(good))
    check("the ticket's team and project come from product-book.json",
          item["team"] == "fake-team-1" and item["project"] == "fake-project-1")
    body = item["description"]
    check("the body starts with why it matters, and the book ids come last",
          body.startswith(sync_atlas.WHY_HEAD) and body.rstrip().endswith("`widget.delete.r.in-use-locks`"))
    check("a ticket with an issue key becomes an update, still in the app's project",
          sync_atlas.ticket_call(dict(good, issue="TB-9"))["args"]["updates"][0]["project"] == "fake-project-1")
    check("a ticket cannot pick its own project", "project" not in good and
          sync_atlas.ticket_call(dict(good, project="other"))["args"]["issues"][0]["project"] == "fake-project-1")

    planted = {
        "a book id in the why is refused": dict(good, why="widget.delete.r.in-use-locks is not built yet."),
        "code in backticks in a change is refused": dict(good, change=["Add a gate to `deleteList`."]),
        "a raw id in the title is refused": dict(good, title="Gate 6ae1ad46c683b83e43c3378f"),
        "a ticket with no done-when is refused": dict(good, done_when=[]),
        "a why over the word limit is refused": dict(good, why="word " * (sync_atlas.WHY_MAX_WORDS + 1)),
        "details over the word limit are refused": dict(good, details=["word " * (sync_atlas.DETAILS_MAX_WORDS + 1)]),
        "a title over the length limit is refused": dict(good, title="x" * (sync_atlas.TITLE_MAX_CHARS + 1)),
        "a question with one option is refused": dict(good, kind="question", question="Who may delete a list?", options=["Owner"]),
        "a book entry that is not a book id is refused": dict(good, book=["see the delete page"]),
        "a why sentence over 25 words is refused": dict(good, why="Today anyone on the board can delete a task list that holds other people's tasks and every one of those tasks is lost for good with no way back."),
    }
    for name, t in planted.items():
        check(name, bool(refused(t)))

    with tempfile.TemporaryDirectory() as book:
        with open(os.path.join(book, "page.md"), "w", encoding="utf-8") as fh:
            fh.write("```rule\nid: widget.delete.r.gone\nstatus: removed\n```\n"
                     "```rule\nid: widget.delete.r.live\nstatus: decided\n```\n")
        check("a book id the book has removed is refused", "removed" in refused(dict(good, book=["widget.delete.r.gone"]), book=book))
        check("a book id the book does not hold is refused", "missing" in refused(dict(good, book=["widget.delete.r.never"]), book=book))
        check("a live book id passes", not refused(dict(good, book=["widget.delete.r.live"]), book=book))

        rows = [
            {"key": "TB-1", "statusCategory": "started", "project": {"id": "fake-project-1"},
             "description": sync_atlas.ticket_body(dict(good, book=["widget.delete.r.gone"]))},
            {"key": "TB-2", "statusCategory": "started", "project": {"id": "release-1"},
             "description": "**Rules:** `widget.delete.r.live`"},
            {"key": "TB-3", "statusCategory": "completed", "project": {"id": "fake-project-1"},
             "parent": {"key": "TB-2"}, "description": sync_atlas.ticket_body(dict(good, book=["widget.delete.r.live"]))},
            {"key": "TB-4", "statusCategory": "started", "project": {"id": "fake-project-1"},
             "description": sync_atlas.ticket_body(dict(good, book=["widget.delete.r.live"]))},
        ]
        report = sync_atlas.audit_tickets(rows, book=book)
        by_key = {p["key"]: " | ".join(p["problems"]) for p in report["problems"]}
        check("audit lists a ticket pointing at a removed book id", "removed" in by_key.get("TB-1", ""))
        check("audit lists a ticket outside the app's project", "not in the app's project" in by_key.get("TB-2", ""))
        check("audit lists a ticket not in the ticket shape", "ticket shape" in by_key.get("TB-2", ""))
        check("audit lists an open parent whose children are all closed", "children are closed" in by_key.get("TB-2", ""))
        check("audit leaves a good ticket alone", "TB-4" not in by_key and "TB-3" not in by_key)
        check("audit prints only the project move as a call",
              report["calls"] == [{"tool": "update_issues", "args": {"updates": [{"issue": "TB-2", "project": "fake-project-1"}]}}])

    check("a short comment becomes one create_comments call",
          sync_atlas.comment_call("TB-4", "Delete now refuses a member.")["tool"] == "create_comments")
    try:
        sync_atlas.comment_call("TB-4", "word " * (sync_atlas.COMMENT_MAX_WORDS + 1))
        check("a long comment is refused", False)
    except sync_atlas.ShapeError:
        check("a long comment is refused", True)

    # ---- PLANTED: a settings file still in the old form (ids where names are now held) ----
    with tempfile.TemporaryDirectory() as td:
        old = common.read_json(os.environ["PRODUCT_BOOK_SETTINGS"])
        old["atlas"]["statuses"]["done"] = "e_0123456789abcdef01234567"
        old["atlas"]["fields"]["severity"] = "e_1111222233334444aaaabbbb"
        old["atlas"]["options"]["area_by_part"]["part-2-tasks"] = "e_aaaabbbbccccdddd00001111"
        path = os.path.join(td, "product-book.json")
        with open(path, "w") as fh:
            json.dump(old, fh)
        saved = os.environ["PRODUCT_BOOK_SETTINGS"]
        os.environ["PRODUCT_BOOK_SETTINGS"] = path
        try:
            msgs = []
            for read in (lambda: common.ticket_status_key({"status": "Done"}),
                         lambda: common.ATLAS_SEVERITY_FIELD,
                         lambda: common.area_option_for([{"part": "part-2-tasks"}]),
                         lambda: common.ATLAS_TEAM_ID):
                try:
                    msgs.append(repr(read()))
                except SystemExit as stop:
                    msgs.append("stop: " + str(stop))
        finally:
            os.environ["PRODUCT_BOOK_SETTINGS"] = saved
        check("PLANTED: an id-shaped status stops the status reader and names atlas.statuses.done",
              msgs[0].startswith("stop: ") and "'atlas.statuses.done'" in msgs[0] and "looks like an id" in msgs[0])
        check("PLANTED: an id-shaped field stops and names atlas.fields.severity",
              msgs[1].startswith("stop: ") and "'atlas.fields.severity'" in msgs[1])
        check("PLANTED: an id-shaped option stops and names atlas.options.area_by_part.part-2-tasks",
              msgs[2].startswith("stop: ") and "atlas.options.area_by_part.part-2-tasks" in msgs[2])
        check("a setting that is an id by design (atlas.team_id) is still read",
              msgs[3] == repr("fake-team-1"))

    # ---- one slice over two modules: both module runs build the same body ----------------
    with tempfile.TemporaryDirectory() as tmp:
        os.makedirs(os.path.join(tmp, "gaps"))
        data = common.read_json(os.path.join(FIXTURE_WORK, "gaps", "gaps.json"))
        clone_row = next(r for r in data["rows"] if r["slice"] == "slice.widget-clone")
        data["rows"].append(dict(clone_row, id="rule-differs:gadget.delete.r.clone-link",
                                 book_id="gadget.delete.r.clone-link"))
        with open(os.path.join(tmp, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
            json.dump(data, fh)
        by_id = {r["id"]: r for r in common.gaps_rows(tmp)}
        bodies = []
        for mod in ("widget", "gadget"):
            res = slices_for.to_result(mod, common.slices_in_module(tmp, mod))
            made = sync_atlas.plan_calls(mod, res, [], "proj-1", "test", by_id)
            bodies.append(item_for(made["creates"], "slice.widget-clone")["description"])
        check("a slice over two modules gets the same ticket body from either module's run",
              bodies[0] == bodies[1])
        check("that body lists the row from the other module too",
              "gadget.delete.r.clone-link" in bodies[0] and "widget.clone.r.name-unique" in bodies[0])

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
