#!/usr/bin/env python3
"""N2 of the nightly run: checks the judge's findings and writes each one where it belongs.

    python3 code_findings.py --work <work> --part <part> --date <yyyy-mm-dd> \
        --judged <work>/nightly/<date>/judged.json --report <work>/nightly/<date>/report.json

A kept finding must quote a line that holds its words (scan-gaps' quote_found), or it is refused.
A source quote holds no double quote: one that does is cut to its longest plain piece first,
the same rule write-prd's tidy.py uses on a book.
route gap          -> one gap row in <work>/gaps/done/<part>-nightly-<date>.json (join.py reads it).
                      The row must pass scan-gaps' own row checks (row_problems), or it is refused
                      with the check's id. A one-way-door gap needs "reason": "cannot undo: ...".
route book-error   -> one bullet in <work>/findings/<part>.md
route code-quality -> one bullet in <work>/findings/code-quality.md
A book-error of kind not-in-book (code behaviour no book row names) is also listed in
<work>/nightly/<date>/not-in-book.json, with its F- id, so N3 writes it into the book.
At most --cap findings are written, most severe first; the rest are listed as not written.
Not-in-book findings have their own cap of 20, so they never push out a gap row.
"""
import argparse
import glob
import importlib.util
import json
import os
import re

HERE = os.path.dirname(os.path.realpath(__file__))
SCAN = os.path.join(HERE, "..", "..", "scan-gaps", "scripts", "common.py")
QUOTED = re.compile(r'([a-z]+:[^\s:"]+) "(.*)"', re.S)
ROUTE_ORDER = {"gap": 0, "book-error": 1, "code-quality": 2}
NOT_IN_BOOK = "not-in-book"
NOT_IN_BOOK_CAP = 20


