#!/usr/bin/env python3
"""dev-loop pick: turn a list of tickets into one batch.json, grouped by work item.

    python3 <plugin>/skills/dev-loop/scripts/pick.py --tickets tickets.json --in-progress in-progress.json --filed filed.json [--out batch.json]

`tickets.json` is a JSON array. pick.py never calls Atlas itself; the caller passes rows it
already read, in any of these shapes:
  - a `list_issues` row with `fields: [customFields]` (`{"key": ..., "customFields": {<field
    name>: <value>}}`), read with `atlas_common.ticket_book_id`;
  - a plain record `{"key": "TB-351", "book_id": "slice.email-template-delete"}`, or the
    same with `ticket`/`slice` (dev-loop's own `batch_plan.py` tickets.json names).
In every shape the one fact pick.py needs is the ticket's readable key and its Book id custom
field (which holds a slice id, `atlas_common.book_id_of("slice", ...)` shape) -- never
re-derived from the title.

For each ticket: read its slice's gap rows (`<book>/data/gaps.json`, `atlas_common`'s
`gaps_rows()`). A plain ticket whose edge ticket is in `--filed`, `--tickets` or `--in-progress` holds main
rows only (`levels.slice_rows`), so one row never goes to both. `--filed` is required: the rows, with
customFields, of every ticket of the team, whatever its status. An edge ticket In QA, Done or waiting
outside this batch is in no other list. Every row is given one piece of work, decided by its `source` and book id first,
and its `kind` only once that finds nothing (`work_for_row`):
  - a row whose book id or source line names an automation already in the UnifyApps inventory
    (its own file under `<backend>/entities/WORKFLOW_DEFINITION/`) is that **automation**'s job,
    keyed by the automation id -- even when the row's own `kind` says the ACTION inside it is
    missing (`missing-action`, `missing-automation-file`): the automation itself exists, so the
    same builder who already owns that file takes this row too, instead of a same-named group
    of its own next to it (6 `email-template.*` rows all citing one CRUD automation's file used
    to make 6 extra groups beside "Email template CRUD" -- now they join it);
  - else a `kind` that says the backend item itself does not exist yet (`missing-action`,
    `missing-automation-file`) is a **new backend item** job:
    - when the row names an automation (`automation_id_for`: a 24-hex id in its `source`, then
      in its `code_does`, else a callable name such as `FIELD_OPTION_WRITE.automationId` looked
      up in the app's `callables.ts`) that this reader finds no automation for, keyed by that id
      alone (`missing automation <id>`; the callable's name is only the group's label) -- so
      the SAME still-missing automation, cited by id, by name or only in `code_does`, from
      several rows or several tickets, lands in one group, not one per citing row;
    - else keyed by the action id (`ids.action_of`) -- but never by a `screen.*` id: a screen
      control or screen id names no particular backend item of its own, so that row is not
      placed (it goes to `ungrouped`, see below) rather than keyed by the screen;
  - else a `be:` row that names an object's own entity file
    (`entities/ENTITY_TYPE/<name>_<n>.json`, no automation behind it) is that **object**'s job,
    keyed by the object's name (`tb_file`);
  - else a row whose fix is in `app/` (a screen control/screen-text id, or a plain `fe:`
    source) is a **UI** job (one shared group, `automation: null`);
  - else the row fits none of these -- it is not placed.

Every `gaps` entry also carries its OWN `work` (one of the four above), the gap row's own
`id` and `kind` (not only its `book_id`), and the row's `keep_near` (the guards, early returns
and why-comments the gap confirmer saw near the quoted line, which the build must keep) -- a row placed in an automation's group because of the
rule above still shows as `work: "new backend item"` on itself when that is what it really is,
and a frontend-sourced row inside an automation group (the group's `is_ui` flag) shows as
`work: "ui"` on itself, so a reader scanning one group's rows sees which of them are backend and
which are the frontend side of the same fix, without re-deriving it. The group itself keeps
`work` as the backend kind it was filed under, plus a `ui_rows` count of how many of its own
rows are frontend-sourced.

A ticket with even one row that is not placed goes to `ungrouped` WHOLE, with every row's own
reason listed, so a ticket is never half-entered into a batch (some rows grouped, others
silently dropped). A ticket with zero gap rows for its slice, or a bad Book id, also goes to
`ungrouped`. So does a ticket with a row on a backend item that a ticket in progress elsewhere also
builds, naming that ticket: two builds of one item from two versions overwrite each other, and one
ticket's unfinished steps can stop the other's deploy. `--in-progress` is required, and holds the rows the
caller read from Atlas, with customFields, of every ticket In Dev, Dev Testing, Dev Blocked or Dev Review,
whoever holds it, the caller's other runs too. A ticket holds its items until In QA, because its saved
version may not be deployed before that. Its gap rows close when its PR opens, so closed rows count too.
An empty list is a real answer: nothing else is in progress. Atlas status is the one record of who is
building what: every run and every person can read it, and a ticket gives its items back when it
moves on, with no lock file to clean up. A ticket named in `--tickets` never holds back another
one there: those are the same batch, and one group gets one builder. The real fix is on the platform
(UnifyApps Headless issue #389: refuse a save made from an old version); until then this is the only
guard across runs and people.

A ticket in progress holds what its rows name. A module ticket (`module.<name>`) holds what its module's
rows name. A UI row names no backend item, so it holds only itself: one row never goes to two builders, and
two rows on one frontend file go ahead. "Cannot tell" never reads as "holds nothing":
  - a row read with no customFields says nothing about the ticket, and the whole read may be wrong, so
    pick.py stops (exit 2);
  - a ticket with no Book id (filed by hand), a Book id no gap row has, or a row that names no item is a
    real ticket that pick.py cannot read. It goes in batch.json's `in_progress_unknown` and on stderr, and
    the run goes on: every other ticket on the board should not stop for it. Each backend brief names it.

Also held back in `ungrouped`: a ticket whose every gap row quotes a line that is no longer in its file
(`quote_gone`: the bug may be fixed already), a ticket whose rules an open one-way question blocks (the PM answers it
in /next-step first), and a ticket that reaches more book rules than one plan can finish (`levels.py`:
`slice_waits_on`, `TICKET_RULES_CAP`).

Each group also carries: its rules' book text and status (`hand-to-nebula`'s `BookText`), the
app's own call shape for the automation (`run_tests.py`'s `app_data_sources()`), and the
automation's existing test rows and setups (`tests/automations/<id>.json`) -- so a builder
brief never has to look any of this up by hand. A rule id that no longer names a single
current rule (an old id now folded into a bigger action, or a whole action/thing id used
directly) never gets that action's or page's TITLE as if it were the rule's text -- a title
can say the opposite of the real rule (`program.delete.r.not-empty`'s old text became
`program.delete.r.asset-used-outside`, a refusal, not "Delete a program and everything in
it"). Instead it gets blank text and a note pointing at its gap row's own `target_says` /
`code_does`, which every `gaps` entry on a group carries for exactly this reason.

Exit 0 once batch.json is written (an "ungrouped" ticket is a reported outcome, not a script
failure). Exit 2 on a bad or empty `--tickets` file, or a bad `--in-progress` or `--filed` file.
"""
import argparse
import importlib.util
import json
import os
import re
import sys
import time

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
PLUGIN = os.path.dirname(SKILLS)
sys.path.insert(0, os.path.join(PLUGIN, "scripts"))
import settings  # noqa: E402

