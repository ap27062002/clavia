#!/usr/bin/env python3
"""Which book part tonight's run reviews.

    python3 pick_part.py --book <book> --date <yyyy-mm-dd> [--part <part>] [--report <work>/nightly/<date>/report.json]

Prints a part folder name (part-2-tasks), or cleanup-only. The parts are the book's
part-<n>-* folders, part-0 left out, in number order: Monday the first, Tuesday the second.
A day past the last part, and every Sunday, prints cleanup-only. `nightly.parts` in
product-book.json, when set, replaces the folder list. --part skips the pick and uses that part.

--report creates the night's report.json with date, part, and empty counts, failures and
not_written. When the file is already there, it only fills keys that are missing; it never
overwrites counts a step already wrote. A report that is not a JSON object is refused (exit 1).
The report's folder is the night's scratch folder, which is never committed: inside a git repo,
--report is refused (exit 1) until git ignores <work>/nightly/, and the refusal names the line to add.
"""
import argparse
import datetime
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _settings():
    path = os.path.join(HERE, "..", "..", "..", "scripts", "settings.py")
    spec = importlib.util.spec_from_file_location("pb_settings", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def book_parts(book_dir):
    names = [n for n in os.listdir(book_dir)
             if os.path.isdir(os.path.join(book_dir, n)) and re.match(r"part-([1-9]\d*)-", n)]
    return sorted(names, key=lambda n: int(re.match(r"part-(\d+)-", n).group(1)))


def pick(book_dir, date, parts):
    parts = parts or book_parts(book_dir)
    day = date.weekday()            # Monday 0 ... Sunday 6
    if day == 6 or day >= len(parts):
        return "cleanup-only"
    return parts[day]


def unignored_scratch_line(report):
    """The ignore line to add when git would commit the night's scratch folder, else None.
    The scratch folder is <work>/nightly/, two folders above report.json."""
    nightly = os.path.dirname(os.path.dirname(os.path.abspath(report)))
    probe = nightly
    while not os.path.isdir(probe):
        probe = os.path.dirname(probe)
    top = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=probe, capture_output=True, text=True)
    if top.returncode != 0:
        return None  # not in a git repo: nothing can be committed
    root = os.path.realpath(top.stdout.strip())
    line = os.path.relpath(os.path.realpath(nightly), root) + "/"
    ignored = subprocess.run(["git", "check-ignore", "-q", line + "report.json"], cwd=root)
    return None if ignored.returncode == 0 else line


def start_report(path, date, part):
    """Creates report.json, or fills only its missing keys. Returns the report."""
    rep = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as fh:
            rep = json.load(fh)
        if not isinstance(rep, dict):
            raise ValueError("not a JSON object")
    rep.setdefault("date", date)
    rep.setdefault("part", part)
    rep.setdefault("counts", {})
    rep.setdefault("failures", [])
    rep.setdefault("not_written", [])
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)
    return rep


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--part")
    ap.add_argument("--report")
    a = ap.parse_args()
    try:
        day = datetime.date.fromisoformat(a.date)
    except ValueError:
        print(f"refused: --date {a.date!r} is not yyyy-mm-dd")
        sys.exit(1)
    part = a.part or pick(a.book, day, _settings().get("nightly.parts"))
    if a.report:
        line = unignored_scratch_line(a.report)
        if line:
            print(f"refused: git does not ignore the night's scratch folder. Add this line to .gitignore: {line}")
            sys.exit(1)
        try:
            start_report(a.report, a.date, part)
        except (OSError, ValueError) as e:
            print(f"refused: cannot write the report {a.report}: {e}")
            sys.exit(1)
    print(part)
