"""Shared by every lead-loop script.

lead-loop never reads the book, the gaps file or Atlas a second way: it imports fix-group's
own constants and helpers (Atlas team/status/field ids, the gaps.json reader, severity rules,
book_id shapes), and scan-gaps' own `join.py` for the one path that may touch gaps.json.
"""
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)

FIX_GROUP_SCRIPTS = os.path.join(SKILLS, "fix-group", "scripts")


def _load(name, path):
    """Loads a module by file path, not by name search on sys.path -- lead-loop's own
    scripts/common.py and fix-group's scripts/common.py share the filename "common", so a
    plain `import common` from here would resolve to itself (a circular import) once this
    file's folder is on sys.path too."""
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


fix_group_common = _load("lead_loop_fix_group_common", os.path.join(FIX_GROUP_SCRIPTS, "common.py"))

PM_LOOP_SCRIPTS = os.path.join(SKILLS, "pm-loop", "scripts")


def _load_pm_question():
    """pm-loop's `pm_question.py` -- the one reader of a ticket's lettered "PM question"
    options (#795 needs it too, to find the option a ticket marks as the book's answer).
    It does `import re` only, no cross-skill `import common`, so loading it by path has no
    side effect to guard against."""
    if "pm_loop_pm_question" in sys.modules:
        return sys.modules["pm_loop_pm_question"]
    spec = importlib.util.spec_from_file_location(
        "pm_loop_pm_question", os.path.join(PM_LOOP_SCRIPTS, "pm_question.py"))
    module = importlib.util.module_from_spec(spec)
    sys.modules["pm_loop_pm_question"] = module
    spec.loader.exec_module(module)
    return module


pm_question = _load_pm_question()


def _load_fix_group_sync_atlas():
    """fix-group's `sync_atlas.py`, for `book_rule_meta` and `decision_meta` -- the live
    decision text and provenance behind a rule, the same two readers pm-loop's own
    common.py already loads this same way (one fact, one home: a third copy is never
    written here). `sync_atlas.py` does `import common` at module load, so this runs with
    fix-group's scripts dir on `sys.path` and drops the resulting `common` cache entry
    after, the same guard pm-loop's own loader uses."""
    if "fix_group_sync_atlas" in sys.modules:
        return sys.modules["fix_group_sync_atlas"]
    fix_group_scripts = FIX_GROUP_SCRIPTS
    had_common = sys.modules.pop("common", None)
    sys.path.insert(0, fix_group_scripts)
    try:
        spec = importlib.util.spec_from_file_location(
            "fix_group_sync_atlas", os.path.join(fix_group_scripts, "sync_atlas.py"))
        module = importlib.util.module_from_spec(spec)
        sys.modules["fix_group_sync_atlas"] = module
        spec.loader.exec_module(module)
    finally:
        sys.path.remove(fix_group_scripts)
        sys.modules.pop("common", None)
        if had_common is not None:
            sys.modules["common"] = had_common
    return module


fix_group_sync_atlas = _load_fix_group_sync_atlas()

SCAN_GAPS_SCRIPTS = os.path.join(SKILLS, "scan-gaps", "scripts")
if SCAN_GAPS_SCRIPTS not in sys.path:
    sys.path.insert(0, SCAN_GAPS_SCRIPTS)

# Re-exported so every lead-loop script imports one module, not two. The Atlas ids
# (ATLAS_TEAM_ID, ATLAS_STATUS, ATLAS_BOOK_ID_FIELD, STATUS_KEY_OF_ID) are read from
# product-book.json when first used, so a missing key stops with a plain message there.
book_id_of = fix_group_common.book_id_of
gaps_rows = fix_group_common.gaps_rows
module_of = fix_group_common.module_of
slices_in_module = fix_group_common.slices_in_module

_LAZY = {"ATLAS_TEAM_ID", "ATLAS_STATUS", "ATLAS_BOOK_ID_FIELD"}


def status_key_of_id():
    """Atlas statusId -> the plain status key this skill reports with ("done", "dev-todo", ...),
    built from fix-group's own ATLAS_STATUS map, so lead-loop keeps no second copy of the ids.
    A function, not a bare global: module `__getattr__` serves `common.X` from outside, never
    a bare name read inside this file."""
    return {v: k for k, v in fix_group_common.ATLAS_STATUS.items()}


def __getattr__(name):  # module-level, read when first used (PEP 562)
    if name in _LAZY:
        return getattr(fix_group_common, name)
    if name == "STATUS_KEY_OF_ID":
        return status_key_of_id()
    raise AttributeError("module %r has no attribute %r" % (__name__, name))


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def write_json(p, data):
    with open(p, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2)
        fh.write("\n")


def all_gaps_rows(work, statuses=None):
    """Every row of <work>/gaps/gaps.json, regardless of status (unlike fix-group's
    gaps_rows, which defaults to confirmed only -- lead-loop needs to see dropped rows too,
    to tell 'already closed' from 'never opened'."""
    p = os.path.join(work, "gaps", "gaps.json")
    data = read_json(p)
    rows = data["rows"]
    if statuses:
        rows = [r for r in rows if r.get("status") in statuses]
    return rows


def rows_by_slice(rows):
    out = {}
    for r in rows:
        out.setdefault(r.get("slice"), []).append(r)
    return out


def slice_of_book_id(book_id):
    """`slice.widget-delete` -> `slice.widget-delete`; a non-slice book id (a module or a
    question) -> None, so a caller never mistakes a parent issue for a slice issue."""
    if book_id and book_id.startswith("slice."):
        return book_id
    return None


def atlas_status_key(issue):
    """The plain status key for an issue read from a fetch_issues JSON file.

    Accepts either `statusKey` (what slices_for.py / fix-group assume once the real tool
    returns it) or `statusId` (the raw id, mapped back through status_key_of_id()), so a lead-
    loop fixture or a real Atlas read can use either shape without a second script to adapt
    it.
    """
    if issue.get("statusKey"):
        return issue["statusKey"]
    sid = issue.get("statusId")
    return status_key_of_id().get(sid, f"unknown:{sid}")


def atlas_book_id(issue):
    """The `book_id` custom field's text value, from either a decoded `book_id` key (a
    fixture's own shorthand) or the raw `customFieldValues` shape `fetch_issues` returns."""
    if issue.get("book_id"):
        return issue["book_id"]
    for f in issue.get("customFieldValues", []):
        if f.get("customFieldId") == fix_group_common.ATLAS_BOOK_ID_FIELD:
            return f.get("textValue")
    return None
