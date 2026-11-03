"""Shared by dev-loop's ticket scripts (`sync_atlas.py`, `slices_for.py`) and the loops that load them.

They never read the book or the gaps file a second way: it imports write-prd's book
reader the same as every other line skill, and it reads `<work>/gaps/gaps.json` the same
shape `scan-gaps` writes.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if os.path.isdir(BOOK_SCRIPTS) and BOOK_SCRIPTS not in sys.path:
    sys.path.insert(0, BOOK_SCRIPTS)

try:
    from ids import shape as _id_shape  # noqa: E402  (write-prd's id grammar)
except ImportError:  # pragma: no cover -- write-prd not beside this skill
    _id_shape = None
import levels  # noqa: E402  (write-prd's levels.py: a gap's level and the ticket each row goes to)

DOOR_SEVERITIES = {"law", "one-way-door", "privacy", "part-way"}
NORMAL_SEVERITY = "normal"
# shapes (write-prd's ids.py) that name a screen control or a screen-text rule directly --
# a gap row with a book id of either shape is a gap a person SEES, not only a backend change.
SCREEN_ID_SHAPES = {"control", "screen-text"}

# Atlas facts. They come from the app's product-book.json (`atlas.*`, see SETTINGS.md), never
# from this file, and are never guessed. Statuses, fields and options are held by the name the
# board shows, because the tracker's list tool returns names and its batch tools take them.
# The names below (ATLAS_TEAM_ID, ATLAS_STATUS, ...) are read when first used, so a missing
# key stops with a plain message at the place it is needed.
# statuses sync_atlas.py set automatically and may therefore move again automatically; any
# other status (In Dev, Dev Review, Done, Dev Blocked) means a person already picked up the
# ticket, and an automatic sync must never move it back.
AUTO_SET_STATUSES = {"dev-todo", "design-todo", "awaiting-pm"}

_PLUGIN_SCRIPTS = os.path.join(os.path.dirname(SKILLS), "scripts")
if os.path.isdir(_PLUGIN_SCRIPTS) and _PLUGIN_SCRIPTS not in sys.path:
    sys.path.insert(0, _PLUGIN_SCRIPTS)
import settings as _settings  # noqa: E402  (the plugin's product-book.json reader)

_FIND_TEAM = "run fetch_teams"
_FIND_STATUS = "run fetch_statuses with the team id"
_FIND_FIELD = "run fetch_custom_fields with the team id"
_FIND_PROJECT = "run fetch_projects"

# constant name -> (settings key, how to find the value, what it holds)
_ATLAS_KEYS = {
    "ATLAS_TEAM_ID": ("atlas.team_id", _FIND_TEAM, "value"),
    "ATLAS_TEAM_PREFIX": ("atlas.ticket_prefix", _FIND_TEAM, "value"),
    "PM_LOOP_PROJECT_ID": ("atlas.project_id", _FIND_PROJECT, "value"),
    "ATLAS_STATUS": ("atlas.statuses", _FIND_STATUS, "map"),
    "ATLAS_BOOK_ID_FIELD": ("atlas.fields.book_id", _FIND_FIELD, "value"),
    "ATLAS_SEVERITY_FIELD": ("atlas.fields.severity", _FIND_FIELD, "value"),
    "ATLAS_AREA_FIELD": ("atlas.fields.area", _FIND_FIELD, "value"),
    "ATLAS_DEV_CATEGORY_FIELD": ("atlas.fields.dev_category", _FIND_FIELD, "value"),
    "ATLAS_CATEGORY_FIELD": ("atlas.fields.category", _FIND_FIELD, "value"),
    "ATLAS_SEVERITY_OPTION": ("atlas.options.severity", _FIND_FIELD, "map"),
    "ATLAS_DEV_CATEGORY_OPTION": ("atlas.options.dev_category", _FIND_FIELD, "map"),
    "ATLAS_CATEGORY_OPTION": ("atlas.options.category", _FIND_FIELD, "map"),
    "ATLAS_AREA_OPTION_BY_PART": ("atlas.options.area_by_part", _FIND_FIELD, "optional map"),
}


# each options map in product-book.json, and the field whose live choices it must name
_OPTIONS_OF_FIELD = {
    "ATLAS_SEVERITY_OPTION": "ATLAS_SEVERITY_FIELD",
    "ATLAS_DEV_CATEGORY_OPTION": "ATLAS_DEV_CATEGORY_FIELD",
    "ATLAS_CATEGORY_OPTION": "ATLAS_CATEGORY_FIELD",
    "ATLAS_AREA_OPTION_BY_PART": "ATLAS_AREA_FIELD",
}


def settings_not_live(replies):
    """What product-book.json names that the tracker does not hold as a live choice now.

    `replies` is the tracker's custom-fields read for the team (fetch_custom_fields with the team
    id, which also returns the workspace fields), saved as one reply or a list of every page in
    order. Each reply is {"fields": [{"name", "archived", "options": [{"label", "archived"}]}],
    "hasMore", "truncated": {"fields", "options"}}. A name in the settings was copied once from a
    board that people keep changing, so it is checked against this read every run.
    Returns one line per fault; [] when every name is live."""
    replies = replies if isinstance(replies, list) else [replies]
    if not replies or not all(isinstance(r, dict) and isinstance(r.get("fields"), list) for r in replies):
        return ["the live fields file is not the tracker's custom-fields reply (a 'fields' list per page)"]
    bad = []
    for n, r in enumerate(replies, 1):
        cut = r.get("truncated") or {}
        if cut.get("fields") or cut.get("options"):
            bad.append(f"page {n} of the live fields is cut short (truncated); read it again with a smaller limit")
    if replies[-1].get("hasMore"):
        bad.append("the live fields have more pages (hasMore); save every page, in order")
    live = {f.get("name"): {o.get("label") for o in f.get("options") or [] if not o.get("archived")}
            for r in replies for f in r["fields"] if not f.get("archived")}
    for const, (key, how, kind) in _ATLAS_KEYS.items():
        if not const.endswith("_FIELD"):
            continue
        name = atlas_setting(const)
        if name not in live:
            bad.append(f"field '{name}' ({key}) is not a live field of the team")
    for opts, fconst in _OPTIONS_OF_FIELD.items():
        name = atlas_setting(fconst)
        if name not in live:
            continue
        for k, label in atlas_setting(opts).items():
            if label not in live[name]:
                bad.append(f"option '{label}' ({_ATLAS_KEYS[opts][0]}.{k}) is not a live choice of '{name}'; "
                           f"live: {', '.join(sorted(live[name])[:8]) or 'none'}")
    return bad


class AtlasKeyMissing(SystemExit):
    """Stops the run with a plain message that names the missing settings key."""


def missing_message(key, how):
    return ("Atlas setting '%s' is not set in product-book.json. Add it, then run again. "
            "To find the value, %s in Atlas. SETTINGS.md says what the key means." % (key, how))


class _AtlasMap(dict):
    """A map from product-book.json. A name that is not in it stops with a plain message."""

    def __init__(self, data, key, how):
        super().__init__(data)
        self._key, self._how = key, how

    def __missing__(self, name):
        raise AtlasKeyMissing(missing_message("%s.%s" % (self._key, name), self._how))


# A tracker id: an optional short prefix and a long run of hex digits, with no space. The board
# never shows a status, field or option name like that.
_ID_SHAPE = re.compile(r"^(?:[A-Za-z]{1,4}_)?[0-9a-fA-F]{16,}$")
_HOLDS_NAMES = set(_ATLAS_KEYS) - {"ATLAS_TEAM_ID", "ATLAS_TEAM_PREFIX", "PM_LOOP_PROJECT_ID"}


class AtlasSettingIsId(SystemExit):
    """Stops the run when a setting that holds a board name still holds an id (the old form)."""


def _refuse_ids(key, how, value):
    pairs = value.items() if isinstance(value, dict) else [(None, value)]
    for k, v in pairs:
        if isinstance(v, str) and _ID_SHAPE.match(v.strip()):
            where = key if k is None else "%s.%s" % (key, k)
            raise AtlasSettingIsId(
                "Setting '%s' in product-book.json holds '%s', which looks like an id. This setting "
                "now holds the name the board shows, not the id, so an id matches no ticket. Put the "
                "name there: %s in the tracker. SETTINGS.md says what the key means." % (where, v, how))


def atlas_setting(constant):
    """The value of one ATLAS_* constant, read from product-book.json each time."""
    key, how, kind = _ATLAS_KEYS[constant]
    s = _settings.load()
    value = (s.get(key) or {}) if kind == "optional map" else s.get(key)
    if kind != "optional map" and value in (None, "", {}, []):
        raise AtlasKeyMissing(missing_message(key, how))
    if constant in _HOLDS_NAMES:
        _refuse_ids(key, how, value)
    return _AtlasMap(value, key, how) if kind in ("map", "optional map") else value


def __getattr__(name):  # module-level, read when first used (PEP 562)
    if name in _ATLAS_KEYS:
        return atlas_setting(name)
    raise AttributeError("module %r has no attribute %r" % (__name__, name))


def ticket_status_key(row):
    """One list-tool row's status as this line's plain key ("done", "dev-todo", ...). The row
    holds the status name, and atlas.statuses maps each key to a name. Another name is
    "unknown:<name>"."""
    by_name = {name.lower(): key for key, name in atlas_setting("ATLAS_STATUS").items()}
    name = row.get("status") or ""
    return by_name.get(name.lower(), f"unknown:{name}")


def ticket_field(row, constant):
    """One custom field's value on a list-tool row, which keys custom fields by field name."""
    return (row.get("customFields") or {}).get(atlas_setting(constant))


