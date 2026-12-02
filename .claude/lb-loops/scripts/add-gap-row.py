#!/usr/bin/env python3
"""Give a ticket its gap rows and slice when the gap list has none, by script, in one JSON line.

    python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-123 --slug reset-clears-filters \
        --book-id request.filter.r.reset-clears-all [--book-id screen.request-filters.reset] \
        --code-does "Reset clears only Status (Atlas LB-123)" \
        --source 'fe:clavia/intake/RequestFilters.tsx "setStatus([])"' \
        [--feature feat.request-list.scope.filters] [--kind rule-differs] [--severity normal]
    -> {"ok":true,"slice":"slice.lb-123-reset-clears-filters","file":"prd-work/gaps/done/lb-123.json",
        "rows":[...ids],"feature":"feat...","check":["G1 block 0", ...],"blocking":[]}

A ticket from QA or a person often names book rows that have no gap row, so the build had no slice and
stopped. This writes the rows the way a confirmer does (prd-work/gaps/done/lb-<n>.json, status confirmed),
then runs scan-gaps join.py (G14) and check.py on the done file and on gaps.json, so the PR's gap check passes:
- target_says is the rule's own text (G15); a screen row gets its row's words.
- feature is --feature, else the book's home feature of the first book id that has one (G12). All rows of the
  slice name the same feature.
- source must be `alias:path "quote"` (G2): a line of today's code.
Never edits gaps.json or gaps.md by hand. Exit 0 when check.py shows 0 blocking, else 1.
"""
import argparse
import json
import os
import re
import subprocess
import sys

R = subprocess.run(["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True).stdout.strip() or os.getcwd()
os.chdir(R)
SG = os.path.join(R, ".claude/skills/scan-gaps/scripts")
sys.path.insert(0, SG)
from common import home_feature, live_features, parse, rule_says  # noqa: E402

KINDS = ("rule-differs", "missing-action", "missing-screen-control", "ripple-differs", "part-way-differs",
         "stale-code", "privacy", "access")


def out(d, code):
    print(json.dumps(d))
    sys.exit(code)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ticket", required=True)
    ap.add_argument("--slug", required=True)
    ap.add_argument("--book-id", action="append", required=True)
    ap.add_argument("--code-does", required=True)
    ap.add_argument("--source", required=True)
    ap.add_argument("--feature", default="")
    ap.add_argument("--kind", default="rule-differs")
    ap.add_argument("--severity", default="normal")
    a = ap.parse_args()

    m = re.fullmatch(r"LB-(\d+)", a.ticket.strip(), re.I)
    if not m:
        out({"ok": False, "reason": "--ticket must look like LB-123"}, 1)
    n = m.group(1)
    slug = re.sub(r"[^a-z0-9]+", "-", a.slug.lower()).strip("-")[:48]
    sid = f"slice.lb-{n}-{slug}"
    if a.kind not in KINDS:
        out({"ok": False, "reason": f"--kind must be one of {list(KINDS)}"}, 1)
    if not re.match(r'^[a-z]+:\S+ "[^"]+"$', a.source.strip()):
        out({"ok": False, "reason": 'source must be alias:path "quote", with no double quote inside the quote (G2): '
             'fe:clavia/x.tsx "a line of code"; pick a shorter piece of the line that holds no "'}, 1)

    T = parse(os.path.join(R, "prd"))
    feats = live_features(T)
    rows, missing = [], []
    feature = a.feature.strip()
    for bid in a.book_id:
        if bid not in T["defs"]:
            missing.append(bid)
            continue
        if not feature:
            feature = home_feature(T, bid) or ""
    if missing:
        out({"ok": False, "reason": "not live book ids (add the rule through write-prd first, or use the live id): "
             + ", ".join(missing)}, 1)
    if not feature or feature not in feats:
        out({"ok": False, "reason": f"no live home feature ('{feature}'): pass --feature with an `in` scope row id "
             "from the action page's feature page (In and out table)"}, 1)
    sha = subprocess.run(["git", "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
    for bid in a.book_id:
        d = T["rules"].get(bid)
        if d:
            says = rule_says(d)
        else:
            row = T["controls"].get(bid) if isinstance(T.get("controls"), dict) else None
            says = "; ".join(f"{k}: {v}" for k, v in (row or {}).items() if not k.startswith("_") and k != "id") \
                or f"the book row {bid}"
        part = T["defs"][bid][0].split("/")[0]
        if part == "screens":
            part = os.path.splitext(T["defs"][bid][0].split("/")[1])[0]
        rows.append({
            "id": f"{a.kind}:{bid}.lb-{n}", "kind": a.kind, "book_id": bid, "part": part,
            "target_says": says, "code_does": a.code_does, "source": a.source.strip(),
            "severity": a.severity, "slice": sid, "feature": feature, "level": "", "status": "confirmed",
            "reason": f"{a.ticket}: read on origin/main {sha}; a code error found by the build loop from the ticket. "
                      f"Severity {a.severity}.",
            "found_by": f"build-loop {a.ticket}", "hint": "", "keep_near": ""})

    path = f"prd-work/gaps/done/lb-{n}.json"
    old = []
    if os.path.exists(path):
        with open(path) as fh:
            old = json.load(fh)
    ids = {r["id"] for r in rows}
    with open(path, "w") as fh:
        json.dump([r for r in old if r.get("id") not in ids] + rows, fh, indent=1, ensure_ascii=False)
        fh.write("\n")

    j = subprocess.run([sys.executable, os.path.join(SG, "join.py"), "prd-work/gaps"], capture_output=True, text=True)
    # join.py exits 1 for old problems already on main; it still wrote both files. check.py judges.
    if "wrote " not in (j.stdout + j.stderr):
        out({"ok": False, "slice": sid, "file": path, "reason": "join.py: " + (j.stderr or j.stdout)[-400:]}, 1)
    lines, blocking = [], []
    for target, extra in ((path, []), ("prd-work/gaps/gaps.json", ["--draft"])):
        c = subprocess.run([sys.executable, os.path.join(SG, "check.py"), target] + extra, capture_output=True, text=True)
        for ln in c.stdout.splitlines():
            p = ln.split()
            if len(p) >= 3 and re.fullmatch(r"[A-Z]+\d+", p[0]):
                lines.append(f"{os.path.basename(target)} {ln[:200]}")
                if p[1] == "block" and p[2] != "0":
                    blocking.append(f"{os.path.basename(target)} {ln[:300]}")
    out({"ok": not blocking, "slice": sid, "file": path, "rows": sorted(ids), "feature": feature,
         "check": lines, "blocking": blocking}, 0 if not blocking else 1)


if __name__ == "__main__":
    main()
