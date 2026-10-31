"""Shared by every prove script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds:
- how to read the slice's proofs.md and work out the hash of each proof (the lock),
- how to find the old proofs: rules that cases.md rows reach, then book proofs of those rules,
- how to read proof-results.md.
"""
import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. prove needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402  (write-prd)
from parse import ids_in, parse, sections  # noqa: E402,F401  (write-prd)

PROOF_HEADER = ["id", "rule", "kind", "oracle", "setup", "action", "expected"]
PROOF_NEED = ["id", "rule", "kind", "expected"]
LOCK_HEADER = ["proof", "hash", "locked at", "locked by"]
CHANGED_HEADER = ["proof", "old hash", "new hash", "reason", "decided by"]
LOCK_CHECK_HEADER = ["proof", "hash in lock", "hash now", "lock result"]
RESULT_HEADER = ["proof", "round", "result", "evidence", "kind", "rule", "bug"]
NO_PROOF_HEADER = ["rule", "reached by"]
CHECKER_HEADER = ["proof", "verdict", "what was read again", "finding"]
RESULT_HEADINGS = ["1. Lock check", "2. Results", "3. Rules reached with no proof", "4. Result checker"]
EVIDENCE_DIR = "evidence"   # inside the slice folder: one file per proof per round, of ```evidence blocks
RESULT_KEYS = ["id", "kind", "slice", "change", "tenant", "run_by", "built_by", "round", "lock_checked_at", "status"]
RESULTS = ["pass", "fail", "not-run"]
TODO = "todo"
KINDS = ["new", "ripple"]
ORACLES = ["stored", "screen", "api", "run"]
VERDICTS = ["agree", "disagree"]
CASE_SECTIONS = ("3.", "4.", "5.", "6.", "7.")   # cases.md sections whose rows can reach old rules

# Which read tools can show each oracle. "api" is any reply, so any tool may show it.
# UnifyApps Headless tool names: object (get_records), automation-code (trigger_workflow_run ...),
# app-testing (run_test_suite ...), and the browser wrapper of app-verify (snapshot).
ORACLE_TOOLS = {
    "stored": {"get_records", "get_objects", "search"},
    "run": {"trigger_workflow_run", "inspect_workflow_run", "list_workflow_runs"},
    "screen": {"run_test_suite", "get_test_suite_execution", "run_test_plan", "get_test_plan_execution",
               "fetch_test_case_last_execution", "fetch_run_executions", "fetch_test_case_executions",
               "fetch_execution_failure_reasons", "get_artifact_content", "snapshot", "find"},
}

# A proof over a value that can change while it is read names how often it is read, and for how long:
# "every 25 ms for 3 s". write-proofs P18 asks for it; check.py P05 asks for that many readings.
READ_EVERY = re.compile(r"\bevery (\d+(?:\.\d+)?) ?(ms|s)\b,? (?:for|over) (\d+(?:\.\d+)?) ?(ms|s)\b", re.I)

# "every reading is the same": the readings of such a proof may hold one value only. Each seen line is
# "<ms>: <value>".
ONE_VALUE = re.compile(r"\bevery reading is the same\b|\bone value\b", re.I)


def read_interval(text):
    """(every ms, for ms) from 'every 25 ms for 3 s', or None."""
    m = READ_EVERY.search(text or "")
    if not m:
        return None
    ms = lambda n, u: float(n) * (1000 if u.lower() == "s" else 1)  # noqa: E731
    return ms(m.group(1), m.group(2)), ms(m.group(3), m.group(4))


BUG_CELL = re.compile(r"^bug: bug\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?::\s+\S.*)?$")
PROOF_ID = re.compile(r"^proof\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")


def read(path):
    with open(path) as fh:
        return fh.read()


def work_dir(book):
    return os.path.abspath(book).rstrip(os.sep) + "-work"


def cell(v):
    return (v or "").replace("|", "\\|").replace("\n", " ").strip()


def split_list(v):
    return [x.strip() for x in re.split(r"[,\s]+", (v or "").strip()) if x.strip()]


def none_line(text):
    return bool(re.search(r"^None: \S", text or "", re.M))


def section_map(text):
    """{'1. Lock check': body, ...} for the ## headings."""
    out, cur, buf = {}, None, []
    fence = False
    for line in text.splitlines():
        if line.startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"^## (.+)$", line)
        if m:
            if cur is not None:
                out[cur] = "\n".join(buf)
            cur, buf = m.group(1).strip(), []
        elif cur is not None:
            buf.append(line)
    if cur is not None:
        out[cur] = "\n".join(buf)
    return out


