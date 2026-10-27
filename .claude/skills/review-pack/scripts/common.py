"""Reads one slice folder for review-pack.

It reads only the parts of each file that the review page shows.
The shapes it expects are in SKILL.md, section "What each file must give".
It uses write-prd's markdown reader and book parser, so ids mean the same thing everywhere.
"""
import hashlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.normpath(os.path.join(SKILL, "..", "write-prd", "book", "scripts"))
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from parse import ids_in, parse, sections  # noqa: E402,F401  (write-prd)

# check-today owns bugs.md, similar misses and went-wrong.md. Appended, never inserted at 0:
# that folder has its own common.py, and this folder's must win.
CHECK_TODAY_SCRIPTS = os.path.normpath(os.path.join(SKILL, "..", "check-today", "scripts"))
sys.path.append(CHECK_TODAY_SCRIPTS)
import bugs  # noqa: E402  (check-today)
import skill_version  # noqa: E402  (check-today: which skills made each file)
import skills_todo  # noqa: E402  (check-today)

# the files the line writes into a slice folder, in line order (LINE.md)
SLICE_FILES = ["today.md", "chg.md", "cases.md", "hard-parts.md", "questions.md", "proofs.md", "tasks.md",
               "nebula-brief.md", "release.md", "proof-results.md"]
SUMMARY = "summary.md"      # the only file an agent writes for this skill
REVIEW = "review.md"        # written by build_review.py only
BUGS = bugs.BUGS_FILE       # bugs.md: only in a bug slice (check-today S1)
WENT = skills_todo.WENT_FILE  # went-wrong.md: one row per line skill that ran

RESULTS = ["pass", "fail", "not-run"]
PROOF_KINDS = ["new", "ripple"]
RELEASE_HEADINGS = ["1. What was released", "2. Old data moved", "3. How to undo", "4. Watch after release",
                    "5. Run log"]
RELEASE_KEYS = ["released_to", "released_at", "undo_tested", "status"]
RELEASE_STATUSES = ["draft", "ready"]
OPEN_FINDINGS = "Open findings"            # proofs.md "## <n>. Open findings" (section 6), written by lock.py --open-finding
OPEN_FINDINGS_HEADER = ["finding", "what", "why left open"]
WAITING = "Waiting proofs"                 # proofs.md "## 5. Waiting proofs": proofs that wait on an open question
NOT_STAMPED = ("review.md", "review-notes.md")  # made by this step; the version table lists the steps before it
WRITE_BACK_START = "write-back-start.json"  # write-back's list of the proofs at its start (S9)
ADDED_AFTER_PROVE = "added after prove, run next slice"
FIRST_SECTION = "1. Open one-way doors"
UNDO_SECTION = "9. How to undo"
SUMMARY_MAX_WORDS = 120
SUMMARY_MAX_SENTENCES = 6
TITLE_MAX_WORDS = 12


def read(path):
    with open(path) as fh:
        return fh.read()


def work_of(slice_dir):
    """<book>-work/slices/<slice-id>/ -> <book>-work/"""
    return os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))


def book_of(slice_dir):
    """<book>-work/slices/<slice-id>/ -> <book>/"""
    work = os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))
    return work[:-5] if work.endswith("-work") else None


def tables_with(text, need):
    """Rows of every table whose header has all the columns in need."""
    out = []
    for tb in md.tables(text):
        if all(c in tb["header"] for c in need):
            out += tb["rows"]
    return out


def numbered_steps(body):
    return [m.group(1).strip() for m in re.finditer(r"^\s*\d+\.\s+(.+)$", body or "", re.M)]


def none_line(body):
    m = re.search(r"^None: (\S.*)$", body or "", re.M)
    return m.group(1).strip() if m else None


def is_person(decided_by):
    v = (decided_by or "").strip().lower()
    return bool(v) and v not in ("none", "unknown", "todo") and not v.startswith("agent")


