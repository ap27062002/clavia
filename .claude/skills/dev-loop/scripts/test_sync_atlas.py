#!/usr/bin/env python3
"""Fixture tests for `sync_atlas.py` and `slices_for.py`, with planted faults each must catch.

    python3 test_sync_atlas.py

Exit 0 only when every real behaviour holds AND every planted fault is caught by at least one
assertion (the test imports the module and calls it directly, in-process, so a planted fault
is a wrong constant or a wrong branch, not a subprocess exit code).
"""
import contextlib
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(HERE), "fixtures", "sync-atlas", "product-book.json")  # a Taskboard sample, never a real file
sys.path.insert(0, HERE)
import atlas_common as common  # noqa: E402
import slices_for  # noqa: E402
import sync_atlas  # noqa: E402
import taskboard_book as tb  # noqa: E402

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


def file_slices(name, result, existing, project_id, prefix, gaps_by_id, update=False, book=None, rewrite=()):
    """plan_feature_calls for the feature `feat.<name>`, with a plain title per slice: the one way
    slice tickets are filed (#230 removed the older `plan` command, which filed them by module)."""
    titles = {s["slice"]: f"Fix case {i + 1} of this work" for i, s in enumerate(result["slices"])}
    return sync_atlas.plan_feature_calls(f"feat.{name}", result, existing, project_id, prefix, gaps_by_id, titles,
                                         update=update, book=book, rewrite=rewrite)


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

    # ---- sync_atlas.py plan-feature: idempotent, correct fields, correct Dev Category ----------
    result = slices_for.to_result("widget", grouped)
    gaps_by_id = {r["id"]: r for r in common.gaps_rows(FIXTURE_WORK)}

    fresh = file_slices("widget", result, [], "proj-1", "test", gaps_by_id)
    creates = fresh["creates"]
    check("a fresh plan creates one feature ticket plus one per slice (1 + 3 = 4)",
          len(creates) == 4 and fresh["updates"] == [])
    check("every create carries an idempotencyKey", all("idempotencyKey" in c for c in creates))

    parent_book_id = "feat.widget"
    slice_book_id = common.book_id_of("slice", "slice.widget-delete")
    existing = [ticket("TB-1", parent_book_id), ticket("TB-2", slice_book_id)]
    second = file_slices("widget", result, existing, "proj-1", "test", gaps_by_id)
    creates2, updates2 = second["creates"], second["updates"]
    check("a slice already in Atlas (by its Book id field) is updated, never re-created",
          all(field(c, "ATLAS_BOOK_ID_FIELD") != slice_book_id for c in creates2)
          and any(u["issue"] == "TB-2" for u in updates2))
    check("re-running plan with the same tickets creates only the still-missing issues",
          len(creates2) == 2)  # widget-clone and widget-privacy, not widget-delete or the parent

    delete_update = next(u for u in updates2 if u["issue"] == "TB-2")
    check("widget-delete's severity is set to part-way by its option name, not its first or last gap's",
          field(delete_update, "ATLAS_SEVERITY_FIELD") == common.ATLAS_SEVERITY_OPTION["part-way"] == "Part-way")

    every_field = {common.atlas_setting(c) for c in ("ATLAS_BOOK_ID_FIELD", "ATLAS_SEVERITY_FIELD",
                   "ATLAS_AREA_FIELD", "ATLAS_DEV_CATEGORY_FIELD", "ATLAS_CATEGORY_FIELD")}
    clone_create = item_for(creates2, common.book_id_of("slice", "slice.widget-clone"))
    check("a slice needing no PM answer never gets Dev Category Product",
          field(clone_create, "ATLAS_DEV_CATEGORY_FIELD") != common.ATLAS_DEV_CATEGORY_OPTION["Product"])
    check("a new slice gets its feature's assignees and the watchers",
          clone_create.get("assignees") == ["dev.one@example.test", "dev.two@example.test"]
          and clone_create.get("watchers") == ["pm.one@example.test"])
    # the fixture's part-9-fixture has no Area option, so Area is the one field left out here
    check("a new slice sets every custom field the settings name, except an Area its part has none for",
          {f["field"] for f in clone_create["customFields"]} == every_field - {common.atlas_setting("ATLAS_AREA_FIELD")})
    check("a slice whose rows name code that exists is Type Bug",
          field(clone_create, "ATLAS_CATEGORY_FIELD") == "Bug")
    not_built = {k: dict(r, kind="missing-action") if r.get("slice") == "slice.widget-clone" else r
                 for k, r in gaps_by_id.items()}
    nb_plan = file_slices("widget", result, [], "proj-1", "test", not_built)
    check("a new slice whose gap rows all say it is not built gets Type Feature",
          field(item_for(nb_plan["creates"], common.book_id_of("slice", "slice.widget-clone")),
                "ATLAS_CATEGORY_FIELD") == "Feature")
    check("a slice whose every row says it is not built is Type Feature",
          common.category_for([{"kind": "missing-action"}, {"kind": "missing-screen-control"}]) == "Feature"
          and common.category_for([{"kind": "missing-action"}, {"kind": "rule-differs"}]) == "Bug")
    check("a slice with no feature gets no assignees, so a person hands it out",
          "assignees" not in item_for(creates2, common.book_id_of("slice", "slice.widget-privacy")))
    check("the new parent gets the watchers", any(c.get("watchers") == ["pm.one@example.test"]
          for c in fresh["creates"] if "parent" not in c))
    held = sync_atlas.people_fields(["dev.one@example.test"], ["pm.one@example.test"],
                                    {"assignees": ["someone.else@example.test"], "watchers": ["pm.one@example.test"]})
    check("an update never replaces a person's own assignee, and adds no watcher already there", held == {})
    filled = sync_atlas.people_fields(["dev.one@example.test"], ["pm.one@example.test"],
                                      {"assignees": [], "watchers": ["x@example.test"]})
    check("an update fills an empty assignee list and adds the missing watcher to the list it read",
          filled == {"assignees": ["dev.one@example.test"], "watchers": ["x@example.test", "pm.one@example.test"]})
    check("an update leaves people alone when the row was read without them",
          sync_atlas.people_fields(["dev.one@example.test"], ["pm.one@example.test"], {}) == {})
    privacy_create = item_for(creates2, common.book_id_of("slice", "slice.widget-privacy"))
    check("a slice that needs a PM answer gets Dev Category Product",
          field(privacy_create, "ATLAS_DEV_CATEGORY_FIELD") == common.ATLAS_DEV_CATEGORY_OPTION["Product"])
    check("a new slice under a parent made in the same run points at the parent made first",
          clone_create["parent"] == "TB-1" and fresh["creates"][1]["parent"] == "{{key:test:feat.widget}}")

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
    move_plan = file_slices("widget", slices_for.to_result("widget", move_grouped), [], "proj-1", "test",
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
    fixed_main = dict(move_main, status="dropped", reason="fixed: TB-1 (2026-11-01)")
    rejected_main = dict(move_main, status="dropped", reason="same as rule-differs:widget.x")
    check("planted: after a main row closes as fixed, the edge row keeps its edge ticket, so it never lands on the Done main ticket",
          {k: [r["id"] for r in v] for k, v in common.levels.ticket_slices([fixed_main, move_edge], ("confirmed",)).items()}
          == {"slice.widget-move-edge": [move_edge["id"]]})
    check("planted: an edge ticket still finds its open row after the main row closes",
          common.levels.slice_rows([fixed_main, move_edge], "slice.widget-move-edge", ("confirmed",)) == [move_edge]
          and common.levels.slice_rows([fixed_main, move_edge], "slice.widget-move", ("confirmed",)) == [])
    check("planted: a main row dropped as never real has no say, so the edge row keeps the plain id",
          set(common.levels.ticket_slices([rejected_main, move_edge], ("confirmed",))) == {"slice.widget-move"})
    check("planted: an edge ticket already filed still holds the edge row after the main row is dropped as never real",
          common.levels.slice_rows([rejected_main, move_edge], "slice.widget-move-edge") == [move_edge])
    on_file = {"slice.widget-move", "slice.widget-move-edge"}
    for main_row in (move_main, fixed_main, rejected_main):
        for name in ("edge row open", "edge row closed"):
            edge_row = move_edge if name == "edge row open" else dict(move_edge, status="dropped", reason="fixed: W-2 (d)")
            rows = [main_row, edge_row]
            held = [common.levels.slice_rows(rows, t, filed=on_file) for t in sorted(on_file)]
            check(f"planted: with both tickets on file, each row is on one ticket ({main_row['status']}, {name}, got {held})",
                  held == [[main_row], [edge_row]])
    with tempfile.TemporaryDirectory() as td:
        os.makedirs(os.path.join(td, "gaps"))
        with open(os.path.join(td, "gaps", "gaps.json"), "w") as fh:
            json.dump({"rows": [rejected_main, move_edge]}, fh)
        try:
            slices_for.slices_from_ids(td, sorted(on_file))
            said = "both tickets got the row"
        except SystemExit as stop:
            said = str(stop)
        check(f"planted: slices_for asked for both tickets never gives the row to both (got {said})",
              "slice.widget-move'" in said)
    with tempfile.TemporaryDirectory() as td:
        os.makedirs(os.path.join(td, "gaps"))
        with open(os.path.join(td, "gaps", "gaps.json"), "w") as fh:
            json.dump({"rows": [dict(fixed_main, feature="feat.widgets.scope.move"), move_edge]}, fh)
        check("planted: filing by feature gives the open edge row its edge ticket after the main row closes",
              set(common.slices_in_feature(td, "feat.widgets")) == {"slice.widget-move-edge"})
        check("planted: picking by module gives the open edge row its edge ticket after the main row closes",
              set(common.slices_in_module(td, "widget")) == {"slice.widget-move-edge"})
        check("planted: slices_for finds an edge ticket's open row after the main row closes",
              [r["id"] for r in slices_for.slices_from_ids(td, ["slice.widget-move-edge"])["slice.widget-move-edge"]]
              == [move_edge["id"]])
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
    parent_row["description"] = sync_atlas.with_notes("**2 slices, 3 confirmed gaps.**", "**Notes**\nKeep this note.")
    one_new = file_slices("widget", result, as_read, "proj-1", "test", gaps_by_id)
    check(f"planted: 2 unchanged slices and 1 new one give 1 create and 1 parent update "
          f"({len(one_new['creates'])} creates, {len(one_new['updates'])} updates)",
          [field(c, "ATLAS_BOOK_ID_FIELD") for c in one_new["creates"]] == [clone_book_id]
          and [u["issue"] for u in one_new["updates"]] == [parent_row["key"]])
    check("the parent update changes only its slice list (the description)",
          set(one_new["updates"][0]) == {"issue", "description"})
    check("the parent update keeps the Notes part as it was", one_new["updates"][0]["description"].endswith(
        "\n\n**Notes**\nKeep this note.") and "2 slices, 3 confirmed gaps" not in one_new["updates"][0]["description"])

    # ---- #197: a ticket's text never loses what a person wrote -------------------------------
    delete_book_id = common.book_id_of("slice", "slice.widget-delete")
    new_body = next(c for c in fresh["creates"] if field(c, "ATLAS_BOOK_ID_FIELD") == delete_book_id)["description"]
    book_text = next(sync_atlas.slice_description("widget", one, gaps_by_id) for one in result["slices"]
                     if one["slice"] == "slice.widget-delete")
    check("a new ticket ends with the Notes part, under the book's text and its version line",
          new_body == f"{book_text}\n\nBook text version: {sync_atlas.book_text_version(book_text)}\n\n{sync_atlas.NOTES_PART}"
          and "**Who starts**" in book_text)
    plan_for = lambda stored, **kw: file_slices(
        "widget", result, [dict(ticket("TB-7", delete_book_id), **stored)], "proj-1", "test", gaps_by_id, **kw)
    text_of = lambda plan: [u.get("description") for u in plan["updates"] if u["issue"] == "TB-7"]
    change_of = lambda plan: next((c for c in plan["text_changes"] if c["issue"] == "TB-7"), None)
    no_write = lambda plan: text_of(plan) in ([], [None]) and change_of(plan) is None
    old_text = "An old line of the book."

    person = "Ana: do not start before the customer call on Friday."
    noted = plan_for({"description": book_text + "\n" + person})
    check("planted: a person's note on a ticket with no version line is shown as lost",
          change_of(noted)["lost"] == [person] and change_of(noted)["sent"] is False)
    check("planted: and the ticket is not rewritten", text_of(noted) in ([], [None]))
    told = plan_for({"description": book_text + "\n" + person}, rewrite={"TB-7"})
    check("told to, by key, it is rewritten", text_of(told) == [new_body] and change_of(told)["sent"] is True)
    check("told to, by all, it is rewritten",
          text_of(plan_for({"description": book_text + "\n" + person}, rewrite={"all"})) == [new_body])
    check("told to rewrite another ticket, this one stays",
          text_of(plan_for({"description": book_text + "\n" + person}, rewrite={"TB-8"})) in ([], [None]))

    kept = plan_for({"description": sync_atlas.with_notes(old_text, "**Notes**\n" + person)})
    check("planted: the book changed and the ticket still holds its version: new text, the note stays, no one asked",
          text_of(kept) == [sync_atlas.with_notes(book_text, "**Notes**\n" + person)] and change_of(kept)["lost"] == [old_text])
    same = plan_for({"description": sync_atlas.with_notes(book_text, "**Notes**\n" + person)})
    check("a note in the Notes part alone is no change: no update, nothing to read", no_write(same))
    old_same = plan_for({"description": book_text})
    check("an old ticket whose text is the same is left alone, with no update only to add the Notes part", no_write(old_same))
    only_adds = plan_for({"description": book_text.split("\n")[0]})
    check("an old ticket whose update only adds lines is sent, with the Notes part",
          text_of(only_adds) == [new_body] and change_of(only_adds)["lost"] == [])

    # A person's note above the Notes part. Only the version line can tell it from the book's own text.
    above = lambda text: sync_atlas.with_notes(text).replace("\n\nBook text version", f"\n{person}\n\nBook text version")
    book_same = plan_for({"description": above(book_text)})
    check("planted: a note above the Notes part, book unchanged: nothing is written and the note stays", no_write(book_same))
    book_moved = plan_for({"description": above(old_text)})
    check("planted: a note above the Notes part, book changed: not sent, and the note is in the lost lines",
          text_of(book_moved) in ([], [None]) and change_of(book_moved)["sent"] is False and person in change_of(book_moved)["lost"])
    check("told to, that one is rewritten", text_of(plan_for({"description": above(old_text)}, rewrite={"TB-7"})) == [new_body])
    no_version = plan_for({"description": "An old line of the book.\n\n**Notes**\n" + person})
    check("planted: a Notes part with no version line cannot say whose lines they are: not sent",
          text_of(no_version) in ([], [None]) and change_of(no_version)["lost"] == [old_text])
    # A line that says only `Notes` above the version line is the book's text or a person's line, not the Notes part.
    with_notes_line = book_text + "\nNotes\nThe task card keeps its colour."
    check("planted: a `Notes` line in the book's own text, book unchanged: nothing is written",
          sync_atlas.text_change({"description": sync_atlas.with_notes(with_notes_line)}, with_notes_line) is None)
    mid_note = sync_atlas.text_change({"description": sync_atlas.with_notes(with_notes_line, "**Notes**\n" + person)}, book_text)
    check("planted: and when the book changes, only what is under the version line stays in the Notes part",
          mid_note["body"] == sync_atlas.with_notes(book_text, "**Notes**\n" + person) and mid_note["same_version"] is True)
    no_part = sync_atlas.with_notes(with_notes_line).rsplit("\n\n", 1)[0]
    check("a ticket whose Notes part was removed has none, whatever line above says Notes",
          sync_atlas.split_notes(no_part) == (no_part, ""))
    wrong_version = plan_for({"description": sync_atlas.with_notes(old_text).replace(sync_atlas.book_text_version(old_text), "0" * 12)})
    check("planted: a version line that is not the text's own is not trusted: not sent",
          text_of(wrong_version) in ([], [None]) and change_of(wrong_version)["sent"] is False)

    # The tracker gives text back in its own markup. A rerun with no change still writes nothing.
    no_markup = lambda body: "\n\n".join(line.replace("**", "").replace("`", "").removeprefix("- ")
                                         for line in body.splitlines() if line.strip()) + "\n"
    check("planted: a body given back with no markup is no change", no_write(plan_for({"description": no_markup(new_body)})))
    check("planted: the book's own text given back with no markup is no change, with no version line either",
          no_write(plan_for({"description": no_markup(book_text)})))
    check("and a note in such a body is kept out of the way, with no write",
          no_write(plan_for({"description": no_markup(new_body) + person})))
    stored, writes = no_markup(sync_atlas.with_notes(old_text)), 0
    for _ in range(4):
        sent = text_of(plan_for({"description": stored}))
        if sent and sent[0]:
            writes += 1
            stored = no_markup(sent[0])
    check(f"planted: a tracker that drops markup: a changed book gives 1 write in 4 reruns ({writes})", writes == 1)
    check("a blank line before a list and a final newline are the same version",
          sync_atlas.book_text_version("**Head**\n\n- x\n") == sync_atlas.book_text_version("**Head**\n- x"))
    check("two lines joined into one are the same version",
          sync_atlas.book_text_version("**Head** x") == sync_atlas.book_text_version("**Head**\nx"))
    check("a changed word is a new version",
          sync_atlas.book_text_version("**Head**\n- x") != sync_atlas.book_text_version("**Head**\n- y"))

    # Rich text: the same words, in the other form the tracker has.
    rich = lambda body: {"type": "doc", "content": [
        {"type": "paragraph", "content": [{"type": "text", "text": line.replace("**", "").replace("`", "").removeprefix("- ")}]}
        for line in body.splitlines() if line.strip()]}
    check("planted: a body given as rich text is read, not called a hash, and is no change",
          no_write(plan_for({"description": rich(new_body)})))
    # A rich-text Notes part can hold a link's address and an image, and its words alone do not.
    rich_notes = rich(sync_atlas.with_notes(old_text, "**Notes**\nthe spec"))
    rich_notes["content"][-1]["content"][0]["marks"] = [{"type": "link", "attrs": {"href": "https://taskboard.test/spec"}}]
    rich_notes["content"].append({"type": "imageNode", "attrs": {"src": "https://taskboard.test/board.png"}})
    moved_rich = plan_for({"description": rich_notes})
    check("planted: a changed book over rich text is not sent, so a link and an image in its Notes stay",
          text_of(moved_rich) in ([], [None]) and "list_issues" in change_of(moved_rich)["why"])
    check("not even when told to: a rewrite from its words would lose them",
          text_of(plan_for({"description": rich_notes}, rewrite={"all"})) in ([], [None]))
    check("and an unchanged book over the same rich text is no change", no_write(plan_for({"description": dict(
        rich_notes, content=rich(sync_atlas.with_notes(book_text))["content"] + rich_notes["content"][-2:])})))
    as_markdown = sync_atlas.with_notes(old_text, "**Notes**\n[the spec](https://taskboard.test/spec)\n![](https://taskboard.test/board.png)")
    check("read as markdown, the same ticket gets its update, and the link and the image stay",
          text_of(plan_for({"description": as_markdown})) == [sync_atlas.with_notes(
              book_text, "**Notes**\n[the spec](https://taskboard.test/spec)\n![](https://taskboard.test/board.png)")])
    unknown = plan_for({"description": {"something": "else"}}, rewrite={"all"})
    check("planted: a form no one can read is not rewritten, not even when told to, and does not say hash",
          text_of(unknown) in ([], [None]) and "hash" not in change_of(unknown)["why"] and "None" not in change_of(unknown)["why"])

    unread = plan_for({})
    check("planted: a ticket read with no description is not rewritten, and says why",
          text_of(unread) in ([], [None]) and "no description" in change_of(unread)["why"])
    told_unread = plan_for({}, rewrite={"all"})
    check("not even when told to: nobody has seen what it would lose", text_of(told_unread) in ([], [None]))
    hashed = {"length": 2400, "sha256": "0" * 64, "head": book_text[:200]}
    long_text = plan_for({"description": hashed})
    check("planted: a long text the tracker gave only as a hash is not rewritten, and names the way to read it",
          text_of(long_text) in ([], [None]) and "fullValues" in change_of(long_text)["why"]
          and "2400" in change_of(long_text)["why"])
    check("the whole read of that same long ticket, in the tracker's own markup, shows no change",
          no_write(plan_for({"description": new_body.replace("**\n- ", "**\n\n- ") + "\n"})))

    shown = io.StringIO()
    many = {"issue": "TB-7", "sent": True, "why": "", "lost": [person] + [f"line {n}" for n in range(7)],
            "added": ["x" * 300]}
    sync_atlas.say_text_changes([many, {"issue": "TB-8", "sent": False, "why": "read it whole", "lost": [], "added": [],
                                        "unread": True}], shown)
    check("the list is short: each ticket, its lost and added lines, cut to a few",
          f"  - {person}" in shown.getvalue() and "  - and 3 more" in shown.getvalue()
          and "  + " + "x" * 100 + "\n" in shown.getvalue())
    held_back = io.StringIO()
    long_note = "Ana: " + "y" * 300
    sync_atlas.say_text_changes([dict(many, sent=False, why="a person may have written", lost=[f"line {n}" for n in range(7)] + [long_note])], held_back)
    check("planted: a ticket held back shows every lost line whole, so a person's note is never cut off the list",
          f"  - {long_note}\n" in held_back.getvalue() and "more" not in held_back.getvalue().split("+")[0]
          and "--rewrite TB-7\n" in held_back.getvalue())
    check("a text not read never says it changes", "TB-8: text not read; NOT sent: read it whole\n" in shown.getvalue())

    # ---- #69: a list-tool row (status name, field by name) is read the same as before ----
    check("planted: a list-tool row with status 'Dev Todo' reads as dev-todo",
          common.ticket_status_key({"status": "Dev Todo"}) == "dev-todo"
          and common.ticket_status_key({"status": "awaiting customer"}) == "awaiting-pm")
    check("a status name not in atlas.statuses is unknown:<name>, not a crash",
          common.ticket_status_key({"status": "Backlog"}) == "unknown:Backlog")
    check("planted: a list-tool row's Book id field is read by its name",
          common.ticket_book_id(ticket("TB-3", "slice.widget-clone")) == "slice.widget-clone")

    check("area_option_for returns the Labels option for part-4-segments",
          common.area_option_for([{"part": "part-4-labels"}]) ==
          common.ATLAS_AREA_OPTION_BY_PART["part-4-labels"])
    check("area_option_for refuses to pick one area when a slice's gaps span two parts",
          common.area_option_for([{"part": "part-4-labels"}, {"part": "part-1-projects"}]) is None)

    # ---- sync_atlas.py plan-feature --live-fields: a name copied once from the board must still be live ----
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
    # end to end: plan-feature prints no call at all while a name is not live
    with tempfile.TemporaryDirectory() as d:
        pages = json.load(open(live_path))
        drop_option("Category", "Bug")(pages)
        bad_live = os.path.join(d, "live.json")
        json.dump(pages, open(bad_live, "w"))
        p = run_script([sys.executable, os.path.join(HERE, "sync_atlas.py"), "plan-feature", "--work", FIXTURE_WORK,
                            "--book", FIXTURE_BOOK, "--feature", "feat.widgets", "--project-id", "proj-1",
                            "--live-fields", bad_live], capture_output=True, text=True)
        check("live fields: plan-feature refuses and prints no call when 'Bug' is not live",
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

        # #213: the options cell has one reader, write-prd's md.split_options. A list split with ' | ',
        # whose chosen option holds a ';', is read as the book's check R18 reads it: two whole options.
        e = Args()
        for k, v in vars(a).items():
            setattr(e, k, v)
        e.options = ("refuse the delete and name each holder | delete it anyway; clear each holder's link")
        e.slug = "widget-delete-bar"
        e.answer_file = os.path.join(td, "answer-bar.md")
        with open(e.answer_file, "w") as fh:
            fh.write("delete it anyway; clear each holder's link")
        raised = False
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                sync_atlas.cmd_decision(e)
        except SystemExit:
            raised = True
        check("an option list split with ' | ', whose chosen option holds a ';', is read by md.split_options",
              not raised)
        # A ';' list whose first option holds ' | ': the cell reads both ways, and the answer is one whole option
        e.options, e.slug = "show the a | b filter; hide the filter", "widget-filter-semicolon"
        with open(e.answer_file, "w") as fh:
            fh.write("hide the filter")
        raised = False
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                sync_atlas.cmd_decision(e)
        except SystemExit:
            raised = True
        check("a ';' list whose option holds ' | ' takes the answer 'hide the filter'", not raised)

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
            book_id="slice.widget-clone", title="A copy needs a name no other item has",
            body=good_body, has_project=False, status="dev-todo",
            needs_pm=False,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a sub-issue call with no projectId is refused, never printed (the ~110-ticket miss)",
          raised)

    check("a title that carries a book id is refused; the Book id field holds it",
          _raises_shape_error(book_id="slice.widget-clone", title="[slice.widget-clone] widget clone",
                              body=good_body, has_project=True, status="dev-todo", needs_pm=False))

    raised = False
    try:
        sync_atlas.check_slice_shape(
            book_id="slice.widget-clone", title="A copy needs a name no other item has",
            body="**Gaps in this slice**\n- `widget.clone.r.name-unique`: something",
            has_project=True, status="dev-todo", needs_pm=False,
        )
    except sync_atlas.ShapeError:
        raised = True
    check("a body with nothing but a gap list is refused, never a ticket on its own", raised)

    check("a PM-needing slice not sent to Awaiting Customer is refused",
          _raises_shape_error(book_id="slice.widget-privacy", title="The history row hides the owner email",
                               body=good_body, has_project=True, status="dev-todo",
                               needs_pm=True))

    check("a clean call (project set, plain-words-first title, full body, right status) passes",
          not _raises_shape_error(book_id="slice.widget-clone", title="A copy needs a name no other item has",
                                   body=good_body, has_project=True, status="dev-todo",
                                   needs_pm=False))

    # ---- common.touches_screen / status_for_slice: the real signal plan_feature_calls uses ----------
    check("common.touches_screen is true for a missing-screen-control row (a screen gap)",
          common.touches_screen([{"book_id": "screen.gadget-editor.rename-button"}]) is True)
    check("common.touches_screen is false for a plain backend rule row",
          common.touches_screen([{"book_id": "widget.clone.r.name-unique"}]) is False)
    check("status_for_slice: a PM door waits on the PM",
          common.status_for_slice(True) == "awaiting-pm")
    check("status_for_slice: no PM door is build work, screen change or not",
          common.status_for_slice(False) == "dev-todo")

    # ---- plan-feature, end to end: gadget-rename (a real screen gap, no PM door) ---------------
    gadget_grouped = common.slices_in_module(FIXTURE_WORK, "gadget")
    gadget_result = slices_for.to_result("gadget", gadget_grouped)
    gadget_gaps_by_id = {r["id"]: r for r in common.gaps_rows(FIXTURE_WORK)}
    gadget_plan = file_slices("gadget", gadget_result, [], "proj-1", "test", gadget_gaps_by_id)
    rename_create = item_for(gadget_plan["creates"], "slice.gadget-rename")
    check("gadget-rename (a real screen gap, no PM door) is filed as Dev Todo: no designer step",
          rename_create["status"] == common.ATLAS_STATUS["dev-todo"] == "Dev Todo")
    check("every create carries a project, the exact ~110-ticket miss",
          all(c.get("project") == "proj-1" for c in gadget_plan["creates"]))
    check("gadget-rename's title is its plain sentence, with no book id (the Book id field holds it)",
          rename_create["title"].endswith("of this work") and "[" not in rename_create["title"])
    for section in sync_atlas.REQUIRED_BODY_SECTIONS:
        check(f"gadget-rename's body carries the '{section}' section",
              section in rename_create["description"])
    check("a screen change's 'How to check it' names the book's proofs.md rows, not a file in the work folder",
          "`prd/proofs.md`" in rename_create["description"] and "screen-rows.md" not in rename_create["description"])
    widget_delete_create = item_for(creates, "slice.widget-delete")
    check("a backend-only change's 'How to check it' names no screen rows",
          "proofs.md" not in widget_delete_create["description"])

    delete_create = item_for(gadget_plan["creates"], "slice.gadget-delete")
    check("gadget-delete (a plain backend gap, no screen, no PM door) is filed as Dev Todo",
          delete_create["status"] == common.ATLAS_STATUS["dev-todo"])

    # ---- plan-feature --update: a ticket already past Dev Todo never has its status moved back ------
    gadget_tickets = [
        ticket("TB-20", "feat.gadget"),
        ticket("TB-21", "slice.gadget-rename", status="In Dev"),
        ticket("TB-22", "slice.gadget-delete", status="Awaiting Customer"),
    ]
    with_update = file_slices("gadget", gadget_result, gadget_tickets, "proj-1", "test",
                                        gadget_gaps_by_id, update=True)["updates"]
    rename_update = next(u for u in with_update if u["issue"] == "TB-21")
    check("a slice already moved to In Dev keeps its status untouched, even with --update",
          "status" not in rename_update)
    check("that same update still sets a project the ticket does not have",
          rename_update.get("project") == "proj-1")
    delete_update = next(u for u in with_update if u["issue"] == "TB-22")
    check("a slice still in a status plan sets itself is moved to the right one under --update",
          delete_update.get("status") == "Dev Todo")
    old_status = [ticket("TB-20", "feat.gadget"),
                  ticket("TB-23", "slice.gadget-rename", status="Design Todo")]
    check("a ticket in the old Design Todo status reads as Dev Todo, so no step loses it",
          common.ticket_status_key(old_status[1]) == "dev-todo")
    old_update = [u for u in file_slices("gadget", gadget_result, old_status, "proj-1", "test",
                                                    gadget_gaps_by_id, update=True)["updates"] if u["issue"] == "TB-23"]
    check("a ticket in the old Design Todo status is never moved on the board by --update",
          all("status" not in u for u in old_update))
    no_update = file_slices("gadget", gadget_result, gadget_tickets, "proj-1", "test",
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
    check("#272: with --book, a door row whose rule a named person decided asks the PM nothing "
          "(jordan@example.com decided widget.delete.r.in-use-locks)", pmq_with_book == [])
    with_book = slices_for.to_result("widget", grouped, book=FIXTURE_BOOK)
    by_slice = {s["slice"]: s for s in with_book["slices"]}
    check("#272: with --book, that slice goes to Dev Todo, not to the PM",
          by_slice["slice.widget-delete"]["needs_pm"] is False
          and common.status_for_slice(by_slice["slice.widget-delete"]["needs_pm"]) == "dev-todo")
    check("#272: a door rule decided by 'agent' still waits on the PM",
          by_slice["slice.widget-privacy"]["needs_pm"] is True)
    check("#272: without the book a door row still needs the PM (nothing says who decided it)",
          common.slice_needs_pm(grouped["slice.widget-delete"]) is True)
    with tempfile.TemporaryDirectory() as td:
        shutil.copytree(FIXTURE_BOOK, os.path.join(td, "book"))
        page = os.path.join(td, "book", "part-9-fixture", "widget", "widget-delete.md")
        text = open(page, encoding="utf-8").read().replace(
            "decision: dec.fixture.widget-in-use-live\n", "decision: none\n")
        open(page, "w", encoding="utf-8").write(text)
        check("#272: a door rule with no decision still waits on the PM",
              common.slice_needs_pm(grouped["slice.widget-delete"], os.path.join(td, "book")) is True)

    pmq_privacy_book = sync_atlas.pm_question_for(privacy_slice, gaps_by_id, book=FIXTURE_BOOK)
    check("with --book, option A reads the live decision's chosen text, not the gap row's "
          "paraphrase (the fixture decision deliberately uses different wording)",
          "mask the owner's email" in pmq_privacy_book[0]["options"][0]["text"]
          and "the history row masks" not in pmq_privacy_book[0]["options"][0]["text"])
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

    # ---- plan-feature: the feature ticket, then its work tickets under it ----------------------
    tree_grouped = common.slices_in_feature(FIXTURE_WORK, "feat.widgets")
    check("a feature holds the slices whose rows name it, and no slice without a feature",
          set(tree_grouped) >= {"slice.widget-delete", "slice.widget-clone"}
          and not any(s.startswith("slice.widget-privacy") or s.startswith("slice.gadget") for s in tree_grouped))
    tree_result = slices_for.to_result("feat.widgets", tree_grouped)
    slice_ids = [s["slice"] for s in tree_result["slices"]]
    try:
        sync_atlas.plan_feature_calls("feat.widgets", tree_result, [], "proj-1", "t", gaps_by_id, {})
        no_title_refused = False
    except sync_atlas.ShapeError as e:
        no_title_refused = "no good title" in str(e)
    check("a slice with no title is refused, never filed under its id", no_title_refused)
    titles = {sid: f"A list in use cannot be changed by anyone, case {i}" for i, sid in enumerate(slice_ids)}
    tree = sync_atlas.plan_feature_calls("feat.widgets", tree_result, [], "proj-1", "t", gaps_by_id, titles)
    by_bid = {field(c, "ATLAS_BOOK_ID_FIELD"): c for c in tree["creates"]}
    top = by_bid.get("feat.widgets")
    check("the feature ticket is titled with its Feature option and has no parent",
          top and top["title"] == "Widgets" and "parent" not in top)
    check("no ticket is made for a scope row: the scope sits in the work ticket's title",
          "feat.widgets.scope.delete" not in by_bid and "feat.widgets.scope.clone" not in by_bid)
    sl = by_bid[common.book_id_of("slice", "slice.widget-clone")]
    check("a work ticket sits right under the feature ticket, titled Feature | Scope | What",
          sl["parent"] == sync_atlas.new_key("t:feat.widgets")
          and sl["title"] == "Widgets | Clone | " + titles["slice.widget-clone"])
    check("the title leaves out a scope that repeats the feature, and a screen nobody reaches",
          sync_atlas.ticket_title("Emails", "feat.emails.scope.emails", None, "X") == "Emails | X")
    check("the title names the screen and control when the book has one",
          sync_atlas.ticket_title("Emails", "feat.emails.scope.snippets", "Snippet row menu › Rename", "X")
          == "Emails | Snippets | Snippet row menu › Rename | X")
    check("a screen is named by its own name in the book, not its id in words",
          sync_atlas.screen_name("screen.campaigns-smart-sc-id.abort", {"screen.campaigns-smart-sc-id": "Smart campaign page",
                                 "screen.campaigns-smart-sc-id.abort": "Abort Campaign"}) == "Smart campaign page › Abort Campaign")
    sync_atlas._STARTS["many-starts"] = ({}, {"camp.create": ["screen.overview.email-to-send", "screen.overview.save",
                                         "screen.menu.new", "screen.sidebar.campaign-clone"]})
    check("the control the rule's own words name wins over the first one listed",
          sync_atlas.where_for([{"book_id": "camp.create.r.clone-copies-flow"}], "many-starts") == "Sidebar › Campaign clone")
    sync_atlas._STARTS["thing-words"] = ({}, {"mail.lifecycle": ["screen.mail-editor.mail-draft", "screen.list.a",
                                          "screen.list.b", "screen.list.c"]})
    check("a row with no rule part, or the thing's own name, never picks a control",
          sync_atlas.where_for([{"book_id": "mail.lifecycle"}, {"book_id": "mail.lifecycle.r.mail-blocks"}], "thing-words") is None)
    sync_atlas._STARTS["ripple-words"] = ({}, {"mail.send": ["screen.list.stream-pick", "screen.list.a",
                                           "screen.list.b", "screen.list.c"]})
    check("a ripple row's linked thing never picks a control: only a rule's own words do",
          sync_atlas.where_for([{"book_id": "mail.send~stream-item.l.mail"}], "ripple-words") is None)
    check("an action started from more than 3 places, with no control the rule names, gives no screen",
          sync_atlas.where_for([{"book_id": "camp.create.r.gate"}], "many-starts") is None)
    lab = {"screen.api": "Opportunities REST API", "screen.api.del": "POST /rest/v1/opportunities/delete.json",
           "screen.menu": "Landing page row menu", "screen.menu.prev": "Preview actions > Generate Preview URL",
           "screen.list": "Campaign results list", "screen.list.csv": "Download the activity matching these filters as CSV"}
    check("an API call as a control gives the screen alone",
          sync_atlas.screen_name("screen.api.del", lab) == "Opportunities REST API")
    check("a menu path keeps only its last step",
          sync_atlas.screen_name("screen.menu.prev", lab) == "Landing page row menu › Generate Preview URL")
    check("a control label that is a sentence gives the screen alone",
          sync_atlas.screen_name("screen.list.csv", lab) == "Campaign results list")
    check("a control label loses its note in brackets and keeps only its first choice",
          sync_atlas.screen_name("screen.a-b.c", {"screen.a-b.c": "Governance (and its Mode), Lock"}) == "A b › Governance")
    check("where_for picks the control most rows start from, by the book's started_from",
          sync_atlas.where_for([{"book_id": "screen.snippet-row-menu.rename"}], FIXTURE_BOOK).startswith("Snippet row menu"))
    check("a parent lists its work tickets by title, never by slice id",
          titles["slice.widget-clone"] in top["description"] and "slice." not in top["description"].split("Built from")[0])
    booked = sync_atlas.plan_feature_calls("feat.widgets", tree_result, [], "proj-1", "t", gaps_by_id, titles,
                                           book=FIXTURE_BOOK)
    body = next(c for c in booked["creates"] if field(c, "ATLAS_BOOK_ID_FIELD") == "slice.widget-delete")["description"]
    top_part = body.split("**PM question**")[0].split("**How to check it**")[0]
    check("what is wrong and what it should do name no rule id (the PM question keeps its own, pm-loop reads it)",
          "widget.delete.r." not in top_part)
    check("a work ticket's checks come from the book's worked example",
          "When an owner deletes list L:" in body and "the delete is refused and names board B" in body)
    sync_atlas._EXAMPLES["two-examples"] = {"r1": [{"given": [], "when": "A", "then": ["x", "y"]},
                                                   {"given": [], "when": "B", "then": ["z"]}]}
    check("checks are numbered 1, 2 by example, not by line",
          [l for l in sync_atlas.how_to_check([{"book_id": "r1"}], "two-examples") if l[0].isdigit()]
          == ["1. When A:", "2. When B:"])
    check("the rule ids sit under Book, last", "Rules: `widget.delete.r.in-use-locks`" in body.split("**Book**")[1])
    door = {"level": "main", "severity": "one-way-door"}
    plain = {"level": "main", "severity": "normal"}
    check("a feature ticket's priority counts its urgent work tickets: 10 urgent, 5 high, 1 medium, 0 low",
          [sync_atlas.feature_priority([door] * n + [plain] * 3) for n in (10, 5, 1, 0)]
          == ["urgent", "high", "medium", "low"])
    check("a new feature ticket is given that priority", top.get("priority") == sync_atlas.feature_priority(tree_result["slices"]))
    check("every ticket in the tree carries the Feature field", all(field(c, "ATLAS_FEATURE_FIELD") == "Widgets"
                                                                      for c in tree["creates"]))
    check("the plan makes 1 feature ticket and one work ticket per slice",
          len(tree["creates"]) == 1 + len(slice_ids))
    waves = sync_atlas.tree_batches(tree)
    first_bids = [field(i, "ATLAS_BOOK_ID_FIELD") for i in waves[0]["args"]["issues"]]
    second_bids = {field(i, "ATLAS_BOOK_ID_FIELD") for i in waves[1]["args"]["issues"]}
    check("the feature ticket goes out alone first, then its work tickets",
          first_bids == ["feat.widgets"] and second_bids == {common.book_id_of("slice", x) for x in slice_ids})
    reply = {"results": [{"ref": "t:feat.widgets", "key": "TB-50"}]}
    filled = sync_atlas.fill_keys(waves[1], [reply])
    check("fill swaps a parent placeholder for the key Atlas gave it",
          all(i["parent"] == "TB-50" for i in filled["args"]["issues"]))
    try:
        sync_atlas.fill_keys(waves[1], [])
        fill_refused = False
    except sync_atlas.ShapeError:
        fill_refused = True
    check("fill refuses while a parent has no key yet", fill_refused)
    as_read = [ticket(f"TB-{60 + n}", field(c, "ATLAS_BOOK_ID_FIELD"), title=c["title"], description=c["description"],
                      project="proj-1", priority=c.get("priority"), customFields={f["field"]: f["value"] for f in c["customFields"]})
               for n, c in enumerate(tree["creates"])]
    again = sync_atlas.plan_feature_calls("feat.widgets", tree_result, as_read, "proj-1", "t", gaps_by_id, titles)
    check("a second run with the tree already filed creates nothing", again["creates"] == [])
    hand = [dict(r, priority="low") if r["customFields"].get("Book id") == "feat.widgets" else r for r in as_read]
    rerun = sync_atlas.plan_feature_calls("feat.widgets", tree_result, hand, "proj-1", "t", gaps_by_id, titles)
    feature_key = next(r["key"] for r in hand if r["customFields"].get("Book id") == "feat.widgets")
    check("a rerun never resets a feature ticket's priority a person changed",
          not any(u["issue"] == feature_key and "priority" in u for u in rerun["updates"]))
    check("a title with brackets, an id, code or over 70 characters is refused",
          sync_atlas.title_problems("A list [in use] cannot change") and sync_atlas.title_problems("Fix slice.widget-clone now") and sync_atlas.title_problems("Fix `deleteList` now")
          and sync_atlas.title_problems("x " * 40))

    # ---- targets: a ticket lists the targets of the feature it touches ------------------------
    tbook = os.path.join(tempfile.mkdtemp(), "book")
    shutil.copytree(FIXTURE_BOOK, tbook)
    os.makedirs(os.path.join(tbook, "part-0-front"))
    with open(os.path.join(tbook, "part-0-front", "goals-duties-cost.md"), "w") as fh:
        fh.write("---\nid: book.goals-duties-cost\nkind: front\ntitle: Goals\nstatus: draft\n---\n\n## Targets\n\n"
                 "| id | target | number and unit | measured how | proof | source |\n|---|---|---|---|---|---|\n"
                 "| target.widget-list-read | The widget list asks for one page of widgets per read | at most 25 rows per read | "
                 "count the rows one read returns | n/a: no proof yet | n/a: no code yet |\n"
                 "| target.other-feature | A number of another feature | at most 3 calls per load | count calls | "
                 "n/a: no proof yet | n/a: no code yet |\n")
    with open(os.path.join(tbook, "part-9-fixture", "feature-widgets.md"), "w") as fh:
        fh.write("---\nid: feat.widgets\nkind: feature\ntitle: Widgets\ndepth: full\nstatus: draft\n---\n\n"
                 "## 5. Targets\n\n| target | why it matters here |\n|---|---|\n"
                 "| target.widget-list-read | the widget list is the first page people open |\n")
    common._BOOKS.clear()
    tgt = sync_atlas.plan_feature_calls("feat.widgets", tree_result, [], "proj-1", "t", gaps_by_id, titles, book=tbook)
    top_t = next(c for c in tgt["creates"] if field(c, "ATLAS_BOOK_ID_FIELD") == "feat.widgets")["description"]
    work_t = next(c for c in tgt["creates"] if field(c, "ATLAS_BOOK_ID_FIELD") == "slice.widget-delete")["description"]
    check("planted: the feature ticket lists the feature's target with its number",
          "**Targets**" in top_t and "`target.widget-list-read`: The widget list asks for one page of widgets per read: "
          "at most 25 rows per read" in top_t)
    check("planted: a work ticket lists its feature's target in plain words, and its id under Book",
          "- The widget list asks for one page of widgets per read: at most 25 rows per read" in work_t
          and "Targets: `target.widget-list-read`" in work_t.split("**Book**")[1])
    check("a target of another feature is in no ticket of this feature",
          all("target.other-feature" not in c["description"] for c in tgt["creates"]))
    check("a book with no Targets table gives a ticket no Targets part",
          "**Targets**" not in body and "**Targets**" not in top["description"])
    check("a module ticket lists the targets of its rows' feature",
          "`target.widget-list-read`" in sync_atlas.slice_description(
              "widget", next(s for s in tree_result["slices"] if s["slice"] == "slice.widget-delete"), gaps_by_id, book=tbook))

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
        "type": "Bug", "dev_category": "BE", "feature": "feat.widgets.scope.delete",
        "part": "part-2-tasks", "book_id": "widget.delete.r.in-use-locks",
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
    check("the body starts with why it matters, the book ids come last, then the version line and the Notes part",
          body.startswith(sync_atlas.WHY_HEAD) and body == sync_atlas.with_notes(sync_atlas.ticket_body(good))
          and sync_atlas.ticket_body(good).rstrip().endswith("`widget.delete.r.in-use-locks`"))
    as_read = {"key": "TB-9", "description": body}
    check("a ticket with an issue key becomes an update, still in the app's project",
          sync_atlas.ticket_call(dict(good, issue="TB-9"), row=as_read)["args"]["updates"][0]["project"] == "fake-project-1")
    check("an update whose text is the same sends no text", "description" not in sync_atlas.ticket_call(
        dict(good, issue="TB-9"), row=as_read)["args"]["updates"][0])
    check("planted: an update with no read of the ticket is refused, so its text is never replaced unseen",
          "--existing" in refused(dict(good, issue="TB-9")))
    hand_note = "Ana: the customer wants this before Friday."
    changes = []
    item_noted = sync_atlas.ticket_call(dict(good, issue="TB-9", why=good["why"] + " And more."), rewrite=(), changes=changes,
                                        row={"key": "TB-9", "description": body.replace("\n\nBook text version", f"\n{hand_note}\n\nBook text version")})
    check("planted: an update by hand over a person's line is not sent, and shows the line",
          "description" not in item_noted["args"]["updates"][0] and hand_note in changes[0]["lost"])
    item_told = sync_atlas.ticket_call(dict(good, issue="TB-9", why=good["why"] + " And more."), rewrite={"TB-9"},
                                       row={"key": "TB-9", "description": body.replace("\n\nBook text version", f"\n{hand_note}\n\nBook text version")})
    check("told to, it is sent", hand_note not in item_told["args"]["updates"][0]["description"])
    check("a ticket cannot pick its own project", "project" not in good and
          sync_atlas.ticket_call(dict(good, project="other"))["args"]["issues"][0]["project"] == "fake-project-1")

    # ---- every field the settings name is set on a new ticket, from both ways in -------------
    check("a hand ticket sets every custom field the settings name",
          {f["field"] for f in item["customFields"]} == every_field)
    check("a hand ticket gets its feature's assignees, by the scope row's feature page",
          item.get("assignees") == ["dev.one@example.test", "dev.two@example.test"])
    check("a hand ticket gets the watchers from atlas.watchers", item.get("watchers") == ["pm.one@example.test"])
    check("a build ticket starts in Dev Todo, by the status name", item.get("status") == "Dev Todo")
    check("a hand ticket links the book page that holds its book id",
          [l["url"] for l in item.get("links", [])]
          == ["https://example.test/taskboard/blob/main/book/part-9-fixture/widget/widget-delete.md"])
    check("nothing is left out of a full hand ticket", sync_atlas.ticket_left_out(good, call) == [])
    question = dict(good, kind="question", question="Who may delete a list?", options=["Owner", "Admin"])
    for k in ("dev_category",):
        question.pop(k)
    q_item = sync_atlas.ticket_call(question)["args"]["issues"][0]
    check("a question with no dev_category is Dev Category Product and waits for the PM",
          field(q_item, "ATLAS_DEV_CATEGORY_FIELD") == "Product" and q_item["status"] == "Awaiting Customer")
    bare = {k: v for k, v in good.items() if k not in ("feature", "part", "book_id")}
    left = sync_atlas.ticket_left_out(bare, sync_atlas.ticket_call(bare))
    check("a ticket with no feature, part or book id lists the 3 it leaves out",
          len(left) == 3 and any("assignees" in x for x in left))
    upd = sync_atlas.ticket_call({"issue": "TB-9", **{k: v for k, v in good.items() if k not in ("type", "dev_category", "severity")}},
                                 row={"key": "TB-9", "description": ""})
    upd_item = upd["args"]["updates"][0]
    check("an update sets no default: no Type, Dev Category, Severity, status or people it was not given",
          field(upd_item, "ATLAS_CATEGORY_FIELD") is None and field(upd_item, "ATLAS_DEV_CATEGORY_FIELD") is None
          and field(upd_item, "ATLAS_SEVERITY_FIELD") is None and "status" not in upd_item
          and "assignees" not in upd_item and "watchers" not in upd_item)

    planted = {
        "a new ticket with no type is refused": {k: v for k, v in good.items() if k != "type"},
        "a new build with no dev_category is refused": {k: v for k, v in good.items() if k != "dev_category"},
        "a type the settings do not name is refused": dict(good, type="Chore"),
        "a status the settings do not name is refused": dict(good, status="in-limbo"),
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
            fh.write("---\nid: widget.delete\nkind: action\nstatus: decided\n---\n\n"
                     "```rule\nid: widget.delete.r.gone\nstatus: removed\n```\n"
                     "```rule\nid: widget.delete.r.live\nstatus: decided\n```\n")
        check("a book id the book has removed is refused", "removed" in refused(dict(good, book=["widget.delete.r.gone"]), book=book))
        check("a book id the book does not hold is refused", "missing" in refused(dict(good, book=["widget.delete.r.never"]), book=book))
        check("a live book id passes", not refused(dict(good, book=["widget.delete.r.live"]), book=book))
    # planted: a screen control and a screen text are rows of a table, not blocks. check.py's K03 reads them as
    # defined, so a ticket naming them passes, and it links the page that holds each one.
    sample = tb.copy_book()
    row_ids = ["screen.task-board.mark-done", "label.delete.t.no-warning"]
    check(f"planted: a ticket naming table-row ids is not refused ({refused(dict(good, book=row_ids), book=sample)})",
          not refused(dict(good, book=row_ids), book=sample))
    linked = {l["url"] for l in sync_atlas.ticket_call(dict(good, book=row_ids), book=sample)["args"]["issues"][0].get("links", [])}
    check(f"a ticket links the pages that define its table-row ids ({sorted(linked)})",
          any(u.endswith("screens/index.md") for u in linked) and any(u.endswith("label/delete.md") for u in linked))
    with tempfile.TemporaryDirectory() as book:
        with open(os.path.join(book, "page.md"), "w", encoding="utf-8") as fh:
            fh.write("---\nid: widget.delete\nkind: action\nstatus: decided\n---\n\n"
                     "```rule\nid: widget.delete.r.gone\nstatus: removed\n```\n"
                     "```rule\nid: widget.delete.r.live\nstatus: decided\n```\n")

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
        as_rich = lambda row: dict(row, description={"type": "doc", "content": [
            {"type": "paragraph", "content": [{"type": "text", "text": line.replace("**", "").replace("`", "")}]}
            for line in row["description"].splitlines() if line.strip()]})
        check("planted: audit reads rich text as the words it holds: the same problems as the markdown",
              sync_atlas.audit_tickets([as_rich(r) for r in rows], book=book) == report)
        long_row = dict(rows[-1], key="TB-5", description={"length": 2400, "sha256": "0" * 64,
                                                           "head": rows[-1]["description"][:200]})
        check("audit reads the start of a long text the tracker gave as a hash, never a crash",
              "TB-5" not in {p["key"] for p in sync_atlas.audit_tickets([long_row], book=book)["problems"]})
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
        check("PLANTED: the first stop names every setting that still holds an id, and the read that finds each "
              "name, so one pass fixes them all (not one stop per setting)",
              all(k in msgs[0] for k in ("atlas.statuses.done", "atlas.fields.severity",
                                         "atlas.options.area_by_part.part-2-tasks"))
              and "fetch_statuses" in msgs[0] and "fetch_custom_fields" in msgs[0])
        check("the stop names the command that moves every id to its name", "sync_atlas.py names --reads" in msgs[0])

        # PLANTED: `names` takes the saved tracker reads and puts each name in the settings, as plan takes
        # --live-fields. First with the status read only: it moves what it can and names what is left.
        reads = {"statuses.json": {"statuses": [{"id": "e_0123456789abcdef01234567", "name": "Done"}]},
                 "fields.json": [{"fields": [
                     {"id": "e_1111222233334444aaaabbbb", "name": "Severity", "options": []},
                     {"id": "e_area", "name": "Area", "options": [
                         {"id": "e_aaaabbbbccccdddd00001111", "label": "Tasks"}]}]}]}
        for name, data in reads.items():
            with open(os.path.join(td, name), "w") as fh:
                json.dump(data, fh)
        before = open(path).read()

        def names(*files):
            return run_script([sys.executable, os.path.join(HERE, "sync_atlas.py"), "names", "--reads",
                                   *[os.path.join(td, f) for f in files]], capture_output=True, text=True,
                                  env=dict(os.environ, PRODUCT_BOOK_SETTINGS=path))
        r = names("statuses.json")
        moved = common.read_json(path)
        check(f"PLANTED: names with only the status read moves the status and names the 2 ids left (exit {r.returncode})",
              r.returncode == 1 and moved["atlas"]["statuses"]["done"] == "Done"
              and "atlas.fields.severity" in r.stderr and "atlas.options.area_by_part.part-2-tasks" in r.stderr
              and "fetch_custom_fields" in r.stderr)
        r = names("statuses.json", "fields.json")
        moved = common.read_json(path)
        check(f"PLANTED: names with both reads moves every id to its name (exit {r.returncode}: {r.stderr.strip()})",
              r.returncode == 0 and moved["atlas"]["fields"]["severity"] == "Severity"
              and moved["atlas"]["options"]["area_by_part"]["part-2-tasks"] == "Tasks")
        check("names changes only those values: the rest of the file is as it was",
              open(path).read() == before.replace('"e_0123456789abcdef01234567"', '"Done"')
              .replace('"e_1111222233334444aaaabbbb"', '"Severity"').replace('"e_aaaabbbbccccdddd00001111"', '"Tasks"'))
        os.environ["PRODUCT_BOOK_SETTINGS"] = path
        try:
            check("after names, the settings reader reads the field again", common.ATLAS_SEVERITY_FIELD == "Severity")
        finally:
            os.environ["PRODUCT_BOOK_SETTINGS"] = saved

    # ---- one slice, one module: no two module runs file the same slice ----------------------
    def modules_filing(extra_rows):
        """{module: the create items its plan makes for slice.widget-clone}, with these rows added to it."""
        with tempfile.TemporaryDirectory() as tmp:
            os.makedirs(os.path.join(tmp, "gaps"))
            data = common.read_json(os.path.join(FIXTURE_WORK, "gaps", "gaps.json"))
            clone_row = next(r for r in data["rows"] if r["slice"] == "slice.widget-clone")
            data["rows"] += [dict(clone_row, id=f"rule-differs:{b}", book_id=b) for b in extra_rows]
            with open(os.path.join(tmp, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
                json.dump(data, fh)
            by_id = {r["id"]: r for r in common.gaps_rows(tmp)}
            out = {}
            for mod in ("widget", "gadget", "screen"):
                res = slices_for.to_result(mod, common.slices_in_module(tmp, mod))
                made = file_slices(mod, res, [], "proj-1", "test", by_id)
                out[mod] = [i for i in made["creates"] if field(i, "ATLAS_BOOK_ID_FIELD") == "slice.widget-clone"]
            return out

    filed = modules_filing(["screen.widget-list.clone-button", "screen.widget-list.k.clone-shown"])
    check("planted: a slice with screen control rows is filed once, under its thing's module, never under 'screen' "
          f"(got {[m for m, items in filed.items() if items]})",
          [m for m, items in filed.items() if items] == ["widget"])
    filed = modules_filing(["gadget.delete.r.clone-link"])
    owners = [m for m, items in filed.items() if items]
    check(f"a slice over two modules is filed by one module's run only (got {owners})", len(owners) == 1)
    body = filed[owners[0]][0]["description"] if owners else ""
    check("that ticket's body lists the row from the other module too",
          "gadget.delete.r.clone-link" in body and "widget.clone.r.name-unique" in body)
    check("slice_module: the thing most rows name wins; a screen control row names no thing",
          common.slice_module([{"book_id": "screen.a.b"}, {"book_id": "screen.a.c"}, {"book_id": "task.add.r.x"}]) == "task")
    check("slice_module: a slice of screen control rows only keeps the first word, so it is still filed",
          common.slice_module([{"book_id": "screen.a.b"}]) == "screen")

    # planted: one rule places a slice, whatever rows a script reads. Filing reads confirmed rows; pick.py reads
    # confirmed and dropped ones. A slice of 1 confirmed widget row and 2 dropped gadget rows is widget's for both.
    with tempfile.TemporaryDirectory() as tmp:
        os.makedirs(os.path.join(tmp, "gaps"))
        data = common.read_json(os.path.join(FIXTURE_WORK, "gaps", "gaps.json"))
        clone_row = next(r for r in data["rows"] if r["slice"] == "slice.widget-clone")
        data["rows"] = [r for r in data["rows"] if r["slice"] != "slice.widget-clone"] + [clone_row] + [
            dict(clone_row, id=f"rule-differs:{b}", book_id=b, status="dropped")
            for b in ("gadget.delete.r.a", "gadget.delete.r.b")]
        with open(os.path.join(tmp, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
            json.dump(data, fh)
        held = ("confirmed", "dropped")
        on = {m: "slice.widget-clone" in common.slices_in_module(tmp, m, held) for m in ("widget", "gadget")}
        check(f"planted: a slice is in the module filing files it under, also for pick.py's statuses (got {on})",
              on == {"widget": True, "gadget": False}
              and "slice.widget-clone" in common.slices_in_module(tmp, "widget"))
        check("slices_for --slice names the module of the whole slice",
              slices_for.module_of_tickets(tmp, slices_for.slices_from_ids(tmp, ["slice.widget-clone"])) == "widget")

    # ---- the book holds a ticket back: a waiting one-way question, or too many rules (levels.py) ----
    base_row = next(r for r in common.gaps_rows(FIXTURE_WORK) if r["slice"] == "slice.widget-clone")

    def taskboard_slice(edits, book_id, kind="rule-differs"):
        """to_result over the Taskboard sample book (with these edits) for one slice of one gap row."""
        row = dict(base_row, id=f"{kind}:{book_id}", slice="slice.taskboard-one", book_id=book_id, kind=kind,
                   severity="normal", feature="feat.tasks.scope.reminders")
        book = tb.copy_book(edits)
        return slices_for.to_result("taskboard", {"slice.taskboard-one": [row]}, book=book), row, book

    mail_fails = "task.remind.r.mail-fails"
    for name, edits, book_id, waits in [
            ("an open main one-way question holds back the rule it blocks", [tb.ONE_WAY_QUESTION], mail_fails, True),
            ("a two-way question holds nothing back", [tb.TWO_WAY_QUESTION], mail_fails, False),
            ("an answered one-way question holds nothing back", [tb.ONE_WAY_QUESTION, tb.ANSWERED], mail_fails, False),
            ("an edge one-way question on a feature at depth small holds nothing back",
             [tb.LABEL_ONE_WAY_EDGE], "label.l.source", False)]:
        res, _row, _book = taskboard_slice(edits, book_id)
        got = res["slices"][0]
        check(f"{name}: the slice {'waits' if waits else 'does not wait'}",
              (got["waits_on"] == ["q.remind-retry"] and got["needs_pm"] is True) if waits
              else (got["waits_on"] == [] and got["needs_pm"] is False))

    res, row, book = taskboard_slice([tb.ONE_WAY_QUESTION], mail_fails)
    gaps = {row["id"]: row}
    slice_book_id = common.book_id_of("slice", "slice.taskboard-one")
    made = item_for(file_slices("taskboard", res, [], "proj-1", "test", gaps, book=book)["creates"], slice_book_id)
    check("a new ticket that waits on a question goes to Awaiting Customer",
          made["status"] == common.ATLAS_STATUS["awaiting-pm"])
    lines = made["description"].splitlines()
    check("its body has Waits on the PM before How to check it, with the question id and its ask",
          "**Waits on the PM**" in lines and lines.index("**Waits on the PM**") < lines.index("**How to check it**")
          and "- `q.remind-retry`: When the email service refuses a reminder, should the job try again?" in lines)
    in_dev_todo = [ticket("TB-7", slice_book_id, status="Dev Todo")]
    kept = file_slices("taskboard", res, in_dev_todo, "proj-1", "test", gaps, book=book)["updates"]
    moved = file_slices("taskboard", res, in_dev_todo, "proj-1", "test", gaps, update=True, book=book)["updates"]
    check("a rerun without update leaves a Dev Todo ticket where it is",
          all("status" not in u for u in kept))
    check("a rerun with update moves a Dev Todo ticket that now waits to Awaiting Customer",
          [u["status"] for u in moved if u["issue"] == "TB-7"] == [common.ATLAS_STATUS["awaiting-pm"]])

    dev_todo_res, dev_todo_row, dev_todo_book = taskboard_slice([tb.TWO_WAY_QUESTION], mail_fails)
    plain = sync_atlas.slice_description("taskboard", dev_todo_res["slices"][0], {dev_todo_row["id"]: dev_todo_row},
                                         book=dev_todo_book)
    check("a ticket that waits on nothing has no Waits on the PM section", "Waits on the PM" not in plain)

    # planted: a keep row and a history row have no page of their own. Both live on the thing's
    # 00-about.md. A path guessed from the id (`task/keep.md`, `task/history.md`) names a file that is not there.
    for book_id in ("task.keep.with-project", "task.history.events"):
        res_k, row_k, book_k = taskboard_slice([], book_id)
        body_k = sync_atlas.slice_description("taskboard", res_k["slices"][0], {row_k["id"]: row_k}, book=book_k)
        book_line = body_k.split("**Book**", 1)[1].splitlines()[1]
        check(f"planted: the Book line of a {book_id} ticket names the page that holds it ({book_line})",
              "`part-1-work/task/00-about.md`" in book_line and "keep.md" not in book_line
              and "history.md" not in book_line)
        made_k = item_for(file_slices("taskboard", res_k, [], "proj-1", "test", {row_k["id"]: row_k},
                                                book=book_k)["creates"], slice_book_id)
        linked_k = [l["url"] for l in made_k.get("links", [])]
        check(f"planted: a {book_id} ticket links its thing's about page ({linked_k})",
              linked_k == ["https://example.test/taskboard/blob/main/book/part-1-work/task/00-about.md"])
    no_book = sync_atlas.slice_description("taskboard", res_k["slices"][0], {row_k["id"]: row_k})
    check("with no book to read, the Book line names no page it did not read",
          no_book.split("**Book**", 1)[1].splitlines()[1].endswith("`unknown`"))

    big_rows = {"10 main rules": tb.more_main_rules(8), "11 main rules": tb.more_main_rules(9)}
    res10, _row, _book = taskboard_slice(big_rows["10 main rules"], "task.remind", kind="missing-action")
    check("a missing-action row on an action with 10 main rules is filed", res10["too_big"] == []
          and [(x["slice"], x["rules"]) for x in res10["slices"]] == [("slice.taskboard-one", 10)])
    res11, row11, book11 = taskboard_slice(big_rows["11 main rules"], "task.remind", kind="missing-action")
    check("a missing-action row on an action with 11 main rules is too big, and is not a slice",
          res11["slices"] == [] and res11["too_big"] == [{"slice": "slice.taskboard-one", "rules": 11}])
    made11 = file_slices("taskboard", res11, [], "proj-1", "test", {row11["id"]: row11}, book=book11)
    check("a too big slice is never filed: only the feature ticket is made",
          [field(c, "ATLAS_BOOK_ID_FIELD") for c in made11["creates"]] == ["feat.taskboard"])
    said = io.StringIO()
    with contextlib.redirect_stderr(said):
        sync_atlas.say_too_big(res11)
    check("the commands say why a slice has no ticket",
          said.getvalue() == "slice.taskboard-one: too big: reaches 11 book rules, at most 10. "
                             "/next-step's split step splits its action into one action per trigger (check R39).\n")

    with tempfile.TemporaryDirectory() as td:
        os.makedirs(os.path.join(td, "gaps"))
        with open(os.path.join(td, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
            json.dump({"rows": [row11]}, fh)
        run = lambda *args: run_script([sys.executable, os.path.join(HERE, args[0])] + list(args[1:]),
                                           capture_output=True, text=True)
        plan = run("sync_atlas.py", "plan-feature", "--work", td, "--book", book11, "--feature", "feat.tasks",
                   "--project-id", "proj-1",
                   "--live-fields", os.path.join(os.path.dirname(FIXTURE_WORK), "live-fields.json"))
        check("plan-feature tells the person why a too big slice has no ticket, and files no slice",
              plan.returncode == 0 and "slice.taskboard-one: too big: reaches 11 book rules, at most 10." in plan.stderr
              and "slice.taskboard-one" not in plan.stdout)

    # ---- plan-feature: a slice whose rows name no feature is refused or filed, never skipped ----
    # Planted fault: the old plan-feature visited one feature's slices and dropped this one in silence.
    fixture_rows = common.gaps_rows(FIXTURE_WORK)
    featured = next(r for r in fixture_rows if r["slice"] == "slice.widget-clone")
    no_feature = next(r for r in fixture_rows if r["slice"] == "slice.gadget-delete")
    check("the sample row with no feature is one scan-gaps check R3 lists", "feature" not in no_feature
          and common._scan_gaps_common().rows_with_no_feature([no_feature]) == [no_feature["id"]])

    def plan_feature(rows, *more):
        with tempfile.TemporaryDirectory() as td:
            os.makedirs(os.path.join(td, "gaps"))
            with open(os.path.join(td, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
                json.dump({"rows": rows}, fh)
            with open(os.path.join(td, "gaps", "titles.json"), "w", encoding="utf-8") as fh:
                json.dump({r["slice"]: f"A list in use cannot be changed by anyone, case {i}"
                           for i, r in enumerate(rows)}, fh)
            p = run_script([sys.executable, os.path.join(HERE, "sync_atlas.py"), "plan-feature", "--work", td,
                                "--book", FIXTURE_BOOK, "--feature", "feat.widgets", "--project-id", "proj-1",
                                "--live-fields", os.path.join(os.path.dirname(FIXTURE_WORK), "live-fields.json"),
                                *more], capture_output=True, text=True)
            return p.returncode, p.stdout, p.stderr

    def made_by_book_id(out):
        return {field(i, "ATLAS_BOOK_ID_FIELD"): i for call in json.loads(out)
                for i in call["args"].get("issues", [])}

    code, out, err = plan_feature([featured])
    plain_run = made_by_book_id(out) if code == 0 else {}
    check("with no row missing a feature, plan-feature plans the feature as before",
          set(plain_run) == {"feat.widgets", "slice.widget-clone"})
    code, out, err = plan_feature([featured, no_feature])
    check("a slice whose rows name no feature is refused, never skipped in silence: the refusal names its row "
          "and the flag", code != 0 and no_feature["id"] in err and "--no-feature-group" in err and not out)
    code, out, err = plan_feature([featured, no_feature], "--no-feature-group", "No feature yet")
    grouped_run = made_by_book_id(out) if code == 0 else {}
    group = grouped_run.get(common.NO_FEATURE)
    gadget = grouped_run.get("slice.gadget-delete")
    check("with --no-feature-group, the slice is filed under one group ticket by that name",
          group is not None and group["title"] == "No feature yet" and "parent" not in group
          and gadget is not None and gadget["parent"] == "{{key:feature:no-feature:no-feature}}"
          and gadget["title"].startswith("No feature yet | "))
    check("with --no-feature-group, the feature's own tickets are planned as before",
          {"feat.widgets", "slice.widget-clone"} <= set(grouped_run))

    # #197, the way a run meets it: the sample app's ticket holds a person's note, and the plan is one command.
    res, row, book = taskboard_slice([tb.TWO_WAY_QUESTION], mail_fails)
    with tempfile.TemporaryDirectory() as td:
        os.makedirs(os.path.join(td, "gaps"))
        with open(os.path.join(td, "gaps", "gaps.json"), "w", encoding="utf-8") as fh:
            json.dump({"rows": [row]}, fh)
        paths = {name: os.path.join(td, f"{name}.json") for name in ("existing",)}
        with open(os.path.join(td, "gaps", "titles.json"), "w", encoding="utf-8") as fh:
            json.dump({"slice.taskboard-one": "A reminder email that fails is sent again"}, fh)
        note = "Ana: the customer wants this before Friday."
        with open(paths["existing"], "w", encoding="utf-8") as fh:
            json.dump([ticket("TB-7", common.book_id_of("slice", "slice.taskboard-one"), description=f"The old text.\n{note}")], fh)
        cli = ["sync_atlas.py", "plan-feature", "--work", td, "--book", book, "--feature", "feat.tasks",
               "--project-id", "proj-1", "--existing", paths["existing"],
               "--live-fields", os.path.join(os.path.dirname(FIXTURE_WORK), "live-fields.json")]
        plan = run(*cli)
        sent = [u for call in json.loads(plan.stdout) for u in call["args"].get("updates", []) if u["issue"] == "TB-7"]
        check("planted: the plan command shows the person's note as lost, before any call",
              plan.returncode == 0 and f"  - {note}" in plan.stderr and "NOT sent" in plan.stderr and "--rewrite TB-7" in plan.stderr)
        check("planted: and it prints no call that rewrites that ticket", all("description" not in u for u in sent))
        plan = run(*cli, "--rewrite", "TB-7")
        sent = [u for call in json.loads(plan.stdout) for u in call["args"].get("updates", []) if u["issue"] == "TB-7"]
        check("told to, the plan command prints the rewrite, with the Notes part",
              len(sent) == 1 and sent[0]["description"].endswith(sync_atlas.NOTES_PART))
        with open(paths["existing"], "w", encoding="utf-8") as fh:
            json.dump([ticket("TB-7", common.book_id_of("slice", "slice.taskboard-one"), description=sent[0]["description"].replace(
                "\n\nBook text version", f"\n{note}\n\nBook text version"))], fh)
        plan = run(*cli)
        sent = [u for call in json.loads(plan.stdout) for u in call["args"].get("updates", []) if u["issue"] == "TB-7"]
        check("planted: the plan command leaves a note above the Notes part alone when the book is unchanged",
              plan.returncode == 0 and all("description" not in u for u in sent) and note not in plan.stderr)
        hand = os.path.join(td, "hand.json")
        with open(hand, "w", encoding="utf-8") as fh:
            json.dump({"kind": "build", "title": "Fix the sort on the board", "issue": "TB-7", "why": "A dev loses the order they set.",
                       "change": ["Keep the order when the board opens again."], "done_when": ["The order stays when the board opens again."]}, fh)
        by_hand = run("sync_atlas.py", "ticket", "--ticket", hand)
        check("planted: the ticket command refuses an update with no read of the ticket, and names --existing",
              by_hand.returncode != 0 and "--existing" in by_hand.stderr)
        by_hand = run("sync_atlas.py", "ticket", "--ticket", hand, "--existing", paths["existing"])
        check("planted: the ticket command does not send over a person's line, and shows it",
              by_hand.returncode == 0 and f"  - {note}" in by_hand.stderr
              and "description" not in json.loads(by_hand.stdout)["args"]["updates"][0])

    # ---- ask-pm: a dev asks the PM mid-build; unblock: a ticket leaves Dev Blocked ---------
    pm_book = os.path.join(os.path.dirname(os.path.dirname(HERE)), "pm-loop", "fixtures", "book")
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), "pm-loop", "scripts"))
    import pm_question  # noqa: E402  (the reader the PM side uses)
    body = sync_atlas.with_notes("**What is wrong today**\n- A task is archived and no watcher hears.")
    in_dev = ticket("TB-50", "slice.task-archive", status="In Dev", description=body)
    calls = sync_atlas.ask_pm_calls(in_dev, pm_book, "q.task-archive-tell-watchers")
    item = calls[0]["args"]["updates"][0]
    check("ask-pm moves the ticket to Awaiting Customer and keeps owner and Dev Category",
          calls[0]["tool"] == "update_issues" and item["status"] == "Awaiting Customer"
          and "assignees" not in item and "customFields" not in item)
    asked = pm_question.find_pm_questions(item["description"])
    check("ask-pm writes the question in the shape the PM side reads, with the book id first",
          len(asked) == 1 and asked[0]["about"] == "q.task-archive-tell-watchers"
          and [o["letter"] for o in asked[0]["options"]] == ["A", "B"])
    check("ask-pm keeps the ticket's own text and its Notes part",
          "no watcher hears" in item["description"] and item["description"].endswith(sync_atlas.NOTES_PART))
    check("ask-pm's ticket stays a build ticket, so the answer sends it back to the dev",
          pm_question.ticket_kind(item["description"]) == "build")
    check("ask-pm posts the comment after the status move",
          calls[1]["tool"] == "create_comments")

    def ask_refusal(row, qid):
        try:
            sync_atlas.ask_pm_calls(row, pm_book, qid)
        except sync_atlas.ShapeError as e:
            return str(e)
        return None
    check("ask-pm refuses a question the book does not hold yet",
          "not a question in the book" in (ask_refusal(in_dev, "q.task-archive-made-up") or ""))
    check("ask-pm refuses a question already answered in the book",
          "not open" in (ask_refusal(in_dev, "q.task-archive-open-comments") or ""))
    check("ask-pm refuses a ticket that is not In Dev",
          "from In Dev" in (ask_refusal(dict(in_dev, status="Dev Todo"), "q.task-archive-tell-watchers") or ""))
    check("ask-pm refuses to ask the same question twice",
          "already asks" in (ask_refusal(dict(in_dev, description=item["description"]),
                                         "q.task-archive-tell-watchers") or ""))

    blocked = ticket("TB-51", "slice.task-archive", status="Dev Blocked")
    calls = sync_atlas.unblock_calls(blocked, "test", "the test server is back")
    check("unblock moves Dev Blocked to In Dev and keeps the owner",
          calls[0]["args"]["updates"] == [{"issue": "TB-51", "status": "In Dev"}])
    check("unblock's comment names what changed and the stage that runs again",
          "the test server is back" in calls[1]["args"]["comments"][0]["body"]
          and "test stage runs again" in calls[1]["args"]["comments"][0]["body"])

    def unblock_refusal(row, stage, why):
        try:
            sync_atlas.unblock_calls(row, stage, why)
        except sync_atlas.ShapeError as e:
            return str(e)
        return None
    check("unblock refuses a ticket that is not Dev Blocked",
          "not Dev Blocked" in (unblock_refusal(in_dev, "test", "x") or ""))
    check("unblock refuses with no reason the block is gone",
          "--why" in (unblock_refusal(blocked, "test", " ") or ""))

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all checks passed")


if __name__ == "__main__":
    main()
