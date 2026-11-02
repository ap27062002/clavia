#!/usr/bin/env python3
"""Bring an app's book and work folder up to the shapes the skills read today.

    python3 upgrade_book.py <folder> [<folder> ...]              rewrite in place
    python3 upgrade_book.py <folder> [<folder> ...] --dry-run    count only, write nothing

It changes two things, and a second run changes nothing:
1. A source loses its line number: `be:a.json:12 "words"` becomes `be:a.json "words"` (parse.SRC).
   Code moves all the time, and the number made people repoint thousands of quotes by hand.
2. `known-faults.json` keeps one count per check, not a list of items (check.py read_known).

scripts/copy_to_app.py runs it on every app's book and work folder, so no person has to.
A new check that old books fail may ship its fix here: the next copy brings every book up to it.
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check import KNOWN_ABOUT, KNOWN_FILE  # noqa: E402
from parse import OLD_SRC  # noqa: E402

TEXT_ENDINGS = (".md", ".json", ".jsonl", ".yaml", ".yml")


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


def upgrade(folders, write=True):
    files = sources = known = 0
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
                if new != text:
                    files += 1
                    sources += n
                    if write:
                        with open(path, "w", encoding="utf-8", errors="surrogateescape") as f:
                            f.write(new)
    return files, sources, known


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("folders", nargs="+")
    ap.add_argument("--dry-run", action="store_true", help="count what would change, write nothing")
    a = ap.parse_args()
    missing = [f for f in a.folders if not os.path.isdir(f)]
    if missing:
        ap.error(f"no folder: {', '.join(missing)}")
    files, sources, known = upgrade(a.folders, write=not a.dry_run)
    verb = "would change" if a.dry_run else "changed"
    print(f"upgrade_book: {verb} {files} files: {sources} sources lost their line number, "
          f"{known} known-faults.json now keep counts")
    return 0


if __name__ == "__main__":
    sys.exit(main())
