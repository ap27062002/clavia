#!/usr/bin/env python3
"""Pick the proof rows one lb-test-loop run checks, and write its plan the way the nightly run does.

    pick_rows.py --ticket LB-862                 rows of every slice whose files name the ticket
    pick_rows.py --slice prd-work/slices/<id>    rows of one slice (prove's own slice rule)
    pick_rows.py --feature feat.intake-documents rows whose first rule's home feature is it
    pick_rows.py --ids legal-document.apply-suggestion,repository.add   rows that prove an id starting with one of these
    pick_rows.py --proof proof.a,proof.b         exactly these rows
    options: --book prd (default)  --out <dir> (default ~/.lb-test/<stamp>)  --list (print, write nothing)

Selectors join as a union. The plan is prove's all_rows.plan on the picked rows only, so the files match the
nightly run's: <out>/plan.json (make, run, backend, waiting, by_oracle), <out>/cases-to-make.md (agreed screen rows
with no Test Studio case, word for word, for /ua:app-test-create-loop), and <out>/rows.tsv (proof, status, oracle,
test case, last run, proves). Draft rows are listed as waiting, never run (only agreed rows run).
Exit 0 with rows picked; 2 when nothing matched.
"""
import argparse, datetime, glob, importlib.util, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.realpath(__file__)), "..", "..", ".."))
PROVE = os.path.join(ROOT, ".claude", "skills", "prove", "scripts")


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.path.insert(0, os.path.dirname(path))
    spec.loader.exec_module(mod)
    return mod


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--ticket", action="append", default=[])
    ap.add_argument("--slice", action="append", default=[])
    ap.add_argument("--feature", action="append", default=[])
    ap.add_argument("--ids", default="")
    ap.add_argument("--proof", default="")
    ap.add_argument("--book", default=os.path.join(ROOT, "prd"))
    ap.add_argument("--out")
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()

    rows_mod = load("all_rows", os.path.join(PROVE, "all_rows.py"))
    common = rows_mod.sys.modules["common"]
    book = os.path.abspath(a.book)
    rows = common.read_book_rows(os.path.join(book, "proofs.md"))
    B = None
    keep, why = set(), {}

    def add(pids, reason):
        for p in pids:
            if p in rows:
                keep.add(p)
                why.setdefault(p, reason)

    slices = list(a.slice)
    for t in a.ticket:
        key = re.compile(r"\b%s\b" % re.escape(t.upper()))
        for d in sorted(glob.glob(os.path.join(ROOT, "prd-work", "slices", "*"))):
            if any(key.search(open(f, errors="ignore").read()) for f in glob.glob(os.path.join(d, "**", "*.md"),
                                                                                  recursive=True)):
                slices.append(d)
                print(f"{t}: slice {os.path.basename(d)}")
    for s in slices:
        B = B or common.parse(book)
        add(common.slice_proofs(B, book, os.path.abspath(s))["proofs"], "slice " + os.path.basename(s.rstrip("/")))
    if a.feature:
        B = B or common.parse(book)
        pages = common.levels.feature_pages(B)
        add([p for p, r in rows.items() if common.feature_of_row(B, r, pages) in a.feature], "feature")
    prefixes = [i.strip() for i in a.ids.split(",") if i.strip()]
    if prefixes:
        add([p for p, r in rows.items()
             if any(i.startswith(x) for i in common.split_list(r.get("proves")) for x in prefixes)], "ids")
    add([p.strip() for p in a.proof.split(",") if p.strip()], "named")

    if not keep:
        print("pick_rows: no proof row matched", file=sys.stderr)
        return 2
    picked = {p: rows[p] for p in keep}
    rows_mod.rows_in_scope = lambda _book, _slice=None: picked
    lines = ["proof\tstatus\toracle\ttest case\tlast run\tproves\tpicked by"]
    for p in sorted(picked):
        r = picked[p]
        lines.append("\t".join([p] + [common.one_line(r.get(c, "")) for c in
                                      ("status", "oracle", "test case", "last run", "proves")] + [why[p]]))
    if a.list:
        print("\n".join(lines))
        return 0
    out = a.out or os.path.expanduser("~/.lb-test/" + datetime.datetime.now().strftime("%Y%m%d-%H%M%S"))
    p = rows_mod.write_plan(book, out)
    with open(os.path.join(out, "rows.tsv"), "w") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"rows {len(picked)}: agreed screen with case {len(p['run'])}, screen to make {len(p['make'])}, "
          f"backend {len(p['backend'])}, waiting (draft) {len(p['waiting'])}")
    print(f"OUT={out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
