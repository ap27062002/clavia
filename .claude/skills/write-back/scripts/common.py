"""Shared by every write-back script.

It reads books with write-prd's own scripts (parse.py, md.py, ids.py, build.py, check.py).
It never reads a book page by itself, and it never copies those scripts.
It knows the slice files this skill reads and writes, and their exact shapes.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
GAP_SCRIPTS = os.path.join(SKILLS, "scan-gaps", "scripts")
BUG_SCRIPTS = os.path.join(SKILLS, "check-today", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. write-back needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import importlib.util  # noqa: E402
from pathlib import Path  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)
import md  # noqa: E402,F401  (write-prd)
from ids import shape  # noqa: E402,F401  (write-prd)
from parse import SRC, parse, ids_in, is_na, sections  # noqa: E402,F401  (write-prd)



def load_module(name, path):
    """Load a script by its path under its own name. write-prd's check.py and ours share a file name."""
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


book_check = load_module("book_check", os.path.join(BOOK_SCRIPTS, "check.py"))

# bugs.md has one home for its shape and its checks: check-today's bugs.py. Appended, never put first:
# check-today also has a common.py and a check.py, and ours must win.
if not os.path.isfile(os.path.join(BUG_SCRIPTS, "bugs.py")):
    sys.exit(f"check-today's bugs.py not found in {BUG_SCRIPTS}. write-back needs it beside this skill.")
sys.path.append(BUG_SCRIPTS)
import bugs as bug_checks  # noqa: E402  (check-today; "bugs" is a common local name)
from bugs import BUGS_HEADER  # noqa: E402,F401  (check-today)

# ---- the slice files

WB_FILE = "write-back.md"
START_FILE = "write-back-start.json"
CHG_FILE = "chg.md"
RESULTS_FILE = "proof-results.md"
PROOFS_FILE = "proofs.md"
SHORT_PROOF_FILE = "proof.md"     # dev-loop's short path writes this instead of proofs.md
BUGS_FILE = "bugs.md"

WB_KEYS = ["id", "slice", "change", "book", "gaps", "as_built", "status"]
WB_SECTIONS = ["1. Rules now in code", "2. Bugs", "3. Gaps closed", "4. Rows re-checked", "5. As-built book"]
WB_HEADERS = {
    "1. Rules now in code": ["rule", "proof", "was", "now", "source", "page"],
    "2. Bugs": ["bug", "what", "becomes", "new id", "where", "test"],
    "3. Gaps closed": ["gap", "book id", "proof", "reason written"],
    "4. Rows re-checked": ["row", "changed", "result", "note"],
    "5. As-built book": ["folder", "reader run at", "owners run", "result"],
}
BECOMES = ("check", "proof", "rule")
RESULTS = ("pass", "fail", "not-run")
TODO = "todo"


def read(path):
    with open(path) as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w") as f:
        f.write(text)


def load_json(path):
    with open(path) as f:
        return json.load(f)


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
        f.write("\n")


def work_dir(book):
    return os.path.abspath(book).rstrip(os.sep) + "-work"


def table_rows(text, header):
    """Rows of every table in text whose header starts with these columns."""
    out = []
    for tb in md.tables(text):
        if tb["header"][:len(header)] == header:
            out += tb["rows"]
    return out


def section_rows(text, section):
    """Rows of the table under one ## section of write-back.md."""
    for name, body in sections(text):
        if name == section:
            return table_rows(body, WB_HEADERS[section])
    return []


# ---- change note

def change_block(text):
    """The ```change block of a change note, with list keys turned into lists."""
    for d, _ in md.fenced(text, "change"):
        return {k: (md.as_list(v) if k in ("decisions", "added", "changed", "removed") else v) for k, v in d.items()}
    return {}


def find_change(book, chg_id):
    """Where the change note is now: 'open', 'done' or None, and its path."""
    for where in ("open", "done"):
        p = os.path.join(book, "changes", where, chg_id + ".md")
        if os.path.isfile(p):
            return where, p
    return None, None


# ---- proofs and their results

RULE_COLS = ("rules", "rule", "proves", "rows")   # the column that names what a proof proves (LINE.md: `proves`)
PROVEN_SHAPES = ("rule", "ripple", "partway")


def _proof_tables(text):
    """{proof id: [row ids]} from tables with an id column and one of RULE_COLS, and from ```proof blocks."""
    out = {}
    for tb in md.tables(text):
        col = next((c for c in RULE_COLS if c in tb["header"]), None)
        if tb["header"][:1] != ["id"] or not col:
            continue
        for r in tb["rows"]:
            if shape(r["id"]) == "proof":
                out[r["id"]] = [i for i in ids_in(r[col]) if shape(i) in PROVEN_SHAPES]
    for d, _ in md.fenced(text, "proof"):
        if shape(d.get("id", "")) == "proof":
            v = d.get("rules") or d.get("rows") or ""
            out[d["id"]] = [i for i in (md.as_list(v) or ids_in(v)) if shape(i) in PROVEN_SHAPES]
    return out


