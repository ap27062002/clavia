#!/usr/bin/env python3
"""Move book quotes from an old backend export file to the newest one.

The book cites backend code as `be:entities/<KIND>/<id>_<version>.json "<words>"`.
When `one_version.py --fix` deletes `<id>_7.json` because `<id>_8.json` exists, every quote that
cites `_7` breaks (one run broke 84 quotes). This script moves each such quote to the newest file:

- the quoted words are found in the newest file  -> the source is rewritten to the new file;
- the quoted words are not in the newest file    -> the source is left alone and listed as CHANGED:
  the code really changed, so the rule needs a person or write-back to look again (never hidden).

    python3 repoint_quotes.py --book <book> --entities <backend>/entities          report only
    python3 repoint_quotes.py --book <book> --entities <backend>/entities --fix    rewrite what moved

Exit 1 when any quote still cites a file that does not exist (after --fix: only CHANGED ones).

A moved quote keeps its words, while the sentence above them may have gone false (#203). So --fix also
writes `<work>/source-changes.json`: each file it moved quotes into, the file it replaced, and how many
lines changed (read from git, or null when git does not hold the old file). write-prd's check.py R50 lists
every row that quotes one of those files, biggest change first. An agent reads the row's sentence against
the new file, then adds `{"row": <row id>, "source": <file>}` to the file's `read` list. A later run keeps
the rows not read yet, and drops the old entry of an item it moves again.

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
import difflib
import json
import os
import subprocess
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402

SOURCE = re.compile(r'be:entities/(?P<kind>[A-Z_]+)/(?P<item>[^\s/:]+?)_(?P<ver>\d+)\.json "(?P<words>[^"]*)"')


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


def has_words(path, words, cache):
    """True when one line of the file holds the words. A quote inside a markdown table writes `|` as `\\|`."""
    if path not in cache:
        cache[path] = open(path, encoding="utf-8").read().split("\n")
    return any(words in text or words.replace("\\|", "|") in text for text in cache[path])


def lines_changed(entities, kind, item, old_ver, new_path):
    """How many lines differ between the old export file, as git still holds it, and the new one. None
    when git does not hold the old file (one_version.py deleted it before it was ever committed)."""
    try:
        old = subprocess.run(["git", "-C", entities, "show", f"HEAD:./{kind}/{item}_{old_ver}.json"],
                             capture_output=True, text=True, timeout=30)
    except (OSError, subprocess.SubprocessError):
        return None
    if old.returncode != 0:
        return None
    new = open(new_path, encoding="utf-8").read().splitlines()
    diff = difflib.unified_diff(old.stdout.splitlines(), new, lineterm="", n=0)
    return sum(1 for ln in diff if ln[:1] in "+-" and not ln.startswith(("+++", "---")))


def work_folder(book):
    """The book's work folder, as write-prd's check.py finds it: folders.work when book is the app's book,
    else `<book>-work`."""
    s = settings.load(book)
    if s.path and s.folder("book") and s.folder("work") \
            and os.path.realpath(str(s.folder("book"))) == os.path.realpath(book):
        return str(s.folder("work"))
    book = os.path.abspath(book).rstrip(os.sep)
    return os.path.join(os.path.dirname(book), os.path.basename(book) + "-work")


def save_changes(work, moved_files):
    """Add this run's moved files to <work>/source-changes.json. Rows not read yet stay listed; an item
    moved again keeps only its newest entry."""
    path = os.path.join(work, "source-changes.json")
    got = {}
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            got = json.load(f)
    changes = got.get("changes", {})
    for new_key, entry in moved_files.items():
        item = re.sub(r"_\d+\.json$", "", new_key)
        for k in [k for k in changes if re.sub(r"_\d+\.json$", "", k) == item]:
            del changes[k]
        changes[new_key] = entry
    read = [r for r in got.get("read", []) if r.get("source") in changes]
    os.makedirs(work, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"changes": changes, "read": read}, f, indent=2, sort_keys=True)
        f.write("\n")
    return path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--book", default=str(settings.load().folder("book")))
    ap.add_argument("--entities", default=os.path.join(str(settings.load().folder("backend")), "entities"))
    ap.add_argument("--fix", action="store_true")
    ap.add_argument("--work", default=None,
                    help="the book's work folder, for source-changes.json (default: as check.py finds it)")
    ap.add_argument("--scope", default="",
                    help="comma-separated item ids; a citation for any other item is left untouched")
    a = ap.parse_args()
    scope = {s for s in a.scope.split(",") if s} or None
    newest = newest_files(a.entities)
    cache, moved, changed, moved_files = {}, 0, [], {}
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
                if not new or not has_words(new[1], m.group("words"), cache):
                    changed.append(f"{path}: {m.group(0)[:120]}")
                    return m.group(0)
                moved += 1
                new_key = f'be:entities/{m.group("kind")}/{m.group("item")}_{new[0]}.json'
                if new_key not in moved_files:
                    moved_files[new_key] = {
                        "was": f'be:entities/{m.group("kind")}/{m.group("item")}_{m.group("ver")}.json',
                        "lines_changed": lines_changed(a.entities, m.group("kind"), m.group("item"),
                                                       m.group("ver"), new[1])}
                return f'{new_key} "{m.group("words")}"'

            new_text = SOURCE.sub(swap, text)
            if a.fix and new_text != text:
                open(path, "w", encoding="utf-8").write(new_text)
    verb = "moved" if a.fix else "can move"
    print(f"{verb}: {moved} quotes to the newest export file")
    if a.fix and moved_files:
        path = save_changes(a.work or work_folder(a.book), moved_files)
        print(f"wrote {path}: {len(moved_files)} files changed; check.py R50 lists the rows to read again")
    for c in changed:
        print(f"CHANGED (code no longer has these words; a person or write-back must look): {c}")
    if changed or (moved and not a.fix):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