_S = settings.load()
ROOT = str(_S.repo_root)

WORKFLOW_SOURCE = re.compile(r"WORKFLOW_DEFINITION/([0-9a-f]{24})_\d+\.json")
VERSION_FILE = re.compile(r"^([0-9a-f]{24})_(\d+)\.json$")
# a `be:` source naming an object's own entity export file, with no automation behind it --
# e.g. "be:entities/ENTITY_TYPE/task_comment_3.json ..." names the object "task_comment".
ENTITY_SOURCE = re.compile(r"entities/ENTITY_TYPE/([A-Za-z0-9_]+)_\d+\.json")
# a 24-hex automation id named ANYWHERE in a source line -- a WORKFLOW_DEFINITION file path
# (WORKFLOW_SOURCE already catches that shape) or a bare callable id/`automationId` value quoted
# straight out of the frontend's own callables file, e.g. `"automationId: '6ad382...',"`.
# Whole words only, so the hex inside an `e_...` data source id is never read as an automation id.
HEX_ID = re.compile(r"\b[0-9a-f]{24}\b")
# a callable's own name: `export const FIELD_OPTION_WRITE = {` or `FIELD_OPTION_WRITE.automationId`.
CALLABLE_NAME = re.compile(r"\bconst\s+([A-Z][A-Z0-9_]{2,})\b|\b([A-Z][A-Z0-9_]{2,})\.automationId\b")
# one binding of the app's generated callables.ts (the file run_tests.app_data_sources reads)
CALLABLE_BINDING = re.compile(r'export const ([A-Z][A-Z0-9_]*) = \{\s*id: "e_[0-9a-f]{24}",\s*context: \{[^}]*\},'
                              r'\s*automationId: "([0-9a-f]{24})"')
MISSING = "missing automation "
# A ticket's gap rows close when its PR opens, and it holds its items after that. "open" rows have no ticket.
HOLDING_ROW_STATUSES = ("confirmed", "dropped")
# a kind that says the backend item itself does not exist yet -- a "new backend item" job, no
# matter what its source line says (it is typically `fe:`, the caller, since the thing being
# called is exactly what is missing).
BACKEND_ITEM_KINDS = {"missing-action", "missing-automation-file"}
# Every kind of work a row can be. Each kind has one row in SKILL.md's table "How each kind of change
# is tested" (test_pick.py checks the two agree). A row of a kind not listed here is not placed, so a
# new kind never falls back on the test of the kind nearest to it. This order is the order groups print in.
WORK_KINDS = ("automation", "object", "new backend item", "ui")
WORK_ORDER = {w: i for i, w in enumerate(WORK_KINDS)}


