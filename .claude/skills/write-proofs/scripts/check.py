"""Check the proofs of one slice.

Run:  python3 check.py <slice-dir> --book <book-dir>
          [--book-proofs <file>]     the book's proofs page (default <book-dir>/proofs.md)
          [--decisions-dir <dir>]    decision files not yet in the book (worked examples, dry runs)
          [--lock-base <file>]       an older copy of this proofs.md; its lock rows must still be there
                                     (default: the copy at git HEAD, when proofs.md is in git)
          [--before-review]          the writer and the reviewer, before any review: skips the reviewer
                                     part of P01 and everything --before-lock skips
          [--before-lock]            lock.py, after the review: skips the lock checks P13 and P14, and the
                                     book-row part of P15. The reviewer part of P01 still runs.
                                     P15's "book: yes or after-write-back" part runs always.

Prints one line per check: <ID> <block|report> <count> <first 5 failing items>.
Exit code 1 if any blocking count is above 0.

Reads, in <slice-dir>: proofs.md (this skill), cases.md and hard-parts.md (decide-cases), chg.md
(check-today), questions.md (make-decisions), and tasks.md and nebula-brief.md when they exist
(to make sure the proof writer is not a builder).
"""
import argparse
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (BOOK, BOOK_HEADER, CHANGED_HEADER, CORE_VERBS, COVERS, DEC_ID, FAILS_TODAY, KINDS, LOCK_HEADER,  # noqa: E402
                    NO_PROOF_HEADER, OPEN_HEADER, OPEN_SECTION, ORACLES, PROOF_HEADER, PROOF_ID, SECTIONS, SEEN, VAGUE, WAITING_EXTRA,
                    COMPARES, COUNT, HOLDS, OVER_EVERY, SAME_WINDOW, as_list, json_paths_of, lock_check, md, none_line, parse, parts, prove,
                    q_ids, read, read_interval, setup_names,
                    read_cases, read_change, read_decision_dir, read_hard_parts, read_proofs, read_questions, shape)

LOCK_CHECKS = ("P13", "P14")
BEFORE = (None, "lock", "review")   # what has not happened yet; "review" comes before "lock"


