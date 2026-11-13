"""Shared by every check-today script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds the shapes of the files this skill writes, and the source-quote and version tests.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. check-today needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from ids import shape, thing_of, action_of  # noqa: E402,F401  (write-prd)
from parse import SRC, parse, sections  # noqa: E402,F401  (write-prd)

sys.path.append(os.path.join(os.path.dirname(SKILL), "write-prd", "readers"))
from roots import find_root  # noqa: E402  (write-prd: the one home of how a sources root is read)

# ---- the shapes of the files this skill writes -------------------------------------------

TODAY_HEADINGS = ["1. The ask", "2. Rows it touches", "3. Code read", "4. What the code does now",
                  "5. Hidden links", "6. Book and code disagree", "7. Already true?", "8. Open points for decide-cases"]
TODAY_TABLES = {
    "ask-gaps": "gap id | kind | book id | code does",
    "touched": "id | page | role | why | claims",
    "code": "file | version read | highest on disk | read | what it does here",
    "claims": "id | claim | book id | source | agree",
    "searched": "kind | how i searched | found",
    "hidden": "id | kind | from | to | stored at | what breaks | book id | source",
    "disagree": "id | claim | book id | book says | code does | kind",
    "open": "id | point | one-way door | claims",
}
ROLES = ["changes", "reads", "not touched"]
# A claim that the platform or an outside API cannot do something. A type, a schema or a doc
# with no field for X does not prove the call refuses X: one real call and its answer does (T14).
LIMIT_CLAIM = re.compile(
    r"\b(?:platform|api|endpoint|vendor|sdk|outside service|external service)\b.*?"
    r"\b(?:cannot|can't|can not|does not (?:accept|support|allow|take)|doesn't (?:accept|support|allow|take)"
    r"|will not (?:accept|take)|not supported|has no way|refuses|rejects|is not able)\b", re.I)
# a source that cites a saved real call in the slice folder: call:<file> "quote from the answer"
CALL_ALIAS = "call"
UNPROVEN = "unproven:"
AGREE = ["yes", "no", "not-in-book"]
# hidden link kinds: every kind must be searched, even when nothing is found
HIDDEN_KINDS = {
    "json": "an id kept inside a JSON field or filter, with no table link",
    "used-by": "a used-by list, or a delete check that reads one, that misses this link",
    "history": "a history row that keeps only an id, or that the code reads back as proof",
    "timer": "a scheduled job that reads or changes these rows",
    "shared-code": "the same automation or handler does another job too",
    "copy": "a copy or clone that carries these rows to a new holder",
}
DISAGREE_KINDS = {
    "wrong-fact": "the book says one thing, the code does another",
    "source-stale": "the book row is right, but its quote shows old behaviour or a description, not the code",
    "missing-in-book": "the code does it and no book row says so",
    # e2e2: the as-built row said 'unknown q.trigger-asset-deleted'; the code shows nothing blocks
    "unknown-settled": "the book row says unknown (or waits on a question), and the code settles what happens today",
    "version-stale": "the book cites a version of an automation that is not the highest saved one",
    "alias-moved": "a book alias points at a folder that is not the code the inventory read",
}
ANSWERS = ["yes", "no", "part"]
CHANGE_TYPES = ["added", "changed", "removed"]
CHECK_HEADER = "claim | opened | found | holds | note"

CLAIM_ID = re.compile(r"^t\.\d{2,3}$")
HIDDEN_ID = re.compile(r"^h\.\d{2,3}$")
DIS_ID = re.compile(r"^d\.\d{2,3}$")
OPEN_ID = re.compile(r"^o\.\d{2,3}$")
LOCAL_REF = re.compile(r"\b[thdo]\.\d{2,3}\b")
VERSIONED = re.compile(r"^(.*)_(\d+)\.([A-Za-z0-9]+)$")


def load_json(path):
    with open(path) as fh:
        return json.load(fh)


def save_json(path, data):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w") as fh:
        json.dump(data, fh, indent=1, ensure_ascii=False)
        fh.write("\n")


def read(path):
    with open(path, errors="ignore") as fh:
        return fh.read()


# ---- sources ------------------------------------------------------------------------------

def code_aliases(inv, inv_dir="."):
    """alias -> folder, from the inventory's sources. These are the code roots (roots.find_root)."""
    out = {}
    for s in (inv or {}).get("sources", []):
        if s.get("alias"):
            out[s["alias"]] = find_root(s["root"], inv_dir)
    return out


def split_sources(cell):
    """One cell may hold several sources split by ' · '."""
    return [s.strip() for s in re.split(r"\s+·\s+", cell or "") if s.strip()]


# A quote may hold a '"' written as '\\"', for example "\\"limit\\": 50" (the book's SRC cannot hold one).
SRC_ESCAPED = re.compile(r'([a-z][\w-]*):(\S+?) "((?:[^"\\]|\\")*)"')


def source_parts(src):
    """(alias, path, quote) of one source, or None."""
    m = SRC.fullmatch((src or "").strip())
    if m:
        return m.groups()
    m = SRC_ESCAPED.fullmatch((src or "").strip())
    if m:
        a, p, q = m.groups()
        return a, p, q.replace('\\"', '"')
    return None