def _load_module(name, path):
    """Load one file as a module under `name`, never Python's own plain `import common` --
    two of the modules this script reuses are both named `common.py` (make-decisions' and
    hand-to-nebula's), and a plain import would silently hand back whichever one Python's
    module cache saw first (pm-loop/scripts/common.py already carries this same warning)."""
    if not os.path.exists(path):
        sys.exit(f"pick: cannot find {path!r} -- is this skill still beside write-prd/hand-to-nebula?")
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


fix_group_common = _load_module("pick_fix_group_common", os.path.join(HERE, "atlas_common.py"))
hand_to_nebula_common = _load_module("pick_hand_to_nebula_common", os.path.join(SKILLS, "hand-to-nebula", "scripts", "common.py"))
run_tests = _load_module("pick_run_tests", os.path.join(HERE, "run_tests.py"))

BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if BOOK_SCRIPTS not in sys.path:
    sys.path.insert(0, BOOK_SCRIPTS)
from ids import action_of, shape  # noqa: E402  (write-prd)
import levels  # noqa: E402  (write-prd: the rows one ticket's slice id holds)


def gaps_rows(book, statuses):
    """The gap rows of <book>/data/gaps.json with these statuses (atlas_common's reader)."""
    return fix_group_common.gaps_rows(None, statuses, book=book)


SCREEN_ID_SHAPES = fix_group_common.SCREEN_ID_SHAPES
BookText = hand_to_nebula_common.BookText
app_data_sources = run_tests.app_data_sources


def read_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


# ---------------------------------------------------------------- ticket identity
def _slice_id_or_problem(raw, key):
    """A raw Book id field value into a slice id pick.py can look up gap rows by, or a plain
    problem string when `raw` does not name a slice at all. A module ticket's Book id is
    `module.<name>` (`atlas_common.book_id_of("module", ...)`), not a slice -- turning that
    blindly into `slice.module.<name>` and then reporting "no gap rows found" for that made-up
    id hid what the ticket actually was (a whole module, not one slice)."""
    if raw.startswith("module."):
        return None, f"{key}: book id {raw!r} names a module, not a slice -- pick.py only groups slice tickets"
    if raw.startswith("slice."):
        return raw, None
    return f"slice.{raw}", None


def ticket_key(record):
    return record.get("key") or record.get("ticket") or record.get("identifier")


def ticket_identity(record):
    """(key, slice id, problem) for one ticket record, in whichever of pick.py's input shapes
    it came in. `problem` is None on success, else the reason this record is unusable."""
    # 1. the plain shape pick.py documents: {"key"|"ticket"|"identifier": ..., "book_id"|"slice": ...}
    key = ticket_key(record)
    raw = record.get("book_id") or record.get("slice")
    if key and raw:
        return (key,) + _slice_id_or_problem(raw, key)

    # 2. a list-tool row: {"key": ..., "customFields": {<field name>: <value>}}
    raw = raw or fix_group_common.ticket_book_id(record)
    if not key:
        return None, None, "no ticket key found (no key/ticket/identifier field)"
    if not raw:
        return key, None, f"{key}: no Book id custom field set"
    return (key,) + _slice_id_or_problem(raw, key)


# ---------------------------------------------------------------- the book <-> automation join
def load_inventory(path):
    inv = read_json(path)
    actions_by_id = {a["id"]: a for a in inv.get("actions", [])}
    automations_by_id = {a["id"]: a for a in inv.get("automations", [])}
    return actions_by_id, automations_by_id


def resolve_automation(row, actions_by_id, automations_by_id, callables=None):
    """The automation a gap row's book id names, or None when nothing names one (never guessed).
    Returns (automation dict {id, name, version} | None, how it was found | None, the inventory
    action id this came through | None). The action id is set only when resolution went through
    `ids.action_of` -- never when it came from the row's `source` line naming a workflow file,
    since then no particular action was named. An action with `automation: null` is a record the
    frontend writes itself (write-prd's reader, `record_write`): it names no automation, so the row
    goes by its own source, which for such a write is the frontend (`ui` work)."""
    bid = row.get("book_id", "")
    aid = action_of(bid)
    if aid and aid in actions_by_id:
        a = actions_by_id[aid]
        if not a.get("automation"):
            return None, f"action {aid} is a record the frontend writes, with no automation", aid
        return {"id": a["automation"], "name": a["automation_name"], "version": a["version"]}, f"action {aid}", aid
    m = WORKFLOW_SOURCE.search(row.get("source", ""))
    if m and m.group(1) in automations_by_id:
        a = automations_by_id[m.group(1)]
        return ({"id": a["id"], "name": a["name"], "version": a["version"]},
                f"source line names workflow {m.group(1)}", None)
    if row.get("kind", "") in BACKEND_ITEM_KINDS:
        aid, _name = automation_id_for(row, callables or {})
        if aid in automations_by_id:
            a = automations_by_id[aid]
            return {"id": a["id"], "name": a["name"], "version": a["version"]}, f"row names automation {aid}", None
    return None, None, None


