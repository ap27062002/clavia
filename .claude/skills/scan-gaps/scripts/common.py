"""Shared by every scan-gaps script.

It finds write-prd's book reader and uses it. It does not read books itself.
It holds the gap kinds, the severities, and the shape of one gap row.
"""
import functools
import hashlib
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
from levels import LEVELS, is_edge_rule, own_feature  # noqa: E402,F401  (write-prd: main and edge)
from parse import SRC, ids_in, is_removed, is_write, live_features, parse, removed_lines, sections  # noqa: E402,F401  (write-prd)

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
                           "holds the content), a writer makes one shape, and a reader handles only another; "
                           "or a reader reads a stored field no writer sets any more; or one read of a thing's rows "
                           "lacks a field that a near copy of the read names",
}
# worst first; gaps.md lists rows in this order
SEVERITIES = ["one-way-door", "money", "privacy", "law", "part-way", "normal"]
STATUSES = ["candidate", "confirmed", "dropped"]
# feature: the row's home feature, a scope row id (feat.<page>.scope.<row>). Every row of one
# slice names the same one (check.py G12).
# level: main, edge or blank, copied from the rule the row's book id names (write-prd K79).
# Blank, or no key on an old row: write-prd's levels.gap_level decides from the row's kind and id.
ROW_KEYS = ["id", "kind", "book_id", "part", "target_says", "code_does", "source", "severity",
            "slice", "feature", "level", "status", "reason", "found_by", "hint", "keep_near", "reader"]
UNPLACED = "unplaced"
HAZARD_ID = "seed:hazard-"   # a row for a known trap: a confirmed one names its reader (join.py)


def work_dir(book):
    """The work folder: folders.work from product-book.json when `book` is the settings' book folder,
    else <book>-work beside the book."""
    here = os.path.abspath(book).rstrip(os.sep)
    s = settings.load()
    if s.folder("book") and str(s.folder("book")) == here and s.folder("work"):
        return str(s.folder("work"))
    return here + "-work"


def row(kind, book_id, part, target_says, code_does, source="", severity="normal", slice_="", feature="",
        level="", status="candidate", reason="", found_by="find.py", hint="", rid=None):
    return {"id": rid or f"{kind}:{book_id}", "kind": kind, "book_id": book_id, "part": part,
            "target_says": target_says, "code_does": code_does, "source": source, "severity": severity,
            "slice": slice_, "feature": feature, "level": level, "status": status, "reason": reason, "found_by": found_by,
            "hint": hint}


def is_slice_id(v):
    """slice.<thing>-<slug>, in the book's id grammar."""
    return shape((v or "").strip()) == "slice"


ONE_WAY_REASON = "cannot undo:"

# What a screen shows when an answer is not a plain success (#91). find.py lists one
# `<screen>.not-ok-answer` row per screen that calls something; the confirmer reads the screen
# and answers each question in the row, or writes `n/a: <why>`. check.py G11 blocks a row that
# skips one. A script cannot see a screen, so the questions are what it can hold the confirmer to.
NOT_OK_SUFFIX = ".not-ok-answer"
NOT_OK_QUESTIONS = {
    "refused:": "what the screen shows when a call is refused (the reason, never an empty list, a 0 or a blank)",
    "failed:": "what it shows when a call fails or times out (an error, never old or zero values as if true)",
    "no status:": "what it does with an answer that has no status (not taken as success)",
    "new scope:": "for a screen that reads in a scope (a workspace, a project, a filter): what shows while "
                  "a new scope loads (never the old scope's values with live controls)",
    "dialog input:": "for a dialog with typed input: it stays open with the input after a failed or unclear answer",
}


# What a control offers, accepts and promises, against the save rule of the action it feeds (#324).
# The control and the save rule are often written apart, so a picker offers a choice the save
# refuses, or a box refuses a value the save takes. find.py lists one `<control>.control-matches-save`
# row per control whose save refuses a field the control sets, or whose code fixes what can be typed
# (a number box, a limit, a hint that names a split); the confirmer answers each question.
SAVE_RULE_SUFFIX = ".control-matches-save"
SAVE_RULE_QUESTIONS = {
    "offers:": "a choice the control offers (a list, a menu, a picker) that the save refuses, for any kind "
               "of record, also a kind marked only by a field value",
    "accepts:": "input the control takes that the save refuses, and how the refusal shows (in plain words, "
                "never a raw id or the engine's own words)",
    "refuses:": "input the save takes that the control's own type or check refuses (a number box that will not take a token)",
    "promises:": "what the control's hint, placeholder or label says the save does (split on commas, a unit, "
                 "a range) that the save does not do",
}
# Each row of questions, by the end of its id. check.py G11 blocks a checked row that skips one.
QUESTION_ROWS = {NOT_OK_SUFFIX: NOT_OK_QUESTIONS, SAVE_RULE_SUFFIX: SAVE_RULE_QUESTIONS}