def ticket_book_id(row):
    return ticket_field(row, "ATLAS_BOOK_ID_FIELD")


def work_folder_name():
    """The work folder's name from product-book.json (`folders.work`), for messages."""
    return _settings.load().get("folders.work") or "prd-work"


def area_option_for(gap_rows):
    """The Area option name for a slice, from its gaps' own book `part`.

    A slice's gaps all come from `scan-gaps`, which already stamps each row with the book
    part it was found in; this never re-derives the part from the module name, because
    two modules can share a part and one module's slices are not guaranteed to agree if a
    row's part were guessed instead of read.
    """
    parts = {r.get("part") for r in gap_rows if r.get("part")}
    if len(parts) != 1:
        return None  # mixed or unknown part: leave Area unset rather than guess
    return atlas_setting("ATLAS_AREA_OPTION_BY_PART").get(parts.pop())


def book_id_of(kind, ident):
    """The value the `book_id` custom field holds for a given fact.

    kind is "module", "slice" or "question"; ident is the module name, the slice id
    (with or without its `slice.` prefix) or the question id (with or without `q.`).
    """
    if kind == "module":
        return f"module.{ident}"
    if kind == "slice":
        return ident if ident.startswith("slice.") else f"slice.{ident}"
    if kind == "question":
        return ident if ident.startswith("q.") else f"q.{ident}"
    raise ValueError(f"unknown book_id kind {kind!r}")

