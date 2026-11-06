"""Shared by every lead-loop script.

lead-loop never reads the book, the gaps file or Atlas a second way: it imports dev-loop's
own constants and helpers (Atlas team/status/field ids, the gaps.json reader, severity rules,
book_id shapes), and scan-gaps' own `join.py` for the one path that may touch gaps.json.
"""
import datetime
import importlib.util
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)

FIX_GROUP_SCRIPTS = os.path.join(SKILLS, "dev-loop", "scripts")


def _load(name, path):
    """Loads a module by file path, not by name search on sys.path -- lead-loop's own
    scripts/common.py and other skills' common.py share the filename "common", so a
    plain `import common` from here would resolve to itself (a circular import) once this
    file's folder is on sys.path too."""
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


fix_group_common = _load("lead_loop_fix_group_common", os.path.join(FIX_GROUP_SCRIPTS, "atlas_common.py"))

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
    """dev-loop's `sync_atlas.py`, for `book_rule_meta` and `decision_meta` -- the live
    decision text and provenance behind a rule, the same two readers pm-loop's own
    common.py already loads this same way (one fact, one home: a third copy is never
    written here). `sync_atlas.py` does `import common` at module load, so this runs with
    dev-loop's scripts dir on `sys.path` and drops the resulting `common` cache entry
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

# dev-loop's `slices_for.py`: filing's own answer to which tickets a list of gap rows makes.
slices_for = _load("lead_loop_slices_for", os.path.join(FIX_GROUP_SCRIPTS, "slices_for.py"))

SCAN_GAPS_SCRIPTS = os.path.join(SKILLS, "scan-gaps", "scripts")
if SCAN_GAPS_SCRIPTS not in sys.path:
    sys.path.insert(0, SCAN_GAPS_SCRIPTS)

# Re-exported so every lead-loop script imports one module, not two. The Atlas settings are
# read from product-book.json when first used, so a missing key stops with a plain message there.
book_id_of = fix_group_common.book_id_of
gaps_rows = fix_group_common.gaps_rows
module_of = fix_group_common.module_of
slices_in_module = fix_group_common.slices_in_module
slices_on_feature = fix_group_common.slices_on_feature
ticket_status_key = fix_group_common.ticket_status_key
ticket_book_id = fix_group_common.ticket_book_id
ticket_field = fix_group_common.ticket_field
levels = fix_group_common.levels
# The rows one ticket holds: a slice's main rows, and '<slice>-edge' for its edge rows (write-prd levels.py).
slice_rows = levels.slice_rows


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def all_gaps_rows(work, statuses=None):
    """Every row of <work>/gaps/gaps.json, regardless of status (unlike atlas_common's
    gaps_rows, which defaults to confirmed only -- lead-loop needs to see dropped rows too,
    to tell 'already closed' from 'never opened'."""
    p = os.path.join(work, "gaps", "gaps.json")
    data = read_json(p)
    rows = data["rows"]
    if statuses:
        rows = [r for r in rows if r.get("status") in statuses]
    return rows


def rows_by_slice(rows):
    """{slice id: rows}. A row with no slice is in no group: it is not a slice."""
    out = {}
    for r in rows:
        if r.get("slice"):
            out.setdefault(r["slice"], []).append(r)
    return out


def filed_rows(rows, ticket_id, filed):
    """The rows one filed ticket holds, given the slice ids of every ticket read. Once a slice has an
    edge ticket on file, its plain ticket holds main rows only, even if every main row was dropped."""
    if ticket_id + levels.EDGE_TICKET in filed:
        return [r for r in rows if r.get("slice") == ticket_id and levels.gap_level(r) == "main"]
    return slice_rows(rows, ticket_id)


def parse_time(text):
    """An ISO time as a datetime with a time zone (UTC when it names none), or None."""
    try:
        when = datetime.datetime.fromisoformat(str(text).replace("Z", "+00:00"))
    except ValueError:
        return None
    return when if when.tzinfo else when.replace(tzinfo=datetime.timezone.utc)


def done_time(issue):
    """When this ticket last reached Done: its `doneAt`, which an agent adds from the tracker's history.
    The tracker's list tool does not return it. None when it is not given."""
    return parse_time(issue.get("doneAt"))


def first_committed(work, row_id):
    """When this gap row id first joined gaps.json in git, or None: not committed yet, or no git here."""
    try:
        got = subprocess.run(["git", "log", "--reverse", "--format=%cI", f'-S"{row_id}"', "--", "gaps/gaps.json"],
                             cwd=work, capture_output=True, text=True, timeout=60)
    except (OSError, subprocess.SubprocessError):
        return None
    lines = got.stdout.split()
    return parse_time(lines[0]) if got.returncode == 0 and lines else None


def is_newer_than_done(work, row_id, done_at):
    """True unless git shows this row joined before the ticket reached Done. A ticket can only have
    fixed a row that existed then, and a row with no commit joined after the last commit."""
    joined = first_committed(work, row_id)
    return joined is None or joined > done_at


def slice_of_book_id(book_id):
    """`slice.widget-delete` -> `slice.widget-delete`; a non-slice book id (a module or a
    question) -> None, so a caller never mistakes a parent issue for a slice issue."""
    if book_id and book_id.startswith("slice."):
        return book_id
    return None