def _scan_common():
    spec = importlib.util.spec_from_file_location("nightly_scan_common", SCAN)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _settings():
    path = os.path.join(HERE, "..", "..", "..", "scripts", "settings.py")
    spec = importlib.util.spec_from_file_location("pb_settings", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def _next_id(findings_dir, date):
    """The next free F-<date>-<n> in the whole findings folder."""
    n = 0
    for path in glob.glob(os.path.join(findings_dir, "**", "*.md"), recursive=True):
        with open(path, encoding="utf-8") as fh:
            n = max([n] + [int(m) for m in re.findall(rf"F-{date}-(\d+)\b", fh.read())])
    return f"F-{date}-{n + 1}"


def _append(path, line):
    new = not os.path.exists(path)
    with open(path, "a", encoding="utf-8") as fh:
        if new:
            fh.write(f"# Findings: {os.path.basename(path)[:-3]}\n\n")
        fh.write(line + "\n")


def plain_quote(source):
    """A source whose quote holds a double quote, cut to the quote's longest plain piece."""
    m = QUOTED.fullmatch((source or "").strip())
    if not m or '"' not in m.group(2):
        return source
    piece = max((x.strip(" ,:{}()") for x in m.group(2).split('"')), key=len)
    return f'{m.group(1)} "{piece}"'


def gap_row(f, part, date, sc):
    return sc.row(f["kind"], f["book_id"], part, f["target_says"], f["code_does"], source=f["source"],
                  severity=f.get("severity", "normal"), slice_=f["slice"], status="confirmed",
                  reason=f.get("reason", ""), found_by="lead-loop-nightly", hint=f.get("why", ""),
                  rid=f"nightly:{date}:{f['id']}")


def _missing(f, sc):
    """Plain reason a kept finding cannot be written, or None."""
    if f.get("route") not in ROUTE_ORDER:
        return f"unknown route {f.get('route')!r}"
    if f.get("kind") == NOT_IN_BOOK and f["route"] != "book-error":
        return f"a not-in-book finding has route book-error, not {f['route']!r}"
    need = ["code_does", "source"]
    if f.get("kind") == NOT_IN_BOOK:
        need += ["missed_by"]
    if f["route"] == "gap":
        need += ["kind", "book_id", "slice", "target_says"]
    for k in need:
        if not f.get(k):
            return f"missing {k}"
    if f["route"] == "gap" and not sc.is_slice_id(f["slice"]):
        return f"bad slice {f['slice']!r}"
    return None


def row_problems(r, sc):
    return "; ".join(f"{k}: {why}" for k, why in sorted(sc.row_problems(r).items()))


def route(judged, work, part, date, alias_map, cap=15):
    sc = _scan_common()
    out = {"gap_rows": [], "book_errors": [], "code_quality": [], "not_in_book": [], "not_written": [], "refused": []}
    kept = []
    for f in judged:
        if not isinstance(f, dict) or f.get("verdict") != "kept":
            continue
        if not f.get("id"):
            out["refused"].append({"id": "?", "why": "missing id"})
            continue
        f = dict(f, source=plain_quote(f.get("source")))
        problem = _missing(f, sc)
        if not problem and f["route"] == "gap":
            problem = row_problems(gap_row(f, part, date, sc), sc)
        if not problem:
            problem = sc.quote_found(f.get("source", ""), alias_map)
        if problem:
            out["refused"].append({"id": f["id"], "why": problem})
            continue
        kept.append(f)
    order = sc.SEVERITIES
    kept.sort(key=lambda f: (order.index(f["severity"]) if f.get("severity") in order else len(order),
                             ROUTE_ORDER.get(f.get("route"), 3)))
    others = [f for f in kept if f.get("kind") != NOT_IN_BOOK]
    new_code = [f for f in kept if f.get("kind") == NOT_IN_BOOK]
    for f in others[cap:]:
        out["not_written"].append({"id": f["id"], "why": f"over the cap of {cap}"})
    for f in new_code[NOT_IN_BOOK_CAP:]:
        out["not_written"].append({"id": f["id"], "why": f"over the not-in-book cap of {NOT_IN_BOOK_CAP}: waits for the next pass"})
    findings_dir = os.path.join(work, "findings")
    os.makedirs(findings_dir, exist_ok=True)
    for f in others[:cap] + new_code[:NOT_IN_BOOK_CAP]:
        if f["route"] == "gap":
            out["gap_rows"].append(gap_row(f, part, date, sc))
        else:
            word = "book-error" if f["route"] == "book-error" else "code-quality"
            target = f"{part}.md" if f["route"] == "book-error" else "code-quality.md"
            path = os.path.join(findings_dir, target)
            says = re.sub(r"\s+", " ", f["code_does"]).strip()
            tail = f"{says} ({f['source']})"
            had = open(path, encoding="utf-8").read() if os.path.exists(path) else ""
            if tail in had:
                out["not_written"].append({"id": f["id"], "why": "already written"})
                if f.get("kind") == NOT_IN_BOOK:
                    # a re-run lists it for N3 again, under the id it got the first time
                    line = next(l for l in had.splitlines() if tail in l)
                    out["not_in_book"].append(dict(f, finding_id=re.search(r"F-[\d-]+\d", line).group(0), new=False))
                continue
            fid = _next_id(findings_dir, date)
            line = f"- **{word}** {fid} · {tail}"
            if f["route"] == "book-error":
                line += f"\n  - missed by: {f.get('missed_by', 'unknown')}"
            _append(path, line)
            out["book_errors" if f["route"] == "book-error" else "code_quality"].append(dict(f, finding_id=fid))
            if f.get("kind") == NOT_IN_BOOK:
                out["not_in_book"].append(dict(f, finding_id=fid, new=True))
    if out["gap_rows"]:
        path = os.path.join(work, "gaps", "done", f"{part}-nightly-{date}.json")
        kept_before = (sc.load_json(path).get("rows") or []) if os.path.exists(path) else []
        now = {r["id"] for r in out["gap_rows"]}
        rows = [r for r in kept_before if r.get("id") not in now] + out["gap_rows"]
        sc.save_json(path, {"rows": rows})
    night = os.path.join(work, "nightly", date)
    os.makedirs(night, exist_ok=True)
    keep = ("finding_id", "book_id", "code_does", "source", "severity", "why", "missed_by")
    with open(os.path.join(night, "not-in-book.json"), "w", encoding="utf-8") as fh:
        json.dump([{k: f[k] for k in keep if f.get(k)} for f in out["not_in_book"]], fh, indent=1)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    for k in ("--work", "--part", "--date", "--judged", "--report"):
        ap.add_argument(k, required=True)
    ap.add_argument("--cap", type=int, default=15)
    a = ap.parse_args()
    sc = _scan_common()
    book = str(_settings().folder("book"))
    inv_path = os.path.join(a.work, "inventory.json")
    inv = json.load(open(inv_path, encoding="utf-8")) if os.path.exists(inv_path) else {}
    alias_map = sc.aliases(inv, [book], a.work)
    done = os.path.join(a.work, "gaps", "done", f"{a.part}-nightly-{a.date}.json")
    had = set()
    if os.path.exists(done):
        with open(done, encoding="utf-8") as fh:
            had = {r.get("id") for r in (json.load(fh).get("rows") or [])}
    with open(a.judged, encoding="utf-8") as fh:
        got = route(json.load(fh), a.work, a.part, a.date, alias_map, a.cap)
    report = json.load(open(a.report)) if os.path.exists(a.report) else {}
    report.setdefault("counts", {})
    report.setdefault("failures", [])
    report.setdefault("not_written", [])
    # only rows this run newly wrote: a re-run for the same night adds nothing
    report["counts"]["gap_rows"] = report["counts"].get("gap_rows", 0) + len({r["id"] for r in got["gap_rows"]} - had)
    report["counts"]["not_in_book"] = report["counts"].get("not_in_book", 0) + sum(1 for f in got["not_in_book"] if f["new"])
    report["counts"]["not_in_book_waiting"] = sum(1 for n in got["not_written"] if "not-in-book cap" in n["why"])
    report["not_written"] += got["not_written"] + [dict(r, why="refused: " + r["why"]) for r in got["refused"]]
    with open(a.report, "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=1)
    print(f"{len(got['gap_rows'])} gap rows, {len(got['book_errors'])} book errors, "
          f"{len(got['code_quality'])} code quality, {len(got['not_in_book'])} not in book, "
          f"{len(got['refused'])} refused, {len(got['not_written'])} not written")