def is_screen_row(row):
    return shape(row.get("book_id", "")) in SCREEN_ID_SHAPES


def is_frontend_row(row):
    """True when this gap row names the frontend directly: a screen control or screen-text id
    (write-prd's own shapes), or a `fe:` source line."""
    return is_screen_row(row) or row.get("source", "").startswith("fe:")


def counts_as_ui(row):
    """True when this row's OWN fix is a frontend one, for marking a group `is_ui` -- a screen
    id, or an `fe:` source, EXCEPT a backend-item-kind row: that row is `fe:`-sourced only
    because the caller lives in `app/`, but the fix itself is a backend item that is not there
    yet to call, so it must never make a "new backend item" group look like a UI job."""
    if row.get("kind", "") in BACKEND_ITEM_KINDS:
        return False
    return is_frontend_row(row)


def object_name(source):
    """The object's own name from a `be:` source naming its entity export file
    (`entities/ENTITY_TYPE/<name>_<n>.json`), or None when the source names something else
    (a workflow file, a frontend file, a reference doc page)."""
    m = ENTITY_SOURCE.search(source or "")
    return m.group(1) if m else None


def callable_ids(app_data):
    """Each callable's name -> its automation id, from `<app_data>/callables.ts`; {} when there is none."""
    path = os.path.join(app_data, "callables.ts")
    if not os.path.exists(path):
        return {}
    with open(path, encoding="utf-8") as fh:
        return dict(CALLABLE_BINDING.findall(fh.read()))


def automation_id_for(row, callables):
    """(automation id, callable name or None) that one gap row names: a 24-hex id in its `source`,
    then in its `code_does`; else a callable name in either, looked up in `callables`.
    (None, None) when it names none."""
    texts = [row.get("source") or "", row.get("code_does") or ""]
    name_of = {aid: name for name, aid in callables.items()}
    for text in texts:
        m = HEX_ID.search(text)
        if m:
            names = [a or b for a, b in CALLABLE_NAME.findall(text)]
            return m.group(0), name_of.get(m.group(0)) or (names[0] if names else None)
    for text in texts:
        for a, b in CALLABLE_NAME.findall(text):
            if (a or b) in callables:
                return callables[a or b], a or b
    return None, None


def item_of(work, key):
    """The backend item a placed row builds: an automation id, existing or still missing, an object's
    name, or a new item's action id. None for a UI row: two branches on one frontend file meet in git,
    where a conflict shows, not in one shared saved copy on the tenant."""
    if work == "ui":
        return None
    return key[len(MISSING):] if key.startswith(MISSING) else key


def in_progress_problems(records):
    """Why the `--in-progress` file cannot be trusted, one line each. A row with no customFields, Book id
    or slice was read without the field: it says nothing about the ticket, and pick.py would find nothing."""
    if not isinstance(records, list):
        return ["it must be a JSON list of ticket rows ([] when nothing is in progress)"]
    problems = []
    for record in records:
        if not isinstance(record, dict) or not ticket_key(record):
            problems.append(f"{json.dumps(record)[:60]} names no ticket key")
        elif not any(field in record for field in ("customFields", "book_id", "slice")):
            problems.append(f"{ticket_key(record)} was read with no customFields, so pick.py cannot see what it "
                            "builds; read the rows with `fields: [customFields]`")
    return problems


def rows_held_by(record, book):
    """(the gap rows one ticket in progress holds, why there are none). A module ticket holds its module's.
    It reads no `filed`: a plain ticket already in progress may be building its slice's edge row, and
    "cannot tell" never reads as "holds nothing"."""
    key, slice_id, problem = ticket_identity(record)
    raw = record.get("book_id") or record.get("slice") or fix_group_common.ticket_book_id(record) or ""
    if raw.startswith("module."):
        slices = fix_group_common.slices_in_module(None, raw[len("module."):], HOLDING_ROW_STATUSES, book=book)
        return [row for rows in slices.values() for row in rows], f"no gap rows found for {raw}"
    if problem:
        return [], problem
    return levels.slice_rows(gaps_rows(book, HOLDING_ROW_STATUSES), slice_id), f"no gap rows found for {slice_id}"


def in_progress_items(records, book, actions_by_id, automations_by_id, callables):
    """({backend item, or a UI row's own id: [tickets in progress that hold it]}, [{ticket, reason}] for each
    ticket pick.py cannot fully read) from the `--in-progress` rows. Read row by row, never through
    build_batch: a ticket build_batch would hold back still has its items open."""
    items, unknown = {}, []
    for record in records:
        key = ticket_key(record)
        rows, why_none = rows_held_by(record, book)
        if not rows:
            unknown.append({"ticket": key, "reason": why_none})
        for row in rows:
            automation, _how, _action = resolve_automation(row, actions_by_id, automations_by_id, callables)
            w, gkey = work_for_row(row, automation, callables)
            if w is None:
                unknown.append({"ticket": key, "reason": f"{row.get('book_id', '')} ({_unplaced_reason(row)})"})
            item = (item_of(w, gkey) or row.get("id")) if w else None
            if item and key not in items.setdefault(item, []):
                items[item].append(key)
    return items, unknown


