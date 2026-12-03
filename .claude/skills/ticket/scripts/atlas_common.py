"""Shared by dev-loop's ticket scripts (`sync_atlas.py`, `slices_for.py`) and the loops that load them.

They never read the book or the gap rows a second way: it imports write-prd's book
reader the same as every other line skill, and it reads the gap rows from `<book>/data/gaps.json`
through write-prd's data.py.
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
    from ids import RESERVED as _NOT_THINGS  # noqa: E402  (first words that start an id that names no thing)
except ImportError:  # pragma: no cover -- write-prd not beside this skill
    _id_shape, _NOT_THINGS = None, ()
import data  # noqa: E402  (write-prd's data.py: the one reader of <book>/data/)
import levels  # noqa: E402  (write-prd's levels.py: a gap's level and the ticket each row goes to)
import parse as book_parse  # noqa: E402  (write-prd's parse.py: the book's targets)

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
AUTO_SET_STATUSES = {"dev-todo", "awaiting-pm"}
# A status key the line no longer has, and the key it now counts as. Boards made before the
# designer step was removed still hold tickets in Design Todo; they are build work, read in place.
OLD_STATUS_KEYS = {"design-todo": "dev-todo"}

_PLUGIN_SCRIPTS = os.path.join(os.path.dirname(SKILLS), "scripts")
if os.path.isdir(_PLUGIN_SCRIPTS) and _PLUGIN_SCRIPTS not in sys.path:
    sys.path.insert(0, _PLUGIN_SCRIPTS)
import settings as _settings  # noqa: E402  (the plugin's product-book.json reader)

_FIND_TEAM = "run fetch_teams"
_FIND_STATUS = "run fetch_statuses with the team id"
_FIND_FIELD = "run fetch_custom_fields with the team id"
_FIND_PROJECT = "run fetch_projects"
_FIND_OWNER = "ask the team who owns each feature, then run fetch_users with each email"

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
    "ATLAS_FEATURE_FIELD": ("atlas.fields.feature", _FIND_FIELD, "optional value"),
    "ATLAS_SEVERITY_OPTION": ("atlas.options.severity", _FIND_FIELD, "map"),
    "ATLAS_DEV_CATEGORY_OPTION": ("atlas.options.dev_category", _FIND_FIELD, "map"),
    "ATLAS_CATEGORY_OPTION": ("atlas.options.category", _FIND_FIELD, "map"),
    "ATLAS_AREA_OPTION_BY_PART": ("atlas.options.area_by_part", _FIND_FIELD, "optional map"),
    "ATLAS_FEATURE_OPTION": ("atlas.options.feature", _FIND_FIELD, "optional map"),
    "ATLAS_ASSIGNEES_BY_FEATURE": ("atlas.assignees_by_feature", _FIND_OWNER, "optional map"),
    "ATLAS_WATCHERS": ("atlas.watchers", _FIND_OWNER, "optional list"),
    "ATLAS_AI_FACTORY_PICKS": ("atlas.ai_factory_picks", "ask who runs AI Factory if it watches this board", "optional value"),
}


# each options map in product-book.json, and the field whose live choices it must name
_OPTIONS_OF_FIELD = {
    "ATLAS_SEVERITY_OPTION": "ATLAS_SEVERITY_FIELD",
    "ATLAS_DEV_CATEGORY_OPTION": "ATLAS_DEV_CATEGORY_FIELD",
    "ATLAS_CATEGORY_OPTION": "ATLAS_CATEGORY_FIELD",
    "ATLAS_AREA_OPTION_BY_PART": "ATLAS_AREA_FIELD",
    "ATLAS_FEATURE_OPTION": "ATLAS_FEATURE_FIELD",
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
        if name is None:  # an optional field this app does not use
            continue
        if name not in live:
            bad.append(f"field '{name}' ({key}) is not a live field of the team")
    for opts, fconst in _OPTIONS_OF_FIELD.items():
        name = atlas_setting(fconst)
        if name is None or name not in live:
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


def _ids_in(key, value):
    """[(setting, value)] for each value of one setting that looks like an id."""
    pairs = value.items() if isinstance(value, dict) else [(None, value)]
    return [(key if k is None else "%s.%s" % (key, k), v) for k, v in pairs
            if isinstance(v, str) and _ID_SHAPE.match(v.strip())]


def _refuse_ids(key, value, s):
    """Stops when this setting holds an id. The stop names every setting that still does, each
    with the read that finds its name, so one pass fixes them all."""
    here = _ids_in(key, value)
    if not here:
        return
    every = [(where, v, how) for c, (k, how, _) in _ATLAS_KEYS.items() if c in _HOLDS_NAMES
             for where, v in _ids_in(k, s.get(k))]
    raise AtlasSettingIsId(
        "Setting '%s' in product-book.json holds '%s', which looks like an id. These settings now hold "
        "the name the board shows, not the id, so an id matches no ticket. Put the name in each one that "
        "still holds an id:\n%s\nTo do it in one step, save those reads to files and run "
        "`python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py names --reads <file> [<file> ...]`. "
        "SETTINGS.md says what each key means."
        % (here[0][0], here[0][1], "\n".join("  - %s holds '%s': %s in the tracker" % e for e in every)))


def names_of_ids(reads):
    """{id: name} from saved tracker reads (fetch_statuses and fetch_custom_fields replies, any number
    of pages): every object in them with an id and a name, or an option's label."""
    out = {}

    def walk(n):
        if isinstance(n, dict):
            name = n.get("name") or n.get("label")
            if isinstance(n.get("id"), str) and isinstance(name, str):
                out[n["id"]] = name
            for v in n.values():
                walk(v)
        elif isinstance(n, list):
            for v in n:
                walk(v)
    walk(reads)
    return out


