"""Shared by every write-proofs script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds how to read the book's proof rows, the one test store (LINE.md): data/proofs.json and runs.json,
read and changed only through write-prd's proofs_page.py and data.py. It also holds the checks on one row's
expected cell that feature_proofs.py runs.
"""
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. write-proofs needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import data  # noqa: E402,F401  (write-prd: the one opener of <book>/data/)
import md  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402,F401  (write-prd)
from parse import CORE_VERBS, NO_CASE_YET, PROOFS_COLS, ids_in, parse  # noqa: E402,F401  (write-prd)
from proofs_page import read_rows as read_book_rows, set_cells  # noqa: E402,F401  (write-prd)


def field_faults(book, new_ids, old_ids, inventory=None):
    """The ticket skill's check_fields on rows about to be agreed (the one field check, ticket/scripts). A new or
    changed row must name the field each run, api or stored check reads, and each field must be one the
    automation passes out or the object stores. A row agreed before only has its named fields checked: 96% of old
    rows name none (2 December 2026). With no inventory.json there is no code to check against, so nothing is."""
    spec = importlib.util.spec_from_file_location(
        "ticket_check_fields", os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(
            os.path.realpath(__file__)))), "ticket", "scripts", "check_fields.py"))
    cf = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(cf)
    if not inventory:
        sys.path.append(os.path.join(os.path.dirname(SKILLS), "scripts"))
        import settings
        work = settings.load().folder("work") if settings.find() else None
        inventory = os.path.join(str(work), "inventory.json") if work else None
    if not inventory or not os.path.isfile(inventory):
        return []
    B = parse(book)
    out = cf.faults(book, inventory, None, sorted(new_ids), B=B, need_fields=True) if new_ids else []
    out += cf.faults(book, inventory, None, sorted(old_ids), B=B, need_fields=False) if old_ids else []
    return out

# prove holds the one reading of a row's rules and of its agreed hash (LINE.md lesson 3). Every skill has a
# common.py, so prove's loads under its own name.
_spec = importlib.util.spec_from_file_location("prove_common", os.path.join(SKILLS, "prove", "scripts", "common.py"))
prove = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(prove)

ORACLES = ["stored", "screen", "api", "run"]
SEEN = ("screen", "stored")                      # a person or a script sees these without trusting a reply
# words that let a wrong build pass, because nobody can check them
VAGUE = re.compile(r"\b(correctly|properly|as expected|works|handled|handles|appropriate(ly)?|right (email|one|"
                   r"value|thing)|should|fine|ok|successfully|gracefully|etc)\b", re.I)
# the parts of an "expected" cell: "<oracle>: ...; fail if: ..."
PART = re.compile(r";\s*(?=(?:screen|stored|api|run|fail if):)")
# a proof row's columns, as proofs_page.read_rows gives them: they live in write-prd's parse.py (LINE.md lesson 2)
BOOK_HEADER = PROOFS_COLS


def read(path):
    with open(path) as fh:
        return fh.read()


def as_list(v):
    """'a, b' or '[a, b]' -> [a, b]. 'none' and '' -> []."""
    v = (v or "").strip()
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]
    return [x.strip() for x in v.split(",") if x.strip() and x.strip() != "none"]


def parts(v):
    """An expected cell, split into its tagged parts."""
    return [p.strip() for p in PART.split(v or "") if p.strip()]


def quoted(v):
    """A cell for the book page: inner double quotes become single, so the book's id scan skips the text."""
    return '"' + (v or "").replace('"', "'").replace("|", "/").strip() + '"'


def unquoted(v):
    """A quoted book cell back to its text."""
    v = (v or "").strip()
    return v[1:-1] if len(v) >= 2 and v[0] == v[-1] == '"' else v


def expected_faults(pid, expected, oracle):
    """(seen faults, oracle faults) of one proof row: P21 and P22. Seen: every part starts with screen:, stored:,
    api:, run: or fail if:, one part is screen: or stored:, one is fail if:, and no part uses a word nobody can
    check. Oracle: the oracle cell names exactly the kinds of parts in expected."""
    ps = parts(expected)
    tags = [p.split(":", 1)[0] for p in ps]
    seen = []
    for p in ps:
        if p.split(":", 1)[0] not in ORACLES + ["fail if"]:
            seen.append(f"{pid}: a part of expected does not start with screen:, stored:, api:, run: or "
                        f"fail if: '{p[:40]}'")
    if not any(t in SEEN for t in tags):
        seen.append(f"{pid}: no expected part you can see (screen: or stored:)")
    if "fail if" not in tags:
        seen.append(f"{pid}: expected has no 'fail if:' part")
    for p in ps:
        v = VAGUE.search(re.sub(r'"[^"]*"', "", p))
        if v:
            seen.append(f"{pid}: expected uses '{v.group(0)}', which nobody can check: '{p[:50]}'")
    orc, kinds = set(as_list(oracle)), set(tags) & set(ORACLES)
    oracle_faults = [f"{pid}: expected has a {t}: part, but oracle has no {t}" for t in sorted(kinds - orc)]
    oracle_faults += [f"{pid}: oracle names {o}, but expected has no {o}: part" for o in sorted(orc - kinds)]
    return seen, oracle_faults
