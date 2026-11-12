#!/usr/bin/env python3
"""N5.2 of the nightly run: notes at the repo root move into the notes folder.

    python3 root_notes.py list
    python3 root_notes.py move <NOTE.md> --to <notes folder> [--report <report.json>]

`move` runs git mv, rewrites every pointer git grep finds, and checks again. If a pointer is
left, it puts everything back as it was and says where. It also says whether the notes
folder's README.md has a row for the note; an agent writes that row, this script only checks it.

It never edits a file under nightly.do_not_edit (default: the backend folder, whose files are
synced from outside). A note pointed at only from such files is kept at the root. That is
expected, not a failure: --report adds it to counts.notes_kept and to the kept list, with the
files that point at it. A note moved adds 1 to counts.notes_moved. Any other refusal goes to
failures, and the CLI exits 1.
"""
import argparse
import importlib.util
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
DEFAULT_ALLOWED = ["README.md", "CLAUDE.md", "AGENTS.md", "PRODUCT.md"]


def _git(repo, *args, check=True):
    return subprocess.run(["git", *args], cwd=repo, capture_output=True, text=True, errors="replace", check=check).stdout


def _settings():
    spec = importlib.util.spec_from_file_location("pb_settings", os.path.join(HERE, "..", "..", "..", "scripts", "settings.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.load()


def _allowed():
    return _settings().get("nightly.root_files_allowed") or DEFAULT_ALLOWED


def no_edit_folders():
    """Folders the night may not edit: nightly.do_not_edit, else the backend folder."""
    s = _settings()
    got = s.get("nightly.do_not_edit")
    if got is None:
        got = [s.get("folders.backend")] if s.get("folders.backend") else []
    return [g.strip("/") for g in got if g]


def _in(path, folders):
    return any(path == f or path.startswith(f + "/") for f in folders)


def loose(repo, allowed=None):
    allowed = allowed or _allowed()
    return sorted(n for n in _git(repo, "ls-files").splitlines()
                  if "/" not in n and n.endswith(".md") and n not in allowed)


TRAIL = r"(?![\w-]|\.\w)"


def _left_mention(name, line):
    """True when the line still mentions the note by a path the rewrite did not handle:
    a bare name that was not rewritten, or one after ./ or ../ ."""
    n = re.escape(name)
    return bool(re.search(rf"(?<![\w/-]){n}{TRAIL}", line) or re.search(rf"(?<=\./){n}{TRAIL}", line))


def _pointers(repo, name, new_path, readme):
    """file:line of every mention of name that is not already the new path."""
    out = _git(repo, "grep", "-n", "-I", "-F", "-e", name, "--", check=False).splitlines()
    left = []
    for l in out:
        f = l.split(":", 1)[0]
        if f == readme or l.startswith(new_path + ":"):
            continue
        body = l.split(":", 2)[2] if l.count(":") >= 2 else l
        if _left_mention(name, body):
            left.append(l)
    return left


def move(repo, name, to_dir, no_edit=None):
    no_edit = no_edit_folders() if no_edit is None else [f.strip("/") for f in no_edit]
    to_dir = to_dir.rstrip("/")
    new_path = f"{to_dir}/{name}"
    if "/" in name or name not in _git(repo, "ls-files", "--", name).splitlines():
        return {"moved": False, "left": [], "readme_row": False, "why": f"{name} is not a tracked file at the repo root"}
    if os.path.isabs(to_dir) or ".." in to_dir.split("/"):
        return {"moved": False, "left": [], "readme_row": False, "why": f"{to_dir} must be a folder inside the repo, with no .. in it"}
    if not os.path.isdir(os.path.join(repo, to_dir)):
        return {"moved": False, "left": [], "readme_row": False, "why": f"the folder {to_dir} does not exist"}
    if os.path.exists(os.path.join(repo, new_path)):
        return {"moved": False, "left": [], "readme_row": False, "why": f"{new_path} already exists"}
    readme_rel = f"{to_dir}/README.md"
    pat = re.compile(rf"(?<![\w/-]){re.escape(name)}{TRAIL}")
    saved = {}                              # path -> original text, to put back on a refusal

    def undo():
        for p, t in saved.items():
            with open(os.path.join(repo, p), "w", encoding="utf-8", newline="") as fh:
                fh.write(t)
        _git(repo, "mv", "--", new_path, name, check=False)

    try:
        _git(repo, "mv", "--", name, new_path)
        files = set(l.split(":", 1)[0] for l in _git(repo, "grep", "-n", "-I", "-F", "-e", name, "--", check=False).splitlines())
        try:
            for f in sorted(files):
                if f == readme_rel or f == new_path or _in(f, no_edit):
                    continue
                with open(os.path.join(repo, f), encoding="utf-8", newline="") as fh:
                    text = fh.read()
                new = pat.sub(new_path, text)
                if new != text:
                    saved[f] = text
                    with open(os.path.join(repo, f), "w", encoding="utf-8", newline="") as fh:
                        fh.write(new)
        except (OSError, UnicodeDecodeError) as e:
            undo()
            return {"moved": False, "left": [f"{f}: not read as text"], "readme_row": False, "why": f"could not rewrite a pointer: {e}"}
        left = _pointers(repo, name, new_path, readme_rel)
        if left:
            undo()
            citing = sorted(set(l.split(":", 1)[0] for l in left))
            if all(_in(f, no_edit) for f in citing):
                return {"moved": False, "kept": True, "left": left, "cited_by": citing, "readme_row": False,
                        "why": "pointed at from files the night may not edit"}
            return {"moved": False, "left": left, "readme_row": False, "why": "pointers the script cannot rewrite are left"}
    except subprocess.CalledProcessError as e:
        undo()
        return {"moved": False, "left": [], "readme_row": False, "why": f"git refused: {(e.stderr or '').strip() or e}"}

    readme = os.path.join(repo, readme_rel)
    row = os.path.exists(readme) and f"`{name}`" in open(readme, encoding="utf-8").read()
    return {"moved": True, "left": [], "readme_row": bool(row)}


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")
    m = sub.add_parser("move")
    m.add_argument("name")
    m.add_argument("--to", required=True)
    m.add_argument("--report")
    a = ap.parse_args()
    repo = os.getcwd()
    if a.cmd == "list":
        print("\n".join(loose(repo)) or "no loose notes")
    else:
        got = move(repo, a.name, a.to)
        if a.report:
            sys.path.insert(0, HERE)
            import report_json
            try:
                if got.get("kept"):
                    report_json.add(a.report, counts={"notes_kept": 1}, kept=[
                        {"step": "N5.2", "file": a.name, "why": got["why"], "cited_by": got["cited_by"]}])
                elif not got["moved"]:
                    report_json.add(a.report, failures=[{"step": "N5.2", "what": f"{a.name} not moved: {got['why']}"}])
                else:
                    report_json.add(a.report, counts={"notes_moved": 1})
            except (OSError, ValueError) as e:
                print(f"refused: cannot write the report {a.report}: {e}")
                raise SystemExit(1)
        if got.get("kept"):
            print(f"kept {a.name} at the root: {got['why']} ({', '.join(got['cited_by'])})")
            raise SystemExit(0)
        if not got["moved"]:
            print(f"refused: {got['why']}", flush=True)
            for l in got["left"]:
                print("  " + l)
            raise SystemExit(1)
        print(f"moved {a.name} to {a.to}" + ("" if got["readme_row"] else f"; {a.to}/README.md has no row for it yet"))
