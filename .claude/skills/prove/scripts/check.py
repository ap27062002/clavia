"""Check one slice's proof-results.md.

Run:  python3 check.py <book-dir> <slice-dir>

Prints one line per check: <CHECK-ID> <block|report> <count> <first 5 failing ids>.
Exit code 1 if any blocking count is above 0.
It reads proofs.md, cases.md and chg.md in the slice folder, and the book.
It works out the lock and the old proofs again itself; it never trusts what proof-results.md says about them.
It reads the evidence files each result row names (paths inside the slice folder, or links).
"""
import argparse
import datetime
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (KINDS, ORACLE_TOOLS, ORACLES, RESULT_HEADINGS, RESULT_KEYS, RESULTS, VERDICTS,  # noqa: E402
                    bug_cell_fault, chg_ids, last_checker, last_round, lock_check, md, old_proofs, parse, proof_hash, read_proofs,
                    read_evidence, read_results, shape, split_list)


def when(v):
    """A time like 2026-01-21T10:02:11Z, or None."""
    try:
        return datetime.datetime.fromisoformat((v or "").strip().replace("Z", "+00:00"))
    except ValueError:
        return None


def released_at(slice_dir):
    p = os.path.join(slice_dir, "release.md")
    if not os.path.isfile(p):
        return None
    with open(p) as fh:
        return when(md.front_matter(fh.read()).get("released_at"))


EV_ROUND = re.compile(r"(?:^|/)r(\d+)-[^/]+$")