def rows_of(text, header):
    """Rows of every table whose header starts with these columns."""
    out = []
    for tb in md.tables(text or ""):
        if tb["header"][:len(header)] == header:
            out += tb["rows"]
    return out


# ---------------------------------------------------------------- proofs.md and the lock

def proof_hash(row):
    """The lock hash of one proof row: every column that says what the proof is, in a fixed order.
    A column the table does not have counts as empty."""
    text = "\x1f".join(" ".join((row.get(c) or "").split()) for c in PROOF_HEADER)
    return hashlib.sha256(text.encode()).hexdigest()[:16]


def read_proofs(path):
    t = read(path)
    secs = section_map(t)
    proofs = {}
    for tb in md.tables(secs.get("1. Proofs", "")):
        if not all(c in tb["header"] for c in PROOF_NEED):   # LINE.md: at least id | rule | kind | expected
            continue
        for r in tb["rows"]:
            pid = r["id"].strip()
            if pid:
                proofs[pid] = r
    lock = {r["proof"].strip(): r for r in rows_of(secs.get("2. Lock", ""), LOCK_HEADER) if r["proof"].strip()}
    changed = rows_of(secs.get("3. Changed after lock", ""), CHANGED_HEADER)
    return {"fm": md.front_matter(t), "proofs": proofs, "lock": lock, "changed": changed, "text": t}


def lock_check(P):
    """One row per proof: (proof, hash in lock, hash now, lock result).
    lock result: match, changed-with-reason, changed-no-reason, not-locked."""
    out = []
    for pid, row in P["proofs"].items():
        now = proof_hash(row)
        locked = (P["lock"].get(pid, {}).get("hash") or "").strip()
        if not locked:
            out.append((pid, "none", now, "not-locked"))
        elif locked == now:
            out.append((pid, locked, now, "match"))
        else:
            ok = any(c["proof"].strip() == pid and c["old hash"].strip() == locked and c["new hash"].strip() == now
                     and c["reason"].strip() and c["decided by"].strip() for c in P["changed"])
            out.append((pid, locked, now, "changed-with-reason" if ok else "changed-no-reason"))
    return out


# ---------------------------------------------------------------- old proofs

def chg_ids(path, keys=("added", "changed")):
    """Ids the change note adds or changes (they may not be in the book yet), or the ids of other keys."""
    if not os.path.isfile(path):
        return set()
    out = set()
    for d, _ in md.fenced(read(path), "change"):
        for k in keys:
            out |= set(md.as_list(d.get(k)))
    return out


def cases_rows(path):
    """Rows of cases.md sections 3 to 7: {row id: row}."""
    if not os.path.isfile(path):
        return {}
    out = {}
    for name, body in section_map(read(path)).items():
        if not name.startswith(CASE_SECTIONS):
            continue
        for tb in md.tables(body):
            if tb["header"][:1] == ["id"]:
                for r in tb["rows"]:
                    if r["id"].strip():
                        out[r["id"].strip()] = r
    return out


def reached_rules(B, rows):
    """{rule id: [row ids]}: rules named by each cases.md row, by the book's row of the same id, or by its source."""
    out = {}
    for rid, r in rows.items():
        found = [i for i in ids_in(r.get("source", "")) + ids_in(r.get("reason", "")) if shape(i) == "rule"]
        for store in ("ripple", "partway", "cases"):
            br = B[store].get(rid)
            if br:
                found += [i for i in ids_in(br.get("rule", "")) + ids_in(br.get("source", "")) if shape(i) == "rule"]
        for i in found:
            out.setdefault(i, [])
            if rid not in out[i]:
                out[i].append(rid)
    return out


def book_proofs(B, book):
    """{proof id: {"rules": [...], "oracle": str}} from ```proof blocks and from rows in <book>/proofs.md."""
    out = {}
    for pid, d in B["proofs"].items():
        rules = [i for i in ids_in(" ".join(str(d.get(k, "")) for k in ("rule", "rules", "proves"))) if shape(i) == "rule"]
        out[pid] = {"rules": rules, "oracle": d.get("oracle", "")}
    p = os.path.join(book, "proofs.md")
    if os.path.isfile(p):
        for tb in md.tables(read(p)):
            h = tb["header"]
            if h[:1] != ["id"]:
                continue
            cols = [c for c in h if c.startswith(("rule", "proves"))]
            ocol = next((c for c in h if c.startswith("oracle")), None)
            for r in tb["rows"]:
                if not r["id"].startswith("proof."):
                    continue
                rules = [i for c in cols for i in ids_in(r.get(c, "")) if shape(i) == "rule"]
                out[r["id"]] = {"rules": rules, "oracle": r.get(ocol, "") if ocol else ""}
    # a rule block may name its proofs too
    for rid, d in B["rules"].items():
        for pid in md.as_list(d.get("proofs")):
            if pid in out and rid not in out[pid]["rules"]:
                out[pid]["rules"].append(rid)
    return out


