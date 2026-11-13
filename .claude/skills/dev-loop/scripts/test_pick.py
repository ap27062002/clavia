#!/usr/bin/env python3
"""Planted faults for pick.py, against a fake sample (not a real app). Run: python3 test_pick.py"""
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "..", "fixtures", "taskboard.product-book.json")
sys.path.insert(0, HERE)
import pick  # noqa: E402
import taskboard_book as tb  # noqa: E402

AID = "a" * 24   # "Widget CRUD"
BID = "b" * 24   # "Gadget move"
CID = "c" * 24   # "Widget move" -- named only by a gap row's `source` line, never by an action
DID = "d" * 24   # "Sprocket CRUD" -- exists on disk/in the inventory, but only ever named by a
                 # missing-action row's source line (review fix 1): the automation itself is not
                 # missing, only one action inside it is, so this row must still join its group.
EID = "e" * 24   # an automation id named only in a callable's source text, found nowhere (review
                 # fix 2): no file, no inventory entry -- a genuinely missing automation.


class FakeBookText:
    """Stands in for hand-to-nebula's real BookText (which parses a whole book folder) -- pick.py
    only ever calls `.has`, `.quote`, `.status.get` and reads `.B["old_ids"|"pages"|"actions"|"rules"|"questions"]`
    the same shape write-prd's `parse()` returns, so this fake carries that too. `known` is kept
    separate from `texts` so a test can model an id the book truly has no page for (has() False)
    apart from one that is defined but genuinely blank."""

    def __init__(self, texts, statuses, known=None, book=None):
        self._texts = texts
        self.status = statuses
        self._known = known if known is not None else set(texts)
        self.B = {"old_ids": {}, "pages": {}, "actions": {}, "rules": {}, "questions": {}, **(book or {})}

    def has(self, i):
        return i in self._known

    def quote(self, i):
        return self._texts.get(i, "")


ACTIONS_BY_ID = {
    "widget.save": {"id": "widget.save", "automation": AID, "automation_name": "Widget CRUD", "version": 3,
                     "job": "save_widget"},
    "widget.delete": {"id": "widget.delete", "automation": AID, "automation_name": "Widget CRUD", "version": 3,
                       "job": None},
    "gadget.move": {"id": "gadget.move", "automation": BID, "automation_name": "Gadget move", "version": 1,
                     "job": "move"},
}
AUTOMATIONS_BY_ID = {
    AID: {"id": AID, "name": "Widget CRUD", "version": 3},
    BID: {"id": BID, "name": "Gadget move", "version": 1},
    CID: {"id": CID, "name": "Widget move", "version": 2},
    DID: {"id": DID, "name": "Sprocket CRUD", "version": 9},
}
BOOK_TEXT = FakeBookText(
    texts={
        "widget.save.r.keep-name": "**The system shall** keep the widget's name on save.",
        "widget.delete.r.confirm": "**The system shall** ask for a confirm before delete.",
        "widget.r.who-may": "**The system shall** let only a writer move a widget.",
        # "widget.save.r.silent" is left out on purpose: a rule the book never defines (planted fault).
    },
    statuses={"widget.save.r.keep-name": "today", "widget.delete.r.confirm": "today", "widget.r.who-may": "decided"},
    known={"widget.save.r.keep-name", "widget.delete.r.confirm", "widget.r.who-may", "widget.l.ghost-link",
           "widget.delete", "widget"},
    book={
        # "widget.save.r.former-name" was renamed; the page that used to carry it now lists it
        # in old_ids and defines the rule under its new id, with real text.
        "old_ids": {
            "widget.save.r.former-name": ["widget/save.md"],
            # fix 8 (blocking): an old RULE id now folded into its ACTION with no rule of its
            # own -- the page it is listed on carries only the action's blank "id", never a
            # standalone rule, so this must never fall back to the action's TITLE.
            "widget.delete.r.not-empty": ["widget/delete.md"],
            # same shape, one level up: an old rule id folded into a whole THING page.
            "widget.r.old-field-note": ["widget/00-about.md"],
        },
        "pages": {
            "widget/save.md": {"id": "widget.save.r.keep-name", "title": "Save a widget"},
            "widget/delete.md": {"id": "widget.delete", "title": "Delete a widget"},
            "widget/00-about.md": {"id": "widget", "title": "Widget"},
        },
        "actions": {"widget.delete": {"rel": "widget/delete.md", "status": "draft"}},
    },
)


def gaps_dir_with(rows):
    d = tempfile.mkdtemp()
    os.makedirs(os.path.join(d, "gaps"))
    with open(os.path.join(d, "gaps", "gaps.json"), "w") as f:
        json.dump({"rows": rows}, f)
    return d


def gap(slice_, book_id, source="fe:fake.ts \"x\"", severity="normal", status="confirmed", kind="",
        target_says="", code_does="", row_id=None):
    # the gap row's OWN id, distinct from its book id (real gaps.json rows look like
    # "rule-differs:program.delete.r.other-workspace" -- `id` != `book_id`); default built the
    # same way when a test does not care, so two rows citing the same book id for different
    # reasons can still be told apart by `row_id`.
    return {"id": row_id or f"{kind or 'gap'}:{book_id}", "slice": slice_, "book_id": book_id, "source": source,
            "severity": severity, "part": "part-x", "status": status, "kind": kind,
            "target_says": target_says, "code_does": code_does}


def tests_dir_with(files):
    d = tempfile.mkdtemp()
    for name, data in files.items():
        with open(os.path.join(d, name), "w") as f:
            json.dump(data, f)
    return d


def workflow_dir_with(names):
    """A fake `backend/entities/WORKFLOW_DEFINITION/` with one empty file per name given."""
    d = tempfile.mkdtemp()
    for name in names:
        open(os.path.join(d, name), "w").close()
    return d


def find_group(groups, work, key=None):
    """The one group with this `work` and this key (an automation id, object name or action
    id -- None for a UI group), or None when no such group exists. Groups are never looked up
    by automation id alone any more: `object` and `new backend item` groups also carry
    `automation: null`, same as a `ui` group, so a lookup keyed on `automation` alone would
    collide between them."""
    for g in groups:
        if g["work"] != work:
            continue
        gkey = {"automation": g["automation"], "object": g["object"], "new backend item": g["action"],
                "ui": None}[work]
        if gkey == key:
            return g
    return None


