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

import data  # noqa: E402  (write-prd: the one reader and writer of <book>/data/)
import md  # noqa: E402,F401  (write-prd)
from ids import FIND as ID_FIND, action_of, kind_id, shape, thing_of  # noqa: E402,F401  (write-prd)
from levels import LEVELS, is_edge_rule, own_feature  # noqa: E402,F401  (write-prd: main and edge)
from parse import SRC, ids_in, is_removed, is_write, live_features, live_text, parse, removed_lines, sections  # noqa: E402,F401  (write-prd)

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
# worst first; gaps.md lists rows in this order. The one list is write-prd's data.py.
SEVERITIES = data.SEVERITIES
# a row's status, from data.py's one list: fixed is a row a change closed, and names it in fixed_by
STATUSES = data.SPECS["gaps"]["enums"]["status"]
# feature: the row's home feature, a scope row id (feat.<page>.scope.<row>). Every row of one
# slice names the same one (check.py G12).
# level: main, edge or blank, copied from the rule the row's book id names (write-prd K79).
# Blank, or no key on an old row: write-prd's levels.gap_level decides from the row's kind and id.
ROW_KEYS = ["id", "kind", "book_id", "part", "target_says", "code_does", "source", "severity",
            "slice", "feature", "level", "status", "reason", "found_by", "hint", "keep_near", "reader", "fixed_by"]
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


def full_list_folder(book):
    """The work folder of the book's full gap list: <work>/gaps. Its joined rows live in <book>/data/gaps.json.
    Any other gaps folder (a scoped run's only-<scope>/, a night's scratch folder) keeps its own gaps.json."""
    return os.path.join(work_dir(book), "gaps")


def folder_head(gaps_dir):
    """What find.py wrote at the top of the folder's candidates.json: book, as_built, inventory, made_at, only.
    {} when the folder has none."""
    p = os.path.join(gaps_dir, "candidates.json")
    return {k: v for k, v in load_json(p).items() if k != "rows"} if os.path.isfile(p) else {}


def list_book(gaps_dir):
    """The book whose data/gaps.json holds this folder's joined rows, or None when the folder keeps its own
    gaps.json. The inverse of full_list_folder, read from the folder's own path, so a clone or a worktree finds
    its own book: <work>/gaps of the app's settings is folders.book's, and <book>-work/gaps is <book>'s."""
    here = os.path.realpath(gaps_dir)
    if os.path.basename(here) != "gaps":
        return None
    work = os.path.dirname(here)
    s = settings.load(work)
    if s.folder("work") and s.folder("book") and os.path.realpath(s.folder("work")) == work:
        return str(s.folder("book"))
    if work.endswith("-work") and os.path.isdir(work[:-len("-work")]):
        return work[:-len("-work")]
    return None


def list_rows(gaps_dir):
    """The joined rows of a gaps folder: the book's data/gaps.json for the full list, else <folder>/gaps.json."""
    book = list_book(gaps_dir)
    return data.load(book, "gaps") if book else load_json(os.path.join(gaps_dir, "gaps.json")).get("rows", [])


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
               "of record, also a kind marked only by a field value; and for a link, a state of the target the "
               "link may hold (its link row) that the picker leaves out",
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


def live_id(B, i):
    """The id a book uses now for `i`: `i` itself, or the id a page's `old_ids` names in its place
    (`<old> -> <live>`), followed to the end. A gap row, a done row or a code comment may name an id the
    book has since renamed (#266). Every compare and every citation reads the id through this first."""
    seen = set()
    while i in B["live_id_of"] and i not in B["defs"] and i not in seen:
        seen.add(i)
        i = B["live_id_of"][i]
    return i


def renamed_ids(B):
    """{old id: live id} for every renamed id of the book whose live id it still has."""
    return {o: live_id(B, o) for o in sorted(B["live_id_of"]) if o not in B["defs"] and live_id(B, o) != o}


