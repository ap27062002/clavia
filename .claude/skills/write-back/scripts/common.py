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
BUG_SCRIPTS = os.path.join(SKILLS, "check-today", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. write-back needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import importlib.util  # noqa: E402
from pathlib import Path  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)
import data  # noqa: E402,F401  (write-prd: the one opener of <book>/data/)
import md  # noqa: E402,F401  (write-prd)
from ids import shape  # noqa: E402,F401  (write-prd)
from parse import SRC, parse, ids_in, is_na, sections  # noqa: E402,F401  (write-prd)
from levels import feature_of_block  # noqa: E402  (write-prd)



def load_module(name, path):
    """Load a script by its path under its own name. write-prd's check.py and ours share a file name."""
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


book_check = load_module("book_check", os.path.join(BOOK_SCRIPTS, "check.py"))


def book_faults(book, inventory=None):
    """{check id: result} of write-prd's book check, judged the way `check.py <book>` judges it: a check the book's
    known-faults.json lists at or below its count warns, not blocks (book_check.apply_known). Those are old faults a
    skills update brought, and the app's own PR check lets them pass. A finish that ran the checks with no list once
    refused a slice for thousands of them, none its own (#268). A list it cannot read (the old shape, a list of
    items) stops the run with the message and exit code 2 that `check.py <book>` gives, never a traceback (#337)."""
    try:
        known = book_check.read_known(book)
    except (OSError, ValueError) as e:
        print(f"cannot read {book_check.KNOWN_FILE}: {e}", file=sys.stderr)
        raise SystemExit(2)
    res = book_check.run(book, inventory)
    book_check.apply_known(res, known)
    return res

# prove has the one reader of a slice's proofs and the one done rule. Both skills have a common.py, so it loads under its own name.
prove = load_module("prove_common", os.path.join(SKILLS, "prove", "scripts", "common.py"))
slice_proofs = prove.slice_proofs
book_rows = prove.read_book_rows   # (book) -> {proof id: row}, from data/proofs.json and runs.json
feature_of_row = prove.feature_of_row  # (B, book row) -> the feature whose proofs step writes it

# bugs.md has one home for its shape and its checks: check-today's bugs.py. Appended, never put first:
# check-today also has a common.py and a check.py, and ours must win.
if not os.path.isfile(os.path.join(BUG_SCRIPTS, "bugs.py")):
    sys.exit(f"check-today's bugs.py not found in {BUG_SCRIPTS}. write-back needs it beside this skill.")
sys.path.append(BUG_SCRIPTS)
import bugs as bug_checks  # noqa: E402  (check-today; "bugs" is a common local name)
from bugs import BUGS_HEADER  # noqa: E402,F401  (check-today)

# ---- the slice files

WB_FILE = "write-back.md"
START_FILE = prove.WRITE_BACK_START
CHG_FILE = "chg.md"
RESULTS_FILE = "proof-results.md"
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


# ---- proofs and their results: the slice's rows in the book's proofs page (prove's slice_proofs)

PROVEN_SHAPES = ("rule", "ripple", "partway")


def proof_rows(S):
    """{proof id: [row ids]}: the rule, ripple and part-way ids in `proves` of each agreed row of slice_proofs."""
    return {pid: [i for i in prove.split_list(r.get("proves")) if shape(i) in PROVEN_SHAPES]
            for pid, r in S["proofs"].items()}


def proof_results(S, root="."):
    """{proof id: "pass", "fail", "not run" or "no evidence"} from each row's `last run` (prove's run_of).
    A pass whose evidence is no file under root and no link is "no evidence", not a pass."""
    out = {}
    for pid, r in S["proofs"].items():
        result, _, evidence = prove.run_of(r.get("last run"))
        out[pid] = "no evidence" if result == "pass" and not prove.evidence_ok(evidence, root) else result
    return out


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
    """{row id: [passed proof ids]} for rows whose every proof that ran passed its last run.
    A rule with one passed proof and one failed proof is not proven (e2e2.11: a gap was closed
    while 2 other proofs of its rule failed)."""
    ok = passed(results)
    out = {}
    for rid, pids in proven_rows(proofs, ok).items():
        ran = [p for p, rows in proofs.items() if rid in rows and results.get(p, "not run") != "not run"]
        if all(p in ok for p in ran):
            out[rid] = pids
    return out