def ids_to_names(text, reads):
    """(the settings text with each id a name setting holds swapped for its name in the reads, [each
    setting whose id the reads do not hold]). Only those values change, so the file keeps its shape."""
    held = _settings.Settings(json.loads(text), None)
    names, left = names_of_ids(reads), []
    for c in sorted(_HOLDS_NAMES):
        key = _ATLAS_KEYS[c][0]
        for where, v in _ids_in(key, held.get(key)):
            if v in names:
                text = text.replace(json.dumps(v), json.dumps(names[v]))
            else:
                left.append("%s holds '%s', which no read names: %s in the tracker" % (where, v, _ATLAS_KEYS[c][1]))
    return text, left


def atlas_setting(constant):
    """The value of one ATLAS_* constant, read from product-book.json each time."""
    key, how, kind = _ATLAS_KEYS[constant]
    s = _settings.load()
    if kind == "optional list":
        return list(s.get(key) or [])
    if kind == "optional value":
        return s.get(key)
    value = (s.get(key) or {}) if kind == "optional map" else s.get(key)
    if kind != "optional map" and value in (None, "", {}, []):
        raise AtlasKeyMissing(missing_message(key, how))
    if constant in _HOLDS_NAMES:
        _refuse_ids(key, value, s)
    return _AtlasMap(value, key, how) if kind in ("map", "optional map") else value


def __getattr__(name):  # module-level, read when first used (PEP 562)
    if name in _ATLAS_KEYS:
        return atlas_setting(name)
    raise AttributeError("module %r has no attribute %r" % (__name__, name))


def ticket_status_key(row):
    """One list-tool row's status as this line's plain key ("done", "dev-todo", ...). The row
    holds the status name, and atlas.statuses maps each key to a name. An old key reads as the
    key in OLD_STATUS_KEYS. Another name is "unknown:<name>"."""
    by_name = {name.lower(): OLD_STATUS_KEYS.get(key, key) for key, name in atlas_setting("ATLAS_STATUS").items()}
    name = row.get("status") or ""
    return by_name.get(name.lower(), f"unknown:{name}")


def ticket_field(row, constant):
    """One custom field's value on a list-tool row, which keys custom fields by field name."""
    return (row.get("customFields") or {}).get(atlas_setting(constant))


def ticket_book_id(row):
    return ticket_field(row, "ATLAS_BOOK_ID_FIELD")