def main():
    checks = 0

    def ok(name, cond):
        nonlocal checks
        assert cond, f"FAILED: {name}"
        checks += 1
        print(f"ok    {name}")

    # ---------------------------------------------------------- ticket_identity: every input shape
    key, sl, problem = pick.ticket_identity({"key": "W-1", "book_id": "widget-save"})
    ok("plain key/book_id shape, slice. prefix added", (key, sl, problem) == ("W-1", "slice.widget-save", None))

    key, sl, problem = pick.ticket_identity({"ticket": "W-2", "slice": "slice.widget-delete"})
    ok("ticket/slice shape (batch_plan.py's own names)", (key, sl, problem) == ("W-2", "slice.widget-delete", None))

    # #69: the tracker's list tool returns custom fields keyed by the field NAME the board
    # shows (atlas.fields.book_id), read with atlas_common's one row reader.
    list_issues_row = {"key": "W-3", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-save"}}
    key, sl, problem = pick.ticket_identity(list_issues_row)
    ok("list_issues row shape (customFields keyed by field name)",
       (key, sl, problem) == ("W-3", "slice.widget-save", None))

    key, sl, problem = pick.ticket_identity({"key": "W-5", "customFields": {}})
    ok("planted: no Book id field set is reported, never guessed", key == "W-5" and sl is None and problem)

    # Planted: the old row shapes (properties.cf by field id) are not read any more.
    key, sl, problem = pick.ticket_identity(
        {"properties": {"identifier": "W-4", "cf": {"field-book-id-test": {"v": ["slice.widget-delete"]}}}})
    ok("planted: an old fetch_issues row is refused, not read by field id", sl is None and problem)

    # fix 7: a module ticket's Book id is `module.<name>` (atlas_common's book_id_of), not a
    # slice -- it must say so plainly, never get mangled into a fake `slice.module.<name>` id.
    key, sl, problem = pick.ticket_identity({"ticket": "M-1", "slice": "module.widget"})
    ok("fix 7: a module id is reported as a module, not folded into a made-up slice id",
       key == "M-1" and sl is None and problem is not None
       and "names a module, not a slice" in problem and "module.widget" in problem)

    # ---------------------------------------------------------- resolve_automation
    auto, how, action_id = pick.resolve_automation(
        gap("slice.widget-save", "widget.save.r.keep-name"), ACTIONS_BY_ID, AUTOMATIONS_BY_ID)
    ok("a rule with a direct action resolves through the inventory action",
       auto["id"] == AID and "action" in how and action_id == "widget.save")

    row = gap("slice.widget-move", "widget.r.who-may", source=f"be:entities/WORKFLOW_DEFINITION/{CID}_4.json \"x\"")
    auto, how, action_id = pick.resolve_automation(row, ACTIONS_BY_ID, AUTOMATIONS_BY_ID)
    ok("a thing-level rule with no action falls back to its own source line, not guessed",
       auto is not None and auto["id"] == CID and "source" in how)
    ok("fix 5: a row resolved only through its source line names no particular action",
       action_id is None)

    row = gap("slice.nowhere", "sprocket.r.mystery", source="fe:nowhere.ts \"nothing\"")
    auto, how, action_id = pick.resolve_automation(row, ACTIONS_BY_ID, AUTOMATIONS_BY_ID)
    ok("a rule that names no action and no known workflow resolves to nothing, never a guess",
       auto is None and how is None and action_id is None)

    # A record the frontend writes itself (write-prd's reader: record_write, automation null) names no
    # automation. Its rows are ui work, never an automation group with no automation.
    record_actions = dict(ACTIONS_BY_ID, **{"comment.add": {
        "id": "comment.add", "automation": None, "automation_name": None, "version": None, "job": None,
        "record_write": "create_record", "record_write_in": "useAddComment",
        "source": 'fe:data/tasks.ts "export const useAddComment = () => useCreateRecord(ENTITY.comment)"'}})
    row = gap("slice.comment-add", "comment.add.r.need-body", source='fe:data/tasks.ts "useCreateRecord(ENTITY.comment)"')
    auto, how, action_id = pick.resolve_automation(row, record_actions, AUTOMATIONS_BY_ID)
    ok("a record write names no automation, but still names its action",
       auto is None and action_id == "comment.add" and "record" in how)
    ok("a record write's row is ui work", pick.work_for_row(row, auto) == ("ui", None))

    # ---------------------------------------------------------- load_inventory
    inv_path = tempfile.mktemp(suffix=".json")
    with open(inv_path, "w") as f:
        json.dump({"actions": list(ACTIONS_BY_ID.values()), "automations": list(AUTOMATIONS_BY_ID.values())}, f)
    actions_by_id, automations_by_id = pick.load_inventory(inv_path)
    ok("load_inventory indexes actions and automations by id", actions_by_id["widget.save"]["automation"] == AID
       and automations_by_id[AID]["name"] == "Widget CRUD")

    # ---------------------------------------------------------- resolve_text / rules_for
    text, status, extra, is_old = pick.resolve_text("widget.save.r.former-name", BOOK_TEXT)
    ok("an old id that chases to a real CURRENT rule gets that rule's own text and status",
       text == BOOK_TEXT.quote("widget.save.r.keep-name") and extra == "widget.save.r.keep-name"
       and status == BOOK_TEXT.status.get("widget.save.r.keep-name") and text)

    # fix 8 (BLOCKING): an old rule id folded into its ACTION, or into a THING page, must never
    # fall back to that action's or page's TITLE as if it were the rule's text -- a title can
    # say the opposite of the real rule (the planted fault this guards: "Delete a widget" is
    # not the same rule as "refuse the delete while an asset is used outside").
    text, status, extra, is_old = pick.resolve_text("widget.delete.r.not-empty", BOOK_TEXT)
    ok("fix 8 (blocking): an old rule id folded into its action gets no title text, only "
       "where it is now found",
       text == "" and status == "" and extra == "widget.delete")
    ok("review fix 5: this id truly is one listed in the book's old_ids map, so is_old is true",
       is_old is True)

    text, status, extra, is_old = pick.resolve_text("widget.r.old-field-note", BOOK_TEXT)
    ok("fix 8 (blocking): the same holds for an old rule id folded into a THING page",
       text == "" and status == "" and extra == "widget")
    ok("review fix 5: also a true old id", is_old is True)

    text, status, extra, is_old = pick.resolve_text("widget.delete", BOOK_TEXT)
    ok("fix 8 (blocking): a whole-action id used directly (no .r. rule of its own) also gets "
       "no title text -- only that it is found on its own page",
       text == "" and status == "" and extra == "widget.delete")
    ok("review fix 5: 'widget.delete' is never a key in old_ids -- using it directly as a rule "
       "id is not an old-id problem at all, it is just not a rule",
       is_old is False)

    text, status, extra, is_old = pick.resolve_text("widget.l.ghost-link", BOOK_TEXT)
    ok("an id the book knows (has() true) but truly carries no rule text comes back blank, "
       "found on itself",
       text == "" and extra == "widget.l.ghost-link")
    ok("review fix 5: a link id with no rule text is not an old id either", is_old is False)

    text, status, extra, is_old = pick.resolve_text("widget.totally-unknown", BOOK_TEXT)
    ok("an id the book never defines at all comes back blank with no found_on at all",
       text == "" and extra is None)
    ok("review fix 5: an id the book never heard of is not an old id either", is_old is False)

    rules = pick.rules_for(["widget.delete.r.not-empty"], BOOK_TEXT)
    ok("fix 8 (blocking): rules_for reports the fixed note and found_on, never the action's "
       "title as the rule's text",
       rules[0]["text"] == "" and rules[0]["status"] == ""
       and rules[0]["note"] == "old id, no single rule now; read target_says on its gap row"
       and rules[0]["found_on"] == "widget.delete"
       and rules[0]["text"] != "Delete a widget")  # the exact planted fault this guards against

    # review fix 5 (BLOCKING): "widget.delete" names a real CURRENT action, not an old id at
    # all -- it must never get the "old id" note, which would be a flat lie about why its text
    # is blank. It gets the plain, correct note instead.
    rules = pick.rules_for(["widget.delete"], BOOK_TEXT)
    ok("review fix 5 (blocking): a whole action id used directly gets 'action id, not a rule', "
       "never the 'old id' note (it was never one)",
       rules[0]["text"] == "" and rules[0]["note"] == "action id, not a rule; read target_says on its gap row"
       and rules[0]["found_on"] == "widget.delete")

    rules = pick.rules_for(["widget.l.ghost-link"], BOOK_TEXT)
    ok("review fix 5 (blocking): same for a link id with no rule of its own -- not an old id, "
       "so it gets the 'action id, not a rule' note too, plus found_on",
       rules[0]["text"] == "" and rules[0]["note"] == "action id, not a rule; read target_says on its gap row"
       and rules[0]["found_on"] == "widget.l.ghost-link")

    rules = pick.rules_for(["widget.totally-unknown"], BOOK_TEXT)
    ok("...and an id the book never heard of gets the same correct note, with no found_on to report",
       rules[0]["text"] == "" and rules[0]["note"] == "action id, not a rule; read target_says on its gap row"
       and "found_on" not in rules[0])

    rules = pick.rules_for(["widget.save.r.former-name"], BOOK_TEXT)
    ok("rules_for keeps both the original id and the current id it resolved through, when "
       "that current id is a real rule",
       rules[0]["id"] == "widget.save.r.former-name" and rules[0].get("current_id") == "widget.save.r.keep-name"
       and rules[0]["text"] and "note" not in rules[0])

    # ---------------------------------------------------------------- disk_version (fix 6)
    wf_dir = workflow_dir_with([f"{AID}_3.json", f"{AID}_7.json", f"{BID}_2.json"])
    ok("disk_version: the highest version on disk wins over an older file for the same id",
       pick.disk_version(AID, wf_dir) == 7)
    ok("disk_version: an id with no file on disk at all reports nothing, never a guess",
       pick.disk_version(CID, wf_dir) is None)

    # ---------------------------------------------------------- existing_tests_for / call_shape_for
    tests_dir = tests_dir_with({f"{AID}.json": {"automation": AID, "name": "Widget CRUD", "rows": [
        {"id": "widget-save-keeps-name", "steps": [{"setup": "a-widget"}, {"input": {}, "expect": {"status": "ok"}}]},
        {"id": "widget-save-second-row", "steps": [{"input": {}, "expect": {"status": "ok"}}]},
    ]}})
    et = pick.existing_tests_for(AID, tests_dir)
    ok("existing_tests_for lists every row id and every setup used",
       et["row_ids"] == ["widget-save-keeps-name", "widget-save-second-row"] and et["setups_used"] == ["a-widget"])
    et_missing = pick.existing_tests_for(BID, tests_dir)
    ok("an automation with no test file yet gets an empty (not missing) existing_tests entry",
       et_missing["row_ids"] == [] and et_missing["setups_used"] == [])

    cs = pick.call_shape_for(AID, {AID: {"id": "e_ds1", "version": 7}})
    ok("call_shape_for carries the app's own data source id and resource version",
       cs == {"automation_id": AID, "data_source_id": "e_ds1", "resource_version": 7})
    ok("an automation the app never calls gets no call shape, not a guessed one",
       pick.call_shape_for(BID, {}) is None)

    # ---------------------------------------------------------------- fix 9: object_name
    ok("object_name reads the object's own name from an ENTITY_TYPE source, dropping the "
       "trailing _<n> version number",
       pick.object_name("be:entities/ENTITY_TYPE/tb_file_3.json \"x\"") == "tb_file")
    ok("object_name returns None for a source naming something else -- a workflow file or "
       "a frontend file",
       pick.object_name(f"be:entities/WORKFLOW_DEFINITION/{AID}_3.json \"x\"") is None
       and pick.object_name("fe:fake.ts \"x\"") is None
       and pick.object_name("") is None)

    # ---------------------------------------------------------------- fix 9: work_for_row,
    # every row lands in exactly one of the four kinds of work, kind decided first
    fake_auto = {"id": AID, "name": "Widget CRUD", "version": 3}
    ok("work_for_row: a row resolved to an automation is that automation's job",
       pick.work_for_row(gap("slice.x", "widget.save.r.y"), fake_auto) == ("automation", AID))
    ok("work_for_row: a be: row naming an object's own entity file, with no automation, is "
       "that object's job",
       pick.work_for_row(gap("slice.x", "doc.r.z", source="be:entities/ENTITY_TYPE/tb_doc_1.json \"x\""), None)
       == ("object", "tb_doc"))
    ok("work_for_row: a screen id or fe: row with no automation is a UI job",
       pick.work_for_row(gap("slice.x", "screen.board.save"), None) == ("ui", None))
    ok("work_for_row: a row that fits none of these gets no work at all",
       pick.work_for_row(gap("slice.x", "sprocket.r.mystery", source="pm:pages/x.md \"x\""), None) == (None, None))
    ok("fix 9 (blocking): a missing-action row with no automation resolved is a 'new backend "
       "item' job, key = the action id, even though its own source is fe: (the caller, not "
       "the missing item)",
       pick.work_for_row(gap("slice.x", "file.delete.r.gone", source="fe:x.tsx \"x\"", kind="missing-action"),
                          None) == ("new backend item", "file.delete"))
    ok("fix 9 (blocking): a missing-automation-file row is the same kind of job",
       pick.work_for_row(gap("slice.x", "batch.sweep.r.effect", source="be:x.ts \"x\"",
                             kind="missing-automation-file"), None) == ("new backend item", "batch.sweep"))

    # review fix 1 (BLOCKING): this REPLACES the old "kind decides FIRST" rule above -- when
    # the automation ALREADY resolved (its file already exists, the same builder already owns
    # it), a missing-action/missing-automation-file row joins THAT group, whatever its kind.
    # The planted bug this guards: 6 real `email-template.*` rows all citing the one existing
    # "Email template CRUD" automation's file used to land in 6 separate "new backend item"
    # groups right beside the real CRUD group instead of inside it.
    ok("review fix 1 (blocking): a backend-item-kind row with its automation ALREADY resolved "
       "joins that automation's group -- the kind no longer overrides an existing automation",
       pick.work_for_row(gap("slice.x", "widget.save.r.x", kind="missing-action"), fake_auto)
       == ("automation", AID))
    ok("review fix 1 (blocking): same for missing-automation-file",
       pick.work_for_row(gap("slice.x", "widget.save.r.y", kind="missing-automation-file"), fake_auto)
       == ("automation", AID))

    # ---------------------------------------------------------------- review fix 2: a backend
    # item row with NO automation resolved, keyed by the hex id its source names -- not by a
    # screen id, and never one group per citing row for the SAME missing automation.
    hexid = "6ad110665b46b51bd7b27198"
    ok("automation_id_for: a hex id in the source is the automation the row names",
       pick.automation_id_for({"source": f"fe:data/callables.ts \"{hexid}\""}, {}) == (hexid, None))
    ok("automation_id_for: the callable's name on the same line is kept as the label, not the key",
       pick.automation_id_for({"source": f"fe:data/callables.ts \"export const FOO = {{automationId: '{hexid}'}}\""},
                              {}) == (hexid, "FOO"))
    ok("automation_id_for: a source naming no hex id and no known callable names nothing",
       pick.automation_id_for({"source": "fe:data/callables.ts \"export const FOO = {\""}, {}) == (None, None)
       and pick.automation_id_for({}, {}) == (None, None))
    ok("#794: the hex inside an e_ data source id is not an automation id",
       pick.automation_id_for({"source": f"fe:data/callables.ts \"id: 'e_{hexid}',\""}, {}) == (None, None))
    ok("#794: a hex id only in code_does is found when the source has none",
       pick.automation_id_for({"source": "fe:people.ts \"deletePerson(id)\"",
                               "code_does": f"the app calls automation {hexid}, which has no file"}, {})
       == (hexid, None))
    ok("#794: NAME.automationId is looked up in the app's callables",
       pick.automation_id_for({"source": "fe:fieldOptions.ts \"FIELD_OPTION_WRITE.automationId,\""},
                              {"FIELD_OPTION_WRITE": hexid}) == (hexid, "FIELD_OPTION_WRITE"))
    callables_dir = tempfile.mkdtemp()
    with open(os.path.join(callables_dir, "callables.ts"), "w") as f:
        f.write('export const FIELD_OPTION_WRITE = {\n  id: "e_6ad151ee674d73589391ca8d",\n'
                '  context: {"appName": "callables", "resourceName": "callables_call_automation", "resourceVersion": 3156},\n'
                f'  automationId: "{hexid}",\n}}\n')
    ok("#794: callable_ids reads each binding's name and automation id from callables.ts",
       pick.callable_ids(callables_dir) == {"FIELD_OPTION_WRITE": hexid}
       and pick.callable_ids(tempfile.mkdtemp()) == {})

    ok("review fix 2: with no hex id in its source, a backend item row keys by its own action "
       "id (ids.action_of)",
       pick._backend_item_key("batch.sweep.r.effect") == "batch.sweep")
    ok("review fix 2: a thing-level id with no two-part action of its own (a history/keep/... "
       "row) falls back to the raw book id, same as before",
       pick._backend_item_key("gadget.history.writes") == "gadget.history.writes")
    ok("review fix 2 (blocking): a screen id -- whether action_of resolves it from a deeper "
       "control id or it already IS one -- is never used as a backend-item key",
       pick._backend_item_key("screen.admin-limits.enforce") is None
       and pick._backend_item_key("screen.admin-limits") is None)

    ok("review fix 2 (blocking): work_for_row for a backend-item row with a hex id in its "
       "source uses the missing-automation key, not the action id",
       pick.work_for_row(gap("slice.x", "communication-limit.save", kind="missing-action",
                             source="fe:data/callables.ts \"6ad110665b46b51bd7b27198\""), None)
       == ("new backend item", "missing automation 6ad110665b46b51bd7b27198"))
    ok("review fix 2 (blocking): a backend-item row whose own book id IS a screen id, with no "
       "hex id in its source either, gets no work at all -- never keyed by the screen id",
       pick.work_for_row(gap("slice.x", "screen.admin-limits.enforce", kind="missing-automation-file",
                             source="fe:data/callables.ts \"export const FOO = {\""), None)
       == (None, None))
    ok("review fix 2: the reason given for that unplaced row says a person must pick which "
       "backend item it means, not the generic 'no automation found' message",
       pick._unplaced_reason(gap("slice.x", "screen.admin-limits.enforce", kind="missing-automation-file",
                                  source="fe:data/callables.ts \"export const FOO = {\""))
       == "screen row names no backend item; a person must say which")

    # ---------------------------------------------------------------- fix 11: counts_as_ui
    ok("counts_as_ui: a missing-action row's fe: source does not count as a frontend fix -- "
       "the fix is the missing backend item, not the caller",
       pick.counts_as_ui(gap("slice.x", "file.delete.r.gone", source="fe:x.tsx \"x\"", kind="missing-action"))
       is False)
    ok("counts_as_ui: an ordinary fe: row (no backend-item kind) does count",
       pick.counts_as_ui(gap("slice.x", "widget.save.t.note", source="fe:x.tsx \"x\"")) is True)

    # ---------------------------------------------------------- build_batch: the original planted faults
    work = gaps_dir_with([
        gap("slice.widget-save", "widget.save.r.keep-name"),
        gap("slice.widget-save", "widget.save.r.silent"),   # planted fault: no book text for this one
        gap("slice.widget-delete", "widget.delete.r.confirm"),
        gap("slice.widget-move", "widget.r.who-may", source=f"be:entities/WORKFLOW_DEFINITION/{CID}_4.json \"x\""),
        # a reference-doc source (a doc page with no code behind it yet) is neither a screen id
        # nor an fe: source nor an ENTITY_TYPE object file, so it has no work at all.
        gap("slice.sprocket-mystery", "sprocket.r.mystery", source="pm:pages/nowhere.md \"nothing\""),
        gap("slice.widget-board-ui", "screen.widget-board.save-button"),
    ])
    tickets = [
        {"ticket": "W-SAVE", "slice": "slice.widget-save"},
        {"ticket": "W-DELETE", "slice": "slice.widget-delete"},
        {"ticket": "W-MOVE", "slice": "slice.widget-move"},
        {"ticket": "W-MYSTERY", "slice": "slice.sprocket-mystery"},
        {"ticket": "W-UI-ONLY", "slice": "slice.widget-board-ui"},
    ]
    groups, ungrouped = pick.build_batch(tickets, work, actions_by_id, automations_by_id, BOOK_TEXT,
                                          tests_dir, {AID: {"id": "e_ds1", "version": 7}}, ("confirmed",))

    g_aid = find_group(groups, "automation", AID)
    ok("planted: two tickets on the same automation land in one group",
       g_aid is not None and sorted(g_aid["tickets"]) == ["W-DELETE", "W-SAVE"])

    silent = next(r for r in g_aid["rules"] if r["id"] == "widget.save.r.silent")
    ok("planted: a rule id with no book text at all is reported (a note), not dropped silently",
       silent["text"] == "")
    ok("review fix 5: this id is not in the book's old_ids map at all, so it gets the plain "
       "'action id, not a rule' note, never the 'old id' one",
       silent.get("note") == "action id, not a rule; read target_says on its gap row"
       and "found_on" not in silent)

    g_cid = find_group(groups, "automation", CID)
    ok("a thing-level rule resolved only through its source line still forms its own group",
       g_cid is not None and g_cid["tickets"] == ["W-MOVE"])

    g_ui = find_group(groups, "ui")
    ok("planted: a frontend-only ticket gets work ui, automation null and is_ui true",
       g_ui is not None and g_ui["tickets"] == ["W-UI-ONLY"] and g_ui["is_ui"] is True
       and g_ui["automation_name"] is None)

    mystery = next((u for u in ungrouped if u["ticket"] == "W-MYSTERY"), None)
    ok("planted: a ticket with no matching work at all goes to ungrouped with a reason",
       mystery is not None and "sprocket.r.mystery" in mystery["reason"])

    ok("an automation no ticket touches never gets a group of its own", find_group(groups, "automation", BID) is None)

    # ---------------------------------------------------------- a ticket spanning two automations
    work2 = gaps_dir_with([
        gap("slice.widget-both", "widget.save.r.keep-name"),
        gap("slice.widget-both", "widget.r.who-may", source=f"be:entities/WORKFLOW_DEFINITION/{CID}_4.json \"x\""),
    ])
    groups2, ungrouped2 = pick.build_batch(
        [{"ticket": "W-BOTH", "slice": "slice.widget-both"}], work2, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",))
    g2_aid, g2_cid = find_group(groups2, "automation", AID), find_group(groups2, "automation", CID)
    ok("a ticket whose rows name two different automations joins both groups, each with only its own rule",
       g2_aid is not None and g2_cid is not None and not ungrouped2
       and [r["id"] for r in g2_aid["rules"]] == ["widget.save.r.keep-name"]
       and [r["id"] for r in g2_cid["rules"]] == ["widget.r.who-may"])

    # ---------------------------------------------------------- a ticket with 0 gap rows for its slice
    groups3, ungrouped3 = pick.build_batch(
        [{"ticket": "W-EMPTY", "slice": "slice.nothing-here"}], work, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",))
    ok("a ticket with zero gap rows for its slice is reported, never silently skipped",
       not groups3 and ungrouped3 == [{"ticket": "W-EMPTY", "reason": "no confirmed gap rows found for slice slice.nothing-here"}])

    # ---------------------------------------------------------- an edge ticket after its main row closed
    work_edge = gaps_dir_with([
        dict(gap("slice.widget-move", "widget.save.r.keep-name"), level="main", status="dropped",
             reason="fixed: W-1 (2026-11-01)"),
        dict(gap("slice.widget-move", "widget.delete.r.confirm"), level="edge"),
    ])
    _, ungrouped_edge = pick.build_batch(
        [{"ticket": "W-EDGE", "slice": "slice.widget-move-edge"}], work_edge, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",))
    ok(f"planted: an edge ticket still finds its open row after the main row closes (got {ungrouped_edge})",
       not any("gap rows found" in u["reason"] for u in ungrouped_edge))

    # ------------------------------------- a main row dropped as "same as" after both tickets were filed
    work_both = gaps_dir_with([
        dict(gap("slice.widget-move", "widget.save.r.keep-name"), level="main", status="dropped",
             reason="same as rule-differs:widget.delete.r.confirm"),
        dict(gap("slice.widget-move", "widget.delete.r.confirm"), level="edge"),
    ])
    plain_ticket = {"ticket": "W-PLAIN", "slice": "slice.widget-move"}
    edge_ticket = {"ticket": "W-EDGE", "slice": "slice.widget-move-edge"}

    def rows_given(batch_groups):
        return sorted((g["ticket"], g["book_id"]) for group in batch_groups for g in group["gaps"])

    def batch_of(tickets, **more):
        return pick.build_batch(tickets, work_both, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {},
                                ("confirmed",), **more)

    groups_both, ungrouped_both = batch_of([plain_ticket, edge_ticket])
    ok(f"planted: with both tickets in one batch, the row goes to the edge ticket only "
       f"(got {rows_given(groups_both)}, {ungrouped_both})",
       rows_given(groups_both) == [("W-EDGE", "widget.delete.r.confirm")]
       and [u["ticket"] for u in ungrouped_both] == ["W-PLAIN"])
    groups_both, ungrouped_both = batch_of([plain_ticket], filed={"slice.widget-move-edge"})
    ok(f"planted: an edge ticket in progress keeps the row from the plain ticket (got {ungrouped_both})",
       not groups_both and [u["ticket"] for u in ungrouped_both] == ["W-PLAIN"])
    held, _ = pick.in_progress_items([plain_ticket], work_both, actions_by_id, automations_by_id, {})
    _, ungrouped_both = batch_of([edge_ticket], in_progress=held)
    ok(f"a plain ticket already in progress may be building the row, so the edge ticket waits for it "
       f"(got {ungrouped_both})",
       [u["ticket"] for u in ungrouped_both] == ["W-EDGE"] and "W-PLAIN" in ungrouped_both[0]["reason"])
    groups_both, _ = batch_of([plain_ticket])
    ok(f"with no edge ticket on file, the plain ticket holds the edge row, as filing gave it (got {rows_given(groups_both)})",
       rows_given(groups_both) == [("W-PLAIN", "widget.delete.r.confirm")])

    # ------------------------------------- the same, on a UI row: no backend item to wait on, but still one row
    def ui_row(book_id):
        return dict(gap("slice.widget-move", book_id, source='fe:app/src/widgets.tsx "move"'), level="edge")

    work_ui = gaps_dir_with([dict(gap("slice.widget-move", "widget.save.r.keep-name"), level="main", status="dropped",
                                  reason="same as x"), ui_row("screen.widgets.c.move")])
    held, _ = pick.in_progress_items([plain_ticket], work_ui, actions_by_id, automations_by_id, {})
    groups_ui, ungrouped_ui = pick.build_batch([edge_ticket], work_ui, actions_by_id, automations_by_id, BOOK_TEXT,
                                               tests_dir, {}, ("confirmed",), in_progress=held)
    ok(f"planted: a plain ticket in progress may be building a UI row, so the edge ticket waits for it too "
       f"(got {rows_given(groups_ui)}, {ungrouped_ui})",
       not groups_ui and [u["ticket"] for u in ungrouped_ui] == ["W-EDGE"] and "W-PLAIN" in ungrouped_ui[0]["reason"]
       and "None" not in ungrouped_ui[0]["reason"] and "In QA" not in ungrouped_ui[0]["reason"])
    work_ui = gaps_dir_with([dict(gap("slice.widget-move", "widget.save.r.keep-name",
                                      source='fe:app/src/widgets.tsx "keep"'), level="main"),
                             ui_row("screen.widgets.c.move"),
                             dict(gap("slice.widget-other", "screen.widgets.c.other",
                                      source='fe:app/src/widgets.tsx "other"'))])
    held, _ = pick.in_progress_items([plain_ticket], work_ui, actions_by_id, automations_by_id, {})
    groups_ui, ungrouped_ui = pick.build_batch(
        [edge_ticket, {"ticket": "W-OTHER", "slice": "slice.widget-other"}], work_ui, actions_by_id, automations_by_id,
        BOOK_TEXT, tests_dir, {}, ("confirmed",), in_progress=held)
    ok(f"a UI row waits only on its own row: tickets on other rows of one frontend file both go ahead "
       f"(got {rows_given(groups_ui)}, {ungrouped_ui})",
       not ungrouped_ui and sorted(t for t, _ in rows_given(groups_ui)) == ["W-EDGE", "W-OTHER"])

    # ---------------------------------------------------------------- fix 9 (BLOCKING): a
    # missing-action row never lands in the UI group, and a be: ENTITY_TYPE row that names no
    # automation lands in its own object group instead of staying unplaced
    work_f9 = gaps_dir_with([
        gap("slice.file-delete", "file.delete.r.gone", source="fe:fileCard.tsx \"delete\"", kind="missing-action"),
        gap("slice.file-delete", "screen.image-card.delete"),  # a real, separate screen control row
        gap("slice.doc-object", "doc.r.has-filter", source="be:entities/ENTITY_TYPE/tb_doc_7.json \"x\""),
    ])
    groups_f9, ungrouped_f9 = pick.build_batch(
        [{"ticket": "T-FILE", "slice": "slice.file-delete"}, {"ticket": "T-DOC", "slice": "slice.doc-object"}],
        work_f9, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    g_backend_item = find_group(groups_f9, "new backend item", "file.delete")
    ok("fix 9 (blocking): a missing-action row is its own 'new backend item' group, never "
       "swept into the UI group because its source line happens to be fe:",
       g_backend_item is not None and g_backend_item["tickets"] == ["T-FILE"] and g_backend_item["is_ui"] is False)
    g_ui_f9 = find_group(groups_f9, "ui")
    ok("fix 9: that same ticket's OTHER row, a real screen control, still lands in the UI group",
       g_ui_f9 is not None and [r["id"] for r in g_ui_f9["rules"]] == ["screen.image-card.delete"])
    g_obj = find_group(groups_f9, "object", "tb_doc")
    ok("fix 9 (blocking): a backend row naming an object's own entity file, with no automation "
       "behind it, is that object's job -- not left unplaced",
       g_obj is not None and g_obj["tickets"] == ["T-DOC"])
    ok("no row of this scenario was left ungrouped", not ungrouped_f9)

    # ---------------------------------------------------------------- fix 10 (BLOCKING): a
    # ticket with even one truly unplaced row goes to ungrouped WHOLE -- its other, placeable
    # row does not half-enter a group on its own
    work_f10 = gaps_dir_with([
        gap("slice.mix-stuck", "sprocket.r.mystery", source="pm:pages/nowhere.md \"nothing\""),  # unplaceable
        gap("slice.mix-stuck", "screen.widget-board.save-button"),                                 # placeable (ui)
    ])
    groups_f10, ungrouped_f10 = pick.build_batch(
        [{"ticket": "T-STUCK", "slice": "slice.mix-stuck"}], work_f10, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",))
    ok("fix 10 (blocking): a ticket with one unplaced row and one placeable row goes to "
       "ungrouped WHOLE -- the placeable row never half-enters the UI group on its own",
       not groups_f10 and len(ungrouped_f10) == 1 and ungrouped_f10[0]["ticket"] == "T-STUCK")
    ok("fix 10: the ticket's reason names how many rows had no work, and why",
       "1 of 2 row(s) found no work" in ungrouped_f10[0]["reason"]
       and "sprocket.r.mystery" in ungrouped_f10[0]["reason"])

    # ---------------------------------------------------------------- review fix 1 (BLOCKING):
    # 6 missing-action rows all citing one EXISTING automation's file (DID, "Sprocket CRUD")
    # join that ONE automation group, not 6 separate "new backend item" groups beside it -- the
    # real bug: 6 `email-template.*` rows citing "Email template CRUD"'s file.
    sprocket_src = f"be:entities/WORKFLOW_DEFINITION/{DID}_11.json \"def known = [...]\""
    work_rf1 = gaps_dir_with([
        gap("slice.sprocket-approve", "sprocket.approve", source=sprocket_src, kind="missing-action"),
        gap("slice.sprocket-create", "sprocket.create", source=sprocket_src, kind="missing-action"),
        gap("slice.sprocket-lock", "sprocket.lock-content", source=sprocket_src, kind="missing-action"),
        gap("slice.sprocket-rename", "sprocket.rename.r.x", source=sprocket_src, kind="missing-action"),
        gap("slice.sprocket-move", "sprocket.move", source=sprocket_src, kind="missing-automation-file"),
        gap("slice.sprocket-dup", "sprocket.duplicate", source=sprocket_src, kind="missing-automation-file"),
        # an ordinary, already-working rule on the SAME automation -- it already formed this
        # group before the fix; the 6 rows above must land beside it, not next to it.
        gap("slice.sprocket-ordinary", "sprocket.r.ordinary", source=sprocket_src),
    ])
    rf1_tickets = [{"ticket": f"T-SPR-{i}", "slice": s} for i, s in enumerate([
        "slice.sprocket-approve", "slice.sprocket-create", "slice.sprocket-lock", "slice.sprocket-rename",
        "slice.sprocket-move", "slice.sprocket-dup", "slice.sprocket-ordinary"])]
    groups_rf1, ungrouped_rf1 = pick.build_batch(
        rf1_tickets, work_rf1, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    ok("review fix 1 (blocking): no 'new backend item' group exists at all for this scenario -- "
       "every row joined the real automation group instead",
       not [g for g in groups_rf1 if g["work"] == "new backend item"])
    g_did = find_group(groups_rf1, "automation", DID)
    ok("review fix 1 (blocking): all 7 tickets -- the 6 missing-action/file ones and the "
       "ordinary one -- land in the ONE 'Sprocket CRUD' automation group",
       g_did is not None and sorted(g_did["tickets"]) == sorted(t["ticket"] for t in rf1_tickets))
    ok("no row of this scenario was left ungrouped", not ungrouped_rf1)

    # ---------------------------------------------------------------- review fix 2 (BLOCKING):
    # two DIFFERENT tickets whose rows cite the SAME still-missing automation id (no file, no
    # inventory entry anywhere) merge into ONE 'new backend item' group; a ticket whose row
    # names only a screen id, with no hex id either, is held back in ungrouped instead of
    # polluting a screen-keyed group other missing automations would also fall into.
    missing_src = f"fe:data/callables.ts \"'{EID}'\""
    work_rf2 = gaps_dir_with([
        gap("slice.limit-write-1", "communication-limit.save", source=missing_src, kind="missing-action"),
        gap("slice.limit-write-2", "communication-limit.history.writes", source=missing_src,
            kind="missing-automation-file"),
        gap("slice.limit-write-screen", "screen.admin-communication-limits.enforce-limits",
            source="fe:data/callables.ts \"export const COMMUNICATION_LIMIT_WRITE = {\"",
            kind="missing-automation-file"),
    ])
    groups_rf2, ungrouped_rf2 = pick.build_batch(
        [{"ticket": "T-LIMIT-1", "slice": "slice.limit-write-1"}, {"ticket": "T-LIMIT-2", "slice": "slice.limit-write-2"},
         {"ticket": "T-LIMIT-SCREEN", "slice": "slice.limit-write-screen"}],
        work_rf2, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    g_missing = find_group(groups_rf2, "new backend item", f"missing automation {EID}")
    ok("review fix 2 (blocking): two different tickets citing the same missing automation id "
       "merge into ONE 'new backend item' group, not two",
       g_missing is not None and sorted(g_missing["tickets"]) == ["T-LIMIT-1", "T-LIMIT-2"])
    screen_stuck = next((u for u in ungrouped_rf2 if u["ticket"] == "T-LIMIT-SCREEN"), None)
    ok("review fix 2 (blocking): the screen-only ticket is held back in ungrouped with the "
       "specific reason, never swept into any missing-automation group",
       screen_stuck is not None and "screen row names no backend item" in screen_stuck["reason"])

    # #794: one missing automation named by id, by callable name and only in code_does lands in ONE group
    work_794 = gaps_dir_with([
        gap("slice.option-delete", "field-option.delete", kind="missing-action",
            source=f"fe:data/callables.ts \"automationId: '{EID}'\""),
        gap("slice.option-edit", "field-option.edit", kind="missing-action",
            source="fe:fieldOptions.ts \"FIELD_OPTION_WRITE.automationId,\""),
        gap("slice.option-picklist", "field-option.delete-picklist", kind="missing-action",
            source="fe:fieldOptions.ts \"removePicklist(id)\"", code_does=f"calls automation {EID}, no file"),
    ])
    groups_794, ungrouped_794 = pick.build_batch(
        [{"ticket": "T-OPT-1", "slice": "slice.option-delete"}, {"ticket": "T-OPT-2", "slice": "slice.option-edit"},
         {"ticket": "T-OPT-3", "slice": "slice.option-picklist"}],
        work_794, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",),
        callables={"FIELD_OPTION_WRITE": EID})
    ok("#794: by id, by callable name and in code_does: one group, keyed by the id, named by the callable",
       len(groups_794) == 1 and not ungrouped_794
       and groups_794[0]["action"] == f"missing automation {EID}"
       and groups_794[0]["automation_name"] == "FIELD_OPTION_WRITE"
       and sorted(groups_794[0]["tickets"]) == ["T-OPT-1", "T-OPT-2", "T-OPT-3"])

    # #791: another person's In Dev ticket builds the same automation, so this ticket is held back, naming it
    work_791 = gaps_dir_with([
        gap("slice.widget-a1", "widget.save.r.keep-name", source="be:x.ts \"x\""),
        gap("slice.gadget-b1", "gadget.move.r.x", source="be:y.ts \"y\""),
    ])
    groups_791, ungrouped_791 = pick.build_batch(
        [{"ticket": "T-A1", "slice": "slice.widget-a1"}, {"ticket": "T-B1", "slice": "slice.gadget-b1"}],
        work_791, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",),
        in_progress={AID: ["TB-296"]})
    held = next((u for u in ungrouped_791 if u["ticket"] == "T-A1"), None)
    ok("#791: a ticket on an automation another person's ticket in progress holds is held back, naming that ticket",
       held is not None and f"automation {AID} is held by TB-296" in held["reason"]
       and find_group(groups_791, "automation", AID) is None)
    ok("#791: a ticket on another automation is still grouped",
       find_group(groups_791, "automation", BID) is not None
       and find_group(groups_791, "automation", BID)["tickets"] == ["T-B1"])

    # #187: a ticket being built in another batch holds the item, whoever holds the ticket and whatever the item is
    groups_187, ungrouped_187 = pick.build_batch(
        [{"ticket": "T-A1", "slice": "slice.widget-a1"}, {"ticket": "T-A2", "slice": "slice.widget-a1"}],
        work_791, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",),
        in_progress={AID: ["T-A1", "T-A2"]})
    ok("#187: two tickets of one batch, both In Dev, do not hold each other back",
       ungrouped_187 == [] and sorted(find_group(groups_187, "automation", AID)["tickets"]) == ["T-A1", "T-A2"])

    work_object = gaps_dir_with([gap("slice.tag-a", "tag.save.r.x", source="be:entities/ENTITY_TYPE/tb_tag_3.json \"x\""),
                                 gap("slice.tag-b", "tag.move.r.y", source="be:entities/ENTITY_TYPE/tb_tag_3.json \"y\"")])
    in_progress_object, _ = pick.in_progress_items([{"ticket": "T-TAG-B", "slice": "slice.tag-b"}], work_object,
                                                   actions_by_id, automations_by_id, {})
    _, ungrouped_object = pick.build_batch(
        [{"ticket": "T-TAG-A", "slice": "slice.tag-a"}], work_object, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",), in_progress=in_progress_object)
    ok("#187: a ticket on an object another batch is building is held back too, naming that ticket",
       len(ungrouped_object) == 1 and "object tb_tag is held by T-TAG-B" in ungrouped_object[0]["reason"])

    work_mixed = gaps_dir_with([gap("slice.widget-mixed", "widget.save.r.keep-name", source="be:x.ts \"x\""),
                                gap("slice.widget-mixed", "widget.odd.r.z", source="docs:nowhere.md \"z\"")])
    in_progress_mixed, unknown_mixed = pick.in_progress_items([{"ticket": "T-MIXED", "slice": "slice.widget-mixed"}],
                                                              work_mixed, actions_by_id, automations_by_id, {})
    ok("#187: a ticket build_batch would hold back still has its items open",
       in_progress_mixed.get(AID) == ["T-MIXED"])
    ok("planted: the row of it that names no item is said out loud, not read as holding nothing",
       [u["ticket"] for u in unknown_mixed] == ["T-MIXED"] and "widget.odd.r.z" in unknown_mixed[0]["reason"])

    # A ticket holds its items until In QA. At Dev Review its PR is open, so write-back has closed its rows,
    # and its saved version may not be deployed yet.
    work_review = gaps_dir_with([dict(gap("slice.widget-review", "widget.save.r.keep-name", source="be:x.ts \"x\""),
                                      status="dropped", reason="fixed in PR #1, not yet verified on the deployed version")])
    in_progress_review, unknown_review = pick.in_progress_items([{"ticket": "T-REVIEW", "slice": "slice.widget-review"}],
                                                                work_review, actions_by_id, automations_by_id, {})
    ok("planted: a ticket at Dev Review, whose gap rows closed when its PR opened, still holds its automation",
       in_progress_review.get(AID) == ["T-REVIEW"] and unknown_review == [])

    # "Cannot tell" never reads as "holds nothing".
    work_module = gaps_dir_with([gap("slice.widget-a1", "widget.save.r.keep-name", source="be:x.ts \"x\""),
                                 gap("slice.gadget-b1", "gadget.move.r.x", source="be:y.ts \"y\"")])
    in_progress_module, unknown_module = pick.in_progress_items([{"key": "T-MOD", "book_id": "module.widget"}], work_module,
                                                                actions_by_id, automations_by_id, {})
    ok("planted: a module ticket in progress holds what its module's rows name, and no other module's",
       in_progress_module == {AID: ["T-MOD"]} and unknown_module == [])
    _, unknown_none = pick.in_progress_items(
        [{"key": "T-HAND", "customFields": {}}, {"key": "T-TYPO", "book_id": "slice.no-such-slice"},
         {"key": "T-EMPTY", "book_id": "module.no-such-module"}],
        work_module, actions_by_id, automations_by_id, {})
    ok("planted: a ticket filed by hand, or a Book id no gap row has, is listed as unknown",
       [u["ticket"] for u in unknown_none] == ["T-HAND", "T-TYPO", "T-EMPTY"])
    ok("planted: a row read with no customFields is a wrong read, naming the ticket",
       "T-BARE was read with no customFields" in " ".join(pick.in_progress_problems([{"key": "T-BARE", "status": "In Dev"}])))
    ok("planted: a file that is not a list of ticket rows is a wrong read",
       pick.in_progress_problems({"key": "T-BARE"}) != [] and pick.in_progress_problems(["T-BARE"]) != [])
    ok("the shapes pick.py documents, and an empty list, are good reads",
       pick.in_progress_problems([]) == [] and pick.in_progress_problems(
           [{"key": "T-1", "customFields": {}}, {"ticket": "T-2", "slice": "slice.x"}, {"key": "T-3", "book_id": "x"}]) == [])

    # #743: the confirmer's keep_near guards reach the group's gaps, so the brief and the review can name them
    guard = "fe:widgetUi.tsx \"if (!widget.ownerId) return\""
    work_743 = gaps_dir_with([dict(gap("slice.widget-k", "widget.save.r.keep-name", source="be:x.ts \"x\""),
                                   keep_near=[guard])])
    groups_743, _ = pick.build_batch([{"ticket": "T-K", "slice": "slice.widget-k"}], work_743, actions_by_id,
                                     automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    ok("#743: a gap row's keep_near is copied into its group's gaps entry",
       find_group(groups_743, "automation", AID)["gaps"][0]["keep_near"] == [guard])

    # ---------------------------------------------------------- fix 2: a shared row is
    # never copied into more than one group
    work_f2 = gaps_dir_with([
        gap("slice.doc-spread", "doc.r.who-may", source=f"be:entities/WORKFLOW_DEFINITION/{CID}_4.json \"x\""),
        gap("slice.doc-spread", "doc.other.r.who-may2", source=f"be:entities/WORKFLOW_DEFINITION/{BID}_1.json \"x\""),
        gap("slice.doc-spread", "doc.r.frontend-note", source="fe:docNotes.ts \"note\""),
    ])
    groups_f2, ungrouped_f2 = pick.build_batch(
        [{"ticket": "T-SPREAD", "slice": "slice.doc-spread"}], work_f2, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",))
    g_cid_f2 = find_group(groups_f2, "automation", CID)
    g_bid_f2 = find_group(groups_f2, "automation", BID)
    g_ui_f2 = find_group(groups_f2, "ui")
    ok("fix 2: each group gets only the rows resolved to it -- a shared frontend row is not "
       "copied into every automation's group",
       [r["id"] for r in g_cid_f2["rules"]] == ["doc.r.who-may"]
       and [r["id"] for r in g_bid_f2["rules"]] == ["doc.other.r.who-may2"]
       and [r["id"] for r in g_ui_f2["rules"]] == ["doc.r.frontend-note"])
    ok("fix 2: that one frontend row appears once in the whole batch, not three times",
       sum(len(g["gaps"]) for g in groups_f2) == 3)
    ok("fix 2: every row of this ticket found exactly one home", not ungrouped_f2)
    ok("fix 5: a row resolved only through its source line adds nothing to actions",
       g_cid_f2["actions"] == [] and g_bid_f2["actions"] == [])
    ok("gaps entries carry the gap row's own target_says and code_does, not only its source",
       all({"target_says", "code_does"} <= set(g["gaps"][0].keys()) for g in (g_cid_f2, g_bid_f2, g_ui_f2)))

    # ---------------------------------------------------------- fix 4: is_ui does not
    # spread from one ticket in a group to every ticket sharing that group
    work_f4 = gaps_dir_with([
        gap("slice.widget-a", "widget.save.r.keep-name", source="be:widgetBackend.ts \"keep\""),
        gap("slice.widget-a", "widget.save.t.confirm-note", source="fe:widgetUi.tsx \"confirm\""),
        gap("slice.widget-b", "widget.delete.r.confirm", source="be:widgetBackend.ts \"x\""),
    ])
    groups_f4, ungrouped_f4 = pick.build_batch(
        [{"ticket": "T-A", "slice": "slice.widget-a"}, {"ticket": "T-B", "slice": "slice.widget-b"}],
        work_f4, actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    g_aid_f4 = find_group(groups_f4, "automation", AID)
    ok("fix 4: a group's is_ui is true once any of its own rows is frontend-sourced",
       g_aid_f4["is_ui"] is True and sorted(g_aid_f4["tickets"]) == ["T-A", "T-B"])
    ok("fix 4: but ui_tickets names only the ticket that put a frontend row there -- T-B's own "
       "row never touched the UI and must not be listed",
       g_aid_f4["ui_tickets"] == ["T-A"])
    ok("fix 5: the group's actions list carries each resolved action's job value",
       sorted(g_aid_f4["actions"], key=lambda a: a["id"]) ==
       [{"id": "widget.delete", "value": None}, {"id": "widget.save", "value": "save_widget"}])
    ok("no row of this scenario was left ungrouped", not ungrouped_f4)

    # review fix 3: a frontend-sourced row inside an AUTOMATION group ("widget.save.t.confirm-note")
    # shows its OWN work as "ui" on its gaps entry, even though the group itself (and its OTHER
    # row, the be: one) stays work "automation" -- this is the "7 fe fixes inside the Schedule
    # save automation group" case from real data.
    by_bid_f4 = {g["book_id"]: g for g in g_aid_f4["gaps"]}
    ok("review fix 3: a backend-sourced row in an automation group keeps the group's own work",
       by_bid_f4["widget.save.r.keep-name"]["work"] == "automation")
    ok("review fix 3 (blocking): a frontend-sourced row in the SAME automation group is "
       "tagged work 'ui' on itself, never 'automation' -- a reader must see it is the frontend "
       "side of the fix without re-deriving it from the source line",
       by_bid_f4["widget.save.t.confirm-note"]["work"] == "ui")
    ok("review fix 3: the group's own work field stays the backend kind, not overridden to ui "
       "just because one of its rows is frontend-sourced",
       g_aid_f4["work"] == "automation")
    ok("review fix 3: the group carries a ui_rows count of exactly its own frontend-sourced "
       "rows -- one of the two rows here, not both",
       g_aid_f4["ui_rows"] == 1)

    # review fix 4: a gaps entry carries the gap row's OWN id (never the same as its book id in
    # this sample) and its kind, with book_id kept as its own separate field.
    ok("review fix 4: a gaps entry's id is the gap row's own id, not a copy of its book_id",
       by_bid_f4["widget.save.r.keep-name"]["id"] != by_bid_f4["widget.save.r.keep-name"]["book_id"]
       and by_bid_f4["widget.save.r.keep-name"]["book_id"] == "widget.save.r.keep-name")
    ok("review fix 4: a gaps entry carries its own kind field too", "kind" in by_bid_f4["widget.save.r.keep-name"])

    # ---------------------------------------------------------- fix 6: version from disk,
    # not the (stale) inventory snapshot
    work_f6 = gaps_dir_with([gap("slice.widget-ver", "widget.save.r.keep-name", source="be:x.ts \"x\"")])
    groups_f6, _ = pick.build_batch(
        [{"ticket": "T-VER", "slice": "slice.widget-ver"}], work_f6, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",), workflow_dir=wf_dir)
    g_ver = find_group(groups_f6, "automation", AID)
    ok("fix 6: with a workflow dir to read, the real on-disk version wins, and the stale "
       "inventory version is kept alongside it, not silently dropped",
       g_ver["version"] == 7 and g_ver["inventory_version"] == 3)

    groups_f6b, _ = pick.build_batch(
        [{"ticket": "T-VER2", "slice": "slice.widget-ver"}], work_f6, actions_by_id, automations_by_id, BOOK_TEXT,
        tests_dir, {}, ("confirmed",), workflow_dir=None)
    g_ver2 = find_group(groups_f6b, "automation", AID)
    ok("fix 6: with no workflow dir to read, the inventory version is used and not relabeled",
       g_ver2["version"] == 3 and "inventory_version" not in g_ver2)

    # ---------------------------------------------------------- a ticket that waits on the PM, or is too big
    def pick_one(edits, row):
        """build_batch over the sample book (with these edits) for one ticket of one gap row.
        Returns (the ticket's ungrouped reason or None, whether a group holds it)."""
        book_text = pick.BookText(tb.copy_book(edits))
        work_t = gaps_dir_with([dict(row, slice="slice.taskboard-one")])
        groups_t, ungrouped_t = pick.build_batch(
            [{"ticket": "T-ONE", "slice": "slice.taskboard-one"}], work_t, actions_by_id, automations_by_id,
            book_text, tests_dir, {}, ("confirmed",))
        reason = next((u["reason"] for u in ungrouped_t if u["ticket"] == "T-ONE"), None)
        return reason, any("T-ONE" in g["tickets"] for g in groups_t)

    rule_row = gap("", "task.remind.r.mail-fails", source="fe:web/Reminders.tsx \"retry\"")
    reason, grouped_t = pick_one([tb.ONE_WAY_QUESTION], rule_row)
    ok("a ticket whose rule an open main one-way question blocks is held back, naming the question",
       reason is not None and "waits on the PM: q.remind-retry" in reason and "/next-step" in reason and not grouped_t)
    ok("the same rule with a two-way question is picked", pick_one([tb.TWO_WAY_QUESTION], rule_row) == (None, True))
    ok("an answered one-way question does not hold the ticket back",
       pick_one([tb.ONE_WAY_QUESTION, tb.ANSWERED], rule_row) == (None, True))
    label_row = gap("", "label.l.source", source="fe:web/LabelAdmin.tsx \"source\"")
    ok("an edge one-way question on a feature at depth small does not hold the ticket back",
       pick_one([tb.LABEL_ONE_WAY_EDGE], label_row) == (None, True))

    action_row = gap("", "task.remind", source="fe:web/Reminders.tsx \"send\"", kind="missing-action")
    reason, grouped_t = pick_one(tb.more_main_rules(9), action_row)
    ok("a missing-action row on an action with 11 main rules is too big: held back with the cap and the fix",
       reason == "too big: reaches 11 book rules, at most 10. /next-step's split step splits its action into one action per trigger (check R39)."
       and not grouped_t)
    ok("an action with 10 main rules is not too big", pick_one(tb.more_main_rules(8), action_row) == (None, True))
    reason, _ = pick_one(tb.more_main_rules(9) + [tb.ONE_WAY_QUESTION], action_row)
    ok("a ticket that waits and is also too big is told it waits first", reason and reason.startswith("waits on the PM"))

    # ---------------------------------------------------------- the whole CLI, end to end
    with tempfile.TemporaryDirectory() as d:
        tickets_path = os.path.join(d, "tickets.json")
        with open(tickets_path, "w") as f:
            json.dump(tickets, f)
        out_path = os.path.join(d, "batch.json")
        book_dir = os.path.join(d, "book")
        os.makedirs(os.path.join(book_dir, "widget"))
        with open(os.path.join(book_dir, "widget", "save.md"), "w") as f:
            f.write(
                "---\nid: widget.save\nkind: action\nthing: widget\nverb: update\nstatus: today\n---\n\n"
                "# Save a widget\n\n"
                "#### widget.save.r.keep-name\n"
                "**The system shall** keep the widget's name on save.\n\n"
                "```rule\nid: widget.save.r.keep-name\nstatus: today\n"
                "sources:\n  - fe:fake.ts \"keep the name\"\n```\n"
            )
        nothing_path = os.path.join(d, "nothing_in_progress.json")
        with open(nothing_path, "w") as f:
            json.dump([], f)
        cli = [sys.executable, os.path.join(HERE, "pick.py"), "--tickets", tickets_path, "--out", out_path,
               "--work", work, "--book", book_dir, "--inventory", inv_path, "--tests-dir", tests_dir,
               "--app-data", d, "--workflow-dir", os.path.join(d, "no-such-workflow-dir"), "--filed", nothing_path]
        rc = subprocess.run(cli, capture_output=True, text=True)
        ok("#187: a run that does not say what is being built elsewhere is refused, never run blind",
           rc.returncode == 2 and "--in-progress" in rc.stderr)
        rc = subprocess.run(cli + ["--in-progress", nothing_path], capture_output=True, text=True)
        ok(f"the CLI runs end to end and exits 0 (stderr: {rc.stderr.strip()[-300:]})", rc.returncode == 0)
        batch = json.load(open(out_path))
        ok("the written batch.json has the same shape build_batch returned directly",
           {(g["work"], g["automation"] or g["object"] or g["action"]) for g in batch["groups"]}
           == {(g["work"], g["automation"] or g["object"] or g["action"]) for g in groups}
           and len(batch["ungrouped"]) == len(ungrouped))
        ok("fix 10: the written batch.json carries no unplaced_rows field any more -- an "
           "unplaced row now holds its WHOLE ticket back in ungrouped instead",
           "unplaced_rows" not in batch)
        in_progress_path = os.path.join(d, "in_progress.json")
        with open(in_progress_path, "w") as f:
            json.dump([{"ticket": "OTHER-1", "slice": "slice.widget-delete"}], f)
        rc = subprocess.run(cli + ["--in-progress", in_progress_path], capture_output=True, text=True)
        held = {u["ticket"]: u["reason"] for u in json.load(open(out_path))["ungrouped"]}
        ok(f"#791: --in-progress holds back W-SAVE, whose automation OTHER-1 holds (stderr: {rc.stderr.strip()[-200:]})",
           rc.returncode == 0 and "held by OTHER-1" in held.get("W-SAVE", ""))

        def pick_with(in_progress_rows):
            with open(in_progress_path, "w") as f:
                json.dump(in_progress_rows, f)
            return subprocess.run(cli + ["--in-progress", in_progress_path], capture_output=True, text=True)

        rc = pick_with([{"key": "OTHER-2", "status": "In Dev"}])
        ok("planted: a row read with no customFields stops the run, naming the ticket and the fix",
           rc.returncode == 2 and "OTHER-2" in rc.stderr and "customFields" in rc.stderr)
        rc = pick_with([{"key": "OTHER-3", "status": "In Dev", "book_id": "module.widget"}])
        held = {u["ticket"]: u["reason"] for u in json.load(open(out_path))["ungrouped"]}
        ok("planted: a module ticket in progress holds back W-SAVE, whose automation its module's rows name",
           rc.returncode == 0 and "held by OTHER-3" in held.get("W-SAVE", ""))
        rc = pick_with([{"key": "OTHER-4", "status": "In Dev", "customFields": {}}])
        batch = json.load(open(out_path))
        ok("planted: a ticket with no Book id goes on, and both batch.json and stderr name it",
           rc.returncode == 0 and [u["ticket"] for u in batch["in_progress_unknown"]] == ["OTHER-4"]
           and "OTHER-4" in rc.stderr)

        # ---------------------------------- an edge ticket in no list of the batch: In QA, or waiting elsewhere
        filed_path = os.path.join(d, "filed.json")
        plain_tickets_path = os.path.join(d, "plain_tickets.json")
        with open(plain_tickets_path, "w") as f:
            json.dump([{"key": "W-PLAIN", "customFields": {"Book id": "slice.widget-move"}}], f)

        def pick_filed(filed_rows, tickets=plain_tickets_path, work_folder=work_both):
            with open(filed_path, "w") as f:
                json.dump(filed_rows, f)
            return subprocess.run(
                [*cli, "--in-progress", nothing_path, "--filed", filed_path, "--tickets", tickets, "--work", work_folder],
                capture_output=True, text=True)

        for status in ("In QA", "Done", "Dev Todo"):
            rc = pick_filed([{"key": "W-EDGE", "status": status, "customFields": {"Book id": "slice.widget-move-edge"}}])
            batch = json.load(open(out_path))
            ok(f"planted: an edge ticket {status} keeps the row from the plain ticket "
               f"(rc {rc.returncode}, {rc.stderr.strip()[-160:]}, got {rows_given(batch.get('groups', []))})",
               rc.returncode == 0 and not batch["groups"] and [u["ticket"] for u in batch["ungrouped"]] == ["W-PLAIN"])
        rc = pick_filed([{"key": "W-PLAIN", "status": "Dev Todo", "customFields": {"Book id": "slice.widget-move"}}])
        batch = json.load(open(out_path))
        ok(f"with no edge ticket in --filed, the plain ticket holds the edge row (got {rows_given(batch['groups'])})",
           rc.returncode == 0 and rows_given(batch["groups"]) == [("W-PLAIN", "widget.delete.r.confirm")])
        rc = pick_filed([{"key": "OTHER-5", "status": "In QA", "customFields": {"Book id": "slice.widget-delete"}}],
                        tickets_path, work)
        batch = json.load(open(out_path))
        ok(f"a ticket in --filed holds no backend item: only --in-progress does (got {batch['ungrouped']})",
           rc.returncode == 0 and not any("held by" in u["reason"] for u in batch["ungrouped"]))
        rc = pick_filed([{"key": "OTHER-6", "status": "In QA"}])
        ok("planted: a --filed row read with no customFields stops the run, naming the ticket",
           rc.returncode == 2 and "OTHER-6" in rc.stderr and "customFields" in rc.stderr)
        no_filed = [c for c in cli if c not in ("--filed", nothing_path)]
        rc = subprocess.run(no_filed + ["--in-progress", nothing_path], capture_output=True, text=True)
        ok("a run that does not say which tickets are on file is refused", rc.returncode == 2 and "--filed" in rc.stderr)

    # ------------------------------------------- each kind of work has one way to be tested, in one table
    skill = open(os.path.join(HERE, "..", "SKILL.md"), encoding="utf-8").read()
    table = skill.split("### How each kind of change is tested", 1)[1].split("\n## ", 1)[0]
    by_work = [line.split("|")[1].strip().strip("`") for line in table.splitlines()
               if line.startswith("| `") and "| `work` in `batch.json` |" in line]
    ok(f"SKILL.md's test table has one row per kind in WORK_KINDS (got {by_work})",
       sorted(by_work) == sorted(pick.WORK_KINDS) and len(by_work) == len(set(by_work)))

    # planted: a new kind of work (an AI prompt) that no row of the table names. Its ticket is not
    # placed, and the reason names the kind, so it never takes the test of the nearest kind.
    work_new = gaps_dir_with([gap("slice.widget-move", "screen.widgets.c.move", source='fe:app/src/widgets.tsx "move"')])
    real_work_for_row = pick.work_for_row
    pick.work_for_row = lambda row, automation, callables=None: ("ai prompt", "widget-helper")
    try:
        groups_new, ungrouped_new = pick.build_batch([{"ticket": "W-NEW", "slice": "slice.widget-move"}], work_new,
                                                     actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {},
                                                     ("confirmed",))
    finally:
        pick.work_for_row = real_work_for_row
    ok(f"planted: a row of a kind with no test way holds its ticket back, naming the kind (got {ungrouped_new})",
       not groups_new and [u["ticket"] for u in ungrouped_new] == ["W-NEW"]
       and "work 'ai prompt' has no way to be tested" in ungrouped_new[0]["reason"])
    groups_ok, ungrouped_ok = pick.build_batch([{"ticket": "W-NEW", "slice": "slice.widget-move"}], work_new,
                                               actions_by_id, automations_by_id, BOOK_TEXT, tests_dir, {}, ("confirmed",))
    ok("the same row as a listed kind (ui) is placed", not ungrouped_ok and [g["work"] for g in groups_ok] == ["ui"])

    print(f"all pick tests passed ({checks} checks)")


if __name__ == "__main__":
    main()
