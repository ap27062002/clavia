#!/usr/bin/env python3
"""N2 of the nightly run: checks the judge's findings and writes each one where it belongs.

    python3 code_findings.py --work <work> --judged <work>/nightly/<date>/judged.json \
        --report <work>/nightly/<date>/report.json

The date and the part (the folder of tonight's feature page) come from report.json, which N0 wrote.

A kept finding must quote a line that holds its words (scan-gaps' quote_found), or it is refused.
A source quote holds no double quote: one that does is cut to its longest plain piece first,
the same rule write-prd's tidy.py uses on a book. A source names no line: a line number after
its path (`fe:pages/tasks.tsx:12 "words"`) is dropped first, so the quote is checked, not refused.
route gap          -> one gap row in <work>/gaps/done/<part>-nightly-<date>.json (join.py reads it).
                      The row must pass scan-gaps' own row checks (row_problems), or it is refused
                      with the check's id. A one-way-door gap needs "reason": "cannot undo: ...".
                      Every row of one slice names one home feature (check.py G12). So its home is its
                      slice's trigger's in slices.md, else the one the list or tonight's rows already give
                      that slice, else the finding's "feature", else the book's for its book id. With none
                      it is refused: check.py G12 would block it.
route book-error   -> one open row in <book>/data/findings.json, kind book-error, part <part>
route code-quality -> one open row in <book>/data/findings.json, kind code-quality, part code-quality
                      (write-prd's data.py writes both; the book is the one B was parsed from)
A book-error of kind not-in-book (code behaviour no book row names) is also listed in
<work>/nightly/<date>/not-in-book.json, with its F- id, so N3 writes it into the book.
Every kept finding carries fix_size (small, medium or large), touches (the files and features the
fix changes) and user_impact (what goes wrong for a person, and how often). They go on the gap
row, or on a "fix:" line in the finding's options (with a "missed by:" line for a book error). There is no cap: every kept finding is written, so a
big night loses nothing. report.json gets each written finding in `findings`, for the PR body.
"""
import argparse
import importlib.util
import json
import os
import re

HERE = os.path.dirname(os.path.realpath(__file__))
SCAN = os.path.join(HERE, "..", "..", "scan-gaps", "scripts", "common.py")
QUOTED = re.compile(r'([a-z]+:[^\s:"]+) "(.*)"', re.S)
LINE_NUMBER = re.compile(r'^([a-z]+:[^\s:"]+):\d+(?:-\d+)?( ")')
# A source inside a line of text, such as a findings bullet: `alias:path "words"`, maybe with a line number.
SOURCE_IN_TEXT = re.compile(r'(?<![\w.:/-])[a-z]+:[^\s:",;]+(?::\d+(?:-\d+)?)? "[^"]+"')
ROUTE_ORDER = {"gap": 0, "book-error": 1, "code-quality": 2}
NOT_IN_BOOK = "not-in-book"
FIX_SIZES = ("large", "medium", "small")


def _scan_common():
    spec = importlib.util.spec_from_file_location("nightly_scan_common", SCAN)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _lead_common():
    """lead-loop's common.py, loaded by path under the name the other lead-loop scripts use (scan-gaps has a
    common.py too). Loaded when first needed, since it loads dev-loop's scripts."""
    import sys
    if "lead_loop_common" not in sys.modules:
        spec = importlib.util.spec_from_file_location("lead_loop_common", os.path.join(HERE, "common.py"))
        mod = importlib.util.module_from_spec(spec)
        sys.modules["lead_loop_common"] = mod
        spec.loader.exec_module(mod)
    return sys.modules["lead_loop_common"]


