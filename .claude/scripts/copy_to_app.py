"""Copy this plugin's skills into an app repo, so they load with no install step.

Cloud sessions (claude.ai/code) never load plugins, but they do load skills committed in the
repo's own `.claude/skills/`. So each app repo carries a copy:

    <app>/.claude/skills/<skill>/...     every skill, and skills/LINE.md
    <app>/.claude/scripts/...            this folder (settings.py, this script)
    <app>/.claude/product-book-copy.json the source repo and commit, and a hash of every file
    <app>/.github/workflows/product-book-check.yml   templates/pr-check.yml: the check on every PR
    <app>/CLAUDE.md                      templates/claude-md.md, between two marker lines; the
                                         app's own text around it is kept

A skill says `<plugin>` for the plugin's folder: two folders above the skill's own folder. In
the copy that is `<app>/.claude/`, so every `<plugin>/skills/...` and `<plugin>/scripts/...`
path still works.

    python3 scripts/copy_to_app.py <app repo>            write the copy (from this plugin)
    python3 .claude/scripts/copy_to_app.py --check       in an app repo: fail if a copied file
                                                         was edited, added or removed by hand
    python3 .claude/scripts/copy_to_app.py --no-worse-than <main checkout>
                                                         in an app repo: fail if any book check
                                                         blocks on more items here than on main

The copy holds only what an app runs. It leaves out every test (`test_*.py`), every `fixtures/` folder
and the scripts only this repo runs (TEST_ONLY below). Those stay here, where CI runs them.

The copy never rewrites the app's hand-written book. A book moves to a new shape once, with
write-prd's convert.py, in the app's own PR. After the copy:
1. build.py makes the book's built pages again (generated/, 00-contents.md), so a skill that
   changes what a built page shows does not leave the old page behind.
2. A check of write-prd's book check that is new to this book (the old copy's check.py did not print it)
   and fails it is listed in the book's known-faults.json with its count. It warns until its count
   reaches 0, then blocks. Other skills' checks judge one slice's or feature's file when their step
   runs; the app's PR check never runs them, so they need no list.
A check that already existed and now fails more items is not listed: the app's PR check
(--no-worse-than) refuses the copy. Give the stricter part its own check id.

Never edit the copy. Change the skill in the plugin repo; its GitHub Action opens a PR here.
The token that Action uses needs the Workflows permission, because the copy writes a file in
.github/workflows/; without it GitHub refuses the push, and a person adds that file by hand.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import settings  # noqa: E402

RECORD = "product-book-copy.json"
SKIP_NAMES = {"__pycache__", ".DS_Store"}
SKIP_SUFFIXES = (".pyc",)
# Scripts only this repo runs: the test runner and its helpers, and the Action's own report step.
TEST_ONLY = {"scripts/run_tests.py", "scripts/run_script.py", "scripts/report_copy_run.py",
             "skills/dev-loop/scripts/taskboard_book.py", "skills/ticket/scripts/taskboard_book.py"}
FOLDERS = ("skills", "scripts")  # copied to <app>/.claude/<folder>/
WORKFLOWS = {"templates/pr-check.yml": ".github/workflows/product-book-check.yml"}  # plugin file -> app file
BOOK_SCRIPTS = "skills/write-prd/book/scripts"  # under the plugin root, and under <app>/.claude/


def plugin_root():
    return Path(__file__).resolve().parents[1]


def not_cache(path):
    return not any(part in SKIP_NAMES for part in path.parts) and not path.name.endswith(SKIP_SUFFIXES)


def shipped(path):
    """True for a file an app gets: not a cache file, a test, a fixture or a script only this repo runs."""
    return (not_cache(path) and not path.name.startswith("test_") and "fixtures" not in path.parts
            and path.as_posix() not in TEST_ONLY)


def files_under(root, folder, keep=shipped):
    base = root / folder
    if not base.is_dir():
        return []
    return sorted(p.relative_to(root).as_posix() for p in base.rglob("*")
                  if p.is_file() and keep(p.relative_to(root)))


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def source_info(root):
    """The plugin's repo (owner/name), commit and version, for the record file."""
    with open(root / ".claude-plugin" / "plugin.json") as f:
        meta = json.load(f)
    repo = (meta.get("repository") or "").rstrip("/")
    if repo.endswith(".git"):
        repo = repo[:-4]
    repo = repo.split("github.com/")[-1]
    try:
        commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=root, capture_output=True,
                                text=True, check=True).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        commit = None
    return {"repo": repo, "version": meta.get("version"), "commit": commit}