SEVERITY_PRIORITY = {
    "law": "high",
    "one-way-door": "high",
    "privacy": "medium",
    "part-way": "medium",
    "normal": "low",
}


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def gaps_rows(work, statuses=("confirmed",)):
    """All rows of <work>/gaps/gaps.json, filtered to the statuses given."""
    p = os.path.join(work, "gaps", "gaps.json")
    data = read_json(p)
    return [r for r in data["rows"] if r.get("status") in statuses]


def module_of(book_id):
    """The module (thing) name is the first dotted segment of a book id."""
    return book_id.split(".")[0]


def slices_in_module(work, module, statuses=("confirmed",)):
    """Group the confirmed gap rows of this module's slices by slice id.

    Returns {slice_id: [gap_row, ...]}, in the order the rows are first seen. A slice is this
    module's when any of its rows has a `book_id` starting with `<module>.` or equal to
    `<module>` (a thing-level rule counts, a different thing with the same prefix text does
    not). The slice then keeps ALL its rows, even one whose book id names another module, so
    two module runs build the same ticket body for the same slice.
    """
    rows = gaps_rows(work, statuses)
    mine = {r["slice"] for r in rows if module_of(r.get("book_id", "")) == module}
    return levels.ticket_slices([r for r in rows if r["slice"] in mine])


def ticket_priority(level, severity):
    """Atlas priority: the level first, then the harm. A main ticket comes before any edge one."""
    door = severity in DOOR_SEVERITIES
    if level == "main":
        return "urgent" if door else "high"
    return "medium" if door else "low"


def slice_needs_pm(gap_rows):
    """A slice needs a PM answer when any of its gaps has a door severity."""
    return any(r.get("severity") in DOOR_SEVERITIES for r in gap_rows)


def slice_severity(gap_rows):
    """The slice's own severity: the worst (first found) among its gaps' severities."""
    order = ["law", "one-way-door", "privacy", "part-way", "normal"]
    sevs = {r.get("severity") for r in gap_rows}
    for s in order:
        if s in sevs:
            return s
    return "normal"


def slice_title(slice_id):
    """`slice.task-list-create` -> `task-list create` (plain words for the issue title)."""
    body = slice_id[len("slice."):] if slice_id.startswith("slice.") else slice_id
    return body.replace("-", " ")


def module_title(module):
    """`task-list` -> `Task list` (plain words for the parent issue title, id last)."""
    return module.replace("-", " ").replace("_", " ").strip().capitalize()


def touches_screen(gap_rows):
    """True when any of this slice's gap rows names a screen control or a screen-text rule
    directly (its `book_id` has the `control` or `screen-text` shape, write-prd's `ids.shape`).

    This is read off the gap row's own book id -- never guessed from the slice name or the
    module -- because a slice can hold only backend rows (`task.save.r.unique-name`) or only
    screen rows (`screen.task-editor.save-button`), and the two must not be told apart by a
    human-sounding slice slug.
    """
    if _id_shape is None:
        return False
    for r in gap_rows:
        bid = r.get("book_id", "")
        if bid and _id_shape(bid) in SCREEN_ID_SHAPES:
            return True
    return False


def status_for_slice(needs_pm, is_screen_change):
    """The one status rule every ticket loader must agree on: a PM question always wins over
    a screen change (a door the PM has not opened yet is not ready for a designer either)."""
    if needs_pm:
        return "awaiting-pm"
    if is_screen_change:
        return "design-todo"
    return "dev-todo"


def who_starts_for(needs_pm, is_screen_change):
    if needs_pm:
        return "PM"
    if is_screen_change:
        return "Designer"
    return "Dev"


def book_path_for_row(r):
    """The action page path a gap row's own fields point at, e.g. `part-2-tasks/task/clone.md`
    for book id `task.clone.r.name-unique` found in `part-2-tasks` -- "unknown" when the row
    carries no part, so a ticket never claims a path nobody checked."""
    part = r.get("part") or "unknown"
    bid = r.get("book_id", "")
    segs = bid.split(".")
    if part == "unknown" or len(segs) < 2:
        return "unknown"
    thing, verb = segs[0], segs[1]
    return f"{part}/{thing}/{verb}.md"