def load_slice(slice_dir, decisions_dir=None, book_dir=None):
    """Everything the page and the checks need, read once. Missing files are listed, not raised."""
    slice_dir = os.path.abspath(slice_dir)
    sid = os.path.basename(slice_dir.rstrip(os.sep))
    book_dir = book_dir or book_of(slice_dir)
    if book_dir and not os.path.isdir(book_dir):
        book_dir = None   # never build from a book that is not there (e2e2.16: 0 decisions, no warning)
    decisions_dir = decisions_dir or (os.path.join(book_dir, "decisions") if book_dir else None)
    S = {"dir": slice_dir, "id": sid, "book": book_dir, "decisions_dir": decisions_dir,
         "missing": [], "texts": {}, "fm": {}, "faults": []}

    for name in SLICE_FILES + [SUMMARY]:
        p = os.path.join(slice_dir, name)
        if not os.path.isfile(p) or not read(p).strip():
            S["missing"].append(name)
            S["texts"][name] = ""
            S["fm"][name] = {}
            continue
        t = read(p)
        S["texts"][name] = t
        S["fm"][name] = md.front_matter(t)
    T = S["texts"]

    # chg.md: the book's change block
    S["change"] = {"id": S["fm"]["chg.md"].get("id", ""), "why": "", "added": [], "changed": [], "removed": [],
                   "decisions": []}
    for d, _ in md.fenced(T["chg.md"], "change"):
        S["change"] = {"id": d.get("id", ""), "why": d.get("why", ""), "added": md.as_list(d.get("added")),
                       "changed": md.as_list(d.get("changed")), "removed": md.as_list(d.get("removed")),
                       "decisions": md.as_list(d.get("decisions"))}

    # cases.md: decide-cases row tables
    S["cases"] = tables_with(T["cases.md"], ["id", "answer", "door"])

    # hard-parts.md: decide-cases section 2
    S["hard_parts"] = tables_with(T["hard-parts.md"], ["id", "hard part", "becomes", "status"])

    # questions.md: the book's question blocks (one-way doors only), or "None: no one-way doors".
    # Blocks with asked_by: release-to-test are S7's move questions; they are shown like any other.
    S["questions"] = {d.get("id", ""): d for d, _ in md.fenced(T["questions.md"], "question")}
    S["questions_none"] = none_line(T["questions.md"])

    # proofs.md and proof-results.md
    S["proofs"] = tables_with(T["proofs.md"], ["id", "rule", "kind"])
    # proofs that wait on an open one-way question (write-proofs section 5): no result is expected yet.
    # They are shown as "waiting on <question>", never counted as missing (e2e2.2).
    wait_body = "".join(body for h, body in sections(T["proofs.md"])
                        if re.sub(r"^\d+\.\s*", "", h.strip()).lower() == WAITING.lower())
    S["waiting"] = tables_with(wait_body, ["id", "rule", "kind"])
    for w in S["waiting"]:
        w["_waits"] = [i for i in ids_in(w.get("waits on", "")) if i.startswith("q.")]
    waiting_ids = {w["id"].strip() for w in S["waiting"]}
    S["proofs"] = [p for p in S["proofs"] if p["id"].strip() not in waiting_ids]
    S["results"] = tables_with(T["proof-results.md"], ["proof", "result", "evidence"])
    of = "".join(body for h, body in sections(T["proofs.md"])
                 if re.sub(r"^\d+\.\s*", "", h.strip()).lower() == OPEN_FINDINGS.lower())
    S["open_findings"] = [r for r in tables_with(of, OPEN_FINDINGS_HEADER) if r["finding"].strip()]
    # make-decisions (S3) hands findings left open after its last round to the person the same way:
    # decisions-review.md "## Open findings" (open_finding.py), same header
    dr = os.path.join(slice_dir, "decisions-review.md")
    if os.path.isfile(dr):
        of = "".join(body for h, body in sections(read(dr))
                     if re.sub(r"^\d+\.\s*", "", h.strip()).lower() == OPEN_FINDINGS.lower())
        S["open_findings"] += [r for r in tables_with(of, OPEN_FINDINGS_HEADER) if r["finding"].strip()]
    # a proof write-back (S9) added after prove (S8) ran: not in write-back-start.json and no result yet.
    # It runs in the next slice. It is listed on its own and never counted as missing.
    S["added_after_prove"] = []
    sp = os.path.join(slice_dir, WRITE_BACK_START)
    if os.path.isfile(sp):
        try:
            at_start = set(json.load(open(sp)).get("proofs") or [])
        except (ValueError, AttributeError):
            at_start = None
            S["faults"].append(f"{WRITE_BACK_START} is not a JSON object with a proofs list")
        if at_start is not None:
            have = {r["proof"].strip() for r in S["results"]}
            S["added_after_prove"] = [p for p in S["proofs"]
                                      if p["id"].strip() not in at_start and p["id"].strip() not in have]
            gone = {p["id"].strip() for p in S["added_after_prove"]}
            S["proofs"] = [p for p in S["proofs"] if p["id"].strip() not in gone]
    # old proofs the prove step found in the book appear only in proof-results.md, with kind ripple
    S["slice_proofs"] = list(S["proofs"])
    listed = {p["id"].strip() for p in S["proofs"]}
    for pid, r in results_by_proof(S).items():
        if pid not in listed and (r.get("kind") or "").strip() == "ripple":
            S["proofs"].append({"id": pid, "rule": r.get("rule", ""), "kind": "ripple",
                                "expected": "old proof in the book", "_from": "proof-results.md"})

    # tasks.md and nebula-brief.md: shown as counts and links
    S["tasks"] = [r for r in tables_with(T["tasks.md"], ["id"]) if r["id"].strip()]
    S["briefs"] = [h for h, _ in sections(T["nebula-brief.md"])]

    # release.md: four sections
    rel = dict(sections(T["release.md"]))
    S["release_sections"] = list(rel)
    S["release_status"] = (S["fm"]["release.md"].get("status") or "").strip()
    S["released"] = tables_with(rel.get(RELEASE_HEADINGS[0], ""), ["what"])
    S["moved"] = tables_with(rel.get(RELEASE_HEADINGS[1], ""), ["what"])
    S["moved_none"] = none_line(rel.get(RELEASE_HEADINGS[1], ""))
    S["undo"] = numbered_steps(rel.get(RELEASE_HEADINGS[2], ""))
    S["watch"] = tables_with(rel.get(RELEASE_HEADINGS[3], ""), ["what"])
    S["watch_none"] = none_line(rel.get(RELEASE_HEADINGS[3], ""))

    # summary.md: the agent's lines
    S["summary"] = {}
    for d, _ in md.fenced(T[SUMMARY], "summary"):
        S["summary"] = {k: v for k, v in d.items() if not k.startswith("_")}

    # bugs.md, similar misses and went-wrong.md (check-today's shapes)
    S["work"] = work_of(slice_dir)
    for name in (BUGS, WENT):
        p = os.path.join(slice_dir, name)
        S["texts"][name] = read(p) if os.path.isfile(p) else ""
    S["has_bugs"] = bool(S["texts"][BUGS].strip())
    S["bugs"] = (bugs.table(S["texts"][BUGS], bugs.BUGS_HEADER) or []) if S["has_bugs"] else []
    S["bug_counts"] = bugs.counts(slice_dir)
    S["went"] = (skills_todo.table(S["texts"][WENT], skills_todo.WENT_HEADER) or []) if S["texts"][WENT] else []
    S["similar_texts"] = sorted(
        read(os.path.join(dp, f)) for dp, _, fs in os.walk(os.path.join(slice_dir, bugs.SIMILAR_DIR))
        for f in fs if f.endswith(".md"))

    # decisions: the ones this slice names
    S["decisions"], S["decision_missing"] = load_decisions(S)

    # which skills made each slice file (skill_version stamps); report only
    S["versions"] = [(f, v) for f, v in skill_version.show_rows(slice_dir) if f not in NOT_STAMPED]
    return S


