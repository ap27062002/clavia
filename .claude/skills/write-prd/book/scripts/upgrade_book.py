#!/usr/bin/env python3
"""Bring an app's book and work folder up to the shapes the skills read today.

    python3 upgrade_book.py <folder> [<folder> ...]              rewrite in place
    python3 upgrade_book.py <folder> [<folder> ...] --dry-run    count only, write nothing

It changes six things, and a second run changes nothing:
1. A source loses its line number: `be:a.json:12 "words"` becomes `be:a.json "words"` (parse.SRC).
   Code moves all the time, and the number made people repoint thousands of quotes by hand.
2. `known-faults.json` keeps one count per check, not a list of items (check.py read_known).
3. The book's proofs page gets the `expected` and `test case` columns (parse.PROOFS_COLS). An old row
   keeps every cell: its expected stays in the slice file its source names, and a "test case: <id>"
   that sat in `last run` moves to the new column. Nothing is dropped.
4. A proof row with status `locked` or `changed` (the old slice lock) becomes `draft`: its expected lived in a
   slice file that no longer exists, so the feature's proof writer rewrites it and a review agrees it again.
5. A confirmed trap row with no reader gets a mark that says nobody read it (scan-gaps join.py refuses a row with
   none). Its done file and gaps.json get the same mark, so the gap list stays what join.py builds.
6. A question whose options were split with ` / ` gets `; ` between them (#213). K28 splits options with
   `md.split_options` only, on `;` or ` | `. Only a question K28 reads as fewer than 2 options is changed, so a
   ` / ` inside one option of a valid list ("open / closed tasks; all tasks") stays.

scripts/copy_to_app.py runs it on every app's book and work folder, so no person has to.
A new check that old books fail may ship its fix here: the next copy brings every book up to it.
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import md  # noqa: E402
from check import KNOWN_ABOUT, KNOWN_FILE  # noqa: E402
from parse import NO_CASE_YET, OLD_PROOFS_COLS, OLD_SRC, PROOFS_COLS  # noqa: E402

TEXT_ENDINGS = (".md", ".json", ".jsonl", ".yaml", ".yml")
PROOFS_FILE = "proofs.md"
OLD_EXPECTED = "n/a: in the slice file named in source"
OLD_STATUSES = ("locked", "changed")   # slice lock statuses, before 2026-11
TEST_CASE = re.compile(r";?\s*test case:\s*(.+?)\s*$")
HAZARD_ID = "seed:hazard-"             # scan-gaps' row id for a known trap
OLD_READER = "not read: confirmed before rows named a reader"


def drop_lines(text):
    """The text with every old source's line number dropped, and how many were dropped."""
    return OLD_SRC.subn(lambda m: f"{m.group(1)}:{m.group(2)} ", text)


def known_as_counts(data):
    """An old known-faults.json ({check: [items]}) as {check: count}. None when it is already counts."""
    if not any(isinstance(v, list) for k, v in data.items() if not k.startswith("_")):
        return None
    out = {"_about": KNOWN_ABOUT}
    out.update({k: len(v) if isinstance(v, list) else v for k, v in data.items() if not k.startswith("_")})
    return out


def proofs_with_new_columns(text):
    """The proofs page with the `expected` and `test case` columns, and how many rows were widened.
    (text, 0) when the page already has them, or has no table with the old header.
    A row with the wrong number of cells is left as it is and named on stderr."""
    lines = text.split("\n")
    old_head = "| " + " | ".join(OLD_PROOFS_COLS) + " |"
    heads = [i for i, ln in enumerate(lines) if ln.strip() == old_head]
    if not heads:
        return text, 0
    i = heads[0]
    lines[i] = "| " + " | ".join(PROOFS_COLS) + " |"
    sep = "|" + "---|" * len(PROOFS_COLS)
    if i + 1 < len(lines) and re.fullmatch(r"\|?(?:\s*:?-+:?\s*\|)+\s*", lines[i + 1]):
        lines[i + 1] = sep
    else:
        lines.insert(i + 1, sep)
    rows = 0
    for j in range(i + 2, len(lines)):
        if not lines[j].startswith("|"):
            break
        cells = md.split_row(lines[j])
        if len(cells) != len(OLD_PROOFS_COLS):
            print(f"proofs.md line {j + 1}: {len(cells)} cells, not {len(OLD_PROOFS_COLS)}; left as it is", file=sys.stderr)
            continue
        old = dict(zip(OLD_PROOFS_COLS, cells))
        m = TEST_CASE.search(old["last run"])
        case = m.group(1) if m else NO_CASE_YET
        last = (TEST_CASE.sub("", old["last run"]).strip() or "not run") if m else old["last run"]
        new = dict(old, expected=OLD_EXPECTED, **{"last run": last, "test case": case})
        lines[j] = md.join_row([new[c] for c in PROOFS_COLS])
        rows += 1
    return "\n".join(lines), rows


