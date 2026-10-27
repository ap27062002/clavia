"""Shared by every pm-loop script.

pm-loop never reads Atlas facts a second way: it imports fix-group's own `common.py` for the
team id, status ids and custom field ids (all read from product-book.json) (the book rules "one fact, one home"), the same ids
fix-group already keeps in step with `fetch_teams` / `fetch_statuses` / `fetch_custom_fields`.
This file only adds what pm-loop needs on top: the project id (from product-book.json), the real Atlas
`nameKey` values (fix-group's dict keys are its own short names, not what `fetch_issues`'
`statusKey` filter wants), and the two small readers every pm-loop script shares: a Tiptap
description turned into plain text, and a severity option id turned into its plain word.
"""
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
FIX_GROUP_COMMON_PATH = os.path.join(SKILLS, "fix-group", "scripts", "common.py")
FIX_GROUP_SYNC_ATLAS_PATH = os.path.join(SKILLS, "fix-group", "scripts", "sync_atlas.py")


def _load_fix_group_common():
    """Load fix-group's `common.py` under its own module name (`fix_group_common`), never as
    plain `common` -- this skill's own file is also named `common.py`, and a plain
    `import common` would resolve to whichever one `sys.modules` already cached, which breaks
    the moment both skills' tests import each other's modules in one process."""
    if "fix_group_common" in sys.modules:
        return sys.modules["fix_group_common"]
    spec = importlib.util.spec_from_file_location("fix_group_common", FIX_GROUP_COMMON_PATH)
    module = importlib.util.module_from_spec(spec)
    sys.modules["fix_group_common"] = module
    spec.loader.exec_module(module)
    return module


fix_group_common = _load_fix_group_common()


def _load_fix_group_sync_atlas():
    """Load fix-group's `sync_atlas.py` under its own module name, for `book_rule_meta` and
    `decision_meta` -- the two readers of a rule's `decision:` id and a decision page's
    `decided_by`/`chosen` fields (#842's `ask` step needs both: a rule the book has already
    decided needs its live answer, not a second copy of how to read one; the book rules "one fact,
    one home"). `sync_atlas.py` itself does `import common` at module load, so this runs with
    fix-group's scripts dir on `sys.path` and drops the resulting `common` cache entry after,
    the same guard `_load_fix_group_common` above uses for its own file."""
    if "fix_group_sync_atlas" in sys.modules:
        return sys.modules["fix_group_sync_atlas"]
    fix_group_scripts = os.path.dirname(FIX_GROUP_SYNC_ATLAS_PATH)
    had_common = sys.modules.pop("common", None)
    sys.path.insert(0, fix_group_scripts)
    try:
        spec = importlib.util.spec_from_file_location("fix_group_sync_atlas", FIX_GROUP_SYNC_ATLAS_PATH)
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

# Kept accessible as `common.fix_group_common` for scripts (is_ready.py) that need a function
# fix-group's common.py has but this file does not re-export by name.

# Re-exported, never copied (LINE.md lesson 2: "a column or heading name lives in one script
# constant. Other skills import it; they never copy it."). These names are read from
# product-book.json when first used (fix-group's common.py does the reading), so a missing
# Atlas key stops with a plain message where it is needed.
DOOR_SEVERITIES = fix_group_common.DOOR_SEVERITIES
_FROM_FIX_GROUP = {
    "ATLAS_TEAM_ID", "ATLAS_STATUS", "ATLAS_BOOK_ID_FIELD", "ATLAS_SEVERITY_FIELD",
    "ATLAS_SEVERITY_OPTION", "ATLAS_DEV_CATEGORY_FIELD", "ATLAS_DEV_CATEGORY_OPTION",
    "PM_LOOP_PROJECT_ID",  # atlas.project_id: the Atlas project for book work
}


def __getattr__(name):  # module-level, read when first used (PEP 562)
    if name in _FROM_FIX_GROUP:
        return getattr(fix_group_common, name)
    raise AttributeError("module %r has no attribute %r" % (__name__, name))


# fix-group's ATLAS_STATUS dict keys are its own short names ("awaiting-pm"); fetch_issues'
# `statusKey` filter wants the real Atlas nameKey. Both point at the same status id.
ATLAS_STATUS_NAME_KEY = {
    "dev-todo": "dev_todo",
    "design-todo": "design_todo",
    "in-dev": "in_dev",
    "dev-blocked": "dev_blocked",
    "dev-review": "dev_review",
    "done": "done",
    "awaiting-pm": "awaiting_customer",
}


def read_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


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


def severity_label(option_cell):
    """One severity custom-field value (an optionIds list, a {v:[...]} cell, or a bare string)
    -> its plain word, e.g. 'one-way-door'. None when it names no known option -- never guessed."""
    reverse = {v: k for k, v in fix_group_common.ATLAS_SEVERITY_OPTION.items()}
    if isinstance(option_cell, dict):
        option_cell = option_cell.get("optionIds") or option_cell.get("v") or []
    if isinstance(option_cell, str):
        option_cell = [option_cell]
    for oid in option_cell or []:
        if oid in reverse:
            return reverse[oid]
    return None


def book_id_of_row(props):
    """The `book_id` custom field's text value off one `fetch_issues` row's `properties`, or
    off a `fetch_issue_details` issue's `customFields` list. None when the field is unset --
    the caller must flag this, never skip it (SKILL.md Stage 0 "Stops")."""
    cf = props.get("cf")
    if cf is not None:
        cell = cf.get(fix_group_common.ATLAS_BOOK_ID_FIELD, {})
        val = cell.get("v") or cell.get("textValue")
        return val[0] if isinstance(val, list) else val
    for f in props.get("customFields", []) or []:
        if f.get("id") == fix_group_common.ATLAS_BOOK_ID_FIELD or f.get("key") == "book_id":
            return (f.get("value") or {}).get("textValue")
    return None
