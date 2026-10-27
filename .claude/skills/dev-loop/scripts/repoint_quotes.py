#!/usr/bin/env python3
"""Move book quotes from an old backend export file to the newest one.

The book cites backend code as `be:entities/<KIND>/<id>_<version>.json:<line> "<words>"`.
When `one_version.py --fix` deletes `<id>_7.json` because `<id>_8.json` exists, every quote that
cites `_7` breaks (one run broke 84 quotes). This script moves each such quote to the newest file:

- the quoted words are found in the newest file  -> the source is rewritten to the new file and line;
- the quoted words are not in the newest file    -> the source is left alone and listed as CHANGED:
  the code really changed, so the rule needs a person or write-back to look again (never hidden).

    python3 repoint_quotes.py --book <book> --entities <backend>/entities          report only
    python3 repoint_quotes.py --book <book> --entities <backend>/entities --fix    rewrite what moved

Exit 1 when any quote still cites a file that does not exist (after --fix: only CHANGED ones).

--scope <id>[,<id>...] restricts every rewrite to those item ids (the same ids passed to
sync_items.py --only). Without it, this script "corrects" a citation against whatever is sitting
in --entities right now for ANY item, including ones this run never synced. Two dev-loop batches
running at once each sync only their own items (sync_items.py --only), but share one book: an
unrelated page that only CITES a shared item (a "thing" every slice links to, like a tree-node or
an audit-log row) still gets its citation for that item rewritten here, to whatever stale or
in-progress version happens to be in this worktree's local export at that moment — which is a
different number in each batch's worktree, because nothing fetched a fresh copy of it for this
run. Two batches' write-backs then "correctly" repoint the same shared page's citation to two
different numbers, and the merge conflicts even though neither batch did anything wrong on its
own (dev-loop batch 25, 2026-10-20: every real merge conflict across 4 PRs was this, not a content
disagreement). --scope makes that impossible: a citation for an item outside --scope is left
exactly as it is, even if its old file is missing locally, so a batch can never touch a page only
because something it doesn't own happens to be stale in its own copy of <backend>/entities.
"""
import argparse
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

SOURCE = re.compile(r'be:entities/(?P<kind>[A-Z_]+)/(?P<item>[^\s/:]+?)_(?P<ver>\d+)\.json:(?P<line>\d+) "(?P<words>[^"]*)"')


def newest_files(entities):
    newest = {}
    for kind in os.listdir(entities):
        folder = os.path.join(entities, kind)
        if not os.path.isdir(folder):
            continue
        for name in os.listdir(folder):
            m = re.match(r"^(.+)_(\d+)\.json$", name)
            if m:
                key = (kind, m.group(1))
                if key not in newest or int(m.group(2)) > newest[key][0]:
                    newest[key] = (int(m.group(2)), os.path.join(folder, name))
    return newest


def find_line(path, words, cache):
    """Line of the first match. A quote inside a markdown table writes `|` as `\\|`."""
    if path not in cache:
        cache[path] = open(path, encoding="utf-8").read().split("\n")
    for i, text in enumerate(cache[path], 1):
        if words in text or words.replace("\\|", "|") in text:
            return i
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", default=str(settings.load().folder("book")))
    ap.add_argument("--entities", default=os.path.join(str(settings.load().folder("backend")), "entities"))
    ap.add_argument("--fix", action="store_true")
    ap.add_argument("--scope", default="",
                    help="comma-separated item ids; a citation for any other item is left untouched")
    a = ap.parse_args()
    scope = {s for s in a.scope.split(",") if s} or None
    newest = newest_files(a.entities)
    cache, moved, changed = {}, 0, []
    for root, _, files in os.walk(a.book):
        for name in files:
            if not name.endswith(".md"):
                continue
            path = os.path.join(root, name)
            text = open(path, encoding="utf-8").read()

            def swap(m):
                nonlocal moved
                if scope is not None and m.group("item") not in scope:
                    return m.group(0)
                old = os.path.join(a.entities, m.group("kind"), f'{m.group("item")}_{m.group("ver")}.json')
                if os.path.exists(old):
                    return m.group(0)
                new = newest.get((m.group("kind"), m.group("item")))
                line = find_line(new[1], m.group("words"), cache) if new else None
                if line is None:
                    changed.append(f"{path}: {m.group(0)[:120]}")
                    return m.group(0)
                moved += 1
                return f'be:entities/{m.group("kind")}/{m.group("item")}_{new[0]}.json:{line} "{m.group("words")}"'

            new_text = SOURCE.sub(swap, text)
            if a.fix and new_text != text:
                open(path, "w", encoding="utf-8").write(new_text)
    verb = "moved" if a.fix else "can move"
    print(f"{verb}: {moved} quotes to the newest export file")
    for c in changed:
        print(f"CHANGED (code no longer has these words; a person or write-back must look): {c}")
    if changed or (moved and not a.fix):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
