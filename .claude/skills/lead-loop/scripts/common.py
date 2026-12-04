"""Shared by every lead-loop script.

lead-loop never reads the book, the gap list or Atlas a second way: it imports dev-loop's
own constants and helpers (Atlas team/status/field ids, severity rules, book_id shapes), write-prd's
data.py for the gap rows in <book>/data/gaps.json, and scan-gaps' own `join.py` for the one path that
may write them.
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
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if BOOK_SCRIPTS not in sys.path:
    sys.path.insert(0, BOOK_SCRIPTS)
import data  # noqa: E402  (write-prd: the one reader and writer of <book>/data/)

# Re-exported so every lead-loop script imports one module, not two. The Atlas settings are
# read from product-book.json when first used, so a missing key stops with a plain message there.
book_id_of = fix_group_common.book_id_of
gaps_rows = fix_group_common.gaps_rows
module_of = fix_group_common.module_of
slices_in_module = fix_group_common.slices_in_module
slices_on_module = fix_group_common.slices_on_module
slices_on_feature = fix_group_common.slices_on_feature
slice_scope_row = fix_group_common.slice_scope_row
ticket_status_key = fix_group_common.ticket_status_key
ticket_book_id = fix_group_common.ticket_book_id
ticket_field = fix_group_common.ticket_field
levels = fix_group_common.levels
# The rows one ticket holds: a slice's main rows, and '<slice>-edge' for its edge rows (write-prd levels.py).
slice_rows = levels.slice_rows


def read_json(p):
    with open(p, encoding="utf-8") as fh:
        return json.load(fh)


def all_gaps_rows(book, statuses=None):
    """Every row of <book>/data/gaps.json, regardless of status (unlike atlas_common's
    gaps_rows, which defaults to confirmed only -- lead-loop needs to see dropped rows too,
    to tell 'already closed' from 'never opened'. A book with no gaps file stops."""
    if not os.path.isfile(data.path(book, "gaps")):
        raise FileNotFoundError(f"no gap rows: {data.path(book, 'gaps')} does not exist")
    rows = data.load(book, "gaps")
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


OLDER, NEWER, UNREAD = "older", "newer", "unread"
LIST_IN_GIT = "data/gaps.json"


class RowHistory:
    """What git holds of one book's gap list, <book>/data/gaps.json. A ticket can only have fixed a row that
    was open on its slice when it reached Done and has stayed open there since, so this reads the row's status
    and slice in each commit. Each commit is read once per run, newest first, and only when asked. It reads
    old copies of the file through git, not data.py: an old copy is never written back."""

    def __init__(self, book):
        self.book = book
        self.commits = {}
        self.rows_by_commit = {}
        self.default_line = (self._git("symbolic-ref", "--short", "refs/remotes/origin/HEAD") or "origin/main").strip()

    def _git(self, *args):
        """git's output, or None when git cannot answer: no git, no repo, no such commit."""
        try:
            got = subprocess.run(["git", *args], cwd=self.book, capture_output=True, text=True, timeout=60)
        except (OSError, subprocess.SubprocessError):
            return None
        return got.stdout if got.returncode == 0 else None

    def _all_commits(self, line):
        """[(time, commit)], newest first, along one line of work and not inside a merged branch: a merge
        is when its rows joined that line."""
        if line not in self.commits:
            out = self._git("log", "--first-parent", "--format=%H %cI", line, "--", LIST_IN_GIT) or ""
            pairs = [text.split() for text in out.splitlines()]
            self.commits[line] = [(parse_time(when), commit) for commit, when in pairs]
        return self.commits[line]

    def _rows_at(self, commit):
        """{row id: (status, slice)} in that commit, or None when its list cannot be read."""
        if commit not in self.rows_by_commit:
            try:
                rows = json.loads(self._git("show", f"{commit}:./{LIST_IN_GIT}") or "")["rows"]
                self.rows_by_commit[commit] = {r["id"]: (r.get("status"), r.get("slice")) for r in rows}
            except (ValueError, KeyError, TypeError):
                self.rows_by_commit[commit] = None
        return self.rows_by_commit[commit]

    def against_done(self, row, done_at):
        """This branch's answer, unless the default branch says OLDER: a branch can get a row late, by
        merging the default branch, and the ticket saw the row there. See _along for the answers."""
        answer = self._along("HEAD", row, done_at)
        if answer[0] != OLDER and self._along(self.default_line, row, done_at)[0] == OLDER:
            return OLDER, ""
        return answer

    def _along(self, line, row, done_at):
        """(OLDER, "") when this open row was open on its slice at done_at and in every commit since.
        (NEWER, "") when it opened there after done_at: new, moved here, confirmed late or found again.
        (UNREAD, why) when git cannot say, which is never read as newer: no copy of the list from before
        done_at (no git, an ignored folder, a shallow clone, a moved folder), or a row with no commit yet
        and no commit after done_at to show it was not there."""
        for place, (when, commit) in enumerate(self._all_commits(line)):
            rows = self._rows_at(commit)
            if rows is None:
                return UNREAD, f"git cannot read {LIST_IN_GIT} in commit {commit[:8]}"
            if rows.get(row["id"]) != ("confirmed", row.get("slice")):
                if place == 0 and when <= done_at:
                    return UNREAD, "this row is not committed yet: commit the list, then run again"
                return NEWER, ""
            if when <= done_at:
                return OLDER, ""
        return UNREAD, f"git holds no copy of {LIST_IN_GIT} from before this ticket reached Done"


def slice_of_book_id(book_id):
    """`slice.widget-delete` -> `slice.widget-delete`; a non-slice book id (a module or a
    question) -> None, so a caller never mistakes a parent issue for a slice issue."""
    if book_id and book_id.startswith("slice."):
        return book_id
    return None