CLAUDE_MD_TEMPLATE = "templates/claude-md.md"
CLAUDE_MD_START = "<!-- product-book:start. Written by copy_to_app.py; do not edit by hand. -->"
CLAUDE_MD_END = "<!-- product-book:end -->"


def claude_md_part(root, version):
    text = (root / CLAUDE_MD_TEMPLATE).read_text().replace("{version}", version or "unknown")
    return "%s\n%s%s" % (CLAUDE_MD_START, text, CLAUDE_MD_END)


def read_claude_md_part(text):
    """The product-book part of an app's CLAUDE.md, or None when it has none."""
    start, end = text.find(CLAUDE_MD_START), text.find(CLAUDE_MD_END)
    if start == -1 or end == -1 or end < start:
        return None
    return text[start:end + len(CLAUDE_MD_END)]


def write_claude_md(app, part):
    """Put part into the app's CLAUDE.md: replace the old part, or add it at the end.
    The app's own text around it is never touched."""
    path = app / "CLAUDE.md"
    text = path.read_text() if path.is_file() else ""
    old = read_claude_md_part(text)
    if old is not None:
        text = text.replace(old, part)
    else:
        text = (text.rstrip() + "\n\n" if text.strip() else "") + part + "\n"
    path.write_text(text)


def write_copy(app):
    src = plugin_root()
    dest = app / ".claude"
    for folder in FOLDERS:
        shutil.rmtree(dest / folder, ignore_errors=True)
    hashes = {}
    for folder in FOLDERS:
        for rel in files_under(src, folder):
            target = dest / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src / rel, target)
            hashes[rel] = sha(target)
    workflows = {}
    for rel, app_rel in WORKFLOWS.items():
        target = app / app_rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src / rel, target)
        workflows[app_rel] = sha(target)
    info = source_info(src)
    part = claude_md_part(src, info["version"])
    write_claude_md(app, part)
    record = dict(info, files=hashes, workflows=workflows,
                  claude_md=hashlib.sha256(part.encode()).hexdigest(),
                  note="Made by scripts/copy_to_app.py in the product-book plugin. Never edit the copy: "
                       "change the plugin repo, and its GitHub Action opens a PR here.")
    with open(dest / RECORD, "w") as f:
        json.dump(record, f, indent=2, sort_keys=True)
        f.write("\n")
    return len(hashes), record


def app_folders(app, names=("book", "work")):
    """The folders `names` from the app's own product-book.json (`folders.<name>`); all None when it has none.
    A folder set to null or "" is not set, and is None, as settings.folder() reads it.
    Read from this app's file only, never from $PRODUCT_BOOK_SETTINGS: main and the PR are two apps here."""
    path = app / settings.FILE_NAME
    if not path.is_file():
        return (None,) * len(names)
    folders = dict(settings.DEFAULTS["folders"], **json.loads(path.read_text()).get("folders", {}))
    return tuple(app / folders[n] if folders.get(n) else None for n in names)


def run_book_check(scripts, book):
    """{check id: (kind, count, line)} from one check.py run, kind block, report or warn. None when
    there is no check.py or no book. Stops when check.py cannot run (exit 2)."""
    check_py = Path(scripts) / "check.py"
    if not check_py.is_file() or not book or not Path(book).is_dir():
        return None
    r = subprocess.run([sys.executable, str(check_py), str(book)], capture_output=True, text=True)
    if r.returncode not in (0, 1):
        sys.exit("product-book: %s could not check %s:\n%s" % (check_py, book, (r.stdout + r.stderr)[-2000:]))
    return {m[1]: (m[2], int(m[3]), m[0]) for m in re.finditer(r"^(\S+) (block|report|warn) (\d+).*$", r.stdout, re.M)}


def blocking(result):
    return {cid: n for cid, (kind, n, _line) in (result or {}).items() if kind == "block"}


def bring_book_up(app, before):
    """After the copy: build the book's built pages again, then list each check that is new to this book
    (not in `before`, the old copy's run) and fails it, so it warns. Returns those check ids.
    The hand-written pages are never rewritten here: a book changes shape once, with convert.py."""
    book, = app_folders(app, ("book",))
    if not book or not book.is_dir():
        return []
    scripts = app / ".claude" / BOOK_SCRIPTS
    subprocess.run([sys.executable, str(scripts / "build.py"), str(book)], check=True, stdout=subprocess.DEVNULL)
    after = run_book_check(scripts, book)
    new = sorted(cid for cid, n in blocking(after).items() if n and cid not in (before or {}))
    if new:
        r = subprocess.run([sys.executable, str(scripts / "check.py"), str(book), "--write-known", ",".join(new)],
                           capture_output=True, text=True)
        listed = json.loads((book / "known-faults.json").read_text()) if (book / "known-faults.json").is_file() else {}
        if any(cid not in listed for cid in new):
            sys.exit("product-book: could not list %s in known-faults.json:\n%s" % (", ".join(new), r.stderr[-2000:]))
    return new


