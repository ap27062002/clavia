#!/usr/bin/env python3
"""dev-loop pick: turn a list of tickets into one batch.json, grouped by work item.

    python3 <plugin>/skills/dev-loop/scripts/pick.py --tickets tickets.json [--out batch.json]

`tickets.json` is a JSON array. pick.py never calls Atlas itself; the caller passes rows it
already read, in any of these shapes:
  - a full `fetch_issue_details` read (the `{"issue": ..., "customFields": [...]}` shape, or
    the issue dict alone with `customFields` folded in);
  - a `fetch_issues` row (has `properties`, which may hold a compact `cf` dict);
  - a plain record `{"key": "TB-351", "book_id": "slice.email-template-delete"}`, or the
    same with `ticket`/`slice` (dev-loop's own `batch_plan.py` tickets.json names).
In every shape the one fact pick.py needs is the ticket's readable key and its Book id custom
field (which holds a slice id, fix-group's own `book_id_of("slice", ...)` shape) -- read with
`ATLAS_BOOK_ID_FIELD`, never re-derived from the title.

For each ticket: read its slice's gap rows (`<work>/gaps/gaps.json`, `fix-group`'s own
`gaps_rows()`). Every row is given one piece of work, decided by its `source` and book id first,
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
`ungrouped`. So does a ticket with a row on an automation that another person's In Dev ticket
also builds (`--in-dev`, rows the caller read from Atlas), naming that ticket: two builds of one
automation from two versions overwrite each other. The real fix is on the platform (UnifyApps Headless
issue #389: refuse a save made from an old version); until then this is the only guard across
people.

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
failure). Exit 2 on a bad or empty `--tickets` file.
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
# e.g. "be:entities/ENTITY_TYPE/task_comment_3.json:69 ..." names the object "task_comment".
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
# a kind that says the backend item itself does not exist yet -- a "new backend item" job, no
# matter what its source line says (it is typically `fe:`, the caller, since the thing being
# called is exactly what is missing).
BACKEND_ITEM_KINDS = {"missing-action", "missing-automation-file"}
# the order groups print and sort in
WORK_ORDER = {"automation": 0, "object": 1, "new backend item": 2, "ui": 3}


def _load_module(name, path):
    """Load one file as a module under `name`, never Python's own plain `import common` --
    two of the modules this script reuses are both named `common.py` (fix-group's and
    hand-to-nebula's), and a plain import would silently hand back whichever one Python's
    module cache saw first (pm-loop/scripts/common.py already carries this same warning)."""
    if not os.path.exists(path):
        sys.exit(f"pick: cannot find {path!r} -- is this skill still beside write-prd/fix-group/hand-to-nebula?")
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


fix_group_common = _load_module("pick_fix_group_common", os.path.join(SKILLS, "fix-group", "scripts", "common.py"))
hand_to_nebula_common = _load_module("pick_hand_to_nebula_common", os.path.join(SKILLS, "hand-to-nebula", "scripts", "common.py"))
run_tests = _load_module("pick_run_tests", os.path.join(HERE, "run_tests.py"))

BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if BOOK_SCRIPTS not in sys.path:
    sys.path.insert(0, BOOK_SCRIPTS)
from ids import action_of, shape  # noqa: E402  (write-prd)



def __getattr__(name):  # read the book id field when first used, so a missing setting stops only then
    if name == "ATLAS_BOOK_ID_FIELD":
        return fix_group_common.atlas_setting("ATLAS_BOOK_ID_FIELD")
    raise AttributeError("module %r has no attribute %r" % (__name__, name))


gaps_rows = fix_group_common.gaps_rows
SCREEN_ID_SHAPES = fix_group_common.SCREEN_ID_SHAPES
BookText = hand_to_nebula_common.BookText
app_data_sources = run_tests.app_data_sources


def read_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


# ---------------------------------------------------------------- ticket identity
def _book_id_from_fields(fields):
    """The `book_id` custom field's text value from a `customFields` list
    (`fetch_issue_details`'s own shape) or a compact `cf` dict (`fetch_issues`'s own shape)."""
    field_id = fix_group_common.atlas_setting("ATLAS_BOOK_ID_FIELD")
    if isinstance(fields, dict):  # the compact "cf" dict: {fieldId: {"v": [...]} | {"textValue": ...}}
        cell = fields.get(field_id, {})
        val = cell.get("v") if isinstance(cell, dict) else None
        if val is None and isinstance(cell, dict):
            val = cell.get("textValue")
        return val[0] if isinstance(val, list) else val
    for f in fields or []:
        if f.get("id") == field_id or f.get("customFieldId") == field_id or f.get("key") == "book_id":
            v = f.get("value")
            if isinstance(v, dict):
                return v.get("textValue")
            return f.get("textValue")
    return None


def _slice_id_or_problem(raw, key):
    """A raw Book id field value into a slice id pick.py can look up gap rows by, or a plain
    problem string when `raw` does not name a slice at all. A module ticket's Book id is
    `module.<name>` (fix-group's own `book_id_of("module", ...)`), not a slice -- turning that
    blindly into `slice.module.<name>` and then reporting "no gap rows found" for that made-up
    id hid what the ticket actually was (a whole module, not one slice)."""
    if raw.startswith("module."):
        return None, f"{key}: book id {raw!r} names a module, not a slice -- pick.py only groups slice tickets"
    if raw.startswith("slice."):
        return raw, None
    return f"slice.{raw}", None


def ticket_identity(record):
    """(key, slice id, problem) for one ticket record, in whichever of pick.py's input shapes
    it came in. `problem` is None on success, else the reason this record is unusable."""
    # 1. the plain shape pick.py documents: {"key"|"ticket"|"identifier": ..., "book_id"|"slice": ...}
    key = record.get("key") or record.get("ticket") or record.get("identifier")
    raw = record.get("book_id") or record.get("slice")
    if key and raw:
        return (key,) + _slice_id_or_problem(raw, key)

    # 2. a fetch_issues row: {"properties": {...; "identifier", "cf" or "customFields"}}
    props = record.get("properties")
    # 3. a fetch_issue_details read: {"issue": {...}, "customFields": [...], ...} -- customFields
    #    sits beside "issue", not inside it, so fold it in before reading.
    if props is None:
        issue = record.get("issue")
        if issue is not None:
            props = dict(issue)
            props.setdefault("customFields", record.get("customFields", []))
        else:
            props = record

    key = key or props.get("identifier")
    fields = props.get("customFields") if "customFields" in props else props.get("cf")
    raw = raw or _book_id_from_fields(fields)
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
    since then no particular action was named."""
    bid = row.get("book_id", "")
    aid = action_of(bid)
    if aid and aid in actions_by_id:
        a = actions_by_id[aid]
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


def automation_of(work, key):
    """The automation id a placed row builds, existing or still missing; None for an object or UI row."""
    if work == "automation":
        return key
    if work == "new backend item" and key.startswith(MISSING):
        return key[len(MISSING):]
    return None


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
def build_batch(tickets, work, actions_by_id, automations_by_id, book_text, tests_dir, data_sources, statuses,
                 workflow_dir=None, callables=None, in_dev=None):
    """Every gap row is given one piece of work (`work_for_row`). A ticket enters a group only
    when EVERY one of its rows found a place -- a ticket with even one unplaced row goes to
    `ungrouped` whole, with every row's own reason, rather than some of its rows landing in
    groups and the rest silently vanishing. `in_dev` maps an automation id to the In Dev
    tickets (another person's) that build it; a row on one of those automations holds its ticket
    back too."""
    callables = callables or {}
    in_dev = in_dev or {}
    groups = {}         # (work, key) -> group dict
    ungrouped = []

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

        rows = [r for r in gaps_rows(work, statuses) if r.get("slice") == slice_id]
        if not rows:
            ungrouped.append({"ticket": key, "reason": f"no {'/'.join(statuses)} gap rows found for slice {slice_id}"})
            continue

        placements = []   # (work, key, automation, action_id, row) for every placeable row
        stuck = []         # "<book id> (<reason>)" for every row that fits no work at all
        for row in rows:
            automation, _how, action_id = resolve_automation(row, actions_by_id, automations_by_id, callables)
            w, gkey = work_for_row(row, automation, callables)
            if w is None:
                stuck.append(f"{row.get('book_id', '')} ({_unplaced_reason(row)})")
                continue
            busy = [t for t in in_dev.get(automation_of(w, gkey), []) if t != key]
            if busy:
                stuck.append(f"{row.get('book_id', '')} (automation {automation_of(w, gkey)} is In Dev on "
                             f"{', '.join(busy)}; wait for its deploy)")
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
    p.add_argument("--work", default=str(_S.folder("work")), help="the <work> folder (default: folders.work)")
    p.add_argument("--book", default=str(_S.folder("book")), help="the book folder (default: folders.book)")
    p.add_argument("--inventory", default=os.path.join(str(_S.folder("work")), "inventory.json"),
        help="the code reader's inventory.json (default: <work>/inventory.json, where write-prd's reader writes it)")
    p.add_argument("--tests-dir", default=os.path.join(ROOT, "tests", "automations"))
    p.add_argument("--app-data", default=os.path.join(str(_S.folder("frontend")), "src", "data"))
    p.add_argument("--in-dev", help="JSON file: other people's In Dev ticket rows, same shapes as --tickets; "
                   "a ticket on an automation one of them builds is held back")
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

    in_dev = {}
    if args.in_dev:
        try:
            in_dev_rows = read_json(args.in_dev)
        except (OSError, json.JSONDecodeError) as exc:
            print(f"pick: cannot read {args.in_dev!r}: {exc}", file=sys.stderr)
            return 2
        in_dev_groups, _ = build_batch(in_dev_rows, args.work, actions_by_id, automations_by_id, book_text,
                                       args.tests_dir, data_sources, statuses, None, callables)
        for g in in_dev_groups:
            aid = automation_of(g["work"], g["automation"] or g["action"] or "")
            if aid:
                in_dev.setdefault(aid, []).extend(g["tickets"])

    groups, ungrouped = build_batch(tickets, args.work, actions_by_id, automations_by_id, book_text,
                                     args.tests_dir, data_sources, statuses, args.workflow_dir, callables, in_dev)

    batch = {"made_at": time.strftime("%Y-%m-%dT%H:%M:%S"), "statuses": list(statuses),
             "groups": groups, "ungrouped": ungrouped}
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
    return 0


if __name__ == "__main__":
    sys.exit(main())
