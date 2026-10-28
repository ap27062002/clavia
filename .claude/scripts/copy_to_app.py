"""Copy this plugin's skills into an app repo, so they load with no install step.

Cloud sessions (claude.ai/code) never load plugins, but they do load skills committed in the
repo's own `.claude/skills/`. So each app repo carries a copy:

    <app>/.claude/skills/<skill>/...     every skill, and skills/LINE.md
    <app>/.claude/scripts/...            this folder (settings.py, this script)
    <app>/.claude/product-book-copy.json the source repo and commit, and a hash of every file
    <app>/.github/workflows/product-book-check.yml   templates/pr-check.yml: the check on every PR

A skill says `<plugin>` for the plugin's folder: two folders above the skill's own folder. In
the copy that is `<app>/.claude/`, so every `<plugin>/skills/...` and `<plugin>/scripts/...`
path still works.

    python3 scripts/copy_to_app.py <app repo>            write the copy (from this plugin)
    python3 .claude/scripts/copy_to_app.py --check       in an app repo: fail if a copied file
                                                         was edited, added or removed by hand

Never edit the copy. Change the skill in the plugin repo; its GitHub Action opens a PR here.
The token that Action uses needs the Workflows permission, because the copy writes a file in
.github/workflows/; without it GitHub refuses the push, and a person adds that file by hand.
"""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

RECORD = "product-book-copy.json"
SKIP_NAMES = {"__pycache__", ".DS_Store"}
SKIP_SUFFIXES = (".pyc",)
FOLDERS = ("skills", "scripts")  # copied to <app>/.claude/<folder>/
WORKFLOWS = {"templates/pr-check.yml": ".github/workflows/product-book-check.yml"}  # plugin file -> app file


def plugin_root():
    return Path(__file__).resolve().parents[1]


def wanted(path):
    return not any(part in SKIP_NAMES for part in path.parts) and not path.name.endswith(SKIP_SUFFIXES)


def files_under(root, folder):
    base = root / folder
    if not base.is_dir():
        return []
    return sorted(p.relative_to(root).as_posix() for p in base.rglob("*")
                  if p.is_file() and wanted(p.relative_to(root)))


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
    record = dict(source_info(src), files=hashes, workflows=workflows,
                  note="Made by scripts/copy_to_app.py in the product-book plugin. Never edit the copy: "
                       "change the plugin repo, and its GitHub Action opens a PR here.")
    with open(dest / RECORD, "w") as f:
        json.dump(record, f, indent=2, sort_keys=True)
        f.write("\n")
    return len(hashes), record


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
    have = {rel for folder in FOLDERS for rel in files_under(dest, folder)}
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
    return problems


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("app", nargs="?", help="the app repo root (default: the repo this copy sits in)")
    ap.add_argument("--check", action="store_true", help="change nothing; fail if the copy was changed by hand")
    a = ap.parse_args(argv)
    if a.app:
        app = Path(a.app).resolve()
    elif plugin_root().name == ".claude":
        app = plugin_root().parent  # running the copy inside an app repo
    else:
        ap.error("name the app repo to copy into")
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
    n, record = write_copy(app)
    print("product-book: copied %d files into %s/.claude (from %s at %s)"
          % (n, app, record["repo"], (record["commit"] or "unknown")[:9]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