def rule_says(d):
    """A rule's own text: its heading's title and the sentence under it, before its fenced block. Not the page, and
    not the block's fields (its `sources:` quote code, not the book)."""
    before = d["_text"][: d["_off"]]
    chunk = before[before.rfind("\n#### ") + 1:]
    head, _, rest = chunk.partition("\n")
    title = head.split("·", 1)[-1].strip()
    sentence = re.sub(r"\s+", " ", rest.replace("**", "")).strip()
    # the full sentence, not cut short: a confirmer kept reopening the page to see
    # the part that was cut at the old 300 characters (todo.13)
    return f"{title}: {sentence}"[:1000] if sentence else title


# How many words in a row of a row's `target_says` must be in its rule's own text (G15).
QUOTE_WORDS = 5

_SPELLED = {w: n for n, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen "
                                       "fourteen fifteen sixteen seventeen eighteen nineteen twenty".split())}
_SPELLED.update({w: 10 * n for n, w in enumerate("thirty forty fifty sixty seventy eighty ninety".split(), 3)})
_SCALE = {"hundred": 100, "thousand": 1000, "million": 1000000}


def _words(text):
    """The words of a text, lower case, marks aside. A number keeps its own form: 1,000 is 1000, 2.5 stays 2.5."""
    plain = re.sub(r"(?<=\d),(?=\d{3}\b)", "", (text or "").replace("**", "").lower())
    return re.findall(r"\d+(?:\.\d+)?|[a-z]+", plain)


def numbers_in(words):
    """Every number the words name, in digits or spelled out (fifty, twenty-five, two hundred and ten, a thousand):
    a set of strings. A lone "one" is left out: it is as often a word ("no one", "each one") as a number."""
    out, n, run, last = set(), 0, [], ""
    for w in words + [""]:
        if w in _SPELLED and not (run and run[-1] in _SPELLED and _SPELLED[run[-1]] < 20 and run[-1] not in _SCALE):
            n, run = n + _SPELLED[w], run + [w]
        elif w in _SCALE and (run or last == "a"):
            n, run = (n or 1) * _SCALE[w], run + [w]
        elif w == "and" and run and run[-1] in _SCALE:
            pass
        else:
            if run and run != ["one"]:
                out.add(str(n))
            n, run = 0, []
            if w in _SPELLED:
                n, run = _SPELLED[w], [w]
            elif re.fullmatch(r"\d+(?:\.\d+)?", w):
                out.add(w)
        last = w
    return out


def target_not_in_rule(B, book_id, said):
    """None when `said` quotes the rule `book_id`: some QUOTE_WORDS words in a row of it (all of it, when it or the
    rule is shorter) are in the rule's own text (rule_says), case and marks aside, and every number it names is a
    number of that text (1,000 is 1000, fifty is 50). Else why not. A leading `[status]` is find.py's own label, so
    it is not counted. A book id that is not a live rule of the book is not judged here (G1 judges a missing id).
    A confirmer who writes the target from memory, or from an older page, writes words the rule does not hold
    (#303). What this does not judge: a wrong fact told in the rule's own words, and a rule that is silent on the
    case. Those stay the reviewer's."""
    d = B["rules"].get(book_id)
    if not d or is_removed(B, d):
        return None
    own = _words(rule_says(d))
    words = _words(re.sub(r"^\s*\[[^\]]*\]\s*", "", said or ""))
    if not words:
        return "says nothing"
    n = min(QUOTE_WORDS, len(words), len(own))
    text = " " + " ".join(own) + " "
    if not any(f" {' '.join(words[i:i + n])} " in text for i in range(len(words) - n + 1)):
        return f"no {n} words in a row of target_says are in the text of rule {book_id}"
    # a number is the fact most often remembered wrong: 30 days where the rule now says 14
    gone = sorted(numbers_in(words) - numbers_in(own), key=float)
    if gone:
        return f"target_says names {', '.join(gone)}, and rule {book_id} does not"
    return None


def cell(v):
    """Text safe for one markdown table cell."""
    return re.sub(r"\s+", " ", str(v or "")).replace("|", "\\|").strip() or "-"