def git_base(path):
    """proofs.md as it is at git HEAD, as text, or None when it is not tracked."""
    d = os.path.dirname(os.path.abspath(path))
    top = subprocess.run(["git", "-C", d, "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    if top.returncode:
        return None
    rel = os.path.relpath(os.path.abspath(path), top.stdout.strip())
    got = subprocess.run(["git", "-C", top.stdout.strip(), "show", f"HEAD:{rel}"], capture_output=True, text=True)
    return got.stdout if got.returncode == 0 else None


def run(slice_dir, book, book_proofs=None, decisions_dir=None, lock_base=None, before=None):
    if before not in BEFORE:
        raise ValueError(f"before is one of {BEFORE}, not {before!r}")
    before_review = before == "review"
    before_lock = before is not None
    out = {}

    def add(cid, name, items, blocking=True):
        out[cid] = {"name": name, "blocking": blocking, "items": list(items)}

    path = os.path.join(slice_dir, "proofs.md")
    P = read_proofs(path)
    proofs, waiting, fm = P["proofs"], P["waiting"], P["fm"]
    every = dict(proofs)
    every.update(waiting)
    cases = read_cases(os.path.join(slice_dir, "cases.md"))
    chg = read_change(os.path.join(slice_dir, "chg.md"))
    hard = read_hard_parts(os.path.join(slice_dir, "hard-parts.md"))
    slice_qs = read_questions(os.path.join(slice_dir, "questions.md"))
    B = parse(book)
    decisions = dict(B["decisions"])
    decisions.update(read_decision_dir(decisions_dir))
    slice_id = fm.get("slice", "").strip() or os.path.basename(os.path.abspath(slice_dir))
    changed_rules = set(chg["added"]) | set(chg["changed"])

    # ---- what must be proven
    rows = {}                                   # row id -> {"answer", "qs", "kind", "section"}
    for rid, r in cases["rows"].items():
        rows[rid] = {"answer": r.get("answer", "").strip(), "qs": q_ids(r.get("question", "")),
                     "kind": r.get("row kind", "").strip(), "section": r["_section"]}
    for rid in chg["added"] + chg["changed"]:
        if shape(rid) == "rule" and rid not in rows:
            rows[rid] = {"answer": "", "qs": [], "kind": "rule", "section": "chg.md"}
    for hid, h in hard.items():
        # 'proof:' anywhere in the cell, e.g. 'out of slice: x; proof: y' (the second run missed 10 hard parts)
        if h.get("status", "").strip() == "kept" and "proof:" in h.get("becomes", ""):
            rows[hid] = {"answer": "", "qs": [], "kind": "hard-part", "section": "hard-parts.md"}
    need = {rid for rid, r in rows.items() if not r["answer"].startswith("n/a:")}

    settles = {}
    for did, d in decisions.items():
        for q in q_ids(d.get("answers", "")):
            settles.setdefault(q, did)
    all_qs = dict(B["questions"])
    all_qs.update(cases["questions"])
    all_qs.update(slice_qs)

    def open_q(q):
        return q not in settles and all_qs.get(q, {}).get("status", "open").strip() != "answered"

    row_dec = {rid: sorted({settles[q] for q in r["qs"] if q in settles}) for rid, r in rows.items()}
    must_decs = set(chg["decisions"])
    for rid in need:
        must_decs |= set(row_dec[rid])
    for did, d in decisions.items():
        if d.get("slice", "").strip() == slice_id:
            must_decs.add(did)

    def proves(r):
        """Every id a proof row proves: its rule and its rows."""
        return [r.get("rule", "").strip()] + as_list(r.get("rows"))

    covered = {}
    for pid, r in every.items():
        for rid in proves(r):
            covered.setdefault(rid, []).append(pid)

    # ---- P01 front matter and sections
    # reviewed_by is a list, one name per review round ('a, b'), and each round leaves a proof-review file.
    # Only the writer's and reviewer's --before-review runs come before any reviewer exists.
    reviewers = [x for x in as_list(fm.get("reviewed_by", "")) if not x.startswith("<")]
    p01 = [f"front matter has no {k}" for k in ("id", "kind", "slice", "written_by", "status")
           if not fm.get(k, "").strip()]
    if not before_review:
        if not reviewers:
            p01.append("front matter has no reviewed_by (a name per review round, 'a, b')")
        wrote = {}
        for rf in sorted(os.listdir(slice_dir)):
            if re.fullmatch(r"proof-review(?:-round-\d+)?\.md", rf):
                who = md.front_matter(read(os.path.join(slice_dir, rf))).get("reviewed_by", "").strip()
                wrote[who] = rf
                if who and not who.startswith("<") and who not in reviewers:
                    p01.append(f"{rf} was written by {who}, who is not in reviewed_by")
        for who in reviewers:
            if who not in wrote:
                p01.append(f"{who} is in reviewed_by, but no proof-review*.md names {who} as its reviewed_by")
    if fm.get("kind", "").strip() not in ("", "proofs"):
        p01.append(f"kind is {fm.get('kind')}, not proofs")
    for s in SECTIONS:
        if s not in P["sections"]:
            p01.append(f"no '## {s}'")
    for name, want in (("1. Proofs", PROOF_HEADER), ("5. Waiting proofs", PROOF_HEADER + WAITING_EXTRA)):
        for h in P["headers"].get(name, []):
            if h != want:
                p01.append(f"[{name}] header is not '{' | '.join(want)}'")
    if not P["headers"].get("1. Proofs"):
        p01.append("[1. Proofs] has no table")
    for name, want in (("2. Lock", LOCK_HEADER), ("3. Changed after lock", CHANGED_HEADER),
                       ("4. Rows with no proof", NO_PROOF_HEADER), ("5. Waiting proofs", PROOF_HEADER + WAITING_EXTRA),
                       (OPEN_SECTION, OPEN_HEADER)):
        body = P["sections"].get(name, "")
        heads = [tb["header"] for tb in md.tables(body)]
        if not heads and not none_line(body):
            p01.append(f"[{name}] needs its table or a 'None: <reason>' line")
        for h in heads:
            if h != want:
                p01.append(f"[{name}] header is not '{' | '.join(want)}'")
    for r in P["open"]:
        if not all(r.get(k, "").strip() for k in OPEN_HEADER):
            p01.append(f"[{OPEN_SECTION}] {r.get('finding', '').strip() or '(no id)'}: every cell must be filled")
    add("P01", "proofs.md has its front matter, its 6 sections and the exact table headers", sorted(set(p01)))

    # ---- P02 cells and closed lists
    p02 = [f"{pid}: written twice" for pid in P["dupes"]]
    if not proofs:
        p02.append("'1. Proofs' holds no proof")
    for pid, r in every.items():
        if not PROOF_ID.match(pid):
            p02.append(f"{pid}: id is not proof.<slug>")
        for k in PROOF_HEADER:
            if not r.get(k, "").strip():
                p02.append(f"{pid}: empty cell '{k}'")
        if r.get("kind", "").strip() not in KINDS:
            p02.append(f"{pid}: kind '{r.get('kind')}' is not in {KINDS}")
        for k, allowed in (("oracle", ORACLES), ("covers", COVERS)):
            for v in as_list(r.get(k)):
                if v not in allowed:
                    p02.append(f"{pid}: {k} '{v}' is not in {allowed}")
        for k, allowed in (("fails today", FAILS_TODAY), ("book", BOOK)):
            if r.get(k, "").strip() not in allowed:
                p02.append(f"{pid}: {k} '{r.get(k, '')}' is not in {allowed}")
        want_kind = "new" if r.get("rule", "").strip() in changed_rules else "ripple"
        if r.get("kind", "").strip() in KINDS and r["kind"].strip() != want_kind:
            p02.append(f"{pid}: kind is {r['kind'].strip()}; its rule is {'' if want_kind == 'new' else 'not '}"
                       f"added or changed by chg.md, so kind is {want_kind}")
    add("P02", "every proof has every cell, an id proof.<slug>, values from the closed lists, and the right kind", p02)

    # ---- P03 every touched row has a proof
    add("P03", "every touched rule and row (cases.md, chg.md added and changed rules, hard parts that become "
        "a proof) has a proof",
        sorted(f"{rid} ({rows[rid]['section']})" for rid in need if rid not in covered))

    # ---- P04 the rule column is a rule; every row a proof names is touched
    p04 = []
    for pid, r in every.items():
        rule = r.get("rule", "").strip()
        if shape(rule) != "rule":
            p04.append(f"{pid}: rule {rule} is not a rule id")
        elif rule not in B["defs"] and rule not in chg["added"]:
            p04.append(f"{pid}: rule {rule} is not in the book and not added by chg.md")
        for rid in as_list(r.get("rows")):
            # a kept hard part (hp.) is a row a proof may name, whatever its 'becomes' says
            if rid not in rows and not (rid.startswith("hp.") and hard.get(rid, {}).get("status", "").strip() == "kept"):
                p04.append(f"{pid}: row {rid} is not in cases.md, chg.md or hard-parts.md")
    add("P04", "the rule column is a rule id from the book or chg.md; every row a proof names is a touched row", p04)

    # ---- P05 decisions
    p05, named = [], set()
    for pid, r in every.items():
        mine = as_list(r.get("decisions"))
        for did in mine:
            named.add(did)
            if not DEC_ID.match(did) or did not in decisions:
                p05.append(f"{pid}: names {did}, which is not in the book's decisions")
        for rid in proves(r):
            for did in row_dec.get(rid, []):
                if did not in mine:
                    p05.append(f"{pid}: proves {rid}, settled by {did}, but does not name it")
    p05 += [f"{did} has no proof" for did in sorted(must_decs - named)]
    add("P05", "every decision of this slice has a proof; a proof of a settled row names its decision", p05)

    # ---- P06 an expected result you can see
    p06 = []
    for pid, r in proofs.items():
        ps = parts(r.get("expected"))
        tags = [p.split(":", 1)[0] for p in ps]
        for p in ps:
            if p.split(":", 1)[0] not in ORACLES + ["fail if"]:
                p06.append(f"{pid}: a part of expected does not start with screen:, stored:, api:, run: or "
                           f"fail if: '{p[:40]}'")
        if not any(t in SEEN for t in tags):
            p06.append(f"{pid}: no expected part you can see (screen: or stored:)")
        if "fail if" not in tags:
            p06.append(f"{pid}: expected has no 'fail if:' part")
        for p in ps:
            v = VAGUE.search(re.sub(r'"[^"]*"', "", p))
            if v:
                p06.append(f"{pid}: expected uses '{v.group(0)}', which nobody can check: '{p[:50]}'")
    add("P06", "every expected has a part you can see (screen: or stored:), a fail if: part, and no word nobody "
        "can check", p06)

    # ---- P07 the oracle matches the expected parts
    p07 = []
    for pid, r in proofs.items():
        orc = set(as_list(r.get("oracle")))
        tags = {p.split(":", 1)[0] for p in parts(r.get("expected"))} & set(ORACLES)
        p07 += [f"{pid}: expected has a {t}: part, but oracle has no {t}" for t in sorted(tags - orc)]
        p07 += [f"{pid}: oracle names {o}, but expected has no {o}: part" for o in sorted(orc - tags)]
    add("P07", "the oracle column names exactly the kinds of expected parts", p07)

    # ---- P08 actor
    p08 = []
    for pid, r in every.items():
        a = r.get("actor", "").strip()
        if a not in B["actors"]:
            p08.append(f"{pid}: actor {a or '(none)'} is not in the book's actors")
        elif a not in r.get("action", ""):
            p08.append(f"{pid}: the action does not name the actor {a}")
    add("P08", "every proof's actor is a book actor, and the action names it", p08)

    # ---- P09 people part way through
    p09 = []
    for rid in sorted(need):
        rr = rows[rid]
        if "~" not in rid or not (rr["kind"] in ("part-way", "step-kind") or rr["section"].startswith(("4.", "5."))):
            continue
        state = rid.split("~", 1)[1]
        ok = [p for p in covered.get(rid, []) if "part-way" in as_list(every[p].get("covers"))
              and state in as_list(every[p].get("states"))]
        if covered.get(rid) and not ok:
            p09.append(f"{rid}: no proof tagged part-way whose states list {state}")
    add("P09", "every part-way and step-kind row has a part-way proof that puts a person in that state", p09)

    # ---- P10 history after deletes
    p10 = []
    for rid in sorted(need):
        rr = rows[rid]
        action = rid.split("~", 1)[0]
        verb = B["actions"].get(action, {}).get("verb", "")
        is_hist = rr["kind"] == "history" or (rr["section"].startswith("6.") and "~" in rid)
        kept = "~" in rid and ".l." in rid.split("~", 1)[1] and verb in ("delete", "merge") and rr["answer"] == "keep"
        if not (is_hist or kept):
            continue
        ok = [p for p in covered.get(rid, []) if "history" in as_list(every[p].get("covers"))
              and (p in waiting or any(x.startswith("screen:") for x in parts(every[p].get("expected"))))]
        if covered.get(rid) and not ok:
            p10.append(f"{rid}: no proof tagged history with a screen: part saying what the old row shows")
    add("P10", "every history row, and every row a delete or merge keeps pointing at a gone record, has a "
        "history proof that says what the screen shows", p10)

    # ---- P11 links hidden inside JSON
    p11 = []
    for rid in sorted(need):
        if "~" not in rid:
            continue
        link = rid.split("~", 1)[1]
        # every JSON path the link's 'stored at' cell names, not only the first (run.md, second run)
        for jp in json_paths_of(B["links"].get(link, {}).get("stored at", "")):
            ok = [p for p in covered.get(rid, []) if "hidden-link" in as_list(every[p].get("covers"))
                  and jp in [x.strip("`") for x in as_list(every[p].get("json path", ""))]]
            if covered.get(rid) and not ok:
                p11.append(f"{rid}: {link} is stored inside JSON at {jp}; no proof tagged hidden-link with that json path")
    add("P11", "every row on a link stored inside JSON has a hidden-link proof naming the JSON path", p11)

    # ---- P12 open questions and waiting proofs
    p12 = []
    for pid, r in every.items():
        is_wait = pid in waiting
        for rid in proves(r):
            if rid in rows and rows[rid]["answer"] in ("unknown", "todo", ""):
                opens = [q for q in rows[rid]["qs"] if open_q(q)]
                if opens and not is_wait:
                    p12.append(f"{pid}: proves {rid}, which waits on {opens[0]}, but is not in '5. Waiting proofs'")
        if is_wait:
            ws = q_ids(r.get("waits on", ""))
            if not ws:
                p12.append(f"{pid}: waiting, but 'waits on' names no question")
            for q in ws:
                if q not in all_qs:
                    p12.append(f"{pid}: waits on {q}, which no question block has")
                elif not open_q(q):
                    p12.append(f"{pid}: waits on {q}, which is answered; write the expected and move it to '1. Proofs'")
            if r.get("book", "").strip() != "no":
                p12.append(f"{pid}: a waiting proof must have book: no")
        elif r.get("book", "").strip() == "no":
            p12.append(f"{pid}: only a waiting proof may have book: no")
        if is_wait:
            # a waiting proof's expected must differ between the options; one that holds under every option
            # is a section 1 proof now (the second run: 'fail if: E7 is deleted' waited for nothing)
            exp = r.get("expected", "").lower()
            opts = [o.strip().lower() for q in q_ids(r.get("waits on", ""))
                    for o in str(all_qs.get(q, {}).get("options", "")).strip("[]").split(";") if o.strip()]
            if "option" not in exp and not any(o and o in exp for o in opts):
                p12.append(f"{pid}: waiting, but its expected names no option of its question; if it holds under "
                           "every option, it is a section 1 proof now")
    # a row with no open question needs a section 1 proof: a waiting proof alone does not lock it
    for rid in sorted(need):
        ps = covered.get(rid, [])
        if ps and all(p in waiting for p in ps) and not any(open_q(q) for q in rows[rid]["qs"]):
            p12.append(f"{rid}: only waiting proofs prove it, but it waits on no open question; write a section 1 proof")
    add("P12", "a proof of a row with an open question waits in section 5; a waiting proof names an open question", p12)

    # ---- P13 to P15 locks (prove's hash over id, rule, kind, oracle, setup, action, expected)
    p13, p14, p15, base_note = [], [], [], []
    # P15 part 1, before and after the lock: book: yes only when every row is in the book already
    for pid, r in proofs.items():
        b = r.get("book", "").strip()
        real = [x for x in proves(r) if shape(x) and not x.startswith("hp.")]
        missing = [x for x in real if x not in B["defs"]]
        if b == "yes" and missing:
            p15.append(f"{pid}: book: yes, but {missing[0]} is not in the book yet (use after-write-back)")
        if b == "after-write-back" and not missing:
            p15.append(f"{pid}: book: after-write-back, but every row is in the book (use yes)")
    if not before_lock:
        all_locked = bool(proofs) and all(res != "not-locked" for _, _, _, res in lock_check(P))
        if all_locked and fm.get("status", "").strip() != "locked":
            p13.append(f"every proof is locked, but front matter says status: {fm.get('status', '').strip() or '(none)'} "
                       f"(lock.py sets status: locked)")
        for pid, locked, now, res in lock_check(P):
            if res in ("not-locked", "changed-no-reason"):
                p13.append(f"{pid}: {res} (lock {locked}, now {now})")
        for c in P["changed"]:
            by = c["decided by"].strip()
            if not (by.startswith("person:") or DEC_ID.match(by)):
                p13.append(f"{c['proof'].strip()}: changed after lock, decided by '{by}'; must be 'person: <name>' "
                           f"or a decision id")
        for pid in P["lock"]:
            if pid not in proofs:
                p13.append(f"{pid}: locked, but no longer in '1. Proofs'")

        base = read(lock_base) if lock_base else git_base(path)
        if base is None:
            base_note.append("skipped: no --lock-base and proofs.md is not in git")
        else:
            old_secs = prove.section_map(base)
            now_lock = {(r["proof"].strip(), r["hash"].strip()) for r in P["lock"].values()}
            now_chg = {(c["proof"].strip(), c["old hash"].strip(), c["new hash"].strip()) for c in P["changed"]}
            for r in prove.rows_of(old_secs.get("2. Lock", ""), LOCK_HEADER):
                if (r["proof"].strip(), r["hash"].strip()) not in now_lock:
                    p14.append(f"{r['proof'].strip()}: its lock row was changed or removed")
            for c in prove.rows_of(old_secs.get("3. Changed after lock", ""), CHANGED_HEADER):
                if (c["proof"].strip(), c["old hash"].strip(), c["new hash"].strip()) not in now_chg:
                    p14.append(f"{c['proof'].strip()}: a 'Changed after lock' row was removed")

        bp = book_proofs or os.path.join(book, "proofs.md")
        brows = {}
        if os.path.isfile(bp):
            for tb in md.tables(read(bp)):
                if tb["header"] == BOOK_HEADER:
                    brows.update({r["id"].strip(): r for r in tb["rows"]})
        for pid, r in proofs.items():
            b = r.get("book", "").strip()
            missing = [x for x in proves(r) if shape(x) and not x.startswith("hp.") and x not in B["defs"]]
            if b == "yes" and not missing and pid in P["lock"]:
                row = brows.get(pid)
                h = P["lock"][pid]["hash"].strip()
                if not row:
                    p15.append(f"{pid}: no row in the book's proofs page {os.path.relpath(bp)} (run lock.py)")
                elif h not in row.get("source", ""):
                    p15.append(f"{pid}: the book row's source does not name the lock hash {h}")
    add("P13", "every proof is locked, and matches its lock or has a 'Changed after lock' row decided by a person "
        "or a decision", p13)
    add("P14", "lock rows and change rows are only added, never changed or removed", p14)
    add("P15", "book: yes only when every row is in the book (also before the lock); after the lock, each book: yes "
        "proof has a book row naming the lock hash",
        p15)

    # ---- P17 a write is read again from the next place that shows it
    p17 = []
    for pid, r in proofs.items():
        rule = r.get("rule", "").strip()
        act = B["actions"].get(rule.split(".r.", 1)[0], {}) if ".r." in rule else {}
        writes = act.get("verb") in CORE_VERBS or (act.get("verb") == "domain" and act.get("writes_fields"))
        covers = as_list(r.get("covers"))
        if not writes or "refusal" in covers:
            continue
        if "read-back" not in covers:
            p17.append(f"{pid}: proves {rule}, a rule of a write, but is not tagged read-back")
        elif not any(x.startswith("screen:") for x in parts(r.get("expected"))):
            p17.append(f"{pid}: tagged read-back, but expected has no screen: part from the place that shows it again")
    add("P17", "every proof of a write rule is tagged read-back and has a screen: part read after the person leaves "
        "the page or reopens the record", p17)

    # ---- P18 a screen value that must hold still is read at every step of its window, not at its two ends
    p18 = []
    for pid, r in proofs.items():
        for p in parts(r.get("expected")):
            if not p.startswith("screen:") or not HOLDS.search(p):
                continue
            interval = read_interval(p)
            if not interval:
                p18.append(f"{pid}: '{p[:50]}' says a value holds still, with no 'every <n> ms for <m> ms'")
            elif interval[1] / interval[0] < 3:
                p18.append(f"{pid}: every {interval[0]:g} ms for {interval[1]:g} ms reads the value fewer than 3 times")
            elif not OVER_EVERY.search(p):
                p18.append(f"{pid}: '{p[:50]}' reads over time but judges no 'every reading', min and max, or "
                           "distinct values")
    add("P18", "a screen value that must not move names a read interval and is judged over every reading", p18)

    # ---- P19 a number from data others write is a query read at run time, never a number copied once
    p19 = []
    for pid, r in proofs.items():
        names = setup_names(r.get("setup"))
        for p in parts(r.get("expected")):
            for bit in re.split(r",\s*|\band\b|\bor\b", p):
                if COUNT.search(bit) and not any(re.search(rf"(?<![\w-]){re.escape(n)}(?![\w-])", bit) for n in names):
                    p19.append(f"{pid}: '{bit.strip()[:50]}' counts data the setup does not name; count only the "
                               "setup's records, or name the query read at run time")
            if COMPARES.search(p) and not SAME_WINDOW.search(p):
                p19.append(f"{pid}: '{p[:50]}' compares with an earlier figure; read both arms alternating in one "
                           "window and give the spread of an unchanged run")
    add("P19", "a count is of the setup's own records or is a query read at run time; a comparison reads both "
        "arms alternating in one window, with the spread", p19)

    # ---- P16 the writer is not a builder
    p16 = []
    w = fm.get("written_by", "").strip()
    if w and w in reviewers:
        p16.append(f"written_by and reviewed_by are the same agent: {w}")
    for name in ("tasks.md", "nebula-brief.md"):
        f = os.path.join(slice_dir, name)
        if w and os.path.isfile(f) and re.search(rf"(?<![\w-]){re.escape(w)}(?![\w-])", read(f)):
            p16.append(f"{name} names {w}, the proof writer; a proof writer never builds")
    add("P16", "the proof writer is not the reviewer and is not named as a builder", p16)

    # ---- reports
    by_cover, by_oracle = {}, {}
    for r in every.values():
        for c in as_list(r.get("covers")):
            by_cover[c] = by_cover.get(c, 0) + 1
        for o in as_list(r.get("oracle")):
            by_oracle[o] = by_oracle.get(o, 0) + 1
    add("R01", "counts", [f"rows to prove={len(need)}", f"rows n/a={len(rows) - len(need)}",
                          f"proofs={len(proofs)}", f"waiting={len(waiting)}", f"locked={len(P['lock'])}"]
        + [f"covers {k}={v}" for k, v in sorted(by_cover.items())]
        + [f"oracle {k}={v}" for k, v in sorted(by_oracle.items())], blocking=False)
    add("R02", "added or changed rules with no proof that fails on today's code",
        [x for x in sorted(changed_rules) if shape(x) == "rule"
         and not any(every[p].get("fails today", "").strip() == "yes" for p in covered.get(x, []))], blocking=False)
    add("R03", "proofs checked only through an api reply",
        [p for p, r in proofs.items() if set(as_list(r.get("oracle"))) == {"api"}], blocking=False)
    add("R04", "lock rows compared with an older copy of proofs.md", base_note, blocking=False)
    add("R05", "rows answered n/a in cases.md that section 4 does not list",
        sorted(rid for rid, rr in rows.items() if rr["answer"].startswith("n/a:") and rid not in P["no_proof"]),
        blocking=False)
    for k in LOCK_CHECKS:
        if before_lock:
            out[k]["skipped"] = True
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--book-proofs")
    ap.add_argument("--decisions-dir")
    ap.add_argument("--lock-base")
    when = ap.add_mutually_exclusive_group()
    when.add_argument("--before-review", dest="before", action="store_const", const="review")
    when.add_argument("--before-lock", dest="before", action="store_const", const="lock")
    a = ap.parse_args()
    res = run(a.slice_dir, a.book, a.book_proofs, a.decisions_dir, a.lock_base, a.before)
    bad = 0
    for cid, r in res.items():
        kind = "block" if r["blocking"] else "report"
        if r.get("skipped"):
            print(f"{cid} {kind} 0 skipped: --before-{a.before}")
            continue
        n = len(r["items"])
        rep = cid.startswith("R")
        print(f"{cid} {kind} {n} {(' ' if rep else ' | ').join(r['items'][:12 if rep else 5])}".rstrip())
        if r["blocking"] and n:
            bad += 1
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