def _settings():
    path = os.path.join(HERE, "..", "..", "..", "scripts", "settings.py")
    spec = importlib.util.spec_from_file_location("pb_settings", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def _add_finding():
    path = os.path.join(HERE, "..", "..", "..", "scripts", "add_finding.py")
    spec = importlib.util.spec_from_file_location("pb_add_finding", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


ADD_FINDING = _add_finding()


def _new_id(taken, date, word, what):
    """F-<date>-<6 digits> from the finding's own words (add_finding.py's new_id), free among the ids `taken`."""
    return ADD_FINDING.new_id(date, word, what, " ".join(sorted(taken)))


def plain_source(source):
    """A source in the one shape scan-gaps reads, `alias:path "words"`. A line number after the path
    (`alias:path:12 "words"`) is dropped: sources name no line, because lines move. A quote that holds
    a double quote is cut to the quote's longest plain piece."""
    source = LINE_NUMBER.sub(r"\1\2", (source or "").strip())
    m = QUOTED.fullmatch(source)
    if not m or '"' not in m.group(2):
        return source
    piece = max((x.strip(" ,:{}()") for x in m.group(2).split('"')), key=len)
    return f'{m.group(1)} "{piece}"'


def source_in(text):
    """The first source in a line of text, in the one shape scan-gaps reads (plain_source), or ""."""
    m = SOURCE_IN_TEXT.search(text or "")
    return plain_source(m.group(0)) if m else ""


def alias_map(work):
    """alias -> folder, from <work>/inventory.json and the book's alias table (scan-gaps' aliases)."""
    inv_path = os.path.join(work, "inventory.json")
    inv = json.load(open(inv_path, encoding="utf-8")) if os.path.exists(inv_path) else {}
    return _scan_common().aliases(inv, [str(_settings().folder("book"))], work)


def slice_homes_on_list(book, sc):
    """{slice: feature} of the slices the gap list (<book>/data/gaps.json) holds, so a new row of a slice names
    the same feature. A slice's feature is dev-loop's `slice_scope_row`, the one rule filing places it by."""
    rows = sc.data.load(book, "gaps")
    by_slice = {}
    for r in rows:
        if r.get("slice"):
            by_slice.setdefault(r["slice"], []).append(r)
    homes = {sid: _lead_common().slice_scope_row(rs) for sid, rs in by_slice.items()}
    return {sid: f for sid, f in homes.items() if f}


def gap_row(f, part, date, sc, B):
    row = sc.row(f["kind"], f["book_id"], part, f["target_says"], f["code_does"], source=f["source"],
                 severity=f.get("severity", "normal"), slice_=f["slice"], status="confirmed", feature=f["feature"],
                 reason=f.get("reason", ""), found_by="lead-loop-nightly", hint=f.get("why", ""),
                 rid=f"nightly:{date}:{f['id']}")
    return dict(row, fix_size=f["fix_size"], touches=f["touches"], user_impact=f["user_impact"])


def fix_line(f):
    return f"fix: {f['fix_size']} · touches: {', '.join(f['touches'])} · impact: {one_line(f['user_impact'])}"


def one_line(text):
    return re.sub(r"\s+", " ", text or "").strip()


def _missing(f, sc):
    """Plain reason a kept finding cannot be written, or None."""
    if f.get("route") not in ROUTE_ORDER:
        return f"unknown route {f.get('route')!r}"
    if f.get("kind") == NOT_IN_BOOK and f["route"] != "book-error":
        return f"a not-in-book finding has route book-error, not {f['route']!r}"
    need = ["code_does", "source", "fix_size", "touches", "user_impact"]
    if f.get("kind") == NOT_IN_BOOK:
        need += ["missed_by"]
    if f["route"] == "gap":
        need += ["kind", "book_id", "slice", "target_says"]
    for k in need:
        if not f.get(k):
            return f"missing {k}"
    if f["route"] == "gap" and not sc.is_slice_id(f["slice"]):
        return f"bad slice {f['slice']!r}"
    if f["fix_size"] not in FIX_SIZES:
        return f"fix_size {f['fix_size']!r} is not small, medium or large"
    if not isinstance(f["touches"], list) or not all(isinstance(t, str) and t.strip() for t in f["touches"]):
        return "touches is not a list of files and features"
    return None


def row_problems(r, sc, B):
    problems = dict(sc.row_problems(r))
    if r["feature"] not in sc.live_features(B):
        problems["G12"] = (f"feature {r['feature']!r} is not a row marked in, on a live feature page. The book gives "
                           f"{r['book_id']} no home: name one in the finding's feature")
    return "; ".join(f"{k}: {why}" for k, why in sorted(problems.items()))


def refused(f, fid, why):
    """A finding that is not written. judged.json is never committed, so this is all that is left of it."""
    out = {"id": fid, "why": why, "code_does": one_line(f.get("code_does")), "source": f.get("source") or ""}
    return dict(out, **{k: one_line(str(f[k])) for k in ("severity", "user_impact") if f.get(k)})


def route(judged, work, part, date, alias_map, B):
    sc = _scan_common()
    out = {"gap_rows": [], "book_errors": [], "code_quality": [], "not_in_book": [], "not_written": [], "refused": []}
    kept, homes = [], slice_homes_on_list(B["root"], sc)
    for f in judged:
        if not isinstance(f, dict) or f.get("verdict") != "kept":
            continue
        if not f.get("id"):
            out["refused"].append(refused(f, "?", "missing id"))
            continue
        f = dict(f, source=plain_source(f.get("source")))
        problem = _missing(f, sc)
        if not problem and f["route"] == "gap":
            f["feature"] = (sc.slice_home(B, f["slice"]) or homes.get(f["slice"]) or f.get("feature")
                            or sc.home_feature(B, f["book_id"]))
            problem = row_problems(gap_row(f, part, date, sc, B), sc, B)
        if not problem:
            problem = sc.quote_found(f.get("source", ""), alias_map)
        if problem:
            out["refused"].append(refused(f, f["id"], problem))
            continue
        if f["route"] == "gap":
            homes.setdefault(f["slice"], f["feature"])
        kept.append(f)
    order = sc.SEVERITIES
    kept.sort(key=lambda f: (order.index(f["severity"]) if f.get("severity") in order else len(order),
                             ROUTE_ORDER.get(f.get("route"), 3)))
    findings = sc.data.load(B["root"], "findings")
    written = len(findings)
    for f in kept:
        if f["route"] == "gap":
            out["gap_rows"].append(gap_row(f, part, date, sc, B))
        else:
            word = "book-error" if f["route"] == "book-error" else "code-quality"
            where = part if f["route"] == "book-error" else "code-quality"
            tail = f"{one_line(f['code_does'])} ({f['source']})"
            # an open finding only: one found again after it was closed is written again, as a new finding
            had = next((r for r in findings if r["status"] == "open"
                        and (r["kind"], r["part"], r["text"]) == (word, where, tail)), None)
            if had:
                out["not_written"].append({"id": f["id"], "why": "already written"})
                if f.get("kind") == NOT_IN_BOOK:
                    # a re-run lists it for N3 again, under the id it got the first time
                    out["not_in_book"].append(dict(f, finding_id=had["id"], new=False))
                continue
            fid = _new_id({r["id"] for r in findings}, date, word, tail)
            options = [f"missed by: {f.get('missed_by', 'unknown')}"] if f["route"] == "book-error" else []
            findings.append({"id": fid, "kind": word, "part": where, "text": tail, "options": options + [fix_line(f)],
                             "found_by": "lead-loop-nightly", "date": date, "status": "open"})
            out["book_errors" if f["route"] == "book-error" else "code_quality"].append(dict(f, finding_id=fid))
            if f.get("kind") == NOT_IN_BOOK:
                out["not_in_book"].append(dict(f, finding_id=fid, new=True))
    if len(findings) > written:
        sc.data.save(B["root"], "findings", findings)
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


def summary(f, fid):
    """One written finding, as the PR body lists it."""
    return {"id": fid, "route": f["route"], "fix_size": f["fix_size"], "touches": f["touches"],
            "user_impact": one_line(f["user_impact"]), "source": f["source"]}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    for k in ("--work", "--judged", "--report"):
        ap.add_argument(k, required=True)
    a = ap.parse_args()
    report = json.load(open(a.report)) if os.path.exists(a.report) else {}
    date, part = report.get("date"), report.get("part")
    if not (date and part):
        print(f"refused: {a.report} has no date or part: run N0 (pick_feature.py) first")
        raise SystemExit(1)
    sc = _scan_common()
    book = str(_settings().folder("book"))
    done = os.path.join(a.work, "gaps", "done", f"{part}-nightly-{date}.json")
    had = set()
    if os.path.exists(done):
        with open(done, encoding="utf-8") as fh:
            had = {r.get("id") for r in (json.load(fh).get("rows") or [])}
    with open(a.judged, encoding="utf-8") as fh:
        judged = json.load(fh)
    try:
        got = route(judged, a.work, part, date, alias_map(a.work), sc.parse(book))
    except sc.data.DataError as e:
        print(f"refused: {e}")
        raise SystemExit(1)
    report.setdefault("counts", {})
    report.setdefault("failures", [])
    report.setdefault("not_written", [])
    new_rows = [r for r in got["gap_rows"] if r["id"] not in had]
    # only what this run newly wrote: a re-run for the same night adds nothing
    report["counts"]["gap_rows"] = report["counts"].get("gap_rows", 0) + len({r["id"] for r in new_rows})
    report["counts"]["not_in_book"] = report["counts"].get("not_in_book", 0) + sum(1 for f in got["not_in_book"] if f["new"])
    for key in ("book_errors", "code_quality"):
        report["counts"][key] = report["counts"].get(key, 0) + len(got[key])
    report.setdefault("findings", [])
    report["findings"] += [summary(dict(r, route="gap"), r["id"]) for r in new_rows]
    report["findings"] += [summary(f, f["finding_id"]) for f in got["book_errors"] + got["code_quality"]]
    seen = {(n.get("id"), n.get("why")) for n in report["not_written"]}
    report["not_written"] += [n for n in (dict(r, why="refused: " + r["why"]) for r in got["refused"])
                              if (n["id"], n["why"]) not in seen]
    with open(a.report, "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=1)
    print(f"{len(got['gap_rows'])} gap rows, {len(got['book_errors'])} book errors, "
          f"{len(got['code_quality'])} code quality, {len(got['not_in_book'])} not in book, "
          f"{len(got['refused'])} refused, {len(got['not_written'])} already written")
