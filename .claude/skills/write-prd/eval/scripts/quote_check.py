#!/usr/bin/env python3
"""Check that every quote in a grader's JSON really appears in the file it grades.

Usage:
  python3 quote_check.py --answers RUN/blind GRADE.json [GRADE.json ...]
  python3 quote_check.py --book BOOK_DIR CAPTURE_GRADE.json

Answer grades: each quote under per_answer.<name> must appear in <answers>/<name>.md.
Capture grades: each quote must appear in some .md file under the book folder.
Quotes joined by "..." are split, and each piece is checked on its own.
A quote on a fact marked "no" is a note, not a quote, so it is skipped.

Each quote gets one result:
  exact       found as written
  loose       found after removing markdown marks (* ` _ >), curly quotes and extra spaces
  other-file  not in its own file, but found in another answer file (the grader mixed files up)
  missing     found nowhere
  no-quote    a "yes" or "partly" with an empty quote
Exit code 1 when any quote is other-file, missing or no-quote.
"""
import argparse
import glob
import json
import os
import re
import sys

SPLIT = re.compile(r"\s*(?:\.\.\.|…)\s*")


def norm(s):
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    s = s.replace("\u2014", "-").replace("\u2013", "-").replace("\u2192", "->")
    s = re.sub(r"[*`_>]", "", s)
    s = re.sub(r"\\([|\[\]])", r"\1", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip().lower()


def pieces(quote):
    return [p.strip() for p in SPLIT.split(quote) if p.strip()]


def find(piece, text, text_norm):
    if piece in text:
        return "exact"
    if norm(piece) and norm(piece) in text_norm:
        return "loose"
    return None


def check_quote(quote, own_text, own_norm, others):
    """Return (result, where) for one quote."""
    worst = "exact"
    elsewhere = None
    for p in pieces(quote):
        r = find(p, own_text, own_norm)
        if r is None:
            for name, (t, tn) in others.items():
                if find(p, t, tn):
                    elsewhere = name
                    break
            return ("other-file", elsewhere) if elsewhere else ("missing", None)
        if r == "loose":
            worst = "loose"
    return worst, None


def walk_quotes(obj, path=""):
    """Yield (path, found, quote) for every dict that has a 'quote' key."""
    if isinstance(obj, dict):
        if "quote" in obj and isinstance(obj["quote"], str):
            yield path, obj.get("found"), obj["quote"]
        for k, v in obj.items():
            if k == "quote":
                continue
            yield from walk_quotes(v, f"{path}.{k}" if path else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            label = v.get("k") or v.get("t") or v.get("task") if isinstance(v, dict) else None
            yield from walk_quotes(v, f"{path}[{label or i}]")


def read(path):
    with open(path, encoding="utf-8") as fh:
        t = fh.read()
    return t, norm(t)


def report(rows, label):
    bad = [r for r in rows if r[1] in ("other-file", "missing", "no-quote")]
    counts = {}
    for r in rows:
        counts[r[1]] = counts.get(r[1], 0) + 1
    print(f"{label}: {len(rows)} quotes  " + "  ".join(f"{k} {v}" for k, v in sorted(counts.items())))
    for where, result, quote, other in bad:
        extra = f" (found in {other})" if other else ""
        print(f"  {result}{extra}  {where}: {quote[:110]!r}")
    return len(bad)


def check_answers(grade_path, answers_dir):
    with open(grade_path, encoding="utf-8") as fh:
        grade = json.load(fh)
    files = {os.path.splitext(os.path.basename(p))[0]: read(p) for p in glob.glob(os.path.join(answers_dir, "*.md"))}
    per = grade.get("per_answer") or {}
    if not per:
        print(f"{grade_path}: no per_answer block")
        return 1
    bad = 0
    for name, block in per.items():
        if name not in files:
            print(f"{grade_path}: {name}: no answer file {name}.md in {answers_dir}")
            bad += 1
            continue
        own_t, own_n = files[name]
        others = {n: v for n, v in files.items() if n != name}
        rows = []
        for where, found, quote in walk_quotes(block):
            if str(found).lower() == "no":
                continue
            if not quote.strip():
                if found in ("yes", "partly"):
                    rows.append((where, "no-quote", "", None))
                continue
            result, other = check_quote(quote, own_t, own_n, others)
            rows.append((where, result, quote, other))
        bad += report(rows, f"{os.path.basename(grade_path)} {name}")
    return bad


def check_book(grade_path, book_dir):
    with open(grade_path, encoding="utf-8") as fh:
        grade = json.load(fh)
    texts = []
    for p in glob.glob(os.path.join(book_dir, "**", "*.md"), recursive=True):
        texts.append(read(p)[0])
    whole = "\n".join(texts)
    whole_n = norm(whole)
    rows = []
    for where, found, quote in walk_quotes(grade):
        if str(found).lower() == "no":
            continue
        if not quote.strip():
            if found in ("yes", "partly"):
                rows.append((where, "no-quote", "", None))
            continue
        result, _ = check_quote(quote, whole, whole_n, {})
        rows.append((where, result, quote, None))
    return report(rows, os.path.basename(grade_path))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("grades", nargs="+", help="grader JSON files")
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument("--answers", help="folder of blind answer files (a1.md ...)")
    group.add_argument("--book", help="book folder, for capture grades")
    args = ap.parse_args()

    bad = 0
    for g in args.grades:
        bad += check_book(g, args.book) if args.book else check_answers(g, args.answers)
    print(f"RESULT: {'FAIL' if bad else 'PASS'} ({bad} bad quotes)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
