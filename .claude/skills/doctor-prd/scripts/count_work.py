#!/usr/bin/env python3
"""Work-folder numbers for doctor-prd: gaps, findings, PM answers, proofs, open lessons
(skill-todo lines), summary files that are older than the folder they describe, and the three numbers each
version of product-book is measured by (`progress`)."""
import glob
import json
import importlib.util
import os
import re

HERE = os.path.dirname(os.path.realpath(__file__))
_spec = importlib.util.spec_from_file_location("doctor_prd_common", os.path.join(HERE, "common.py"))
common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(common)

QUESTION_BLOCK_RE = re.compile(r"^```question\n(.*?)^```", re.M | re.S)
ANSWERED_RE = re.compile(r"^status:\s*answered\s*$", re.M)
BY_PERSON_RE = re.compile(r"^answer:.*\(person: ", re.M)
ID_RE = re.compile(r"^id:\s*(\S+)\s*$", re.M)
NEXT_STEP_LOG = os.path.join("next-step", "log.jsonl")
# Summary files and the folder each one describes.
SUMMARY_FILES = [("STATUS.md", ""), ("HANDOFF.md", ""), ("gaps/summary.md", "gaps"), ("team/*-index.md", "")]


def _add(d, k):
    d[k] = d.get(k, 0) + 1


def gaps_made_at(root, book_rel):
    """The day <book>/data/gaps.json was last committed: the last gap scan. A row edit moves it too."""
    return common.last_commit(root, os.path.join(book_rel, "data", "gaps.json"))[1]


def gap_numbers(root, book_rel):
    rows = common.rows(os.path.join(root, book_rel), "gaps")
    if rows is None:
        nc = common.NOT_CHECKED
        return {"made_at": None, "confirmed": nc, "candidate": nc, "dropped": nc, "serious": nc,
                "by_severity": {}, "by_kind": {}, "by_part": {}}
    out = {"made_at": gaps_made_at(root, book_rel), "confirmed": 0, "candidate": 0, "dropped": 0,
           "serious": 0, "by_severity": {}, "by_kind": {}, "by_part": {}}
    for r in rows:
        s = r.get("status")
        if s in ("confirmed", "candidate", "dropped"):
            out[s] += 1
        if s != "confirmed":
            continue
        _add(out["by_severity"], r.get("severity", "normal"))
        _add(out["by_kind"], r.get("kind", "?"))
        _add(out["by_part"], r.get("part", "?"))
        if r.get("severity") in common.SERIOUS:
            out["serious"] += 1
    return out


def finding_numbers(book):
    """Findings of <book>/data/findings.json, by part and kind."""
    by_part, total = {}, 0
    for r in common.rows(book, "findings") or []:
        _add(by_part.setdefault(r.get("part", "?"), {}), r.get("kind", "?"))
        total += 1
    return {"total": total, "by_part": dict(sorted(by_part.items()))}


def answer_rows(book):
    """The rows of <book>/data/answers.json, or [] with no such file."""
    try:
        return common.data().load(book, "answers")
    except common.data().DataError:
        return []


def pm_answers_7_days(book, today):
    days = [common.days_since(r.get("date"), today) for r in answer_rows(book)]
    return sum(1 for d in days if d is not None and 0 <= d <= 7)


def _rows(book, kind):
    try:
        return common.data().load(book, kind)
    except common.data().DataError:
        return []


def proof_rows(book):
    """The rows of <book>/data/proofs.json, or [] with none."""
    return _rows(book, "proofs")


def proof_numbers(book, rows=None):
    """Pass, fail and not-run proof rows of the book, or of `rows` when given, by render.result_of."""
    rows = proof_rows(book) if rows is None else rows
    out = {"total": len(rows), "pass": 0, "fail": 0, "not_run": 0}
    if not rows:
        return out
    render = common.render()
    B = render.parse.parse(book)
    runs = _rows(book, "runs")
    for r in rows:
        out[render.result_of(B, r, runs).replace(" ", "_")] += 1
    return out


def skill_todo_open(book):
    """Lessons not closed yet: open, or filed as an issue and not fixed."""
    return sum(1 for r in common.rows(book, "lessons") or [] if r.get("status") in ("open", "filed"))


def stale_files(root, work_rel):
    out = []
    for pattern, folder in SUMMARY_FILES:
        for path in sorted(glob.glob(os.path.join(root, work_rel, pattern))):
            rel = os.path.relpath(path, root)
            sha, day = common.last_commit(root, rel)
            if not sha:
                continue
            n = common.commits_after(root, sha, os.path.join(work_rel, folder).rstrip("/"),
                                     leave_out=os.path.join(work_rel, "doctor"))
            if n > 0:
                out.append({"file": rel, "date": day, "commits_since": n})
    return out


def person_steps(work):
    """Lines of /next-step's log where the person had to act: each run they started, and each
    step that waited on them."""
    path = os.path.join(work, NEXT_STEP_LOG)
    if not os.path.isfile(path):
        return 0
    with open(path, encoding="utf-8") as fh:
        return sum(1 for line in fh if line.strip() and json.loads(line).get("person") is True)


def questions_asked(work, book):
    """Questions a person answered on a session card, one per question id: the questions of the rows of
    <book>/data/answers.json (book and slice questions alike), and slice questions an older version saved in
    questions.md, answered with `(person: <name>, <date>)`. A question answered again, or held by two
    slices, counts once."""
    ids = {r["question"] for r in answer_rows(book) if r.get("question")}
    for path in glob.glob(os.path.join(work, "slices", "*", "questions.md")):
        for b in QUESTION_BLOCK_RE.findall(common.read_text(path)):
            m = ID_RE.search(b)
            if m and ANSWERED_RE.search(b) and BY_PERSON_RE.search(b):
                ids.add(m.group(1))
    return len(ids)


def first_time_proofs(work):
    """(proofs whose first round passed, proofs with a first-round result), over every slice's
    proof-results.md."""
    passed = run = 0
    for path in glob.glob(os.path.join(work, "slices", "*", "proof-results.md")):
        for r in common.md_table(common.read_text(path), "proof"):
            if r.get("round") != "1" or r.get("result") not in ("pass", "fail"):
                continue
            run += 1
            passed += r["result"] == "pass"
    return passed, run


def progress_numbers(work, book):
    passed, run = first_time_proofs(work)
    return {"person_steps": person_steps(work), "questions_asked": questions_asked(work, book),
            "proofs_first_time": passed, "proofs_run": run}


def count_work(root, folders, today):
    work = os.path.join(root, folders["work"])
    book = os.path.join(root, folders["book"])
    return {"gaps": gap_numbers(root, folders["book"]), "findings": finding_numbers(book),
            "pm_answers_7_days": pm_answers_7_days(book, today),
            "proofs": proof_numbers(book),
            "skill_todo_open": skill_todo_open(book),
            "progress": progress_numbers(work, os.path.join(root, folders["book"])),
            "stale_files": stale_files(root, folders["work"])}
