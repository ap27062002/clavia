"""Step 2 of prove: find the slice's proofs in the book, and write proof-results.md.

Run:  python3 start.py <book-dir> <slice-dir> --run-by <prover name> --built-by <a,b> --tenant <host>

The slice's proofs are the agreed rows of <book>/data/proofs.json that prove what the slice touches (common.slice_proofs).
Refuses (exit 1, writes nothing) when release.md (S7) is missing or its front matter is not status: ready,
when a row of the slice is not agreed yet, or when a rule the slice touches has no agreed row
(a rule whose status is unknown is reported as waiting on its question).
Otherwise writes <slice-dir>/proof-results.md: one "todo" row per proof, and section 3 (rules with no proof).
Each result row names its evidence file, evidence/r<round>-<proof slug>.md; the prover writes it.
Run it again for the next round: the round goes up by 1, earlier rows, evidence and checker rows stay.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (CHECKER_HEADER, EVIDENCE_DIR, NO_HOME, RESULT_HEADER, TODO, cell, chg_ids, evidence_path,  # noqa: E402
                    md, parse, read, read_results, rules_of_row, slice_proofs, split_list)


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
    chg = os.path.join(a.slice_dir, "chg.md")
    change = md.front_matter(read(chg)).get("id", "").strip() if os.path.isfile(chg) else ""
    if not change:
        sys.exit("refused: chg.md is missing or has no id. Finish check-today (S1) first.")
    B = parse(a.book)
    S = slice_proofs(B, a.book, a.slice_dir)
    if S["draft"] or S["no_proof"] or not S["proofs"]:
        print("refused: the book does not have an agreed proof for everything this slice touches.", file=sys.stderr)
        for pid in S["draft"]:
            print(f"  not agreed yet: {pid}", file=sys.stderr)
        for rule in S["no_proof"]:
            rule_block = B["rules"].get(rule, {})
            if rule_block.get("status") == "unknown":
                waits = ", ".join(md.as_list(rule_block.get("questions"))) or "its open question"
                print(f"  waiting on {waits}: {rule} has no row until the question is answered", file=sys.stderr)
            else:
                home = "" if S["feature_of"].get(rule) else f"; {NO_HOME}"
                print(f"  no proof row: {rule}{home}", file=sys.stderr)
        print("Run the proofs step for the feature first. Nothing was run and nothing was written.", file=sys.stderr)
        return 1

    out_path = os.path.join(a.slice_dir, "proof-results.md")
    prev = read_results(out_path) if os.path.isfile(out_path) else None
    rnd = 1
    if prev:
        try:
            rnd = int(prev["fm"].get("round", "0")) + 1
        except ValueError:
            rnd = 2
    slug = os.path.basename(os.path.normpath(a.slice_dir)).replace("slice.", "", 1)
    slice_id = os.path.basename(os.path.normpath(a.slice_dir))
    changed = chg_ids(chg)

    rows = [[r[k] for k in RESULT_HEADER] for r in (prev["results"] if prev else [])]
    for pid, r in S["proofs"].items():
        rules = list(dict.fromkeys(rules_of_row(B, r)))
        kind = "new" if changed & (set(rules) | set(split_list(r.get("proves")))) else "ripple"
        rows.append([pid, str(rnd), TODO, evidence_path(a.slice_dir, rnd, pid), kind, ", ".join(rules), TODO])

    L = ["---", f"id: proof-results.{slug}", "kind: proof-results", f"slice: {slice_id}",
         f"change: {change}", f"tenant: {a.tenant}", f"run_by: {a.run_by}",
         f"built_by: [{', '.join(built)}]", f"round: {rnd}", "status: draft", "---", "",
         f"# Proof results: {slice_id}", "", "## 2. Results", ""]
    L += table(RESULT_HEADER, rows) + ["", "## 3. Rules reached with no proof", ""]
    L.append("None: every rule reached has a proof.")
    L += ["", "## 4. Result checker", ""]
    chk = prev["checker"] if prev else []
    L += table(CHECKER_HEADER, [[r[k] for k in CHECKER_HEADER] for r in chk]) if chk else \
        ["None: the result checker has not run yet."]
    os.makedirs(os.path.join(a.slice_dir, EVIDENCE_DIR), exist_ok=True)
    with open(out_path, "w") as fh:
        fh.write("\n".join(L) + "\n")
    print(f"wrote {out_path}: round {rnd}, {len(S['proofs'])} proofs")
    return 0


if __name__ == "__main__":
    sys.exit(main())
