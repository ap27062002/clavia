#!/usr/bin/env python3
"""Work-folder numbers for doctor-prd: gaps, findings, PM answers, proofs, open skill-todo
lines, summary files that are older than the folder they describe, and the three numbers each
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

FINDING_RE = re.compile(r"^- \*\*([a-z-]+)\*\*", re.M)
QUESTION_BLOCK_RE = re.compile(r"^```question\n(.*?)^```", re.M | re.S)
ANSWERED_RE = re.compile(r"^status:\s*answered\s*$", re.M)
BY_PERSON_RE = re.compile(r"^answer:.*\(person: ", re.M)
ID_RE = re.compile(r"^id:\s*(\S+)\s*$", re.M)
NEXT_STEP_LOG = os.path.join("next-step", "log.jsonl")
# Summary files and the folder each one describes.
SUMMARY_FILES = [("STATUS.md", ""), ("HANDOFF.md", ""), ("gaps/summary.md", "gaps"), ("team/*-index.md", "")]


def _add(d, k):
    d[k] = d.get(k, 0) + 1


def gap_numbers(work):
    path = os.path.join(work, "gaps", "gaps.json")
    if not os.path.isfile(path):
        nc = common.NOT_CHECKED
        return {"made_at": None, "confirmed": nc, "candidate": nc, "dropped": nc, "serious": nc,
                "by_severity": {}, "by_kind": {}, "by_part": {}}
    data = common.read_json(path)
    rows = data.get("rows", [])
    out = {"made_at": data.get("made_at"), "confirmed": 0, "candidate": 0, "dropped": 0,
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


def finding_numbers(work):
    by_part, total = {}, 0
    for path in sorted(glob.glob(os.path.join(work, "findings", "*.md"))):
        kinds = {}
        for k in FINDING_RE.findall(common.read_text(path)):
            _add(kinds, k)
            total += 1
        if kinds:
            by_part[os.path.basename(path)[:-3]] = kinds
    return {"total": total, "by_part": by_part}


def pm_answers_7_days(work, today):
    rows = common.md_table(common.read_text(os.path.join(work, "pm", "answers.md")), "question")
    days = [common.days_since(r.get("date"), today) for r in rows]
    return sum(1 for d in days if d is not None and 0 <= d <= 7)


def proof_rows(book):
    return common.md_table(common.read_text(os.path.join(book, "proofs.md")), "id")


def proof_numbers(book, rows=None):
    """Pass, fail and not-run proofs in <book>/proofs.md, or in `rows` when given."""
    rows = proof_rows(book) if rows is None else rows
    out = {"total": len(rows), "pass": 0, "fail": 0, "not_run": 0}
    for r in rows:
        last = r.get("last run", "").lower()
        key = "pass" if last.startswith("pass") else "fail" if last.startswith("fail") else "not_run"
        out[key] += 1
    return out


def skill_todo_open(work):
    rows = common.md_table(common.read_text(os.path.join(work, "notes", "skills-todo.md")), "id")
    return sum(1 for r in rows if r.get("status") == "open")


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


def questions_asked(work):
    """Questions a person answered on a session card, one per question id: the questions of the rows of
    <work>/pm/answers.md (book and slice questions alike), and slice questions an older version saved in
    questions.md, answered with `(person: <name>, <date>)`. A question answered again, or held by two
    slices, counts once."""
    rows = common.md_table(common.read_text(os.path.join(work, "pm", "answers.md")), "question")
    ids = {r["question"].strip("` ") for r in rows if r.get("question")}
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


def progress_numbers(work):
    passed, run = first_time_proofs(work)
    return {"person_steps": person_steps(work), "questions_asked": questions_asked(work),
            "proofs_first_time": passed, "proofs_run": run}


def count_work(root, folders, today):
    work = os.path.join(root, folders["work"])
    return {"gaps": gap_numbers(work), "findings": finding_numbers(work),
            "pm_answers_7_days": pm_answers_7_days(work, today),
            "proofs": proof_numbers(os.path.join(root, folders["book"])),
            "skill_todo_open": skill_todo_open(work),
            "progress": progress_numbers(work),
            "stale_files": stale_files(root, folders["work"])}