def tiptap_text(node):
    """Plain text of one Tiptap JSON description or comment (atlas-data-conventions: "Tiptap
    JSON, and the links are often the content"). Every `text` node, in the order written;
    a paragraph, list item or hard break becomes one line break. Accepts a dict, a JSON string,
    or None (an empty description, per the same skill, renders as no text, not `{}`)."""
    if node is None:
        return ""
    if isinstance(node, str):
        try:
            node = json.loads(node)
        except (json.JSONDecodeError, TypeError):
            return node

    out = []

    def walk(n):
        if isinstance(n, dict):
            if n.get("type") == "text":
                out.append(n.get("text", ""))
            elif n.get("type") == "hardBreak":
                out.append("\n")
            for child in n.get("content", []) or []:
                walk(child)
            if n.get("type") in ("paragraph", "listItem"):
                out.append("\n")
        elif isinstance(n, list):
            for item in n:
                walk(item)

    walk(node)
    text = "".join(out)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def work_folder_name():
    """The work folder's name from product-book.json (`folders.work`), for messages."""
    return _settings.load().get("folders.work") or "prd-work"


def book_folder_name():
    """The book's folder name from product-book.json (`folders.book`), for messages."""
    return _settings.load().get("folders.book") or "prd"


def book_folder():
    """The book's folder from product-book.json (`folders.book`), or None when the app has no book yet."""
    path = _settings.load().folder("book")
    return str(path) if path and path.is_dir() else None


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
    if kind in ("feature", "scope"):  # a feature page or scope row id is already a book id
        return ident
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


def gaps_book(work, book=None):
    """The book whose data/gaps.json holds the gap rows: `book` when given, else folders.book of the
    product-book.json around `work`."""
    return book or str(_settings.load(work).folder("book"))


def gaps_rows(work, statuses=("confirmed",), book=None):
    """All rows of <book>/data/gaps.json, filtered to the statuses given. None keeps every row.
    The book is `gaps_book(work, book)`. A book with no gaps file stops, as a missing file always did."""
    book = gaps_book(work, book)
    if not os.path.isfile(data.path(book, "gaps")):
        raise FileNotFoundError(f"no gap rows: {data.path(book, 'gaps')} does not exist")
    return [r for r in data.load(book, "gaps") if statuses is None or r.get("status") in statuses]


def feature_of(gap_rows):
    """The scope row most of a slice's gap rows name (`feat.emails.scope.snippets`), or None.
    A tie goes to the first in sorted order, so two runs agree."""
    counts = {}
    for r in gap_rows:
        if r.get("feature"):
            counts[r["feature"]] = counts.get(r["feature"], 0) + 1
    return max(sorted(counts), key=counts.get) if counts else None


def placing_rows(slice_rows):
    """The rows that place one slice under a feature or a module: its confirmed rows, because filing
    reads those. A slice with none confirmed is placed by all its rows. Pass every row of the slice,
    whatever its status, so every script places it in the same place."""
    return [r for r in slice_rows if r.get("status") == "confirmed"] or slice_rows


def _slices_placed(rows, place, where):
    """The slice ids that `place` (over each slice's `placing_rows`) puts at `where`."""
    by_slice = {}
    for r in rows:
        if r.get("slice"):
            by_slice.setdefault(r["slice"], []).append(r)
    return {sid for sid, rs in by_slice.items() if place(rs) == where}


def slice_scope_row(slice_rows):
    """The one scope row a slice sits under: the one most of its `placing_rows` name, or None."""
    return feature_of(placing_rows(slice_rows))


def slice_feature(slice_rows):
    """The one feature page a slice is filed under: the page of its `slice_scope_row`.
    A slice whose rows name no feature is on `NO_FEATURE`."""
    return feature_page(slice_scope_row(slice_rows)) or NO_FEATURE


def slices_on_feature(rows, feature):
    """The slice ids whose own feature (`slice_feature`) is this feature page. A slice sits under
    one feature only."""
    return _slices_placed(rows, slice_feature, feature)


def slices_in_feature(work, feature, statuses=("confirmed",), book=None):
    """{slice_id: [gap_row, ...]} for the slices on this feature page. A slice keeps all its rows,
    so two feature runs never file the same slice twice."""
    rows = gaps_rows(work, None, book)
    mine = slices_on_feature(rows, feature)
    return levels.ticket_slices([r for r in rows if r.get("slice") in mine], statuses)


# The Book id of the one group ticket that holds slices whose rows name no feature
# (`sync_atlas.py plan-feature --no-feature-group`). Not a book id: no feature page has it.
NO_FEATURE = "no-feature"

# scan-gaps' common.py, loaded by path: this folder has no common.py, but write-prd's might one day.
_SCAN_GAPS_COMMON = os.path.join(SKILLS, "scan-gaps", "scripts", "common.py")
_scan_gaps = None


