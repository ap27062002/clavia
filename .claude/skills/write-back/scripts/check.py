#!/usr/bin/env python3
"""Checks one slice's write-back: the book is up to date and stays the only source of truth.

    python3 scripts/check.py <book> <slice-dir> [--inventory <inventory.json>] [--repo <dir>] [--root <repo root>]
                             [--draft] [--full]

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing ids>
--draft turns WB05 (change note moved, CHANGES.md line) and the "status done" test into reports,
for use before finish.py. --full prints every failing item under its line.
--repo is where skill paths in section 2 start (default: the git root that holds the book; outside git,
the folder that holds the book). WB03 says so when that folder has no skills/.
--root is where the evidence paths in the book rows' `last run` start (default: the current folder).
A slice's proofs are its agreed rows in <book>/proofs.md (prove's slice_proofs); a proof passed when its `last run`
is a pass with evidence that exists.
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import os
import subprocess
import sys

from common import (BECOMES, START_FILE, WB_FILE, WB_HEADERS, WB_KEYS, WB_SECTIONS, book_check, book_rows,
                    code_files, find_change, fixed_reason, gap_rows, is_code_source, load_json, md, newer_version,
                    proof_rows, release_front, row_info, shape, prove,
                    parse, passed, proof_results, read, resolve, section_rows, sections, table_rows, slice_bugs, split_sources,
                    change_block, bug_checks, bug_rows, failed_bugs, work_dir, BUGS_FILE, CHG_FILE, FINISH_WRITES,
                    SKILLS, fully_proven, proposed_skill, slice_proofs)
from recheck import listed, touched
import apply_rules
from common import settings


def repo_of(book):
    """The git root above the book, or the folder that holds the book when it is not in git (e2e2.16)."""
    r = subprocess.run(["git", "-C", book, "rev-parse", "--show-toplevel"], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 and r.stdout.strip() else os.path.dirname(book)


def wb_shape(wb, draft):
    bad = []
    fm = md.front_matter(wb)
    for k in WB_KEYS:
        if not fm.get(k):
            bad.append(f"front matter has no {k}")
    if not draft and fm.get("status") != "done":
        bad.append(f"status is '{fm.get('status')}', not done")
    got = [h for h, _ in sections(wb)]
    if got != WB_SECTIONS:
        bad.append(f"sections {got} are not {WB_SECTIONS}")
    for name, body in sections(wb):
        want = WB_HEADERS.get(name)
        heads = [tb["header"] for tb in md.tables(body)]
        if want and heads and any(h != want for h in heads):
            bad.append(f"[{name}] table header is not '{' | '.join(want)}'")
        if want and not heads and not (name == "5. As-built book" and "None: " in body):
            bad.append(f"[{name}] needs its table")
        for tb in md.tables(body):
            for line, _ in tb["bad"]:
                bad.append(f"[{name}] line {line} has the wrong number of cells")
            for r in tb["rows"]:
                for k, v in r.items():
                    if k != "_line" and not v.strip():
                        bad.append(f"[{name}] line {r['_line']} [{k}] is blank")
    return bad


def run(book, sdir, inventory=None, repo=None, draft=False, root="."):
    book, sdir = os.path.abspath(book), os.path.abspath(sdir)
    repo = os.path.abspath(repo or repo_of(book))
    out = {}

    def add(cid, name, fn, blocking=True):
        try:
            items = list(fn())
        except Exception as e:   # a crash is a failure of that check, never a silent pass
            items = [f"check-crashed: {type(e).__name__}: {e}"]
        out[cid] = {"name": name, "blocking": blocking, "items": items}

    wb_path = os.path.join(sdir, WB_FILE)
    if not os.path.isfile(wb_path):
        out["WB00"] = {"name": "write-back.md exists", "blocking": True, "items": [f"no {wb_path}"]}
        return out
    wb = read(wb_path)
    fm = md.front_matter(wb)
    chg = fm.get("change", "")
    B = parse(book)
    S = slice_proofs(B, book, sdir)
    proofs = proof_rows(S)
    in_book = book_rows(os.path.join(book, "proofs.md"))
    results = proof_results(S, root)
    ok = passed(results)
    rel = release_front(sdir)
    made_up = rel.get("made_up") == "yes"
    # rows whose every proof that ran passed (e2e2.11); a made-up run moves none (e2e2.12)
    proven = fully_proven(proofs, results)
    flips = {} if made_up else proven
    rows1 = {r["rule"]: r for r in section_rows(wb, "1. Rules now in code")}
    rows2 = {r["bug"]: r for r in section_rows(wb, "2. Bugs")}
    start_p = os.path.join(sdir, START_FILE)
    start = load_json(start_p) if os.path.isfile(start_p) else None
    # proofs the bug converter added after prove (S8): new draft rows since start.py. They run in the
    # next slice; review-pack lists them as "added after prove".
    after_prove = sorted(r["new id"].strip() for r in rows2.values() if r["becomes"].strip() == "proof"
                         and start is not None and r["new id"].strip() not in start.get("proofs", []))

    add("WB00", "write-back.md has its front matter, sections in order and exact table headers",
        lambda: wb_shape(wb, draft))

    def wb01():
        bad = []
        if made_up:
            # a made-up run proves nothing about the code: no rule may become today because of it
            was = (start or {}).get("rules", {})
            for rid in sorted(proven):
                status = row_info(B, rid)[0]
                if status == "today" and was.get(rid, "today") != "today":
                    bad.append(f"{rid}: a made-up run moved it from '{was.get(rid)}' to today; set it back")
                r = rows1.get(rid)
                if r and was.get(rid) != "today" and not r["now"].strip().startswith("not moved"):
                    bad.append(f"{rid}: section 1 says '{r['now']}'; a made-up run says 'not moved: made up run'")
            return bad
        was = (start or {}).get("rules", {})
        for rid in sorted({r for ids in proofs.values() for r in ids} - set(flips)):
            if row_info(B, rid)[0] == "today" and was.get(rid, "today") != "today":
                why = sorted({f"{p} ({results[p]})" for p, ids in proofs.items() if rid in ids and results[p] != "pass"})
                bad.append(f"{rid}: moved to today, but its proofs did not all pass at their last run: {', '.join(why)}")
        for rid, pids in sorted(flips.items()):
            status, page, _ = row_info(B, rid)
            if not page:
                bad.append(f"{rid}: a passed proof names a row the book does not have")
                continue
            if status != "today":
                bad.append(f"{rid}: proof {pids[0]} passed but the row is still '{status}'")
            d = B["rules"].get(rid)
            missing = [p for p in pids if d is not None and p not in md.as_list(d.get("proofs"))]
            if missing:
                bad.append(f"{rid}: its proofs list does not name {', '.join(missing)}")
            r = rows1.get(rid)
            if not r or r["now"].strip() != "today":
                bad.append(f"{rid}: no row with now 'today' in section 1")
        return bad
    add("WB01", "every rule (or ripple or part-way row) whose proofs all passed is today and lists the proof; "
                "one with a proof that did not pass stays as it was", wb01)

    def wb02():
        bad = []
        ref = (rel.get("backend_refreshed") or "").strip()
        if rel and not made_up and not (ref.startswith("yes") or ref.startswith("n/a")):
            bad.append(f"release.md backend_refreshed is '{ref or 'missing'}': the released automations are not "
                       "in " + str(settings.load().get("folders.backend")) + "/ yet; release-to-test Step 9 refreshes them")
        for rid in sorted(flips):
            status, page, text = row_info(B, rid)
            if not page:
                continue
            srcs = split_sources(text)
            if shape(rid) != "rule" and len(srcs) == 1 and srcs[0].startswith("see "):
                target = srcs[0][4:].strip()
                tr = B["rules"].get(target, {})
                if tr.get("status") != "today" or not code_files(tr.get("sources"), B["aliases"], book):
                    bad.append(f"{rid}: points at {target}, which is not today with a code source")
                continue
            code = [s for s in srcs if is_code_source(s, B["aliases"], book)]
            if not code:
                bad.append(f"{rid}: no code source (a decision, a reference quote or the request is not code)")
            for s in code:
                newer = newer_version(resolve(s, B["aliases"])[0], inventory)
                if newer:
                    bad.append(f"{rid}: cites an old version; {newer} is newer: {s}")
            for pm in (start or {}).get("pm_sources", {}).get(rid, []):
                if pm not in srcs:
                    bad.append(f"{rid}: the PM's quote was dropped; keep it beside the code quote: {pm}")
            r = rows1.get(rid)
            if r and r["source"].strip() not in srcs:
                bad.append(f"{rid}: the source in section 1 is not one of the rule's sources")
        return bad
    add("WB02", "every such rule has a code source from the newest saved version"
        + (" (report only: release.md says made_up: yes)" if made_up else ""), wb02, blocking=not made_up)

    def wb03():
        bad = []
        bugs = slice_bugs(sdir, results)
        for bid in sorted(bugs):
            r = rows2.get(bid)
            if not r:
                bad.append(f"{bid}: a bug with no row in section 2")
                continue
            kind, new = r["becomes"].strip(), r["new id"].strip()
            if kind not in BECOMES:
                bad.append(f"{bid}: becomes '{kind}' is not one of {', '.join(BECOMES)}; a note is not enough")
            elif kind == "proof" and new not in in_book:
                bad.append(f"{bid}: proof {new} is not a row of {os.path.join(os.path.basename(book), 'proofs.md')}")
            elif kind == "rule" and new not in B["rules"]:
                bad.append(f"{bid}: rule {new} is not in the book")
            elif kind == "check" and proposed_skill(r["where"]) is not None:
                # a check in a skill this run may not edit: proposed to that skill's owner (R2), e2e2.7
                skill = proposed_skill(r["where"])
                if not skill or not os.path.isdir(os.path.join(SKILLS, skill)):
                    bad.append(f"{bid}: 'proposed: {skill}' names no skill under skills/")
                elif not new or new.lower() in ("todo", "n/a"):
                    bad.append(f"{bid}: a proposed check needs the check id it proposes")
            elif kind == "check":
                if not os.path.isdir(os.path.join(repo, "skills")):
                    bad.append(f"{bid}: --repo {repo} has no skills/ folder; pass --repo <the repo root>")
                    continue
                for col in ("where", "test"):
                    p = os.path.join(repo, r[col].strip())
                    if not os.path.isfile(p):
                        bad.append(f"{bid}: {col} {r[col]} is not a file")
                    elif new not in read(p):
                        bad.append(f"{bid}: check id {new} is not in {r[col]}")
        for bid in sorted(set(rows2) - set(bugs)):
            bad.append(f"{bid}: a row in section 2 that is not in bugs.md or a failed proof")
        return bad
    add("WB03", "every bug found during the slice became a check, a proof or a rule that exists", wb03)

    def wb04():
        if start is None:
            return [f"no {START_FILE}: run start.py first"]
        bad = []
        # a book bug fixed the book first: the rule its own book change added may be in the book at start
        by_change = {}
        for br in bug_rows(sdir):
            if br["class"].strip() == "book":
                _, note = find_change(book, br["book change"].strip())
                by_change[br["id"].strip()] = change_block(read(note)).get("added", []) if note else []
        for bid, r in sorted(rows2.items()):
            kind, new = r["becomes"].strip(), r["new id"].strip()
            if kind == "proof" and new in start.get("proofs", []):
                bad.append(f"{bid}: proof {new} was in the book before write-back; make a new one")
            row = in_book.get(new) if kind == "proof" else None
            if row and row.get("status", "").strip() != "draft":
                bad.append(f"{bid}: proof {new} is '{row.get('status', '').strip()}'; a proof made from a bug is a new draft "
                           "row until the proofs step agrees it")
            if row and prove.run_of(row.get("last run"))[0] != "not run":
                bad.append(f"{bid}: proof {new} has a last run; a new proof has not run (prove runs it in the next slice)")
            if kind == "rule" and new in start.get("rules", {}) and new not in by_change.get(bid, []):
                bad.append(f"{bid}: rule {new} was in the book before write-back; make a new one")
        return bad
    add("WB04", "every proof or rule made from a bug is new (a book bug's rule may come from its own book change); "
                "a new proof is a draft row that has not run", wb04)

    def wb05():
        where, note = find_change(book, chg)
        if where is None:
            return [f"{chg}: no change note in changes/open/ or changes/done/"]
        bad = []
        if where == "open":
            bad.append(f"{chg}: the change note is still in changes/open/")
        text = read(note)
        if where == "done" and md.front_matter(text).get("status") != "agreed":
            bad.append(f"{chg}: status is not agreed")
        blk = change_block(text)
        for i in blk.get("added", []) + blk.get("changed", []):
            if i not in B["defs"]:
                bad.append(f"{i}: named in the change note but not in the book")
        for rid in flips:
            if rid not in blk.get("changed", []) + blk.get("added", []):
                bad.append(f"{rid}: moved to today but not in the change note")
        listed_ids = {r["id"].strip() for r in table_rows(text, ["id", "added, changed or removed"])}
        block_ids = set(blk.get("added", []) + blk.get("changed", []) + blk.get("removed", []))
        bad += [f"{i}: in the change block but not in the rows table" for i in sorted(block_ids - listed_ids)]
        bad += [f"{i}: in the rows table but not in the change block" for i in sorted(listed_ids - block_ids)]
        cp = os.path.join(book, "CHANGES.md")
        lines = [ln for ln in (read(cp).splitlines() if os.path.isfile(cp) else []) if ln.startswith("- ")]
        if sum(chg in ln for ln in lines) != 1:
            bad.append(f"{chg}: CHANGES.md needs exactly one line that names it")
        return bad
    add("WB05", "the change note is in changes/done/, agreed, its ids exist, and CHANGES.md has its line", wb05,
        blocking=not draft)

    def wb06():
        gaps = fm.get("gaps", "none")
        if gaps == "none":
            return []
        rows = {g["id"]: g for g in gap_rows(gaps)}
        bad = []
        for r in section_rows(wb, "3. Gaps closed"):
            g, pid = rows.get(r["gap"].strip()), r["proof"].strip()
            if pid not in ok:
                bad.append(f"{r['gap']}: proof {pid} did not pass at its last run")
            if not g:
                bad.append(f"{r['gap']}: not in gaps.json")
            elif not draft and (g.get("status") != "dropped" or g.get("reason") != fixed_reason(pid, chg)):
                bad.append(f"{r['gap']}: gaps.json still has it {g.get('status')}; want dropped, "
                           f"'{fixed_reason(pid, chg)}'")
            reason = r["reason written"].strip()
            if reason != fixed_reason(pid, chg) and not (draft and reason == FINISH_WRITES):
                bad.append(f"{r['gap']}: reason written is '{reason}'; want '{fixed_reason(pid, chg)}' "
                           f"('{FINISH_WRITES}' until finish.py runs)")
        listed3 = {r["gap"].strip() for r in section_rows(wb, "3. Gaps closed")}
        for gid, g in sorted(rows.items()):
            if g.get("status") in ("confirmed", "candidate") and g.get("book_id") in flips and gid not in listed3:
                bad.append(f"{gid}: its rule's proof passed, but the gap is still open and not in section 3")
        return bad
    add("WB06", "every gap a passed proof fixes is closed in the gap list with that proof id", wb06)

    def wb07():
        where, note = find_change(book, chg)
        if not where or not os.path.isfile(os.path.join(book, "generated", "recheck.md")):
            return ["no change note or no generated/recheck.md: run recheck.py"]
        have = {(r["row"], r["changed"]): r for r in section_rows(wb, "4. Rows re-checked")}
        bad = []
        for key in dict.fromkeys(listed(book, touched(change_block(read(note))))):
            r = have.get(key)
            res = r["result"].strip() if r else ""
            if not r:
                bad.append(f"{key[0]} (for {key[1]}): not in section 4")
            elif res != "ok" and not (res.startswith("changed: ") and res[9:].strip() in B["defs"]):
                bad.append(f"{key[0]} (for {key[1]}): result '{res}' is not ok or 'changed: <an id in the book>'")
        return bad
    add("WB07", "every recheck row this change reaches was re-read, with a result", wb07)

    def wb08():
        res = book_check.run(book, inventory)
        return [f"{k} {len(r['items'])} {r['items'][0]}" for k, r in res.items()
                if r["blocking"] and r["items"] and not r.get("skipped")]
    add("WB08", "the book's own check (write-prd check.py) has every blocking count at 0", wb08)

    def wb09():
        ab = fm.get("as_built", "none")
        if ab == "none":
            return []
        A = parse(ab)
        bad = []
        for rid in sorted(flips):
            t, a = B["rules"].get(rid), A["rules"].get(rid)
            if not t:
                continue
            if not a:
                bad.append(f"{rid}: not in the as-built book; run the reader and the from-code owners again")
                continue
            if a.get("status") != "today":
                bad.append(f"{rid}: the as-built copy is '{a.get('status')}'")
            if not code_files(t.get("sources"), B["aliases"], book) & code_files(a.get("sources"), A["aliases"], ab):
                bad.append(f"{rid}: the as-built copy cites other code files; it is behind the code")
        folders = {os.path.dirname(row_info(B, r)[1]) for r in flips if row_info(B, r)[1]}
        rows5 = {r["folder"].strip() for r in section_rows(wb, "5. As-built book")}
        bad += [f"{f}: changed folder with no row in section 5" for f in sorted(folders - rows5)]
        return bad
    add("WB09", "the as-built book was read again from the code for every changed folder", wb09)

    def wb11():
        res = bug_checks.run(sdir, book, work_dir(book), "closed")
        return [f"{cid} {it}" for cid, blocking, _, items in res if blocking for it in items]
    add("WB11", "check-today's bugs.py --stage closed passes: every bug has a class; a code bug names the book row "
                "that is right; a book bug names its change note, why missed and stop repeat; every similar-misses "
                "list is closed", wb11)

    def wb12():
        have = {r["id"].strip() for r in bug_rows(sdir)}
        bad = []
        for pid, bids in sorted(failed_bugs(sdir).items()):
            for b in bids:
                if not b:
                    bad.append(f"{pid}: a fail row with no 'bug: bug.<slug>: <what>' cell")
                elif b not in have:
                    bad.append(f"{b}: the bug of failed proof {pid} has no row in {BUGS_FILE}, so it has no class "
                               "(the bug converter adds it, step S8)")
        return bad
    add("WB12", "every failed proof's bug has a row in bugs.md, so it has a class", wb12)

    def wb13():
        p = os.path.join(sdir, CHG_FILE)
        return apply_rules.not_in_book(book, apply_rules.wanted(read(p))) if os.path.isfile(p) else []
    add("WB13", "the new text of chg.md section 3 is in the book pages (apply_rules.py writes it)", wb13)

    add("R1", "proofs that did not pass at their last run (their rules stay as they are)",
        lambda: [f"{p}: {results[p]}" for p in sorted(results) if p not in ok], blocking=False)
    add("R2", "bugs that became a check in a skill (tell the skill's owner; 'proposed: <skill>' is not made yet)",
        lambda: [f"{b}: {r['new id']} in {r['where']}" for b, r in sorted(rows2.items())
                 if r["becomes"].strip() == "check"], blocking=False)
    add("R4", "proofs added after prove: they run in the next slice (review-pack lists them as 'added after prove')",
        lambda: after_prove, blocking=False)
    add("R3", "as-built book not checked (none yet)",
        lambda: ["as_built: none"] if fm.get("as_built", "none") == "none" else [], blocking=False)
    return out


def show(res, full=False):
    for cid, r in res.items():
        kind = "block" if r["blocking"] else "report"
        ids = " ".join((str(i).split() or [""])[0].rstrip(":,") for i in r["items"][:5])
        print(f"{cid} {kind} {len(r['items'])} {ids}".rstrip())
        if full:
            for it in r["items"]:
                print(f"    {it}")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--inventory")
    ap.add_argument("--repo")
    ap.add_argument("--root", default=".")
    ap.add_argument("--draft", action="store_true")
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args(argv)
    inv = load_json(a.inventory) if a.inventory else None
    res = run(a.book, a.slice_dir, inv, a.repo, a.draft, a.root)
    show(res, a.full)
    return 1 if any(r["blocking"] and r["items"] for r in res.values()) else 0


if __name__ == "__main__":
    sys.exit(main())