def book_proofs(B, book):
    """{proof id: [row ids]} the book holds: ```proof blocks on any page, and rows of <book>/proofs.md."""
    out = {}
    for pid, d in B["proofs"].items():
        v = d.get("rules") or d.get("rows") or ""
        out[pid] = [i for i in (md.as_list(v) or ids_in(v)) if shape(i) in PROVEN_SHAPES]
    p = os.path.join(book, "proofs.md")
    if os.path.isfile(p):
        out.update(_proof_tables(read(p)))
    return out


def slice_proofs(slice_dir):
    """{proof id: [row ids]} from the slice's proofs.md (write-proofs, S4), else its proof.md (dev-loop's short path)."""
    for name in (PROOFS_FILE, SHORT_PROOF_FILE):
        p = os.path.join(slice_dir, name)
        if os.path.isfile(p):
            return _proof_tables(read(p))
    return {}


def _results_rows(slice_dir):
    p = os.path.join(slice_dir, RESULTS_FILE)
    if not os.path.isfile(p):
        return []
    rows = []
    for tb in md.tables(read(p)):
        if tb["header"][:1] == ["proof"] and "result" in tb["header"]:
            rows += tb["rows"]

    def rnd(r):
        try:
            return int(r.get("round", "0"))
        except ValueError:
            return 0
    return sorted(rows, key=rnd)    # stable: without a round column, file order is round order


def proof_results(slice_dir):
    """{proof id: [results in round order]} from proof-results.md (prove, S8)."""
    out = {}
    for r in _results_rows(slice_dir):
        out.setdefault(r["proof"].strip(), []).append(r["result"].strip())
    return out


def proof_map(B, book, slice_dir):
    """{proof id: [row ids]}: the book's proofs, then the slice's, then the rule column of proof-results.md."""
    out = {}
    for r in _results_rows(slice_dir):
        if r.get("rule") and shape(r["rule"].strip()) in PROVEN_SHAPES:
            out.setdefault(r["proof"].strip(), [r["rule"].strip()])
    out.update(slice_proofs(slice_dir))
    out.update(book_proofs(B, book))
    return out


def no_proof_rules(slice_dir):
    """Rules prove found reached by the change but proved by nothing (its "Rules reached with no proof")."""
    p = os.path.join(slice_dir, RESULTS_FILE)
    if not os.path.isfile(p):
        return []
    return [r["rule"].strip() for r in table_rows(read(p), ["rule", "reached by"]) if shape(r["rule"].strip()) == "rule"]


def row_info(B, rid):
    """(status, page, sources text) of a rule, ripple row or part-way row; (None, None, "") when missing."""
    if rid in B["rules"]:
        d = B["rules"][rid]
        return d.get("status"), d["_file"], d.get("sources", "")
    for key in ("ripple", "partway"):
        if rid in B[key]:
            r = B[key][rid]
            return r.get("status"), r["_file"], r.get("source", "")
    return None, None, ""


def proven_rows(proofs, ok):
    """{row id: [passed proof ids]} for every rule, ripple or part-way row a passed proof names."""
    out = {}
    for pid in ok:
        for rid in proofs.get(pid, []):
            out.setdefault(rid, []).append(pid)
    return out


def fully_proven(proofs, results):
    """{row id: [passed proof ids]} for rows whose every proof that ran passed its last round.
    A rule with one passed proof and one failed proof is not proven (e2e2.11: a gap was closed
    while 2 other proofs of its rule failed)."""
    ok = passed(results)
    out = {}
    for rid, pids in proven_rows(proofs, ok).items():
        ran = [p for p, rows in proofs.items() if rid in rows and p in results]
        if all(p in ok for p in ran):
            out[rid] = pids
    return out


def passed(results):
    """Proofs whose last round passed."""
    return sorted(p for p, rs in results.items() if rs and rs[-1] == "pass")


def failed_once(results):
    """Proofs that failed in any round. Each failure is a bug found during the slice."""
    return sorted(p for p, rs in results.items() if "fail" in rs)


def failed_label(pid, rs):
    """Words for a proof that failed in some round, chosen by its last result."""
    first = rs.index("fail") + 1
    last = rs[-1]
    if last == "pass":
        return f"{pid} failed in round {first}, then passed in its last round ({len(rs)})"
    if last == "fail":
        return f"{pid} failed in its last round ({len(rs)})"
    return f"{pid} failed in round {first}; its last round ({len(rs)}) did not run"


def release_front(slice_dir):
    """Front matter of the slice's release.md (release-to-test, S7), or {} when there is none."""
    p = os.path.join(slice_dir, "release.md")
    return md.front_matter(read(p)) if os.path.isfile(p) else {}


FAIL_BUG = re.compile(r"^bug: (bug\.[a-z0-9][a-z0-9-]*)")


