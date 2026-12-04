"""Shared by every prove script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds:
- how to find a slice's proofs and the done rule (slice_proofs, done): the rows of the book's proof rows,
- how to read proof-results.md.
"""
import datetime
import hashlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. prove needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import data  # noqa: E402  (write-prd)
import levels  # noqa: E402  (write-prd)
import md  # noqa: E402  (write-prd)
from ids import action_of, shape  # noqa: E402  (write-prd)
from parse import NO_CASE_YET, PROOFS_COLS, ids_in, is_removed, parse, sections  # noqa: E402,F401  (write-prd)
from proofs_page import read_rows as read_book_rows, set_cells  # noqa: E402,F401  (write-prd: rows of data/proofs.json)

RESULT_HEADER = ["proof", "round", "result", "evidence", "kind", "rule", "bug"]
NO_PROOF_HEADER = ["rule", "reached by"]
CHECKER_HEADER = ["proof", "verdict", "what was read again", "finding"]
RESULT_HEADINGS = ["2. Results", "3. Rules reached with no proof", "4. Result checker"]
WRITE_BACK_START = "write-back-start.json"  # write-back's list of the slice's proofs at its start (S9)
EVIDENCE_DIR = "evidence"   # inside the slice folder: one file per proof per round, of ```evidence blocks
RESULT_KEYS = ["id", "kind", "slice", "change", "tenant", "run_by", "built_by", "round", "status"]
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
# "every 25 ms for 3 s". The proof writer names it in expected (write-proofs' proof-writer card, step 10);
# check.py P05 asks for that many readings.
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


def one_line(v):
    """Text on one line: a test's why may hold a whole traceback, and a table row or a bullet is one line."""
    return re.sub(r"\s+", " ", str(v or "")).strip()


def cell(v):
    return one_line(v).replace("|", "\\|")


def split_list(v):
    return [x.strip() for x in re.split(r"[,\s]+", (v or "").strip()) if x.strip()]


def none_line(text):
    return bool(re.search(r"^None: \S", text or "", re.M))


def section_map(text):
    """{'2. Results': body, ...} for the ## headings."""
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


# ---------------------------------------------------------------- what a slice touches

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


def reached_rules(B, rows, cited=True):
    """{rule id: [row ids]}: rules named by the book's row of the same id as each cases.md row, and (cited=True)
    the rules the cases.md row cites in its source or reason."""
    out = {}
    for rid, r in rows.items():
        found = [i for i in ids_in(r.get("source", "")) + ids_in(r.get("reason", "")) if shape(i) == "rule"] \
            if cited else []
        for store in ("ripple", "partway", "cases"):
            br = B[store].get(rid)
            if br:
                found += [i for i in ids_in(br.get("rule", "")) + ids_in(br.get("source", "")) if shape(i) == "rule"]
        for i in found:
            out.setdefault(i, [])
            if rid not in out[i]:
                out[i].append(rid)
    return out


def context_rules(B, slice_dir, named):
    """The rules of another feature that the slice only reaches: a cases.md row names it in its source or reason
    ("the change does not touch this; see <rule>"), or its book ripple row names it, and chg.md does not. A ripple
    row into another feature once sent a one-word fix back to that feature's proofs step for 11 minutes.
    The slice changes none of them, and only that feature's proofs step writes their rows. So their agreed rows
    are re-checked, and a missing row stops nothing (#239). A rule whose feature is not known is not context."""
    rows = cases_rows(os.path.join(slice_dir, "cases.md"))
    own = set(named) | set(rows)
    pages = levels.feature_pages(B)
    mine = {levels.feature_of_block(B, i, pages) for i in own} - {None}
    out = set()
    for rule in set(reached_rules(B, rows)) - own:
        if removed_in_book(B, rule):
            continue
        home = levels.feature_of_block(B, rule, pages)
        if mine and home and home not in mine:
            out.add(rule)
    return out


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


# ---------------------------------------------------------------- the book's proof rows: a slice's rows, and done

AGREED = "agreed"
NOT_RUN = "not run"
RUN = re.compile(r"^(pass|fail)\s+(\d{4}-\d{2}-\d{2})\s+(\S.*)$")
PROVEN_SHAPES = ("rule", "ripple", "partway")
NEEDS_ROW = ("today", "decided")   # a rule with another status waits on its question and has no row yet
# a rule that needs a row and has no home feature (levels.feature_of_block is None): most often a thing rule on a
# thing no action names a feature for; an action with no live home feature too (write-prd K78 blocks that in a
# book). No feature's proofs step lists it, so a stop names how to give it a home (#282)
NO_HOME = ("it has no home feature, so no feature's proofs step lists it: its rule block names none, and no action "
           "it goes by (its own, or for a thing rule its thing's) names a live one. Write "
           "'feature: feat.<page>.scope.<row>' in its rule block (write-prd), then run the proofs step for that feature")