def questions_skipped(r):
    """The questions a checked row of questions (QUESTION_ROWS) does not answer in its reason or code_does.
    A question is answered only when some words follow its label, before the next label: a row of bare
    labels answers nothing."""
    rid = r.get("id") or ""
    questions = next((q for end, q in QUESTION_ROWS.items() if rid.endswith(end)), None)
    if questions is None or r.get("status") == "candidate":
        return []
    answered = set()
    for said in ((r.get("reason") or "").lower(), (r.get("code_does") or "").lower()):
        labels = list(re.finditer("|".join(re.escape(q) for q in questions), said))
        ends = [m.start() for m in labels[1:]] + [len(said)]
        answered |= {m.group(0) for m, end in zip(labels, ends) if re.search(r"\w", said[m.end():end])}
    return [q for q in questions if q not in answered]


def rows_with_no_feature(rows):
    """Ids of the confirmed rows with no feature key at all: confirmed before rows named a feature.
    check.py R3 lists them. A loader that files work one feature at a time reads this same list,
    so these rows are refused or filed on purpose, never skipped in silence."""
    return [r["id"] for r in rows if r.get("status") == "confirmed" and "feature" not in r]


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
        out["G2"] = f"source {r.get('source')!r} is not alias:path \"quote\" (a quote holds no double quote)"
    if not is_slice_id(r.get("slice")):
        out["G5"] = f"slice {r.get('slice')!r} is not slice.<thing>-<slug>"
    reason = (r.get("reason") or "").strip()
    if r.get("severity") == "one-way-door" and not (reason.lower().startswith(ONE_WAY_REASON)
                                                     and len(reason) > len(ONE_WAY_REASON) + 3):
        out["G10"] = "a one-way-door row's reason must say 'cannot undo: <what is sent or lost for good>'"
    return out


def home_feature(T, book_id):
    """The one home feature the book gives a row on this id, a scope row id, or "" when it gives none.
    An action part takes its action's `feature`. A control or a screen takes the first it calls that
    names one, and any other id takes the first action of its thing that names one. find.py and
    code_findings.py both read it, so every writer of a gap row gets a home the same way."""
    book_id = book_id or ""
    homes = live_features(T)
    if book_id in homes:
        return book_id
    if own_feature(T, book_id) in homes:     # a rule that names its own feature (write-prd levels.py)
        return own_feature(T, book_id)
    if book_id.startswith("screen."):
        screen = ".".join(book_id.split(".")[:2]) + "."
        rows = [T["controls"][book_id]] if book_id in T["controls"] else \
            [c for cid, c in sorted(T["controls"].items()) if cid.startswith(screen)]
        acts = [a for c in rows for a in ids_in(c.get("action") or "") if a in T["actions"]]
    else:
        act = action_of(book_id)
        acts = [act] if act in T["actions"] else \
            sorted(a for a in T["actions"] if thing_of(a) == thing_of(book_id))
    for a in acts:
        v = T["actions"][a]
        if v.get("feature") in homes and v.get("status") != "removed":
            return v["feature"]
    return ""


def slice_home(T, slice_id):
    """The home feature of a slice in slices.md: its trigger's. "" for a slice slices.md does not hold."""
    for tb in md.tables(T["files"].get("slices.md", "")):
        for r in tb["rows"]:
            if r.get("id") == slice_id:
                return home_feature(T, r.get("trigger", "").strip())
    return ""


def scope_folder(prefixes):
    """The folder name of a scoped run: only-<its prefixes>. One scope, one folder, so a second scope never
    writes over the first one's todo, done or review files (#227)."""
    name = re.sub(r"[^a-z0-9.~-]+", "-", "+".join(sorted(set(prefixes))).lower()).strip("-")
    if len(name) > 80:
        name = name[:70] + "-" + hashlib.sha1(name.encode()).hexdigest()[:8]
    return "only-" + name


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
    """None when the quote is found in its file, else why not."""
    m = SRC.fullmatch((source or "").strip())
    if not m:
        return "not a source"
    alias, path, quote = m.groups()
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