def named_decision_ids(S):
    ids = list(S["change"]["decisions"])
    for name in ("cases.md", "questions.md", "hard-parts.md", "proofs.md", "tasks.md"):
        ids += [i for i in ids_in(S["texts"][name]) if i.startswith("dec.")]
    seen, out = set(), []
    for i in ids:
        if i not in seen:
            seen.add(i)
            out.append(i)
    return out


def load_decisions(S):
    found = {}
    d = S["decisions_dir"]
    if d and os.path.isdir(d):
        for n in sorted(os.listdir(d)):
            if not n.endswith(".md"):
                continue
            for blk, _ in md.fenced(read(os.path.join(d, n)), "decision"):
                if blk.get("id"):
                    blk = {k: v for k, v in blk.items() if not k.startswith("_")}
                    blk["_file"] = os.path.join(d, n)
                    found[blk["id"]] = blk
    qids = set(S["questions"])
    named = named_decision_ids(S)
    # a decision that answers one of this slice's questions belongs to the slice too
    for i, blk in found.items():
        if i not in named and qids & set(md.as_list(blk.get("answers"))):
            named.append(i)
    return {i: found[i] for i in named if i in found}, [i for i in named if i not in found]


def answering_decision(S, qid):
    for i, blk in S["decisions"].items():
        if qid in md.as_list(blk.get("answers")):
            return blk
    return None


def open_one_way(S):
    """Question ids still open: every question in questions.md is a one-way door."""
    return [q for q, d in S["questions"].items() if (d.get("status") or "").strip() != "answered"]


def answered(S, qid):
    d = S["questions"].get(qid)
    return bool(d and (d.get("status") or "").strip() == "answered") or bool(answering_decision(S, qid))


def still_waiting(S, w):
    """The questions a waiting proof still waits on: those not answered."""
    return [q for q in w["_waits"] if not answered(S, q)]


def waiting_on(S):
    """Everything the slice waits on before it can go live, in order: open one-way questions,
    then questions a waiting proof names, then open review findings handed to the person."""
    out = list(open_one_way(S))
    for w in S["waiting"]:
        out += [q for q in still_waiting(S, w) if q not in out]
    out += [f["finding"].strip() for f in S["open_findings"] if f["finding"].strip() not in out]
    return out


def results_by_proof(S):
    """One row per proof: the row of its highest round when proof-results.md has a round column.
    Only the last round counts (LINE.md): a round 1 fail and a round 2 pass is a pass."""
    out = {}
    for r in S["results"]:
        pid = r["proof"].strip()
        rnd = int(r["round"]) if (r.get("round") or "").strip().isdigit() else 0
        old = out.get(pid)
        if old is None or rnd >= (int(old["round"]) if (old.get("round") or "").strip().isdigit() else 0):
            out[pid] = r
    return out


def inputs_hash(S):
    h = hashlib.sha256()
    for name in SLICE_FILES + [SUMMARY]:
        h.update(name.encode())
        h.update(S["texts"][name].encode())
    for name in (BUGS, WENT):
        h.update(name.encode())
        h.update(S["texts"][name].encode())
    for text in S["similar_texts"]:
        h.update(text.encode())
    for i in sorted(S["decisions"]):
        h.update(read(S["decisions"][i]["_file"]).encode())
    return h.hexdigest()[:12]


def cell(v):
    return (v or "").replace("|", "\\|").replace("\n", " ").strip()