def _scan_gaps_common():
    global _scan_gaps
    if _scan_gaps is None:
        import importlib.util
        spec = importlib.util.spec_from_file_location("scan_gaps_common", _SCAN_GAPS_COMMON)
        _scan_gaps = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(_scan_gaps)
    return _scan_gaps


def slices_with_no_feature(work, book=None):
    """{slice_id: [gap_row, ...]} for the slices no feature run files: no row of the slice names a
    feature. Read from the list scan-gaps' check R3 prints (`rows_with_no_feature`), not found a
    second way. A row with no feature inside a slice whose other rows name one is filed with them."""
    rows = gaps_rows(work, book=book)
    lost = set(_scan_gaps_common().rows_with_no_feature(rows))
    by_slice = {}
    for r in rows:
        by_slice.setdefault(r["slice"], []).append(r)
    mine = {sid for sid, rs in by_slice.items() if feature_of(rs) is None and any(r["id"] in lost for r in rs)}
    return levels.ticket_slices([r for r in rows if r["slice"] in mine])


def scope_title(scope_id):
    """`feat.emails.scope.delete-archive` -> `Delete archive`: the scope row's own short name."""
    return scope_id.split(".scope.")[-1].replace("-", " ").strip().capitalize()


def module_of(book_id):
    """The module (thing) name is the first dotted segment of a book id."""
    return book_id.split(".")[0]


def slice_module(slice_rows):
    """The one module a slice is filed under: the thing most of its `placing_rows` name. A row whose
    id starts with a word that names no thing (`screen.` for a screen control, `conv.`, `feat.`)
    does not count, unless no row names a thing. A tie goes to the first in sorted order, so
    two runs agree. A slice sits under one module only, as it sits under one feature."""
    heads = [module_of(r.get("book_id", "")) for r in placing_rows(slice_rows)]
    counts = {}
    for h in [h for h in heads if h not in _NOT_THINGS] or heads:
        counts[h] = counts.get(h, 0) + 1
    return max(sorted(counts), key=counts.get) if counts else None


def slices_on_module(rows, module):
    """The slice ids whose own module (`slice_module`) is this module."""
    return _slices_placed(rows, slice_module, module)


def slices_in_module(work, module, statuses=("confirmed",), book=None):
    """Group the rows with these statuses of this module's slices by slice id.

    Returns {slice_id: [gap_row, ...]}, in the order the rows are first seen. A slice is this
    module's when `slice_module` places it here. The slice then keeps ALL its rows, even one whose
    book id names another module, so no two module runs file the same slice.
    """
    rows = gaps_rows(work, None, book)
    mine = slices_on_module(rows, module)
    return levels.ticket_slices([r for r in rows if r.get("slice") in mine], statuses)


def ticket_priority(level, severity):
    """Atlas priority: the level first, then the harm. A main ticket comes before any edge one."""
    door = severity in DOOR_SEVERITIES
    if level == "main":
        return "urgent" if door else "high"
    return "medium" if door else "low"


NOT_A_PERSON = ("", "agent", "none")


def decided_by_person(book, rule_id):
    """True when the book rule's own decision page names a person in `decided_by`, not `agent`.
    The decision page is the one home of that fact (#272). False with no book or no decision."""
    if not book or not rule_id or not os.path.isdir(book):
        return False
    B = parsed_book(book)
    decision = (B["rules"].get(rule_id) or {}).get("decision")
    decided_by = ((B["decisions"].get(decision) or {}).get("decided_by") or "").strip().lower()
    return bool(decision) and decided_by not in NOT_A_PERSON


def row_needs_pm(row, book=None):
    """A gap row needs a PM answer when its severity is a door severity and, with the book, no named
    person has decided its rule yet. A rule decided by `agent`, or with no decision, still waits."""
    return row.get("severity") in DOOR_SEVERITIES and not decided_by_person(book, row.get("book_id"))


def slice_needs_pm(gap_rows, book=None):
    """The slice needs a PM answer when one of its rows does (`row_needs_pm`).
    slices_for.py also holds a slice back for an open one-way question in the book (levels.slice_waits_on)."""
    return any(row_needs_pm(r, book) for r in gap_rows)


def too_big_words(rules):
    """Why a ticket is not filed or picked: it reaches more book rules than levels.TICKET_RULES_CAP."""
    return (f"too big: reaches {rules} book rules, at most {levels.TICKET_RULES_CAP}. "
            "/next-step's split step splits its action into one action per trigger (check R39).")