def run_of(cell):
    """A `last run` cell as (result, date, evidence). ("not run", "", "") for "not run" or anything else."""
    m = RUN.match((cell or "").strip())
    return (m.group(1), m.group(2), m.group(3).strip()) if m else (NOT_RUN, "", "")


AGREED_HASH = re.compile(r"agreed hash ([0-9a-f]{16})")   # in a row's source, written by write-proofs' agree
HASHED_COLS = ("setup", "action", "expected", "oracle")


def rule_sentence(d):
    """The sentence under a rule's '#### <id> · <title>' heading, or ''."""
    m = re.search(rf"^#### {re.escape(d['id'])} · .*\n+(\S.*)$", d.get("_text", ""), re.M)
    return m.group(1).strip() if m else ""


def agreed_hash(B, row, sentences=None):
    """A short hash of what a row's agreement covers: its setup, action, expected and oracle, the sentence of
    each rule it proves, and the number and unit of each target it proves. `sentences` ({rule id: sentence})
    stands in for the book's sentence of those rules.
    write-proofs' agree writes it into source; a row whose hash no longer matches is stale."""
    sentences = sentences or {}
    text = "\n".join([f"{c}: {(row.get(c) or '').strip()}" for c in HASHED_COLS]
                     + [f"{rid}: {sentences.get(rid) or rule_sentence(B['rules'][rid])}"
                        for rid in sorted(set(rules_of_row(B, row))) if rid in B["rules"]]
                     + [f"{tid}: {(B['targets'][tid].get('number and unit') or '').strip()}"
                        for tid in sorted(set(split_list(row.get("proves")))) if tid in B["targets"]])
    return hashlib.sha256(text.encode()).hexdigest()[:16]


def rules_of_row(B, row):
    """The rule ids a book row proves: rule ids in proves, and the rule each ripple or part-way id there names."""
    out = []
    for i in split_list(row.get("proves")):
        s = shape(i)
        if s == "rule":
            out.append(i)
        elif s in ("ripple", "partway"):
            rule = ((B["ripple"].get(i) or B["partway"].get(i) or {}).get("rule") or "").strip()
            if shape(rule) == "rule":
                out.append(rule)
    return out


def needs_row(B, rid, pages=None):
    """True for a book rule that needs a proof row now: status today or decided, on a page that is not removed
    (parse.is_removed), at a level open for the rule's feature (levels.feature_of_block: its own `feature:`, else
    its action's home; a thing rule with no action, like project.r.who-may, goes through the home of its thing's
    actions). main is always open, edge once the feature's depth is not small. The one test for every rule, so a
    thing rule is asked a row like an action rule (#282)."""
    d = B["rules"].get(rid)
    if not d or (d.get("status") or "").strip() not in NEEDS_ROW or is_removed(B, d):
        return False
    pages = pages if pages is not None else levels.feature_pages(B)
    return (d.get("level") or "main").strip() in levels.open_levels(B, levels.feature_of_block(B, rid, pages), pages)


def rules_needing_row(B, action):
    """The rules of one action that need a proof row (needs_row)."""
    pages = levels.feature_pages(B)
    return {rid for rid in B["rules"] if action_of(rid) == action and needs_row(B, rid, pages)}


def level_not_open(B, rule):
    """True for a book rule whose status needs a row, at a level its feature has not opened (an edge rule at depth
    small). The proofs step writes no row for it yet: needs_row, which write-proofs uses, says no."""
    d = B["rules"].get(rule)
    return bool(d) and (d.get("status") or "").strip() in NEEDS_ROW and not is_removed(B, d) \
        and not needs_row(B, rule)


def feature_of_row(B, row, pages=None):
    """The home feature page id (feat.<page>) of the first rule a book row proves, or None. Its proofs step writes
    and agrees the row."""
    pages = pages if pages is not None else levels.feature_pages(B)
    return next((f for f in (levels.feature_of_block(B, rule, pages) for rule in rules_of_row(B, row)) if f), None)


def removed_in_book(B, i):
    """True when the book keeps rule or row i only for its history (parse.is_removed: its own status is removed, or
    its page's is). An id the book does not hold yet, like a rule chg.md adds, is not removed."""
    d = next((B[store][i] for store in ("rules", "ripple", "partway", "cases") if i in B[store]), None)
    return bool(d) and is_removed(B, d)