def _backend_item_key(book_id):
    """The 'new backend item' group key from a row's own book id, once its source named no
    automation id: the action id (`ids.action_of`), or the raw book id when it names no
    two-part action (a thing-level row like a `.history.` or `.keep.` one). Never a `screen.*`
    id -- a screen control or screen id names no particular backend item of its own, so this
    returns None and the row is left for the caller to report as unplaced."""
    key = action_of(book_id) or book_id
    return None if key.startswith("screen.") else key


def work_for_row(row, automation, callables=None):
    """(work, key) for one gap row -- see the module docstring for the four kinds of work and
    the order they are decided in (automation first, then `kind`, then `source`). (None, None)
    when the row fits none of them."""
    if row.get("kind", "") in BACKEND_ITEM_KINDS:
        # the automation itself already exists (resolved above, by book id or by its own
        # source line) -- this row's fix lives in that SAME file, whatever its kind says about
        # the one action inside it.
        if automation:
            return "automation", automation["id"]
        aid, _name = automation_id_for(row, callables or {})
        if aid:
            return "new backend item", MISSING + aid
        key = _backend_item_key(row.get("book_id", ""))
        return ("new backend item", key) if key else (None, None)
    if automation:
        return "automation", automation["id"]
    source = row.get("source", "")
    if source.startswith("be:"):
        obj = object_name(source)
        if obj:
            return "object", obj
    if is_frontend_row(row):
        return "ui", None
    return None, None


def disk_version(automation_id, workflow_dir):
    """The highest version on disk for this automation's `WORKFLOW_DEFINITION/<id>_<n>.json`
    files, or None when none exist there (a checkout with no backend folder, or an automation the
    inventory knows that never wrote a file this reader can see). The inventory's own `version`
    field is a snapshot from whenever the inventory was last built, and goes stale -- Email
    template CRUD read v11 from the inventory while disk already held `_13.json`."""
    try:
        names = os.listdir(workflow_dir)
    except OSError:
        return None
    best = None
    for name in names:
        m = VERSION_FILE.match(name)
        if m and m.group(1) == automation_id:
            v = int(m.group(2))
            if best is None or v > best:
                best = v
    return best


# ---------------------------------------------------------------- per-group extras
def resolve_text(rid, book_text):
    """(text, status, extra, is_old) for one id. `extra` means two different things depending
    on whether `text` came back real: when `text` is set, `extra` is the current id this old id
    was chased to (or None when `rid` already is that id); when `text` is blank, `extra` is the
    page id this id is still found on (or None when the book does not know this id at all).
    `is_old` is true only when `rid` is truly listed in the book's own `old_ids` map -- never
    guessed from `text` coming back blank, since a whole action/thing id used directly, or a
    link or any other id with no rule of its own, is blank for that same reason without ever
    having been an old id of anything.

    Only an id that names a CURRENT rule -- one `quote()` itself returns real text for, or one
    an old id chases to -- gets real text and that rule's own status. Every other id (an old
    id now folded into a bigger action with no rule of its own, or a whole action/thing id used
    directly where a specific rule was meant) gets blank text, never that page's or action's
    TITLE standing in for the rule -- a title can say the opposite of the real rule.
    """
    text = book_text.quote(rid)
    if text:
        return text, book_text.status.get(rid, ""), None, False

    old_rels = book_text.B.get("old_ids", {}).get(rid, [])
    for rel in old_rels:
        current_id = book_text.B.get("pages", {}).get(rel, {}).get("id", "")
        if not current_id or current_id == rid:
            continue
        text2 = book_text.quote(current_id)
        if text2:
            return text2, book_text.status.get(current_id, ""), current_id, False
        # the old id's page still exists but carries no standalone rule text any more --
        # report where it now lives, never that page's title as if it were the rule.
        return "", "", current_id, True

    return "", "", (rid if book_text.has(rid) else None), bool(old_rels)


def rules_for(ids_, book_text):
    out = []
    for rid in ids_:
        text, status, extra, is_old = resolve_text(rid, book_text)
        entry = {"id": rid, "text": text, "status": status}
        if text:
            if extra:
                entry["current_id"] = extra  # rid was an old id; extra is what it is now
        else:
            # never left blank with no note: the real rule text lives on the gap row itself.
            # "old id" only when rid truly is one (a key in the book's own old_ids map) -- a
            # whole action/thing id used directly, or any other id with no rule of its own, is
            # not an old id at all, so it gets its own, correct note instead.
            entry["note"] = ("old id, no single rule now; read target_says on its gap row" if is_old
                              else "action id, not a rule; read target_says on its gap row")
            if extra:
                entry["found_on"] = extra
        out.append(entry)
    return out