def proof_rows_to_draft(text):
    """The proofs page with every `locked` or `changed` row set to `draft`, and how many changed.
    A slice lock no longer exists (2026-11): such a row's expected was in a slice file that is gone, so the
    feature's proof writer rewrites it from the book, and the review agrees it again."""
    lines = text.split("\n")
    head = "| " + " | ".join(PROOFS_COLS) + " |"
    col, n = PROOFS_COLS.index("status"), 0
    for i, ln in enumerate(lines):
        if not ln.startswith("|") or ln.strip() == head:
            continue
        cells = md.split_row(ln)
        if len(cells) == len(PROOFS_COLS) and cells[col] in OLD_STATUSES:
            cells[col] = "draft"
            lines[i] = md.join_row(cells)
            n += 1
    return "\n".join(lines), n


def mark_old_readers(text):
    """A gap list with every confirmed trap row that has no reader marked, and how many were marked.
    (text, 0), not one byte changed, when no row needs it."""
    if HAZARD_ID not in text:
        return text, 0
    try:
        data = json.loads(text)
    except ValueError:
        return text, 0
    n = 0
    for r in data.get("rows", []) if isinstance(data, dict) else data:
        if (isinstance(r, dict) and str(r.get("id", "")).startswith(HAZARD_ID) and r.get("status") == "confirmed"
                and not str(r.get("reader") or "").strip()):
            r["reader"] = OLD_READER
            n += 1
    return (json.dumps(data, indent=1, ensure_ascii=False) + "\n", n) if n else (text, 0)


QUESTION_OPTIONS = re.compile(r"(```question\n(?:(?!```).)*?^options:[ \t]?)([^\n]*)", re.S | re.M)


def slash_options_to_semicolons(text):
    """The text with each question's ` / ` options split with `; `, and how many questions changed.
    A question changes only when split_options reads fewer than 2 options and ` / ` outside brackets gives 2 or more."""
    def top_slashes(v):
        out, depth, buf, i = [], 0, "", 0
        while i < len(v):
            ch = v[i]
            if ch in "([":
                depth += 1
            elif ch in ")]" and depth:
                depth -= 1
            if depth == 0 and v.startswith(" / ", i):
                out.append(buf.strip())
                buf, i = "", i + 3
                continue
            buf += ch
            i += 1
        out.append(buf.strip())
        return [o for o in out if o]

    n = 0

    def fix(m):
        nonlocal n
        bare = m.group(2).strip()   # the whole line is the value, as md.fenced reads it
        inner = bare[1:-1] if bare.startswith("[") and bare.endswith("]") else bare
        parts = top_slashes(inner)
        if len(md.split_options(bare)) >= 2 or len(parts) < 2:
            return m.group(0)
        n += 1
        new = "; ".join(parts)
        new = f"[{new}]" if inner != bare else new
        return m.group(1) + new
    return QUESTION_OPTIONS.sub(fix, text), n


def upgrade(folders, write=True):
    files = sources = known = proof_rows = readers = questions = 0
    for folder in folders:
        for root, dirs, names in os.walk(folder):
            dirs[:] = [d for d in dirs if not d.startswith(".")]
            for name in names:
                if not name.endswith(TEXT_ENDINGS):
                    continue
                path = os.path.join(root, name)
                with open(path, encoding="utf-8", errors="surrogateescape") as f:
                    text = f.read()
                new, n = drop_lines(text)
                if name == KNOWN_FILE:
                    counts = known_as_counts(json.loads(new))
                    if counts is not None:
                        new = json.dumps(counts, indent=1, ensure_ascii=False) + "\n"
                        known += 1
                if name == PROOFS_FILE:
                    new, widened = proofs_with_new_columns(new)
                    new, drafted = proof_rows_to_draft(new)
                    proof_rows += widened + drafted
                if name.endswith(".md"):
                    new, split = slash_options_to_semicolons(new)
                    questions += split
                if name == "gaps.json" or (name.endswith(".json") and os.path.basename(root) == "done"):
                    new, marked = mark_old_readers(new)
                    readers += marked
                if new != text:
                    files += 1
                    sources += n
                    if write:
                        with open(path, "w", encoding="utf-8", errors="surrogateescape") as f:
                            f.write(new)
    return files, sources, known, proof_rows, readers, questions


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folders", nargs="+")
    ap.add_argument("--dry-run", action="store_true", help="count what would change, write nothing")
    a = ap.parse_args()
    missing = [f for f in a.folders if not os.path.isdir(f)]
    if missing:
        ap.error(f"no folder: {', '.join(missing)}")
    files, sources, known, proof_rows, readers, questions = upgrade(a.folders, write=not a.dry_run)
    verb = "would change" if a.dry_run else "changed"
    print(f"upgrade_book: {verb} {files} files: {sources} sources lost their line number, "
          f"{known} known-faults.json now keep counts, {proof_rows} proof rows got the expected and test case columns, "
          f"{readers} trap rows got a reader mark, {questions} questions got ';' between options")
    return 0


if __name__ == "__main__":
    sys.exit(main())