def old_proofs(B, book, slice_dir, P):
    """(old proofs {id: rules}, rules reached with no proof {rule: [row ids]})."""
    reached = reached_rules(B, cases_rows(os.path.join(slice_dir, "cases.md")))
    bp = book_proofs(B, book)
    slice_rules = {r["rule"].strip() for r in P["proofs"].values()}
    old, covered = {}, set(slice_rules)
    for pid, d in bp.items():
        hit = [r for r in d["rules"] if r in reached]
        if hit:
            covered |= set(hit)
            if pid not in P["proofs"]:
                old[pid] = {"rules": hit, "oracle": d["oracle"]}
    removed = chg_ids(os.path.join(slice_dir, "chg.md"), ("removed",))   # a rule the change removes needs no proof
    no_proof = {r: rows for r, rows in reached.items() if r not in covered and r not in removed}
    return old, no_proof


# ---------------------------------------------------------------- proof-results.md

def evidence_path(slice_dir, rnd, pid):
    """The evidence file of one proof in one round, relative to the slice folder."""
    return f"{EVIDENCE_DIR}/r{rnd}-{pid.replace('proof.', '', 1)}.md"


def read_evidence(slice_dir, cell_value):
    """(blocks, bad paths) for the paths in one evidence cell. Links (http) give no blocks."""
    blocks, bad = [], []
    for p in split_list(cell_value):
        if p.startswith(("http://", "https://")):
            blocks.append({"_link": p})
            continue
        root = os.path.abspath(slice_dir)
        full = os.path.abspath(os.path.join(root, p))
        if not full.startswith(root + os.sep) or not os.path.isfile(full):
            bad.append(p)
            continue
        for d, _ in md.fenced(read(full), "evidence"):
            d["_file"] = p
            blocks.append(d)
    return blocks, bad


def readings(slice_dir):
    """{id: block} for every ```evidence block in the slice's evidence/ folder. A figure that another step
    cites (plan-tasks) is one of these, by its id."""
    out, d = {}, os.path.join(slice_dir, EVIDENCE_DIR)
    for name in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        if name.endswith(".md"):
            for b, _ in md.fenced(read(os.path.join(d, name)), "evidence"):
                b["_file"] = f"{EVIDENCE_DIR}/{name}"
                out[b.get("id", "").strip()] = b
    return out


def read_results(path):
    t = read(path)
    secs = section_map(t)
    return {"fm": md.front_matter(t), "secs": secs, "order": list(secs), "text": t,
            "dir": os.path.dirname(os.path.abspath(path)),
            "lock": rows_of(secs.get("1. Lock check", ""), LOCK_CHECK_HEADER),
            "results": rows_of(secs.get("2. Results", ""), RESULT_HEADER),
            "no_proof": rows_of(secs.get("3. Rules reached with no proof", ""), NO_PROOF_HEADER),
            "checker": rows_of(secs.get("4. Result checker", ""), CHECKER_HEADER)}


def last_checker(R):
    """{proof id: the result checker's newest row}. Rows are only ever added below earlier ones,
    so the last row for a proof is its highest round. A row with a 'round' cell counts by that round."""
    out = {}
    for n, r in enumerate(R["checker"]):
        try:
            rnd = int((r.get("round") or "").strip())
        except ValueError:
            rnd = -1
        key = (rnd, n)
        pid = r["proof"].strip()
        if pid not in out or key >= out[pid][0]:
            out[pid] = (key, r)
    return {p: r for p, (k, r) in out.items()}


def bug_cell_fault(result, bug):
    """'' when the bug cell fits the result (LINE.md): pass -> none; fail -> 'bug: bug.<slug>' (more words may
    follow after ': '); not-run -> 'not-run: <reason>'; todo -> todo. Else what is wrong."""
    b = (bug or "").strip()
    if result == "pass" and b != "none":
        return "a pass needs bug 'none'"
    if result == "fail" and not BUG_CELL.match(b):
        return "a fail needs bug 'bug: bug.<slug>' (then ': <what>' if you like)"
    if result == "not-run" and not re.match(r"^not-run: \S", b):
        return "a not-run needs bug 'not-run: <reason>'"
    return ""


def last_round(R):
    """{proof id: its row in the highest round}."""
    out = {}
    for r in R["results"]:
        pid = r["proof"].strip()
        try:
            n = int(r["round"])
        except ValueError:
            n = 0
        if pid not in out or n >= out[pid][0]:
            out[pid] = (n, r)
    return {p: r for p, (n, r) in out.items()}
