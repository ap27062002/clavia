#!/usr/bin/env python3
"""Book numbers for doctor-prd: counts from generated/coverage.md and questions.md, the
lines write-prd's check.py printed, and one row per feature in part-0-front/features.md.

A feature owns a thing when the feature's own page names `<thing>.` or `<thing>/`, and the
thing's folder is in the feature's part. A thing no feature names is counted in
`things_without_feature`.
"""
import os
import re

HERE = os.path.dirname(os.path.realpath(__file__))
import importlib.util
_spec = importlib.util.spec_from_file_location("doctor_prd_common", os.path.join(HERE, "common.py"))
common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(common)
_spec = importlib.util.spec_from_file_location("doctor_prd_count_work", os.path.join(HERE, "count_work.py"))
count_work = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(count_work)

HEADER_RE = re.compile(r"Things: (\d+)\. Actions: (\d+)\. Rules: (\d+) \(([^)]*)\)\..*Questions: (\d+)\.")
RULE_BLOCK_RE = re.compile(r"^```rule\n(.*?)^```", re.M | re.S)
STATUS_RE = re.compile(r"^status:\s*([a-z-]+)", re.M)
CHECK_LINE_RE = re.compile(r"^([A-Z]+\d+) (block|report) (\d+)\s*(.*)$")
LINK_RE = re.compile(r"\]\(([^)]+)\)")
RULE_STATUSES = ("unknown", "conflict", "decided", "today", "removed")


def rule_statuses(text):
    return [m.group(1) for b in RULE_BLOCK_RE.findall(text) for m in [STATUS_RE.search(b)] if m]


def check_lines(text):
    out = []
    for line in (text or "").splitlines():
        m = CHECK_LINE_RE.match(line.strip())
        if m:
            out.append({"id": m.group(1), "kind": m.group(2), "count": int(m.group(3)), "first": m.group(4)})
    return out


def coverage_numbers(book):
    """Counts from the `Things: ...` line of generated/coverage.md. All "not checked" when the
    file or that line is missing."""
    text = common.read_text(os.path.join(book, "generated", "coverage.md"))
    m = HEADER_RE.search(text)
    keys = ["things", "actions", "rules", "questions_total"] + [f"rules_{s}" for s in RULE_STATUSES]
    if not m:
        out = {k: common.NOT_CHECKED for k in keys}
        out["per_part"] = []
        return out
    out = {k: 0 for k in keys}
    out.update(things=int(m.group(1)), actions=int(m.group(2)), rules=int(m.group(3)),
               questions_total=int(m.group(5)))
    for part in m.group(4).split(","):
        bits = part.split()
        if len(bits) == 2 and f"rules_{bits[0]}" in out:
            out[f"rules_{bits[0]}"] = int(bits[1])
    out["per_part"] = common.md_table(text, "part")
    return out


def question_numbers(book):
    path = os.path.join(book, "generated", "questions.md")
    if not os.path.isfile(path):
        return {k: common.NOT_CHECKED for k in ("questions_open", "one_way_open", "two_way_open")}
    rows = common.md_table(common.read_text(path), "question")
    open_rows = [r for r in rows if r.get("status") == "open"]
    return {"questions_open": len(open_rows),
            "one_way_open": sum(1 for r in open_rows if r.get("door") == "one-way"),
            "two_way_open": sum(1 for r in open_rows if r.get("door") != "one-way")}


def thing_folders(book, part):
    folder = os.path.join(book, part)
    if not os.path.isdir(folder):
        return []
    return sorted(d for d in os.listdir(folder) if os.path.isfile(os.path.join(folder, d, "00-about.md")))


