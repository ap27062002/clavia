#!/usr/bin/env python3
"""Checks a slice folder and its review.md.

    python3 scripts/check.py <slice-dir> [--book <book-dir>] [--decisions <dir>] [--full]

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>
--full prints every failing item under its line.
Exit code 1 when any blocking check counts more than 0.
The book defaults to <book> when the slice sits in <book>-work/slices/<slice-id>/.
Decisions default to <book>/decisions/.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from build_review import BUGS_TITLE, render  # noqa: E402
from common import (FIRST_SECTION, PROOF_KINDS, RELEASE_HEADINGS, RELEASE_KEYS, RELEASE_STATUSES, RESULTS, REVIEW,  # noqa: E402
                    SLICE_FILES, SUMMARY, SUMMARY_MAX_SENTENCES, SUMMARY_MAX_WORDS, TITLE_MAX_WORDS,
                    answering_decision, bugs, ids_in, is_person, load_slice, md, numbered_steps, open_one_way, parse,
                    read, results_by_proof, sections, skills_todo, still_waiting)


def book_ids(S):
    if not S["book"] or not os.path.isdir(S["book"]):
        return None
    return set(parse(S["book"])["defs"])


def run(slice_dir, book=None, decisions=None):
    S = load_slice(slice_dir, decisions, book)
    known = book_ids(S)
    ch = S["change"]
    added = set(ch["added"])
    checks = []

    def add(cid, blocking, name, items):
        checks.append((cid, blocking, name, items))

    # P01 every file is there
    bad = list(S["missing"]) + ([] if S["book"] else ["no book folder found; pass --book"]) + S["faults"]
    if "questions.md" not in S["missing"] and not S["questions"] and not S["questions_none"]:
        bad.append("questions.md has no question block and no 'None: no one-way doors' line")
    add("P01", True, "every file the line writes is in the slice folder, and not empty "
        "(questions.md holds the one-way doors or a 'None:' line)", bad)

    # P02 every file belongs to this slice
    bad = []
    for name in SLICE_FILES + [SUMMARY]:
        if name in S["missing"]:
            continue
        got = S["fm"][name].get("slice", "")
        if got != S["id"]:
            bad.append(f"{name}: slice '{got}'")
    add("P02", True, f"every file's front matter says slice: {S['id']}", bad)

    # P03 every proof has a result
    res = results_by_proof(S)
    bad, seen = [], set()
    for p in S["proofs"]:
        pid = p["id"].strip()
        if pid in seen:
            bad.append(f"{pid}: listed twice in proofs.md")
        seen.add(pid)
        if (p.get("kind") or "").strip() not in PROOF_KINDS:
            bad.append(f"{pid}: kind '{p.get('kind')}' is not {' or '.join(PROOF_KINDS)}")
        r = res.get(pid)
        if not r:
            bad.append(f"{pid}: no row in proof-results.md")
        elif (r.get("result") or "").strip() not in RESULTS:
            bad.append(f"{pid}: result '{r.get('result')}' (needs {', '.join(RESULTS)})")
    if not S["slice_proofs"] and not S["waiting"] and "proofs.md" not in S["missing"]:
        bad.append("proofs.md has no proof rows (columns id, rule, kind)")
    # a waiting proof (proofs.md section 5) needs no result while a question it waits on is open
    for w in S["waiting"]:
        wid = w["id"].strip()
        r = res.get(wid)
        if r:
            if (r.get("result") or "").strip() not in RESULTS:
                bad.append(f"{wid}: result '{r.get('result')}' (needs {', '.join(RESULTS)})")
        elif not w["_waits"]:
            bad.append(f"{wid}: a waiting proof that names no q. question in 'waits on'")
        elif not still_waiting(S, w):
            bad.append(f"{wid}: waits on {', '.join(w['_waits'])}, now answered, so it is no longer waiting: "
                       "it needs a result in proof-results.md")
    add("P03", True, "every proof in proofs.md has a result in its last round: pass, fail or not-run "
        "(not-run makes the page say not ready; a proof write-back added after prove is listed, not counted; "
        "a waiting proof needs none while its question is open)", bad)

    # P04 every result has evidence, and names a real proof
    bad = []
    seen |= {w["id"].strip() for w in S["waiting"]}
    for pid, r in res.items():
        if pid not in seen:
            bad.append(f"{pid}: in proof-results.md but not in proofs.md, and its kind is not ripple")
        if (r.get("result") or "").strip() not in RESULTS:
            bad.append(f"{pid}: result '{r.get('result')}' is not one of {', '.join(RESULTS)}")
        ev = (r.get("evidence") or "").strip()
        if (r.get("result") or "").strip() in ("pass", "fail"):
            if not ev or ev.lower() in ("none", "-", "n/a"):
                bad.append(f"{pid}: no evidence")
            elif not re.match(r"^https?://", ev) and not os.path.exists(os.path.join(S["dir"], ev)):
                bad.append(f"{pid}: evidence '{ev}' not found")
    add("P04", True, "every result names a proof and has evidence: a file in the slice folder or a link", bad)

    # P05 one-way doors: each is a question; each answer is a person's decision
    bad = []
    for r in S["cases"]:
        if (r.get("door") or "").strip() == "one-way":
            # a row may name several questions, split by '; ' (decide-cases C07)
            qs = [x.strip() for x in (r.get("question") or "").split(";") if x.strip()] or [""]
            for q in qs:
                if q not in S["questions"]:
                    bad.append(f"{r['id']}: one-way row names question '{q}', not in questions.md")
    for q, d in S["questions"].items():
        if (d.get("door") or "").strip() != "one-way":
            bad.append(f"{q}: questions.md holds one-way doors only (door '{d.get('door')}')")
        st = (d.get("status") or "").strip()
        if st not in ("open", "answered"):
            bad.append(f"{q}: status '{st}' is not open or answered")
        if st == "answered":
            dec = answering_decision(S, q)
            if not dec:
                bad.append(f"{q}: answered, but no decision lists it under answers")
            elif not is_person(dec.get("decided_by")):
                bad.append(f"{q}: decided by '{dec.get('decided_by')}', not a person")
    for i, d in S["decisions"].items():
        if (d.get("door") or "").strip() == "one-way" and not is_person(d.get("decided_by")):
            bad.append(f"{i}: a one-way decision made by '{d.get('decided_by')}'")
    add("P05", True, "every one-way door is a question in questions.md, and every answer is a person's decision", bad)

    # P06 open one-way doors are at the top of review.md
    bad = []
    rp = os.path.join(S["dir"], REVIEW)
    review = read(rp) if os.path.isfile(rp) else ""
    secs = sections(review)
    opens = open_one_way(S)
    if not review:
        bad.append("review.md is missing; run build_review.py")
    elif not secs or secs[0][0] != FIRST_SECTION:
        bad.append(f"first section is '{secs[0][0] if secs else 'none'}', not '{FIRST_SECTION}'")
    else:
        top = secs[0][1]
        bad += [f"{q}: open, but not in the first section" for q in opens if q not in top]
        bad += [f"{f['finding'].strip()}: open proof finding, but not in the first section"
                for f in S["open_findings"] if f["finding"].strip() not in top]
        if not opens and not S["open_findings"] and "None open." not in top:
            bad.append("no door is open, but the first section does not say 'None open.'")
        if BUGS_TITLE not in top:
            bad.append(f"the first section has no '{BUGS_TITLE}' part")
        if S["bug_counts"]["open"] and "still open.**" not in top:
            bad.append(f"{S['bug_counts']['open']} similar misses still open, but the first section does not say so")
    add("P06", True, "every open one-way door, open proof finding, bug and open similar miss is in the first "
        "section of review.md", bad)

    # P07 every decision the slice names exists
    bad = [f"{i}: not found in {S['decisions_dir']}" for i in S["decision_missing"]]
    for i, d in S["decisions"].items():
        if (d.get("door") or "").strip() not in ("one-way", "two-way"):
            bad.append(f"{i}: door '{d.get('door')}'")
        if not (d.get("reason") or "").strip():
            bad.append(f"{i}: no reason")
    add("P07", True, "every decision the slice names exists, with a door and a reason", bad)

    # P08 every row points at an id that exists in the book (or that the change adds)
    bad = []
    if known is not None:
        for p in S["proofs"] + S["waiting"]:
            rule = p.get("rule", "").replace("`", "")
            for i in ids_in(rule) or [rule.strip() or "(blank)"]:
                if i not in known and i not in added:
                    bad.append(f"{p['id']}: rule '{i}' not in the book and not added by {ch['id']}")
        for i in ch["changed"] + ch["removed"]:
            if i not in known:
                bad.append(f"{ch['id']}: changed or removed '{i}' is not in the book")
        for di, d in S["decisions"].items():
            for i in md.as_list(d.get("changes")):
                if i not in known and i not in added:
                    bad.append(f"{di}: changes '{i}', not in the book and not added by {ch['id']}")
        if not ch["id"]:
            bad.append("chg.md has no ```change block with an id")
    add("P08", True, "every proof rule, changed row and decision row is an id in the book or added by chg.md", bad)

    # P09 the page has an undo section with steps
    bad = []
    undo = dict(secs).get("9. How to undo") if secs else None
    if undo is None:
        bad.append("review.md has no '9. How to undo' section")
    elif not numbered_steps(undo):
        bad.append("review.md undo section has no numbered steps")
    if "release.md" not in S["missing"] and not S["undo"]:
        bad.append("release.md section '3. How to undo' has no numbered steps")
    add("P09", True, "review.md has a How to undo section with at least 1 step", bad)

    # P10 the agent's summary is short, and makes up no id and no number
    bad = []
    sm = S["summary"]
    wc = (sm.get("what_changed") or "").strip()
    title = (sm.get("plain_title") or "").strip()
    if not wc:
        bad.append("summary.md has no what_changed")
    if not title:
        bad.append("summary.md has no plain_title")
    if len(wc.split()) > SUMMARY_MAX_WORDS:
        bad.append(f"what_changed has {len(wc.split())} words (at most {SUMMARY_MAX_WORDS})")
    n_sent = len([s for s in re.split(r"(?<=[.!?])\s+", wc) if s.strip()])
    if n_sent > SUMMARY_MAX_SENTENCES:
        bad.append(f"what_changed has {n_sent} sentences (at most {SUMMARY_MAX_SENTENCES})")
    if len(title.split()) > TITLE_MAX_WORDS:
        bad.append(f"plain_title has {len(title.split())} words (at most {TITLE_MAX_WORDS})")
    others = "\n".join(S["texts"][n] for n in SLICE_FILES)
    others += "\n".join(read(d["_file"]) for d in S["decisions"].values())
    for i in ids_in((wc + " " + title).replace("`", "")):
        if i not in others and (known is None or i not in known):
            bad.append(f"summary names '{i}', found in no slice file and not in the book")
    for num in re.findall(r"\d+(?:[.,]\d+)?", wc + " " + title):
        if not re.search(r"(?<![\d.,])" + re.escape(num) + r"(?![\d])", others):
            bad.append(f"summary says '{num}', a number found in no slice file")
    add("P10", True, "summary.md: what_changed and plain_title are short, and use only ids and numbers "
        "found in the slice files", bad)

    # P11 review.md is exactly what the script makes now
    bad = []
    if review and review != render(S):
        bad.append("review.md differs from a fresh build: hand edit, or a slice file changed since. "
                   "Run build_review.py")
    add("P11", True, "review.md is exactly what build_review.py makes from today's files", bad)

    # P12 release.md has its sections and keys
    bad = []
    if "release.md" not in S["missing"]:
        bad += [f"release.md has no section '{h}'" for h in RELEASE_HEADINGS if h not in S["release_sections"]]
        fm = S["fm"]["release.md"]
        bad += [f"release.md front matter has no {k}" for k in RELEASE_KEYS if not fm.get(k)]
        if fm.get("status") and fm["status"] not in RELEASE_STATUSES:
            bad.append(f"release.md status '{fm['status']}' is not {' or '.join(RELEASE_STATUSES)}")
        if fm.get("undo_tested") and fm["undo_tested"] not in ("yes", "no"):
            bad.append(f"undo_tested '{fm['undo_tested']}' is not yes or no")
        if not S["released"]:
            bad.append("release.md section 1 has no table with a 'what' column")
        if not S["moved"] and not S["moved_none"]:
            bad.append("release.md section 2 has no table and no 'None: <reason>' line")
        if not S["watch"] and not S["watch_none"]:
            bad.append("release.md section 4 has no table and no 'None: <reason>' line")
    add("P12", True, "release.md says what was released, what old data moved, how to undo, and what is watched", bad)

    # P13 the bug gate: classes, why missed, book changes, and every similar miss closed (check-today's bugs.py)
    bad = []
    if not S["book"] or not os.path.isdir(S["book"]):
        bad.append("no book folder found; pass --book")
    else:
        for cid, blocking, _name, items in bugs.run(S["dir"], S["book"], S["work"], "closed"):
            if blocking:
                bad += [f"{cid} {i}" for i in items]
    add("P13", True, "bugs.md gives each bug a class (code or book) and a why-missed line; each book bug fixed "
        "the book first; every similar miss is closed (bugs.py check --stage closed)", bad)

    # P14 every line skill S1 to S9 left a row in went-wrong.md (check-today's W5)
    bad = []
    for cid, blocking, _name, items in skills_todo.ran(S["dir"], work=S["work"]):
        if blocking:
            bad += [f"{cid} {i}" for i in items]
    add("P14", True, "every skill S1 to S9 wrote a row in went-wrong.md: a todo id in skills-todo, or none", bad)

    # reports
    add("R01", False, "proofs that failed", [p for p, r in res.items() if (r.get("result") or "").strip() == "fail"])
    add("R02", False, "hard parts left out of this slice",
        [h["id"] for h in S["hard_parts"] if (h.get("becomes") or "").strip().startswith("out of slice:")
         and (h.get("status") or "").strip() == "kept"])
    add("R03", False, "undo not tried on the test tenant",
        [] if S["fm"]["release.md"].get("undo_tested") == "yes" else ["undo_tested is not yes"])
    add("R04", False, "open one-way doors (the slice cannot go live until each is answered)", opens)
    add("R05", False, "proofs write-back added after prove (run in the next slice)",
        [p["id"] for p in S["added_after_prove"]])
    add("R06", False, "proofs not run in their last round (the page says not ready)",
        [p for p, r in res.items() if (r.get("result") or "").strip() == "not-run"])
    add("R07", False, "open review findings left for the person (proofs.md and decisions-review.md, Open findings)",
        [f["finding"].strip() for f in S["open_findings"]])
    add("R08", False, "proofs waiting on an open question (no result yet; shown as waiting on <question>)",
        [f"{w['id'].strip()}: waiting on {', '.join(still_waiting(S, w))}" for w in S["waiting"] if still_waiting(S, w)])
    seen_v = []
    for _f, v in S["versions"]:
        if v and v not in seen_v:
            seen_v.append(v)
    add("R09", False, "the skills changed during this slice (slice files stamped with more than one skill version)",
        seen_v if len(seen_v) > 1 else [])
    add("R10", False, "slice files with no skill_version stamp (made before stamps, or a step forgot)",
        [f for f, v in S["versions"] if not v])
    return checks


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--book")
    ap.add_argument("--decisions")
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args()
    if not a.book:
        from common import book_of
        b = book_of(a.slice_dir)
        if not b or not os.path.isdir(b):
            print(f"book not found next to {a.slice_dir} (looked for {b}); pass --book <book-dir>", file=sys.stderr)
            sys.exit(2)
    failed = False
    for cid, blocking, name, items in run(a.slice_dir, a.book, a.decisions):
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {'; '.join(items[:5])}".rstrip())
        if a.full and items:
            print(f"    {name}")
            for i in items:
                print(f"    - {i}")
        if blocking and items:
            failed = True
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