def failed_bugs(slice_dir):
    """{proof id: [bug ids]} from the bug cell of each fail row ('bug: bug.<slug>: <what>').
    A fail row with no such cell gives an empty bug id, so a check can name it."""
    out = {}
    for r in _results_rows(slice_dir):
        if r["result"].strip() != "fail":
            continue
        m = FAIL_BUG.match(r.get("bug", "").strip())
        out.setdefault(r["proof"].strip(), []).append(m.group(1) if m else "")
    return out


def bug_rows(slice_dir):
    """Rows of bugs.md in the shape check-today's bugs.py gives (BUGS_HEADER)."""
    p = os.path.join(slice_dir, BUGS_FILE)
    return [r for r in table_rows(read(p), BUGS_HEADER) if r["id"].strip()] if os.path.isfile(p) else []


def slice_bugs(slice_dir):
    """Every item section 2 must turn into a check, a proof or a rule:
    bugs.md rows, one per proof that failed in any round, one per rule reached with no proof.
    A bugs.md row for a failed proof's bug is covered by its fail:<proof id> item, so it is not listed twice."""
    out = {}
    of_fails = {b for bs in failed_bugs(slice_dir).values() for b in bs if b}
    for r in bug_rows(slice_dir):
        if r["id"].strip() not in of_fails:
            out[r["id"].strip()] = r["what"]
    for pid, rs in proof_results(slice_dir).items():
        if "fail" in rs:
            out[f"fail:{pid}"] = failed_label(pid, rs)
    for rid in no_proof_rules(slice_dir):
        out[f"no-proof:{rid}"] = f"the change reaches {rid} and no proof proves it"
    return out


# ---- sources

def split_sources(v):
    return [s.strip() for s in re.split(r"\n| · ", v or "") if s.strip()]


def resolve(source, aliases):
    """(full path, line, quote) for alias:path:line "quote", or None."""
    m = SRC.fullmatch(source.strip())
    if not m or m.group(1) not in aliases:
        return None
    return os.path.join(aliases[m.group(1)], m.group(2)), int(m.group(3)), m.group(4)


def is_code_source(source, aliases, book):
    """A code source names a file that exists, outside the book and outside any reference folder.
    A quote from the reference product, a decision page or the request is not code."""
    r = resolve(source, aliases)
    if not r or not os.path.isfile(r[0]):
        return False
    full = os.path.realpath(r[0])
    if full.startswith(os.path.realpath(book) + os.sep):
        return False
    ref = settings.load().folder("reference_docs")
    ref_name = os.path.basename(str(ref)) if ref else "reference"
    return ref_name not in full.split(os.sep)


VERSIONED = re.compile(r"^(.+)_(\d+)\.json$")


def newer_version(path, inventory=None):
    """The newer saved version of an automation file named <id>_<n>.json, or None when it is the newest."""
    m = VERSIONED.match(os.path.basename(path))
    if not m:
        return None
    base, n = m.group(1), int(m.group(2))
    d = os.path.dirname(path)
    best = None
    if os.path.isdir(d):
        for name in os.listdir(d):
            mm = VERSIONED.match(name)
            if mm and mm.group(1) == base and int(mm.group(2)) > n:
                if best is None or int(mm.group(2)) > best[1]:
                    best = (name, int(mm.group(2)))
    for a in (inventory or {}).get("automations", []):
        if str(a.get("id")) == base and int(a.get("version") or 0) > n and (best is None or int(a["version"]) > best[1]):
            best = (f"{base}_{a['version']}.json (inventory)", int(a["version"]))
    return best[0] if best else None


def code_files(sources, aliases, book):
    """Real paths of the code files a rule's sources cite."""
    out = set()
    for s in split_sources(sources):
        if is_code_source(s, aliases, book):
            out.add(os.path.realpath(resolve(s, aliases)[0]))
    return out


# ---- gap list

def gap_rows(gaps_dir):
    """Rows of <gaps_dir>/gaps.json. No folder (start.py with no --gaps and no <book>-work/gaps) gives none."""
    if not gaps_dir:
        return []
    p = os.path.join(gaps_dir, "gaps.json")
    if not os.path.isfile(p):
        return []
    return load_json(p).get("rows", [])


# A bug that becomes a check in a skill this run may not edit: "where" is "proposed: <skill>".
# WB03 accepts it when skills/<skill>/ exists; R2 lists it for that skill's owner.
PROPOSED = "proposed: "
FINISH_WRITES = "finish.py writes it"   # section 3 "reason written": finish.py fills it, never an agent


def proposed_skill(where):
    w = (where or "").strip()
    return w[len(PROPOSED):].strip() if w.startswith(PROPOSED) else None


def made_up_run(slice_dir):
    """release.md says made_up: yes: no real build, so the book's rules must not move to today."""
    return release_front(slice_dir).get("made_up") == "yes"


def fixed_reason(proof, chg):
    return f"fixed: {proof} ({chg})"


def cell(v):
    return str(v).replace("|", "\\|").replace("\n", " ")