def feature_rows(book, gap_rows, issues):
    """One row per feature. `gap_rows` is None when there is no gaps.json: then gaps are {} and
    slices, tickets and proofs are "not checked". A feature's slices are the slices of its gap
    rows whose status (from lead-loop reconcile) is open or closed."""
    rc_mod = common.reconcile()
    rc = rc_mod.common
    nc = common.NOT_CHECKED
    front = os.path.join(book, "part-0-front")
    features = common.md_table(common.read_text(os.path.join(front, "features.md")), "feature")
    tickets_by_slice = {}
    for issue in issues or []:
        sid = rc.slice_of_book_id(rc.ticket_book_id(issue))
        if sid:
            tickets_by_slice.setdefault(sid, []).append(rc.ticket_status_key(issue))
    by_slice = rc.rows_by_slice(gap_rows or [])
    real_slices = {sid for sid, rs in by_slice.items() if sid and rc_mod.gaps_status_of(rs) in ("open", "closed")}
    proofs = count_work.proof_rows(book)
    rows, claimed = [], set()
    for f in features:
        link = LINK_RE.search(f.get("chapter", ""))
        page = common.read_text(os.path.normpath(os.path.join(front, link.group(1)))) if link else ""
        things = [t for t in thing_folders(book, f.get("part", ""))
                  if re.search(rf"\b{re.escape(t)}[./]", page)]
        claimed.update((f.get("part"), t) for t in things)
        rules, actions = {}, 0
        for t in things:
            folder = os.path.join(book, f["part"], t)
            for name in sorted(os.listdir(folder)):
                if not name.endswith(".md"):
                    continue
                if name != "00-about.md":
                    actions += 1
                for s in rule_statuses(common.read_text(os.path.join(folder, name))):
                    rules[s] = rules.get(s, 0) + 1
        mine = [r for r in gap_rows or [] if r.get("book_id", "").split(".")[0] in things]
        gaps = {}
        for r in mine:
            if r.get("status") == "confirmed":
                gaps[r.get("severity", "normal")] = gaps.get(r.get("severity", "normal"), 0) + 1
        slices = sorted({r.get("slice") for r in mine} & real_slices)
        row = {"id": f.get("feature"), "name": f.get("name"), "part": f.get("part"),
               "depth": f.get("depth"), "in_or_out": (f.get("in or out") or "").split(" ")[0],
               "things": len(things), "actions": actions, "rules": rules, "gaps": gaps}
        if gap_rows is None:
            row.update(slices=nc, tickets_open=nc, tickets_done=nc,
                       proofs_pass=nc, proofs_fail=nc, proofs_not_run=nc)
        else:
            p = count_work.proof_numbers(book, [r for r in proofs if r["feature"] == f.get("feature")])
            row.update(slices=len(slices), proofs_pass=p["pass"], proofs_fail=p["fail"], proofs_not_run=p["not_run"])
            if issues is None:
                row.update(tickets_open=nc, tickets_done=nc)
            else:
                statuses = [s for sid in slices for s in tickets_by_slice.get(sid, [])]
                done = sum(1 for s in statuses if s == "done")
                row.update(tickets_done=done, tickets_open=len(statuses) - done)
        rows.append(row)
    all_things = {(p, t) for p in sorted(os.listdir(book)) if p.startswith("part-")
                  for t in thing_folders(book, p)}
    return rows, len(all_things - claimed)


def count_book(root, folders, check_output, gap_rows, issues):
    """`gap_rows` is None when there is no gaps.json. `issues` is None when the tracker read failed."""
    book = os.path.join(root, folders["book"])
    b = coverage_numbers(book)
    b.update(question_numbers(book))
    lines = check_lines(check_output)
    b["check_lines"] = lines
    if lines:
        b["check_block"] = sum(1 for l in lines if l["kind"] == "block" and l["count"] > 0)
        b["check_report"] = sum(1 for l in lines if l["kind"] == "report" and l["count"] > 0)
    else:
        b["check_block"] = b["check_report"] = common.NOT_CHECKED
    features, without = feature_rows(book, gap_rows, issues)
    b["things_without_feature"] = without
    return {"book": b, "features": features}
