"""Step 2 of prove: check the proof lock, find the old proofs, and write proof-results.md.

Run:  python3 start.py <book-dir> <slice-dir> --run-by <prover name> --built-by <a,b> --tenant <host>

Reads <slice-dir>/proofs.md, cases.md, chg.md and the book.
Refuses (exit 1, writes nothing) when release.md (S7) is missing or its front matter is not status: ready,
or when a proof changed after the lock with no reason, or was never locked.
Otherwise writes <slice-dir>/proof-results.md: the lock check, one "todo" row per proof (new and old),
and the rules that cases.md rows reach but no proof covers.
Each result row names its evidence file, evidence/r<round>-<proof slug>.md; the prover writes it.
Run it again for the next round: the round goes up by 1, earlier rows, evidence and checker rows stay.
"""
import argparse
import datetime
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (CHECKER_HEADER, md, read, EVIDENCE_DIR, evidence_path, LOCK_CHECK_HEADER, NO_PROOF_HEADER, RESULT_HEADER, TODO, cell,  # noqa: E402
                    lock_check, old_proofs, parse, read_proofs, read_results)


def table(header, rows):
    out = ["| " + " | ".join(header) + " |", "|" + "---|" * len(header)]
    return out + ["| " + " | ".join(cell(c) for c in r) + " |" for r in rows]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--run-by", required=True)
    ap.add_argument("--built-by", required=True)
    ap.add_argument("--tenant", required=True)
    a = ap.parse_args()

    built = [b.strip() for b in a.built_by.split(",") if b.strip()]
    if a.run_by.strip() in built:
        sys.exit(f"refused: {a.run_by} built this slice. Start a fresh agent to run the proofs.")
    rel = os.path.join(a.slice_dir, "release.md")
    status = md.front_matter(read(rel)).get("status", "").strip() if os.path.isfile(rel) else "missing"
    if status != "ready":
        sys.exit(f"refused: release.md status is '{status}', not ready. Finish release-to-test (S7) first; "
                 f"proofs run against a build that is not released prove nothing.")
    P = read_proofs(os.path.join(a.slice_dir, "proofs.md"))
    if not P["proofs"]:
        sys.exit("refused: proofs.md has no proof rows under '## 1. Proofs'.")
    checked = lock_check(P)
    bad = [c for c in checked if c[3] in ("changed-no-reason", "not-locked")]
    if bad:
        print("refused: these proofs changed after the lock with no reason, or were never locked:", file=sys.stderr)
        for pid, locked, now, res in bad:
            print(f"  {pid}  lock {locked}  now {now}  {res}", file=sys.stderr)
        print("Send the slice back to write-proofs. Nothing was run and nothing was written.", file=sys.stderr)
        return 1

    B = parse(a.book)
    old, no_proof = old_proofs(B, a.book, a.slice_dir, P)

    out_path = os.path.join(a.slice_dir, "proof-results.md")
    prev = read_results(out_path) if os.path.isfile(out_path) else None
    rnd = 1
    if prev:
        try:
            rnd = int(prev["fm"].get("round", "0")) + 1
        except ValueError:
            rnd = 2
    slug = os.path.basename(os.path.normpath(a.slice_dir)).replace("slice.", "", 1)
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    rows = [[r[k] for k in RESULT_HEADER] for r in (prev["results"] if prev else [])]
    for pid, r in P["proofs"].items():
        rows.append([pid, str(rnd), TODO, evidence_path(a.slice_dir, rnd, pid), r["kind"].strip(), r["rule"].strip(), TODO])
    for pid, d in sorted(old.items()):
        rows.append([pid, str(rnd), TODO, evidence_path(a.slice_dir, rnd, pid), "ripple", ", ".join(d["rules"]), TODO])

    L = ["---", f"id: proof-results.{slug}", "kind: proof-results", f"slice: {P['fm'].get('slice', '')}",
         f"change: {P['fm'].get('change', '')}", f"tenant: {a.tenant}", f"run_by: {a.run_by}",
         f"built_by: [{', '.join(built)}]", f"round: {rnd}", f"lock_checked_at: {now}", "status: draft", "---", "",
         f"# Proof results: {P['fm'].get('slice', slug)}", "", "## 1. Lock check", ""]
    L += table(LOCK_CHECK_HEADER, [list(c) for c in checked]) + ["", "## 2. Results", ""]
    L += table(RESULT_HEADER, rows) + ["", "## 3. Rules reached with no proof", ""]
    if no_proof:
        L += table(NO_PROOF_HEADER, [[r, ", ".join(rows_)] for r, rows_ in sorted(no_proof.items())])
    else:
        L.append("None: every rule reached has a proof.")
    L += ["", "## 4. Result checker", ""]
    chk = prev["checker"] if prev else []
    L += table(CHECKER_HEADER, [[r[k] for k in CHECKER_HEADER] for r in chk]) if chk else \
        ["None: the result checker has not run yet."]
    os.makedirs(os.path.join(a.slice_dir, EVIDENCE_DIR), exist_ok=True)
    with open(out_path, "w") as fh:
        fh.write("\n".join(L) + "\n")
    print(f"wrote {out_path}: round {rnd}, {len(P['proofs'])} slice proofs, {len(old)} old proofs, "
          f"{len(no_proof)} rules reached with no proof")
    return 0


if __name__ == "__main__":
    sys.exit(main())