def rises(main_dir, app):
    """([check.py line for each check that blocks on more items in the app than in main_dir],
    blocking items on main, blocking items in the app)."""
    main_book, _ = app_folders(main_dir)
    book, _ = app_folders(app)
    before = blocking(run_book_check(main_dir / ".claude" / BOOK_SCRIPTS, main_book))
    after = run_book_check(app / ".claude" / BOOK_SCRIPTS, book) or {}
    return ["%s   (main: %d)" % (line, before.get(cid, 0)) for cid, (kind, n, line) in after.items()
            if kind == "block" and n > before.get(cid, 0)], sum(before.values()), sum(blocking(after).values())


def check_copy(app):
    """Plain problems: copied files edited, missing or added by hand since the copy was made."""
    dest = app / ".claude"
    path = dest / RECORD
    if not path.is_file():
        return ["no .claude/%s: the skills were never copied here. Run the plugin's "
                "scripts/copy_to_app.py on this repo." % RECORD]
    with open(path) as f:
        record = json.load(f)
    want = record.get("files", {})
    have = {rel for folder in FOLDERS for rel in files_under(dest, folder, keep=not_cache)}
    problems = []
    for rel, digest in sorted(want.items()):
        if rel not in have:
            problems.append("missing: .claude/%s" % rel)
        elif sha(dest / rel) != digest:
            problems.append("edited by hand: .claude/%s" % rel)
    for rel in sorted(have - set(want)):
        problems.append("added by hand: .claude/%s" % rel)
    for rel, digest in sorted(record.get("workflows", {}).items()):
        if not (app / rel).is_file():
            problems.append("missing: %s" % rel)
        elif sha(app / rel) != digest:
            problems.append("edited by hand: %s" % rel)
    if record.get("claude_md"):
        md = app / "CLAUDE.md"
        part = read_claude_md_part(md.read_text()) if md.is_file() else None
        if part is None:
            problems.append("missing: the product-book part of CLAUDE.md")
        elif hashlib.sha256(part.encode()).hexdigest() != record["claude_md"]:
            problems.append("edited by hand: the product-book part of CLAUDE.md")
    return problems


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("app", nargs="?", help="the app repo root (default: the repo this copy sits in)")
    ap.add_argument("--check", action="store_true", help="change nothing; fail if the copy was changed by hand")
    ap.add_argument("--no-worse-than", metavar="MAIN", help="a checkout of the app's main: fail if any book "
                                                            "check blocks on more items here than there")
    a = ap.parse_args(argv)
    if a.app:
        app = Path(a.app).resolve()
    elif plugin_root().name == ".claude":
        app = plugin_root().parent  # running the copy inside an app repo
    else:
        ap.error("name the app repo to copy into")
    if a.no_worse_than:
        rose, on_main, here = rises(Path(a.no_worse_than).resolve(), app)
        print("product-book: the book check blocks on %d items on main and %d here" % (on_main, here))
        if rose:
            print("These checks block on more items than on main. A skills update may not add blocking "
                  "items: give the stricter part its own check id (the copy then lists it as a warning). "
                  "A change to the book: fix the items it added.", file=sys.stderr)
            for line in rose:
                print("  " + line, file=sys.stderr)
            return 1
        return 0
    if a.check:
        problems = check_copy(app)
        if problems:
            print("product-book: the skill copy in .claude/ does not match its record. Never edit it: "
                  "change unify-apps/product-book instead, and its Action opens a PR here.", file=sys.stderr)
            for p in problems[:30]:
                print("  " + p, file=sys.stderr)
            if len(problems) > 30:
                print("  ... and %d more" % (len(problems) - 30), file=sys.stderr)
            return 1
        print("product-book: the skill copy in .claude/ matches its record")
        return 0
    if plugin_root().name == ".claude":
        ap.error("this is already a copy; run the plugin's own scripts/copy_to_app.py")
    book, _ = app_folders(app)
    before = run_book_check(app / ".claude" / BOOK_SCRIPTS, book)
    n, record = write_copy(app)
    print("product-book: copied %d files into %s/.claude (from %s at %s)"
          % (n, app, record["repo"], (record["commit"] or "unknown")[:9]))
    for cid in bring_book_up(app, before):
        print("product-book: %s is new to this book and fails it: listed in known-faults.json, so it warns "
              "until it reaches 0" % cid)
    return 0


if __name__ == "__main__":
    sys.exit(main())