def passed(results):
    """Proofs whose last run is a pass with evidence."""
    return sorted(p for p, r in results.items() if r == "pass")


def failed_label(pid, result):
    """Words for a proof that failed in some round, chosen by its last run."""
    if result == "pass":
        return f"{pid} failed in an earlier round, then passed at its last run"
    if result == "fail":
        return f"{pid} failed at its last run"
    return f"{pid} failed in an earlier round; its last run is {result}"


def release_front(slice_dir):
    """Front matter of the slice's release.md (release-to-test, S7), or {} when there is none."""
    p = os.path.join(slice_dir, "release.md")
    return md.front_matter(read(p)) if os.path.isfile(p) else {}


FAIL_BUG = re.compile(r"^bug: (bug\.[a-z0-9][a-z0-9-]*)")


def failed_bugs(slice_dir):
    """{proof id: [bug ids]} from the bug cell of each fail row of proof-results.md (prove's working file, the
    only place a round that failed and then passed is kept): 'bug: bug.<slug>: <what>'.
    A fail row with no such cell gives an empty bug id, so a check can name it."""
    p = os.path.join(slice_dir, RESULTS_FILE)
    out = {}
    for tb in md.tables(read(p)) if os.path.isfile(p) else []:
        if tb["header"][:1] == ["proof"] and "result" in tb["header"]:
            for r in tb["rows"]:
                if r["result"].strip() == "fail":
                    m = FAIL_BUG.match(r.get("bug", "").strip())
                    out.setdefault(r["proof"].strip(), []).append(m.group(1) if m else "")
    return out


def bug_rows(slice_dir):
    """Rows of bugs.md in the shape check-today's bugs.py gives (BUGS_HEADER)."""
    p = os.path.join(slice_dir, BUGS_FILE)
    return [r for r in table_rows(read(p), BUGS_HEADER) if r["id"].strip()] if os.path.isfile(p) else []


def slice_bugs(slice_dir, results):
    """Every item section 2 must turn into a check, a proof or a rule:
    bugs.md rows, and one per proof that failed in any round (a fail row of proof-results.md, or a last run
    that is a fail).
    A bugs.md row for a failed proof's bug is covered by its fail:<proof id> item, so it is not listed twice."""
    out = {}
    fails = failed_bugs(slice_dir)
    of_fails = {b for bs in fails.values() for b in bs if b}
    for r in bug_rows(slice_dir):
        if r["id"].strip() not in of_fails:
            out[r["id"].strip()] = r["what"]
    for pid in sorted(set(fails) | {p for p, r in results.items() if r == "fail"}):
        out[f"fail:{pid}"] = failed_label(pid, results.get(pid, "not run"))
    return out


# ---- sources

def split_sources(v):
    return [s.strip() for s in re.split(r"\n| · ", v or "") if s.strip()]


def resolve(source, aliases):
    """(full path, quote) for alias:path "quote", or None."""
    m = SRC.fullmatch(source.strip())
    if not m or m["alias"] not in aliases:
        return None
    return os.path.join(aliases[m["alias"]], m["path"]), m["quote"]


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

GAPS = "data/gaps.json"   # the gap list's place in the book, as write-back.md's `gaps` key names it


def gap_rows(book):
    """The book's gap rows (data/gaps.json), read by write-prd's check.py. No book, or no gap rows, gives none."""
    if not book:
        return []
    return [r for _, r in book_check.gap_rows(book)]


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
