"""Shared by every write-proofs script.

It reuses write-prd's book reader (parse.py, ids.py, md.py) and prove's lock hash (skills/prove).
It never reads a book page itself, and it never makes a second kind of hash.
It holds:
- how to read the slice files this skill needs (cases.md, chg.md, hard-parts.md, questions.md),
- how to read proofs.md, the file this skill writes, in the shape LINE.md gives step S4.
"""
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
PROVE_SCRIPTS = os.path.join(SKILLS, "prove", "scripts")
for need, path in (("write-prd", BOOK_SCRIPTS), ("prove", PROVE_SCRIPTS)):
    if not os.path.isdir(path):
        sys.exit(f"{need} not found at {path}. write-proofs needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402,F401  (write-prd)
from parse import CORE_VERBS, ids_in, parse  # noqa: E402,F401  (write-prd)

# prove's common.py has the same file name as ours, so load it under another name
_spec = importlib.util.spec_from_file_location("prove_common", os.path.join(PROVE_SCRIPTS, "common.py"))
prove = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(prove)
proof_hash = prove.proof_hash          # the one lock hash; prove checks the same hash in S8
lock_check = prove.lock_check
PROVE_LOCK = os.path.join(PROVE_SCRIPTS, "lock.py")

# ---------------------------------------------------------------- proofs.md (LINE.md, S4)
# The first 7 columns are the shape prove reads and hashes. The rest are ours, checked by check.py.
PROOF_HEADER = prove.PROOF_HEADER + ["rows", "decisions", "covers", "states", "json path", "actor",
                                     "fails today", "book"]
LOCK_HEADER = prove.LOCK_HEADER                  # proof | hash | locked at | locked by
CHANGED_HEADER = prove.CHANGED_HEADER            # proof | old hash | new hash | reason | decided by
NO_PROOF_HEADER = ["id", "reason"]
WAITING_EXTRA = ["waits on"]
OPEN_HEADER = ["finding", "what", "why left open"]   # review findings left for the person (lock.py --open-finding)
OPEN_SECTION = "6. Open findings"
SECTIONS = ["1. Proofs", "2. Lock", "3. Changed after lock", "4. Rows with no proof", "5. Waiting proofs",
            OPEN_SECTION]
KINDS = prove.KINDS                              # new, ripple
ORACLES = prove.ORACLES                          # stored, screen, api, run
SEEN = ("screen", "stored")                      # a person or a script sees these without trusting a reply
COVERS = ["rule", "refusal", "ripple", "part-way", "history", "hidden-link", "screen-text", "other-case",
          "hard-part", "read-back"]
FAILS_TODAY = ["yes", "no", "unknown"]
BOOK = ["yes", "after-write-back", "no"]
# words that let a wrong build pass, because nobody can check them
VAGUE = re.compile(r"\b(correctly|properly|as expected|works|handled|handles|appropriate(ly)?|right (email|one|"
                   r"value|thing)|should|fine|ok|successfully|gracefully|etc)\b", re.I)
PROOF_ID = prove.PROOF_ID
read_interval = prove.read_interval              # "every 25 ms for 3 s" -> (25, 3000); prove reads the same
# a screen value that must hold still while it is read: two readings, at the start and the end, miss a move
HOLDS = re.compile(r"\b(?:does not|doesn't|never|must not) (?:move|change|shift|jump|grow|shrink|reflow|flicker|"
                   r"resize)s?\b|\b(?:holds|keeps) (?:one|its|the same) (?:size|height|width|place|position|order|"
                   r"value)\b|\bsettles once\b|\bstays (?:at|the same|still|in place|put)\b|\bno (?:reflow|layout "
                   r"shift|jump|flicker)\b", re.I)
OVER_EVERY = re.compile(r"\b(?:every|each|all) readings?\b|\bmin(?:imum)?\b.*\bmax(?:imum)?\b|\bdistinct values?\b", re.I)
# a count stated as a number: true only of data the setup made, or the number moves as others write
COUNT = re.compile(r"\b(?:total|count(?: of)?|shows?|lists?|has|holds|returns?) (\d[\d,]*)\b|"
                   r"\b(\d[\d,]*) (?:rows?|records?|items?|results?|entries|matches|hits)\b", re.I)
# a claim against an earlier figure: two arms read at different times on data others write
COMPARES = re.compile(r"\b(?:faster|slower|quicker)\b|\d+ ?% (?:less|more|faster|slower|lower|higher)\b|"
                      r"\bthan (?:before|today|the old build)\b", re.I)
SAME_WINDOW = re.compile(r"\balternat\w*\b.*\bspread\b|\bspread\b.*\balternat\w*\b", re.I)
_STOP = {"The", "A", "An", "And", "Or", "If", "When", "Then", "Each", "Every", "No", "Its", "It", "On", "In"}


def setup_names(setup):
    """The names a setup makes: quoted words, ids like L2 or T1, and names like Ana."""
    out = {m.strip() for m in re.findall(r'"([^"]+)"', setup or "")}
    out |= {w for w in re.findall(r"\b[A-Z][A-Za-z]*\d*\b|\b[a-z]+_[a-z0-9_]+\b", setup or "") if w not in _STOP}
    return {n for n in out if n}
Q_ID = re.compile(r"(?<![\w.])q\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
DEC_ID = re.compile(r"^dec\.\d{4}-\d{2}-\d{2}\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
# the parts of an "expected" cell: "<oracle>: ...; fail if: ..."
PART = re.compile(r";\s*(?=(?:screen|stored|api|run|fail if):)")
# book proofs page (LINE.md): id | proves | setup | action | oracle | status | last run | source
BOOK_HEADER = ["id", "proves", "setup", "action", "oracle", "status", "last run", "source"]


def read(path):
    with open(path) as fh:
        return fh.read()


def as_list(v):
    """'a, b' or '[a, b]' -> [a, b]. 'none' and '' -> []."""
    v = (v or "").strip()
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]
    return [x.strip() for x in v.split(",") if x.strip() and x.strip() != "none"]


def q_ids(v):
    return Q_ID.findall(v or "")


def parts(v):
    """An expected cell, split into its tagged parts."""
    return [p.strip() for p in PART.split(v or "") if p.strip()]


def none_line(body):
    return bool(re.search(r"^None: \S", body or "", re.M))


def read_proofs(path):
    """proofs.md -> fm, proofs {id: row}, waiting {id: row}, lock {id: row}, changed [rows], no_proof {id: reason},
    open [open finding rows],
    sections {name: body}, dupes [ids], headers {section: [header lists]}."""
    t = read(path)
    secs = prove.section_map(t)
    out = {"fm": md.front_matter(t), "proofs": {}, "waiting": {}, "lock": {}, "changed": [], "no_proof": {},
           "sections": secs, "dupes": [], "headers": {}, "text": t, "order": []}
    for name, store in (("1. Proofs", "proofs"), ("5. Waiting proofs", "waiting")):
        for tb in md.tables(secs.get(name, "")):
            out["headers"].setdefault(name, []).append(tb["header"])
            for r in tb["rows"]:
                pid = r.get("id", "").strip()
                if not pid:
                    continue
                if pid in out["proofs"] or pid in out["waiting"]:
                    out["dupes"].append(pid)
                out[store][pid] = r
                if store == "proofs":
                    out["order"].append(pid)
    out["lock"] = {r["proof"].strip(): r for r in prove.rows_of(secs.get("2. Lock", ""), LOCK_HEADER)
                   if r["proof"].strip()}
    out["changed"] = prove.rows_of(secs.get("3. Changed after lock", ""), CHANGED_HEADER)
    out["open"] = prove.rows_of(secs.get(OPEN_SECTION, ""), OPEN_HEADER)
    for r in prove.rows_of(secs.get("4. Rows with no proof", ""), NO_PROOF_HEADER):
        out["no_proof"][r["id"].strip()] = r["reason"].strip()
    return out


# ---------------------------------------------------------------- the slice files written before this step
def read_cases(path):
    """cases.md (decide-cases, step S2): rows of sections 3 to 7 and the question blocks of section 8."""
    out = {"fm": {}, "rows": {}, "questions": {}}
    if not os.path.isfile(path):
        return out
    t = read(path)
    out["fm"] = md.front_matter(t)
    for tb in md.tables(t):
        sec = tb["heading"].get(2, "")
        if not sec.startswith(("3.", "4.", "5.", "6.", "7.")) or tb["header"][:1] != ["id"]:
            continue
        for r in tb["rows"]:
            rid = r.get("id", "").strip()
            if rid:
                out["rows"][rid] = dict(r, _section=sec)
    for d, _ in md.fenced(t, "question"):
        out["questions"][d.get("id", "")] = d
    return out


def read_change(path):
    """chg.md (check-today, step S1): the ```change block."""
    out = {"id": "", "added": [], "changed": [], "removed": [], "decisions": []}
    if not os.path.isfile(path):
        return out
    blocks = list(md.fenced(read(path), "change"))
    if blocks:
        d = blocks[0][0]
        out.update(id=d.get("id", ""), added=as_list(d.get("added")), changed=as_list(d.get("changed")),
                   removed=as_list(d.get("removed")), decisions=as_list(d.get("decisions")))
    return out


def read_hard_parts(path):
    """hard-parts.md (decide-cases): {hp id: row}."""
    out = {}
    if not os.path.isfile(path):
        return out
    for tb in md.tables(read(path)):
        if tb["header"][:1] == ["id"] and "becomes" in tb["header"] and "status" in tb["header"]:
            for r in tb["rows"]:
                out[r["id"].strip()] = r
    return out


def read_questions(path):
    """questions.md (make-decisions, step S3): {q id: question block}."""
    if not os.path.isfile(path):
        return {}
    return {d.get("id", ""): d for d, _ in md.fenced(read(path), "question")}


def read_decision_dir(path):
    """Decision files not yet in the book (a dry run or a worked example): {dec id: block}."""
    out = {}
    if path and os.path.isdir(path):
        for name in sorted(os.listdir(path)):
            if name.endswith(".md"):
                for d, _ in md.fenced(read(os.path.join(path, name)), "decision"):
                    out[d.get("id", "")] = d
    return out


def json_paths_of(stored_at):
    """Every `code` part of a link's 'stored at' cell that points inside a JSON value (a link may sit in 2 places)."""
    ps = [m.strip() for m in re.findall(r"`([^`]+)`", stored_at or "")]
    return [p for p in ps if "[]" in p or "." in p]


def quoted(v):
    """A cell for the book page: inner double quotes become single, so the book's id scan skips the text."""
    return '"' + (v or "").replace('"', "'").replace("|", "/").strip() + '"'