def existing_tests_for(automation_id, tests_dir):
    path = os.path.join(tests_dir, f"{automation_id}.json")
    if not os.path.exists(path):
        return {"file": os.path.relpath(path, ROOT), "row_ids": [], "setups_used": []}
    data = read_json(path)
    row_ids = [r.get("id") for r in data.get("rows", [])]
    setups = set()
    for r in data.get("rows", []):
        for step in r.get("steps", []) or []:
            if isinstance(step, dict) and step.get("setup"):
                setups.add(step["setup"])
    return {"file": os.path.relpath(path, ROOT), "row_ids": row_ids, "setups_used": sorted(setups)}


def call_shape_for(automation_id, data_sources):
    entry = data_sources.get(automation_id)
    if not entry:
        return None
    return {"automation_id": automation_id, "data_source_id": entry["id"], "resource_version": entry["version"]}


def _unplaced_reason(row):
    """Why one row named no automation, no object and no screen id."""
    if row.get("kind", "") in BACKEND_ITEM_KINDS and _backend_item_key(row.get("book_id", "")) is None:
        # the row's own book id names a screen control or screen, not a particular backend
        # item -- never keyed by that screen id (it would silently mix unrelated missing
        # automations into one "screen" group); a person must say which backend item it means.
        return "screen row names no backend item; a person must say which"
    source = row.get("source", "")
    if source.startswith("be:"):
        return f"backend row, no automation or object in it found: {source}"
    return f"no automation, object or screen id found for this row: {source}" if source \
        else "no automation, object or screen id found for this row (no source line either)"


# ---------------------------------------------------------------- the grouping itself
QUOTED_SOURCE = re.compile(r'^(\w+):(\S+)\s+"(.+)"\s*$')


EXPORT_FILE = re.compile(r"^(.+)_(\d+)\.json$")   # a backend export, <id>_<version>.json, as repoint_quotes.py reads it


def newest_export(path):
    """The newest <id>_<version>.json beside a gone export file, or None. sync_items.py keeps only the newest
    version, so after a fix the quoted remind_3.json is gone and remind_4.json is there. Only the same id counts:
    remind_all_7.json is another automation."""
    m = EXPORT_FILE.match(os.path.basename(path))
    folder = os.path.dirname(path)
    if not m or not os.path.isdir(folder):
        return None
    same = [(int(n.group(2)), name) for name in os.listdir(folder)
            for n in [EXPORT_FILE.match(name)] if n and n.group(1) == m.group(1)]
    return os.path.join(folder, max(same)[1]) if same else None


def quote_gone(row, aliases):
    """The file a gap row quotes, when the file is there and the quoted words are not in it: the code changed
    since the row was confirmed, and the bug may already be fixed. A quoted export file that a sync replaced
    (remind_3.json gone, remind_4.json there) is read in its newest version. None when the row quotes nothing
    this can check (no quote, an unknown alias, or a file gone with no newer version). On 2 December 2026 a
    ticket filed 8 hours after its fix ran 31 minutes before check-today found it already true."""
    m = QUOTED_SOURCE.match((row.get("source") or "").strip())
    root = aliases.get(m.group(1)) if m else None
    path = os.path.join(root, m.group(2)) if root else None
    if path and not os.path.isfile(path):
        path = newest_export(path)
    if not path or not os.path.isfile(path):
        return None
    words = m.group(3).replace("\\|", "|").replace('\\"', '"')
    with open(path, encoding="utf-8", errors="replace") as fh:
        return None if words in fh.read() else path