# a JSON key whose value is words for people, not code: a quote there proves no behaviour (t.12 in the second run)
HELP_KEY = re.compile(r'"(?:description|help|helpText|help_text|tooltip|summary|placeholder|hint)"\s*:', re.I)


def help_text_problem(src, alias_map):
    """Why a quote is help text, not code, or None. Reads the lines of the file that hold the quote."""
    p = source_parts(src)
    if not p or p[0] not in alias_map:
        return None
    full = os.path.join(alias_map[p[0]], p[1])
    if not os.path.isfile(full):
        return None
    lines = [ln for ln in read(full).splitlines() if p[2] in ln]
    if lines and all(HELP_KEY.search(ln) for ln in lines):
        return f"quote is help text ({HELP_KEY.search(lines[0]).group(0).rstrip(':').strip()}), not code: quote the code"
    return None


# A quote of 2 words is enough when it is a code token, e.g. "callWebhook: ['webhookId']".
# Prose still needs 3 words. The book's own sources carry such tokens, so they can be copied.
CODE_MARK = re.compile(r"[:\[\](){}'=_.<>]")


def quote_problem(src, alias_map):
    """None when the quote is found in its file, else why not."""
    p = source_parts(src)
    if not p:
        return "not a source: alias:path \"quote\""
    alias, path, quote = p
    base = alias_map.get(alias)
    if not base:
        return f"alias {alias} is not a code root"
    full = os.path.join(base, path)
    if not os.path.isfile(full):
        return f"no file {alias}:{path}"
    if len(quote.split()) < 3 and not (len(quote.split()) == 2 and CODE_MARK.search(quote)):
        return f"quote has fewer than 3 words (2 are enough only for a code token, with : [ ( ' . = or _): {quote}"
    if quote not in read(full):
        return f"quote not in {alias}:{path}"
    return None


def version_problem(src, alias_map):
    """None when the cited file is not versioned, or is the highest saved version, else why not."""
    p = source_parts(src)
    if not p or p[0] not in alias_map:
        return None
    full = os.path.join(alias_map[p[0]], p[1])
    m = VERSIONED.match(os.path.basename(full))
    if not m or not os.path.isdir(os.path.dirname(full)):
        return None
    stem, n, ext = m.group(1), int(m.group(2)), m.group(3)
    top = highest_version(os.path.dirname(full), stem, ext)
    return None if top is None or n >= top else f"{p[1]} is version {n}; version {top} is on disk"


def highest_version(folder, stem, ext):
    best = None
    for name in os.listdir(folder):
        m = VERSIONED.match(name)
        if m and m.group(1) == stem and m.group(3) == ext:
            best = max(best or 0, int(m.group(2)))
    return best


# ---- reading this skill's files ------------------------------------------------------------

def tables_by_header(text):
    """header string -> list of row dicts, across the whole file."""
    out = {}
    for tb in md.tables(text):
        out.setdefault(" | ".join(tb["header"]), []).extend(tb["rows"])
    return out


def bad_rows(text):
    return [line for tb in md.tables(text) for line, _ in tb["bad"]]


def section_text(text, heading):
    for h, body in sections(text):
        if h == heading:
            return body
    return ""


def blank(v):
    v = (v or "").strip()
    return v in ("", "-", "n/a", "n/a:", "unknown", "tbd", "TODO")


def as_ids(cell):
    return [x.strip() for x in re.split(r"[,\s]+", cell or "") if x.strip()]


def known_ids(*books):
    out = set()
    for B in books:
        if B:
            out |= set(B["defs"]) | set(B["actions"]) | set(B["things"])
    return out


def defined_in(B, i):
    return B["defs"].get(i, []) if B else []


def settled_ids(B, slice_id="", own=()):
    """Book ids the specification has already settled: named in an answered question's
    `blocks:`, or in an agreed decision's `changes:`. {id: "question q.x (file)" or "decision
    dec.x (file)"} -- an open point touching one of these was never a real open door (#863):
    the reader wrote it before checking the specification already has the answer.
    A decision of this slice (its `slice:` is slice_id, or chg.md's `decisions:` names it: `own`), and a
    question such a decision answers, is left out. S3 made it after S1 wrote today.md, to settle the
    slice's own open point, so S1's file stays right when check.py runs again later (#233).
    A row an open question still names in `blocks:` is not settled, by an answered question or by an agreed
    decision: its rule still waits on that question (#218)."""
    mine = {i for i, d in B["decisions"].items()
            if i in set(own) or (slice_id and (d.get("slice") or "").strip() == slice_id)}
    answered_by_mine = {q for i in mine for q in md.as_list(B["decisions"][i].get("answers"))}
    still_open = {bid for q in B["questions"].values() if q.get("status") == "open"
                  for bid in md.as_list(q.get("blocks"))}
    out = {}
    for q in B["questions"].values():
        if q.get("status") != "answered" or q.get("id") in answered_by_mine:
            continue
        for bid in md.as_list(q.get("blocks")):
            out.setdefault(bid, f"question {q.get('id')} ({q.get('_file')})")
    for i, d in B["decisions"].items():
        if B["pages"].get(d.get("_file"), {}).get("status") != "agreed" or i in mine:
            continue
        for bid in md.as_list(d.get("changes")):
            out.setdefault(bid, f"decision {d.get('id')} ({d.get('_file')})")
    return {bid: why for bid, why in out.items() if bid not in still_open}