def waits_words(question_ids):
    """Why a ticket is not picked: one-way questions that block its rules are still open."""
    return f"waits on the PM: {', '.join(question_ids)}. The PM answers them in /next-step first."


def slice_severity(gap_rows):
    """The slice's own severity: the worst (first found) among its gaps' severities."""
    order = ["law", "one-way-door", "privacy", "part-way", "normal"]
    sevs = {r.get("severity") for r in gap_rows}
    for s in order:
        if s in sevs:
            return s
    return "normal"


def module_title(module):
    """`task-list` -> `Task list` (plain words for a feature ticket's title when the board has no Feature option)."""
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


def status_for_slice(needs_pm):
    """The one status rule every ticket loader must agree on: a slice waits on the PM while it
    has an open PM question, and is build work otherwise."""
    return "awaiting-pm" if needs_pm else "dev-todo"


# gap kinds that say the thing is not built at all, so its ticket is a Feature, not a Bug
NOT_BUILT_KINDS = {"missing-action", "missing-screen-control", "missing-automation-file"}


def category_for(gap_rows):
    """The ticket Type key ("Feature" or "Bug") for a slice: Feature only when every gap row
    says something is not built yet. One row about code that exists and is wrong makes it a Bug."""
    kinds = {r.get("kind") for r in gap_rows}
    return "Feature" if kinds and kinds <= NOT_BUILT_KINDS else "Bug"


def feature_page(feature_id):
    """`feat.emails` for `feat.emails.scope.snippets`: the feature page a scope row sits on."""
    return (feature_id or "").split(".scope.")[0] or None


_BOOKS = {}


def parsed_book(book):
    """The book, read once per run by write-prd's parse.py."""
    if book not in _BOOKS:
        _BOOKS[book] = book_parse.parse(book)
    return _BOOKS[book]


def feature_targets(book, feature):
    """[(target id, its row in the Targets table)] for each target the feature's page names under
    "5. Targets". `feature` is a feature page id or a scope row on it. The book is read once per run,
    by write-prd's parse.py. [] with no book, no feature, or a feature page that names no target."""
    page = feature_page(feature)
    if not book or not page or not os.path.isdir(book):
        return []
    B = parsed_book(book)
    return [(t, B["targets"][t]) for t in dict.fromkeys(B["feature_targets"].get(page, [])) if t in B["targets"]]


def target_lines(targets, plain=False):
    """One line per target: what it promises and its number. `plain` leaves the id out."""
    out = []
    for tid, r in targets:
        said = f"{r.get('target', '').strip()}: {r.get('number and unit', '').strip()}"
        out.append(f"- {said}" if plain else f"- `{tid}`: {said}")
    return out


def assignees_for(gap_rows):
    """The people `atlas.assignees_by_feature` names for the slice's feature: the feature most
    of its gap rows name, looked up by its scope row first, then by its feature page. [] when
    the rows name no feature or the feature has no owner set, so a person hands it out."""
    owners = atlas_setting("ATLAS_ASSIGNEES_BY_FEATURE")
    feature = feature_of(gap_rows)
    if not feature:
        return []
    return list(owners.get(feature) or owners.get(feature_page(feature)) or [])


def book_links(paths, book=None):
    """[{url, title}] for book pages, from `app.repo_file_url` (the web address a repo file path
    opens under). Only pages that exist in `book` are linked, so a ticket never links a page
    nobody checked; [] without the setting or the book."""
    base = (_settings.load().get("app.repo_file_url") or "").rstrip("/")
    if not base or not book:
        return []
    folder = os.path.basename(os.path.normpath(book))
    return [{"url": f"{base}/{folder}/{p}", "title": f"Book: {p}"}
            for p in paths if p != "unknown" and os.path.isfile(os.path.join(book, p))]


def book_page_of(book, book_id):
    """The page that defines `book_id`, relative to `book`, read by parse.py: a rule on its action's
    page, a field, state, link, history or keep row on its thing's `00-about.md`. None with no book,
    or when the book does not hold the id. A page is never guessed from the id's shape."""
    if not book or not book_id or not os.path.isdir(book):
        return None
    pages = parsed_book(book)["defs"].get(book_id)
    return sorted(pages)[0] if pages else None