def build_batch(tickets, book, actions_by_id, automations_by_id, book_text, tests_dir, data_sources, statuses,
                 workflow_dir=None, callables=None, in_progress=None, filed=()):
    """Every gap row is given one piece of work (`work_for_row`). A ticket enters a group only
    when EVERY one of its rows found a place -- a ticket with even one unplaced row goes to
    `ungrouped` whole, with every row's own reason, rather than some of its rows landing in
    groups and the rest silently vanishing. A ticket that waits on the PM or reaches too many book rules
    (`levels.py`) is held back whole before any row is placed. `in_progress` maps a backend item to the
    tickets in progress that hold it (`in_progress_items`); a row on one of those items holds its ticket
    back too, unless the ticket holding it is one of `tickets`. `filed` is the slice ids of the tickets on
    file: with `tickets`, they say which edge tickets exist (`levels.slice_rows`), so one row is never given
    to both tickets of a slice."""
    callables = callables or {}
    in_progress = in_progress or {}
    groups = {}         # (work, key) -> group dict
    ungrouped = []
    this_batch = {ticket_identity(record)[0] for record in tickets}
    filed = {*filed, *(ticket_identity(record)[1] for record in tickets)}

    def group_for(w, key, automation):
        gid = (w, key)
        return groups.setdefault(gid, {
            "automation_name": automation["name"] if automation else None,
            "_inventory_version": automation["version"] if automation else None,
            "tickets": [], "is_ui": w == "ui", "_ui_tickets": [],
            "_rule_ids": [], "_gaps": [], "_actions": {},
        })

    for record in tickets:
        key, slice_id, problem = ticket_identity(record)
        if problem:
            ungrouped.append({"ticket": key or "(unknown)", "reason": problem})
            continue

        rows = levels.slice_rows(gaps_rows(book, None), slice_id, statuses, filed)
        if not rows:
            ungrouped.append({"ticket": key, "reason": f"no {'/'.join(statuses)} gap rows found for slice {slice_id}"})
            continue

        gone = [quote_gone(r, book_text.B.get("aliases", {})) for r in rows]
        if all(gone):
            ungrouped.append({"ticket": key, "reason": "the line every gap row quotes is gone from "
                              + ", ".join(sorted({os.path.relpath(g, ROOT) for g in gone}))
                              + ": the bug may be fixed already. Run check-today's Step 4 (is it already true?), or "
                              "repoint the quote, before this ticket enters a batch"})
            continue
        waits_on = levels.slice_waits_on(book_text.B, rows)
        if waits_on:
            ungrouped.append({"ticket": key, "reason": fix_group_common.waits_words(waits_on)})
            continue
        reached = len(levels.slice_rules(book_text.B, rows))
        if reached > levels.TICKET_RULES_CAP:
            ungrouped.append({"ticket": key, "reason": fix_group_common.too_big_words(reached)})
            continue

        placements = []   # (work, key, automation, action_id, row) for every placeable row
        stuck = []         # "<book id> (<reason>)" for every row that fits no work at all
        for row in rows:
            automation, _how, action_id = resolve_automation(row, actions_by_id, automations_by_id, callables)
            w, gkey = work_for_row(row, automation, callables)
            if w is None:
                stuck.append(f"{row.get('book_id', '')} ({_unplaced_reason(row)})")
                continue
            if w not in WORK_KINDS:
                stuck.append(f"{row.get('book_id', '')} (work '{w}' has no way to be tested: add it to WORK_KINDS "
                             "and its row to SKILL.md's table \"How each kind of change is tested\")")
                continue
            item = item_of(w, gkey)
            busy = [t for t in in_progress.get(item or row.get("id"), []) if t not in this_batch]
            if busy:
                wait = (f"{w} {item} is held by {', '.join(busy)}; wait until it reaches In QA, so its change is deployed"
                        if item else f"this row is held by {', '.join(busy)}; wait until it leaves Dev Review")
                stuck.append(f"{row.get('book_id', '')} ({wait})")
                continue
            placements.append((w, gkey, automation, action_id, row))

        if stuck:
            # the whole ticket is held back -- its other rows are not placed in groups
            # either, so a ticket never half-enters a batch.
            ungrouped.append({"ticket": key, "reason": f"{len(stuck)} of {len(rows)} row(s) found no work: "
                               + "; ".join(stuck)})
            continue

        for w, gkey, automation, action_id, row in placements:
            rid = row.get("book_id", "")
            g = group_for(w, gkey, automation)
            if w == "new backend item" and not g["automation_name"]:
                g["automation_name"] = automation_id_for(row, callables)[1]
            if key not in g["tickets"]:
                g["tickets"].append(key)
            if rid not in g["_rule_ids"]:
                g["_rule_ids"].append(rid)
            # a row's OWN work: "ui" whenever it is frontend-sourced (even inside an automation
            # or object group, so a reader can tell which of a group's rows are the frontend
            # side of the same fix), else whatever work this row itself was placed under.
            row_work = "ui" if counts_as_ui(row) else w
            g["_gaps"].append({"id": row.get("id", ""), "kind": row.get("kind", ""), "book_id": rid,
                                "work": row_work, "ticket": key, "source": row.get("source", ""),
                                "target_says": row.get("target_says", ""), "code_does": row.get("code_does", ""),
                                "keep_near": row.get("keep_near") or []})
            if counts_as_ui(row):
                g["is_ui"] = True
                if key not in g["_ui_tickets"]:
                    g["_ui_tickets"].append(key)
            if w == "automation" and action_id and action_id in actions_by_id:
                g["_actions"].setdefault(action_id, actions_by_id[action_id].get("job"))

    out_groups = []
    for (w, gkey), g in groups.items():
        aid = gkey if w == "automation" else None
        inv_version = g["_inventory_version"]
        disk_v = disk_version(aid, workflow_dir) if aid and workflow_dir else None
        entry = {
            "work": w,
            "automation": aid,
            "automation_name": g["automation_name"],
            "object": gkey if w == "object" else None,
            "action": gkey if w == "new backend item" else None,
            "version": disk_v if disk_v is not None else inv_version,
            "tickets": g["tickets"],
            "is_ui": g["is_ui"],
            "ui_tickets": g["_ui_tickets"],  # which of `tickets` actually caused is_ui -- not all of them
            "ui_rows": sum(1 for gap in g["_gaps"] if gap["work"] == "ui"),  # how many of its OWN rows
            "actions": [{"id": a, "value": v} for a, v in g["_actions"].items()],
            "rules": rules_for(g["_rule_ids"], book_text),
            "gaps": g["_gaps"],
            "call_shape": call_shape_for(aid, data_sources) if aid else None,
            "existing_tests": existing_tests_for(aid, tests_dir) if aid else None,
        }
        if disk_v is not None and inv_version is not None and disk_v != inv_version:
            entry["inventory_version"] = inv_version
        out_groups.append(entry)
    # stable order: automation groups, then object, then new backend item, UI last
    out_groups.sort(key=lambda g: (WORK_ORDER.get(g["work"], 9), g["automation"] or g["object"] or g["action"] or ""))
    return out_groups, ungrouped


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--tickets", required=True, help="JSON file: a list of ticket records (see module docstring)")
    p.add_argument("--out", default="batch.json", help="where to write the batch (default: ./batch.json)")
    p.add_argument("--statuses", default="confirmed", help="comma list of gap-row statuses to include (default: confirmed)")
    p.add_argument("--book", default=str(_S.folder("book")), help="the book folder, whose data/gaps.json holds the gap rows (default: folders.book)")
    p.add_argument("--inventory", default=os.path.join(str(_S.folder("work")), "inventory.json"),
        help="the code reader's inventory.json (default: <work>/inventory.json, where write-prd's reader writes it)")
    p.add_argument("--tests-dir", default=os.path.join(ROOT, "tests", "automations"))
    p.add_argument("--app-data", default=os.path.join(str(_S.folder("frontend")), "src", "data"))
    p.add_argument("--in-progress", required=True,
                   help="JSON file: the rows, with customFields, of every ticket In Dev, Dev Testing, Dev Blocked or "
                   "Dev Review, whoever holds it, same shapes as --tickets, [] when there are none; a ticket on a "
                   "backend item one of them holds is held back")
    p.add_argument("--filed", required=True,
                   help="JSON file: the rows, with customFields, of every ticket of the team, whatever its status, same "
                   "shapes as --tickets; a plain ticket whose edge ticket is here holds main rows only")
    p.add_argument("--workflow-dir", default=os.path.join(str(_S.folder("backend")), "entities", "WORKFLOW_DEFINITION"),
                   help="where WORKFLOW_DEFINITION/<id>_<n>.json files live, read for the real version")
    args = p.parse_args(argv)

    try:
        tickets = read_json(args.tickets)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"pick: cannot read {args.tickets!r}: {exc}", file=sys.stderr)
        return 2
    if not isinstance(tickets, list) or not tickets:
        print(f"pick: {args.tickets!r} must be a non-empty JSON list of ticket records", file=sys.stderr)
        return 2

    statuses = tuple(s.strip() for s in args.statuses.split(",") if s.strip())
    actions_by_id, automations_by_id = load_inventory(args.inventory)
    book_text = BookText(args.book)
    data_sources = app_data_sources(args.app_data)
    callables = callable_ids(args.app_data)

    rows_read = []
    for path in (args.in_progress, args.filed):
        try:
            rows_read.append(read_json(path))
        except (OSError, json.JSONDecodeError) as exc:
            print(f"pick: cannot read {path!r}: {exc}", file=sys.stderr)
            return 2
        problems = in_progress_problems(rows_read[-1])
        if problems:
            for problem in problems:
                print(f"pick: {path!r}: {problem}", file=sys.stderr)
            return 2
    in_progress_rows, filed_rows = rows_read
    in_progress, unknown = in_progress_items(in_progress_rows, args.book, actions_by_id, automations_by_id, callables)
    this_batch = {ticket_identity(record)[0] for record in tickets}
    unknown = [u for u in unknown if u["ticket"] not in this_batch]

    groups, ungrouped = build_batch(tickets, args.book, actions_by_id, automations_by_id, book_text,
                                     args.tests_dir, data_sources, statuses, args.workflow_dir, callables, in_progress,
                                     {ticket_identity(record)[1] for record in in_progress_rows + filed_rows})

    batch = {"made_at": time.strftime("%Y-%m-%dT%H:%M:%S"), "statuses": list(statuses),
             "groups": groups, "ungrouped": ungrouped, "in_progress_unknown": unknown}
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(batch, fh, indent=2)
        fh.write("\n")

    by_work = {}
    for g in groups:
        by_work[g["work"]] = by_work.get(g["work"], 0) + 1
    counts = ", ".join(f"{n} {w}" for w, n in sorted(by_work.items(), key=lambda kv: WORK_ORDER.get(kv[0], 9)))
    print(f"pick: {len(tickets)} tickets -> {len(groups)} groups ({counts}), {len(ungrouped)} ungrouped -> {args.out}",
          file=sys.stderr)
    for g in groups:
        label = g["automation_name"] or g["object"] or g["action"] or "(UI only)"
        print(f"  [{g['work']}] {label}: {', '.join(g['tickets'])}" + (" [is_ui]" if g["is_ui"] else ""),
              file=sys.stderr)
    for u in ungrouped:
        print(f"  ungrouped: {u['ticket']}: {u['reason']}", file=sys.stderr)
    for u in unknown:
        print(f"  in progress, cannot see all it builds: {u['ticket']}: {u['reason']}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
