#!/usr/bin/env python3
"""Keep one export file per backend item.

UnifyApps Headless exports each object or automation as `<backend>/entities/<KIND>/<id>_<version>.json`.
A sync or export writes the new version beside the old one instead of replacing it, so an item
can end up with two files (`6abd3f3718428644f7fef5d3_7.json` next to `_8.json`). The
book reads "only the highest saved version counts", and a reader that picks the wrong file reads
old code. So every item keeps exactly one file: its highest version.

    python3 one_version.py [--root <backend>/entities]          check: exit 1 if any item has 2+ files
    python3 one_version.py [--root <backend>/entities] --fix    delete every older file, keep the highest

A file that does not end in `_<number>.json` is left alone. Each file that does must be valid JSON
and must not hold a git conflict marker line (7 or more `<`, `=` or `>`). A merge can leave
markers in an export, and every other check passes it. Such a file fails both modes with exit 1 and
its name; `--fix` deletes nothing until it is repaired. `--fix` only deletes files; it prints
each one, so the change shows up in `git status` for a person to read before committing.

`--fix` refuses while the book still cites a file it is about to delete
-----------------------------------------------------------------------
Deleting `<id>_7.json` breaks every book quote that cites it: the quote now names a file that is
not there, and `check.py` K24 reports it. `repoint_quotes.py --fix` is what moves those quotes to
the new file -- but nothing made the two run together, so the deletion and the repointing could be
separated, and were. On 2026-10-22 a sync outside dev-loop ran this script's `--fix` alone and left
**2435** broken citations; `check.py` went from 51 to 2435 blocking and `dev-loop pick`, which is
gated on 0 blocking, refused every ticket until someone noticed and ran the repoint by hand.

So `--fix` now looks for a book beside `--root` and counts the citations that point at the files it
is about to delete. If there are any, it stops and makes the caller choose:

    --repoint       delete, then repoint those quotes (this script's own items are the scope)
    --no-repoint    delete anyway and leave the quotes broken, having been told the count

The scope is exact: this script knows which items it deleted, so `--repoint` passes those ids and
only those to `repoint_quotes.py --scope`. It can never "correct" a citation for an item this run
never touched -- the cross-batch bug that `--scope` exists to prevent (see repoint_quotes.py).
`sync_items.py` passes `--no-repoint`, because it runs its own scoped repoint straight afterwards.

The general rule, which is not about this repo: a script that deletes a file other files cite must
not be able to finish silently. It either fixes the citations or names what it broke.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

NAME = re.compile(r"^(?P<item>.+)_(?P<version>\d+)\.json$")


# 7 or more: git writes longer markers for a conflict inside a rename.
MARKER = re.compile(r"^(<{7,}|={7,}|>{7,})(\s|$)", re.MULTILINE)


def find_bad_files(root):
    """[(path, why)] for every export file (`<id>_<number>.json`) that is not valid JSON."""
    bad = []
    for kind in sorted(os.listdir(root)):
        folder = os.path.join(root, kind)
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            if not NAME.match(name):
                continue
            path = os.path.join(folder, name)
            try:
                text = open(path, encoding="utf-8").read()
            except (OSError, UnicodeDecodeError) as e:
                bad.append((path, f"cannot be read ({e})"))
                continue
            marker = MARKER.search(text)
            if marker:
                line = text.count("\n", 0, marker.start()) + 1
                bad.append((path, f"holds a git conflict marker on line {line}"))
                continue
            try:
                json.loads(text)
            except ValueError as e:
                bad.append((path, f"is not valid JSON ({e})"))
    return bad


def find_extra_files(root):
    """{(kind, item): [paths of older versions, oldest first]} for every item with 2+ files."""
    extra = {}
    for kind in sorted(os.listdir(root)):
        folder = os.path.join(root, kind)
        if not os.path.isdir(folder):
            continue
        by_item = {}
        for name in os.listdir(folder):
            m = NAME.match(name)
            if m:
                by_item.setdefault(m.group("item"), []).append((int(m.group("version")), name))
        for item, files in by_item.items():
            if len(files) > 1:
                files.sort()
                extra[(kind, item)] = [os.path.join(folder, name) for _, name in files[:-1]]
    return extra


CITATION = re.compile(r"be:entities/(?P<kind>[A-Z_]+)/(?P<item>[^\s/:]+?)_(?P<ver>\d+)\.json")


def find_book(root):
    """The book folder beside --root's repo, or None.

    `<backend>/entities` sits at `<repo>/<backend>/entities`, so the book is `<repo>/<book>`. Returned
    only when it really is a directory, so a checkout without a book behaves exactly as before.
    """
    repo = os.path.dirname(os.path.dirname(os.path.abspath(root)))
    book = os.path.join(repo, settings.load().get("folders.book"))
    return book if os.path.isdir(book) else None


def citations_at(book, doomed):
    """{citation text: [pages]} for every book quote naming a file in `doomed`.

    `doomed` is a set of (kind, item, version) -- the files --fix is about to delete. Matching on
    the parsed triple, never on a substring of the path, so an item id that is a prefix of another
    cannot be mistaken for it.
    """
    hits = {}
    for folder, _, names in os.walk(book):
        for name in names:
            if not name.endswith(".md"):
                continue
            path = os.path.join(folder, name)
            try:
                text = open(path, encoding="utf-8").read()
            except (OSError, UnicodeDecodeError):
                continue
            for m in CITATION.finditer(text):
                if (m.group("kind"), m.group("item"), int(m.group("ver"))) in doomed:
                    hits.setdefault(m.group(0), []).append(os.path.relpath(path, book))
    return hits


def run_repoint(book, root, items):
    """`repoint_quotes.py --fix --scope <the items this run deleted>`. Returns its exit code."""
    script = os.path.join(os.path.dirname(os.path.abspath(__file__)), "repoint_quotes.py")
    cmd = [sys.executable, script, "--book", book, "--entities", root,
           "--fix", "--scope", ",".join(sorted(items))]
    print(f"running: {' '.join(cmd)}")
    return subprocess.run(cmd).returncode


def main():
    ap = argparse.ArgumentParser(description="Keep one export file per backend item.")
    ap.add_argument("--root", default=os.path.join(str(settings.load().folder("backend")), "entities"))
    ap.add_argument("--fix", action="store_true", help="delete older files, keep the highest version")
    ap.add_argument("--repoint", action="store_true",
                    help="with --fix: after deleting, move the book quotes that cited the deleted "
                         "files onto the newest file, scoped to the items this run touched")
    ap.add_argument("--no-repoint", dest="no_repoint", action="store_true",
                    help="with --fix: delete even though the book still cites the deleted files, "
                         "and leave those quotes broken")
    ap.add_argument("--book", default=None,
                    help="the book to check for citations; found beside --root when not given")
    args = ap.parse_args()
    if not os.path.isdir(args.root):
        print(f"no folder {args.root}", file=sys.stderr)
        return 2
    bad = find_bad_files(args.root)
    if bad:
        for path, why in bad:
            print(f"FAIL: {path} {why}")
        print(f"FAIL: {len(bad)} export file(s) are broken; repair them, nothing was deleted")
        return 1
    extra = find_extra_files(args.root)
    if not extra:
        print("ok: every item has one file, and every file is valid JSON")
        return 0
    # Before deleting anything, ask the book whether it still quotes these files. A quote that
    # names a deleted file is a K24 failure, and K24 at non-zero stops dev-loop picking any ticket.
    book = args.book or find_book(args.root)
    hits = {}
    if args.fix and book and not args.no_repoint:
        doomed = {(kind, item, int(NAME.match(os.path.basename(p)).group("version")))
                  for (kind, item), paths in extra.items() for p in paths}
        hits = citations_at(book, doomed)
        if hits and not args.repoint:
            pages = sorted({pg for pgs in hits.values() for pg in pgs})
            print(f"REFUSED: the book still quotes {len(hits)} file(s) these deletions would remove, "
                  f"across {len(pages)} page(s). Deleting now breaks every one of those quotes.",
                  file=sys.stderr)
            for cite in sorted(hits)[:10]:
                print(f"  {cite}  <- {', '.join(sorted(hits[cite])[:3])}", file=sys.stderr)
            if len(hits) > 10:
                print(f"  ... and {len(hits) - 10} more", file=sys.stderr)
            print("Choose one:\n"
                  "  --repoint     delete, then move those quotes onto the newest file\n"
                  "  --no-repoint  delete anyway and leave the quotes broken",
                  file=sys.stderr)
            return 4

    for (kind, item), paths in sorted(extra.items()):
        for p in paths:
            if args.fix:
                os.remove(p)
                print(f"deleted {p}")
            else:
                print(f"{kind}/{item}: older file {os.path.basename(p)} next to a newer version")
    if args.fix:
        print(f"fixed: {sum(len(p) for p in extra.values())} older files deleted from {len(extra)} items")
        if args.repoint and book:
            # Scope is exactly the items this run deleted from, so a citation for anything else is
            # left alone even if it is stale in this checkout.
            code = run_repoint(book, args.root, {item for _, item in extra})
            if code != 0:
                print("repoint_quotes reported quotes it could not move (the code really changed); "
                      "they are listed above and need write-back or a person.", file=sys.stderr)
                return 5
        elif hits:
            print(f"warning: {len(hits)} book quote(s) now name a deleted file", file=sys.stderr)
        return 0
    print(f"FAIL: {len(extra)} items have more than one file; run with --fix")
    return 1


if __name__ == "__main__":
    sys.exit(main())
