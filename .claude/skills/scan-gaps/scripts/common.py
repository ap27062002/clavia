"""Shared by every scan-gaps script.

It finds write-prd's book reader and uses it. It does not read books itself.
It holds the gap kinds, the severities, and the shape of one gap row.
"""
import functools
import importlib.util
import json
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
# write-prd lives beside this skill. Its parse.py reads a book; we reuse it.
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. scan-gaps needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402,F401  (write-prd)
from ids import action_of, kind_id, shape, thing_of  # noqa: E402,F401  (write-prd)
from parse import SRC, parse, sections  # noqa: E402,F401  (write-prd)

sys.path.append(os.path.join(os.path.dirname(SKILL), "write-prd", "readers"))
from roots import find_root  # noqa: E402  (write-prd: the one home of how a sources root is read)

# door words have one home: make-decisions (LINE.md rule 5). Loaded by path: that folder has a common.py too.
_MD_SCRIPTS = os.path.join(os.path.dirname(SKILL), "make-decisions", "scripts")


@functools.lru_cache(maxsize=1)
def _door_module():
    spec = importlib.util.spec_from_file_location("md_common", os.path.join(_MD_SCRIPTS, "common.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def door_hits(text):
    """[(door test, words)] from make-decisions' DOOR_WORDS: sends, lost data, stored shape, privacy."""
    return _door_module().door_hits(text)


KINDS = {
    "missing-action": "the target has an action the code does not have, or a button asks for a job the code does not do",
    "marked-not-built": "the book marks an action ours: no-code-yet, but the code starts it, or one of "
                        "its rules is today (what the code does now)",
    "missing-screen-control":"the target has a screen control the code does not have",
    "rule-differs": "the code follows a rule differently from the target",
    "ripple-differs": "an action does something to a linked thing that the target does not say",
    "part-way-differs": "people part way through get something the target does not say",
    "privacy": "personal data is kept, copied or not erased against the target",
    "access": "who may do it differs from the target, or a check is missing",
    "stale-code": "code that nothing starts, or that the target does not want",
    "missing-automation-file": "the frontend calls an automation that has no saved file",
    "missing-catalogue-entry": "the code's own catalogue (a filter, trigger or step kind) names "
                                "an entry the target has no row of its own for -- a mention "
                                "inside another page's table cell does not count (#833)",
    "sibling-differs": "two actions of the same verb on sibling things answer a cross-cutting "
                        "concern differently: one page settles it and the other never mentions it",
    "reader-misses-shape": "a stored value has more than one shape (a mode field picks which field "
                           "holds the content), a writer makes one shape, and a reader handles only another",
}
# worst first; gaps.md lists rows in this order
SEVERITIES = ["one-way-door", "money", "privacy", "law", "part-way", "normal"]
STATUSES = ["candidate", "confirmed", "dropped"]
ROW_KEYS = ["id", "kind", "book_id", "part", "target_says", "code_does", "source", "severity",
            "slice", "status", "reason", "found_by", "hint", "keep_near"]
UNPLACED = "unplaced"


def work_dir(book):
    """The work folder: folders.work from product-book.json when `book` is the settings' book folder,
    else <book>-work beside the book."""
    here = os.path.abspath(book).rstrip(os.sep)
    s = settings.load()
    if s.folder("book") and str(s.folder("book")) == here and s.folder("work"):
        return str(s.folder("work"))
    return here + "-work"


def row(kind, book_id, part, target_says, code_does, source="", severity="normal", slice_="",
        status="candidate", reason="", found_by="find.py", hint="", rid=None):
    return {"id": rid or f"{kind}:{book_id}", "kind": kind, "book_id": book_id, "part": part,
            "target_says": target_says, "code_does": code_does, "source": source, "severity": severity,
            "slice": slice_, "status": status, "reason": reason, "found_by": found_by, "hint": hint}


def is_slice_id(v):
    """slice.<thing>-<slug>, in the book's id grammar."""
    return shape((v or "").strip()) == "slice"


ONE_WAY_REASON = "cannot undo:"


def row_problems(r):
    """{check id: why} for the checks a row fails on its own fields. check.py's G2, G3, G4,
    G5 and G10 read this, and so does any other skill that writes gap rows."""
    out = {}
    if r.get("kind") not in KINDS:
        out["G3"] = f"kind {r.get('kind')!r} is not on the list"
    if r.get("severity") not in SEVERITIES:
        out["G4"] = f"severity {r.get('severity')!r} is not on the list"
    if r.get("status") != "confirmed":
        return out
    if not SRC.fullmatch((r.get("source") or "").strip()):
        out["G2"] = f"source {r.get('source')!r} is not alias:path:line \"quote\" (a quote holds no double quote)"
    if not is_slice_id(r.get("slice")):
        out["G5"] = f"slice {r.get('slice')!r} is not slice.<thing>-<slug>"
    reason = (r.get("reason") or "").strip()
    if r.get("severity") == "one-way-door" and not (reason.lower().startswith(ONE_WAY_REASON)
                                                     and len(reason) > len(ONE_WAY_REASON) + 3):
        out["G10"] = "a one-way-door row's reason must say 'cannot undo: <what is sent or lost for good>'"
    return out


def load_json(path):
    with open(path) as fh:
        return json.load(fh)


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        json.dump(data, fh, indent=1, ensure_ascii=False)
        fh.write("\n")


def inventory_ids(inv):
    """Every id the inventory names: things, actions, controls, automations, missing automation ids."""
    out = set()
    for key in ("things", "actions", "screen_controls", "automations"):
        out |= {r["id"] for r in inv.get(key, []) if r.get("id")}
    for r in (inv.get("gaps") or {}).get("frontend_ids_with_no_automation", []):
        out.add(r.get("automation_id", ""))
    return out - {""}


def aliases(inv, book_dirs, inv_dir="."):
    """alias -> folder, from each book's README alias table and the inventory sources.
    The inventory wins: it was read fresh for this run, in whatever checkout (or worktree)
    the run is in, while a book's README alias table can be stale (todo.2).
    An inventory root is read with roots.find_root."""
    out = {}
    for d in book_dirs:
        if d and os.path.isdir(d):
            out.update(parse(d)["aliases"])
    for s in (inv or {}).get("sources", []):
        if s.get("alias"):
            out[s["alias"]] = find_root(s["root"], inv_dir)
    return out


def quote_found(source, alias_map):
    """None when the quote is found in its file (near the line is fine), else why not."""
    m = SRC.fullmatch((source or "").strip())
    if not m:
        return "not a source"
    alias, path, _line, quote = m.groups()
    base = alias_map.get(alias)
    if not base:
        return f"no alias {alias}"
    full = os.path.join(base, path)
    if not os.path.isfile(full):
        return f"no file {alias}:{path}"
    with open(full, errors="ignore") as fh:
        return None if quote in fh.read() else f"quote not in {alias}:{path}"


def cell(v):
    """Text safe for one markdown table cell."""
    return re.sub(r"\s+", " ", str(v or "")).replace("|", "\\|").strip() or "-"