def slice_ids(B, slice_dir):
    """(ids, reached, named): the book ids a slice touches: chg.md's added and changed ids, its cases.md rows, and the
    rules they reach; the rules reached, with the rows that reach each; and the ids before the reached rules.
    A rule reached only through a row, that another slice builds (built_by_other_slice), is not reached.
    An action id in chg.md (a dev-loop gap may name one) stands for the rules of that action that need a row.
    An id the book marks removed is in none of them: it is kept only for its history, so no row proves it (#211)."""
    rows = cases_rows(os.path.join(slice_dir, "cases.md"))
    named = chg_ids(os.path.join(slice_dir, "chg.md"))
    ids = {i for i in named if shape(i) in PROVEN_SHAPES}
    ids |= {rid for i in named if shape(i) == "action" for rid in rules_needing_row(B, i)}
    ids |= {rid for rid in rows if shape(rid) in PROVEN_SHAPES}
    ids = {i for i in ids if not removed_in_book(B, i)}
    named_ids = set(ids)
    later = built_by_other_slice(B, slice_dir) - named_ids
    reached = {r: by for r, by in reached_rules(B, rows).items() if not removed_in_book(B, r) and r not in later}
    ids |= set(reached)
    return ids, reached, named_ids


def built_by_other_slice(B, slice_dir):
    """The rules the code does not do yet and another slice builds: a confirmed gap row of <book>/data/gaps.json
    names the rule and is filed under another slice. A slice that only reaches such a rule through a cases.md row
    cannot prove it: any row would fail until that other slice builds it. On 2 December 2026 a one-word fix had to
    write and agree a row for such a rule, and 10 of 12 blocking review findings were about it."""
    me = os.path.basename(os.path.abspath(slice_dir).rstrip(os.sep))
    try:
        gaps = data.load(B["root"], "gaps")
    except (data.DataError, KeyError):
        return set()
    return {g["book_id"] for g in gaps if g.get("status") == "confirmed" and g.get("book_id")
            and (g.get("slice") or "") not in ("", me)}


def new_sentences(slice_dir):
    """{rule id: sentence} from chg.md section 3: make-decisions (S3) writes there the new sentence of each rule a
    decision changes, and write-back (S9) puts it in the book."""
    p = os.path.join(slice_dir, "chg.md")
    if not os.path.isfile(p):
        return {}
    body = next((b for name, b in section_map(read(p)).items() if name.startswith("3.")), "")
    return {m.group(1): m.group(2).strip() for m in re.finditer(r"^#### (\S+) · .*\n+(\S.*)$", body, re.M)}


def stale_rows(B, rows, sentences):
    """{proof id: why} for agreed rows that prove a rule whose sentence this slice changes (chg.md section 3 differs
    from the book), and that were not agreed again for the new sentence (write-proofs' agree --slice)."""
    out = {}
    for pid, r in rows.items():
        changed = sorted(rid for rid in set(rules_of_row(B, r)) if rid in sentences and rid in B["rules"]
                         and sentences[rid] != rule_sentence(B["rules"][rid]))
        m = AGREED_HASH.search(r.get("source") or "")
        if changed and not (m and m.group(1) == agreed_hash(B, r, sentences)):
            out[pid] = (f"agreed for the old sentence of {', '.join(changed)}, which this slice's decision changes "
                        "(chg.md section 3); write it again for the new sentence and agree it with --slice")
    return out


def proofs_at_write_back(slice_dir):
    """The proof ids write-back-start.json lists, or None when there is no such file or it holds no proofs list."""
    p = os.path.join(slice_dir, WRITE_BACK_START)
    if not os.path.isfile(p):
        return None
    try:
        got = json.loads(read(p)).get("proofs")
    except (ValueError, AttributeError):
        return None
    return set(got) if isinstance(got, list) else None