def run(book, slice_dir):
    out = []

    def add(cid, what, items, blocking=True):
        items = list(items)
        out.append((cid, "block" if blocking else "report", len(items), items[:5], what))

    P = read_proofs(os.path.join(slice_dir, "proofs.md"))
    rpath = os.path.join(slice_dir, "proof-results.md")
    if not os.path.isfile(rpath):
        add("P00", "proof-results.md exists", ["proof-results.md"])
        return out
    R = read_results(rpath)
    B = parse(book)
    old, no_proof = old_proofs(B, book, slice_dir, P)
    added = chg_ids(os.path.join(slice_dir, "chg.md"))
    last = last_round(R)
    fm = R["fm"]

    # P01 shape
    bad = [f"front matter {k}" for k in RESULT_KEYS if not fm.get(k)]
    if fm.get("kind") and fm["kind"] != "proof-results":
        bad.append("kind is not proof-results")
    if [h for h in R["order"] if h in RESULT_HEADINGS] != RESULT_HEADINGS:
        bad.append("headings: " + ", ".join(RESULT_HEADINGS))
    for r in R["results"]:
        if r["kind"].strip() not in KINDS:
            bad.append(f"{r['proof']} kind")
        if r["result"].strip() not in RESULTS + ["todo"]:
            bad.append(f"{r['proof']} result {r['result']}")
        elif bug_cell_fault(r["result"].strip(), r["bug"]):
            bad.append(f"{r['proof']} round {r['round'].strip()} bug cell: {bug_cell_fault(r['result'].strip(), r['bug'])}")
    add("P01", "file has its front matter, sections and cell words", bad)

    # P02 lock check skipped or out of date
    checked = {c[0]: c for c in lock_check(P)}
    rows = {r["proof"].strip(): r for r in R["lock"]}
    bad = []
    if not fm.get("lock_checked_at"):
        bad.append("lock_checked_at")
    if not R["lock"]:
        bad.append("lock check table")
    for pid, (_, locked, now, _) in checked.items():
        r = rows.get(pid)
        if not r:
            bad.append(pid)
        elif r["hash now"].strip() != now or r["hash in lock"].strip() != locked:
            bad.append(f"{pid} hash")
    add("P02", "the lock was checked for every proof, and no proof changed since", bad)

    # P03 a proof changed after the lock with no reason
    bad = [pid for pid, c in checked.items() if c[3] in ("changed-no-reason", "not-locked")]
    bad += [r["proof"] for r in R["lock"] if r["lock result"].strip() in ("changed-no-reason", "not-locked")]
    add("P03", "no proof was run after it changed with no reason", sorted(set(bad)))

    # P04 every proof has a result
    need = list(P["proofs"]) + list(old)
    add("P04", "every proof (new and old) has a result in the last round",
        [p for p in need if p not in last or last[p]["result"].strip() not in RESULTS])

    # P05 a pass has evidence of each oracle the proof names, read in its own evidence file
    oracle_of = {pid: r.get("oracle", "") for pid, r in P["proofs"].items()}
    oracle_of.update({pid: d["oracle"] for pid, d in old.items()})
    bad, ev_all = [], []
    for pid, r in last.items():
        blocks, missing = read_evidence(slice_dir, r["evidence"])
        ev_all += [(pid, b) for b in blocks if "_link" not in b]
        if r["result"].strip() != "pass":
            continue
        good = [b for b in blocks if "_link" in b or (b.get("proof", "").strip() == pid and b.get("seen", "").strip()
                and b.get("tool", "").strip() and b.get("call", "").strip())]
        if missing or not good:
            bad.append(pid)
            continue
        kinds = {b.get("kind", "").strip() for b in good if "_link" not in b}
        if any(o not in kinds for o in split_list(oracle_of.get(pid, "")) if o in ORACLES):
            bad.append(f"{pid} oracle")
        # evidence read before the build was released proves the old build, not this one (e2e2.33)
        rel = released_at(slice_dir)
        for b in good:
            at = when(b.get("at")) if "_link" not in b else None
            if "_link" not in b and not at:
                bad.append(f"{pid} {b.get('_file')}:{b.get('id', '')} has no 'at' time")
            elif rel and at and at < rel:
                bad.append(f"{pid} {b.get('_file')}:{b.get('id', '')} read at {b.get('at')}, before the release "
                           f"at {rel.isoformat()}")
    add("P05", "every pass has an evidence file inside the slice folder, with evidence of each oracle, "
        "read after the release", bad)

    # P06 a fail names the rule it breaks, a bug note and its evidence
    bad = []
    for pid, r in last.items():
        if r["result"].strip() != "fail":
            continue
        rules = [i for i in split_list(r["rule"]) if shape(i) == "rule"]
        if len(rules) != 1 or not (rules[0] in B["defs"] or rules[0] in added):
            bad.append(f"{pid} rule")
        if bug_cell_fault("fail", r["bug"]):
            bad.append(f"{pid} bug")
        blocks, missing = read_evidence(slice_dir, r["evidence"])
        if missing or not blocks:
            bad.append(f"{pid} evidence")
    add("P06", "every fail names one rule id that exists, a bug note and its evidence", bad)

    # P07 not-run has a reason
    add("P07", "every not-run says why",
        [p for p, r in last.items() if r["result"].strip() == "not-run" and not re.match(r"^not-run: \S", r["bug"].strip())])

    # P08 a fresh agent ran the proofs
    built = md.as_list(fm.get("built_by"))
    bad = []
    if not fm.get("run_by"):
        bad.append("run_by")
    if not built:
        bad.append("built_by")
    if fm.get("run_by") and fm["run_by"].strip() in built:
        bad.append(fm["run_by"].strip())
    add("P08", "the agent that ran the proofs built nothing in this slice", bad)

    # P09 ids that exist
    known = set(P["proofs"]) | set(old) | {p for p in B["defs"] if p.startswith("proof.")}
    bad = [r["proof"] for r in R["results"] if r["proof"].strip() not in known]
    bad += [f"{b.get('_file')} proof {b.get('proof', '')}" for pid, b in ev_all if b.get("proof", "").strip() != pid]
    for r in R["results"]:
        for i in split_list(r["rule"]):
            if shape(i) == "rule" and i not in B["defs"] and i not in added:
                bad.append(f"{r['proof']} {i}")
    add("P09", "every proof and rule id used exists in proofs.md, the book or chg.md; evidence names its own proof", bad)

    # P10 evidence kind fits its tool
    bad = []
    for pid, d in ev_all:
        e = f"{d.get('_file')}:{d.get('id', '')}"
        k, tool = d.get("kind", "").strip(), d.get("tool", "").strip()
        if k not in ORACLES:
            bad.append(f"{e} kind")
        elif k in ORACLE_TOOLS and tool not in ORACLE_TOOLS[k]:
            bad.append(f"{e} {tool}")
    add("P10", "each evidence block's kind fits the tool that read it", bad)

    # P11 rules reached with no proof are listed
    listed = {r["rule"].strip() for r in R["no_proof"]}
    add("P11", "every rule a cases.md row reaches with no proof is listed in section 3",
        [r for r in no_proof if r not in listed])

    # P12 the result checker
    bad = [f"{r['proof'].strip()} verdict" for r in R["checker"] if r["verdict"].strip() not in VERDICTS]
    for pid, r in last_checker(R).items():      # only the newest checker row of each proof counts
        if r["verdict"].strip() == "disagree" and last.get(pid, {}).get("result", "").strip() == "pass" \
                and last[pid]["round"].strip() == fm.get("round", "").strip():
            bad.append(pid)
    add("P12", "a pass the result checker's newest row disagrees with is not still a pass", bad)

    # P13 a redo is a new round: never two rows of one proof in one round, and evidence r<n>- matches its round
    bad, seen_rr = [], set()
    for r in R["results"]:
        key = (r["proof"].strip(), r["round"].strip())
        if key in seen_rr:
            bad.append(f"{key[0]} round {key[1]} twice: a redo adds a row with round one higher")
        seen_rr.add(key)
        for p in split_list(r["evidence"]):
            m = EV_ROUND.search(p.strip())
            if m and m.group(1) != r["round"].strip():
                bad.append(f"{key[0]} round {key[1]} evidence {p}: a redo writes a new r{key[1]}- file, "
                           "never over an older round's evidence")
    add("P13", "a redo raised the round and kept the older round's row and evidence", bad)

    # reports
    add("R01", "fails in the last round", [p for p, r in last.items() if r["result"].strip() == "fail"], False)
    add("R02", "not-runs in the last round", [p for p, r in last.items() if r["result"].strip() == "not-run"], False)
    add("R03", "rules reached with no proof (write-back adds one)", sorted(no_proof), False)
    seen = {r["proof"].strip() for r in R["checker"]}
    add("R04", "fails and not-runs the result checker has not read yet",
        [p for p, r in last.items() if r["result"].strip() in ("fail", "not-run") and p not in seen], False)
    add("R05", "old proofs run", sorted(old), False)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    a = ap.parse_args()
    lines = run(a.book, a.slice_dir)
    fail = 0
    for cid, level, n, first, what in lines:
        print(f"{cid} {level} {n} {' '.join(first)}".rstrip() + f"   # {what}")
        fail += level == "block" and n > 0
    return 1 if fail else 0


if __name__ == "__main__":
    sys.exit(main())