def slice_proofs(B, book, slice_dir):
    """The slice's proofs, from the book's proof rows alone (LINE.md: the one test store).
    {"proofs": {proof id: row} whose status is agreed and whose proves names an id the slice touches,
     "draft": [proof ids of the slice not agreed yet, or stale], "stale": {proof id: why} for agreed rows whose rule
     this slice's decision changes and that were not agreed again for it (stale_rows), "no_proof": {rule: [row ids]}
     for rules the slice touches that no agreed row proves, "not_needed": {rule: why} for rules the slice touches
     whose row the proofs step does not write for it now, so they stop nothing (#239): a rule of another feature the
     slice only cites (context_rules), or one at a level its feature has not opened (level_not_open). Their agreed
     rows still run as old proofs, and a draft row that proves only such rules is not in "draft".
     "feature_of": {draft proof id or no_proof rule: the feature whose proofs step writes its row, or None for a
     rule with no home feature (NO_HOME)}, "ids": the ids
     the slice touches,
     "counts_from": the first day a pass counts for the slice (pass_counts_from),
     "added_after_prove": {proof id: row} a row write-back (S9) added after prove ran: not in write-back-start.json
     and not run yet. It runs in the next slice, so it is in none of the lists above and done never waits on it}.
     A rule waiting on an open question (status unknown) stays in no_proof: each step says it waits."""
    ids, reached, named = slice_ids(B, slice_dir)
    mine = {pid: r for pid, r in read_book_rows(book).items()
            if set(split_list(r.get("proves"))) & ids}
    at_start = proofs_at_write_back(slice_dir)
    late = {pid: r for pid, r in mine.items()
            if at_start is not None and pid not in at_start and run_of(r.get("last run"))[0] == NOT_RUN}
    mine = {pid: r for pid, r in mine.items() if pid not in late}
    agreed = {pid: r for pid, r in mine.items() if r.get("status", "").strip() == AGREED}
    stale = stale_rows(B, agreed, new_sentences(slice_dir))
    agreed = {pid: r for pid, r in agreed.items() if pid not in stale}
    covered = {rid for r in agreed.values() for rid in rules_of_row(B, r)} | {i for r in agreed.values()
                                                                               for i in split_list(r.get("proves"))}
    removed = chg_ids(os.path.join(slice_dir, "chg.md"), ("removed",))
    rules = {i for i in ids if shape(i) == "rule"}
    # the one question for each rule: does the proofs step write its row for this slice now? (#239)
    pages = levels.feature_pages(B)
    why = {r: f"a rule of {levels.feature_of_block(B, r, pages)}, which the slice only cites"
           for r in context_rules(B, slice_dir, named)}
    why.update({r: f"level {B['rules'][r].get('level')}, which {levels.feature_of_block(B, r, pages)} has not "
                   "opened at its depth" for r in rules - set(why) if level_not_open(B, r)})
    needed = ids - set(why)
    draft = sorted(pid for pid in set(mine) - set(agreed) if set(split_list(mine[pid].get("proves"))) & needed)
    no_proof = {r: reached.get(r, []) for r in sorted(rules & needed) if r not in covered and r not in removed}
    feature_of = {pid: feature_of_row(B, mine[pid], pages) for pid in draft}
    feature_of.update({r: levels.feature_of_block(B, r, pages) for r in no_proof})
    return {"proofs": agreed, "draft": draft, "stale": stale, "no_proof": no_proof,
            "not_needed": {r: w for r, w in sorted(why.items()) if r not in covered}, "feature_of": feature_of,
            "ids": ids, "counts_from": pass_counts_from(slice_dir), "added_after_prove": late}


def when(v):
    """A time like 2026-01-21T10:02:11Z or 2026-01-22 10:00, or None."""
    try:
        return datetime.datetime.fromisoformat((v or "").strip().replace("Z", "+00:00"))
    except ValueError:
        return None


def released_at(slice_dir):
    """release.md's released_at as a time, or None."""
    p = os.path.join(slice_dir, "release.md")
    return when(md.front_matter(read(p)).get("released_at")) if os.path.isfile(p) else None


def pass_counts_from(slice_dir):
    """The first day a pass counts for this slice (yyyy-mm-dd): the day of release.md's released_at, else the day
    in chg.md's change id (chg.<date>.<slug>: the day the slice started; a dev-loop short-path slice has no
    release). '' when neither gives a day. A pass from before it was made for an older build."""
    rel = released_at(slice_dir)
    if rel:
        return rel.date().isoformat()
    p = os.path.join(slice_dir, "chg.md")
    for d, _ in md.fenced(read(p), "change") if os.path.isfile(p) else []:
        m = re.match(r"chg\.(\d{4}-\d{2}-\d{2})\.", (d.get("id") or "").strip())
        if m:
            return m.group(1)
    return ""


def evidence_ok(evidence, root):
    """True when the evidence cell names something, and each part is a link or a file (from the repo root) that
    exists. A cell may name several, split by ', ' (one file per oracle)."""
    parts = split_list(evidence)
    return bool(parts) and all(p.startswith(("http://", "https://")) or os.path.isfile(os.path.join(root, p))
                               for p in parts)


def done(proofs, root, counts_from):
    """The one done rule: every row's last run is a pass with evidence that exists, dated on or after counts_from
    (slice_proofs' "counts_from"). An older slice's pass never makes this slice done; a nightly pass after the
    release does. (done, {proof id: why not})."""
    why = {}
    for pid, r in proofs.items():
        result, date, evidence = run_of(r.get("last run"))
        if result != "pass":
            why[pid] = f"last run is {result}" + (f" ({evidence})" if evidence else "")
        elif not evidence_ok(evidence, root):
            why[pid] = f"pass with no evidence at {evidence or '(none)'}"
        elif not counts_from:
            why[pid] = "no day to count passes from: release.md has no released_at and chg.md's change id has no date"
        elif date < counts_from:
            why[pid] = f"pass on {date}, before this slice's release on {counts_from}; it proves an older build"
    return not why, why
