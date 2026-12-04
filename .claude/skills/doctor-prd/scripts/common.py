"""Shared by every doctor-prd script: settings, git reads, and small file and table readers.

doctor-prd only reads. Nothing here writes a file, changes git, or calls the issue tracker.
"""
import datetime
import importlib.util
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
PLUGIN_SCRIPTS = os.path.join(os.path.dirname(SKILLS), "scripts")

NOT_CHECKED = "not checked"
SERIOUS = {"one-way-door", "privacy", "law"}


def load(name, path):
    """Load a module by file path. Several skills have a common.py, so never `import common`."""
    if name in sys.modules:
        return sys.modules[name]
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def data():
    """write-prd's data.py: the one reader of <book>/data/<kind>.json."""
    return load("doctor_prd_data", os.path.join(SKILLS, "write-prd", "book", "scripts", "data.py"))


def rows(book, kind):
    """The rows of <book>/data/<kind>.json, or None when the book has no such file."""
    d = data()
    if not os.path.isfile(d.path(book, kind)):
        return None
    return d.load(book, kind)


def render():
    """write-prd's render.py: result_of is the one rule of pass, fail or not run."""
    return load("doctor_prd_render", os.path.join(SKILLS, "write-prd", "book", "scripts", "render.py"))


def prove():
    """prove's common.py: which rules need a proof row, and which rules a row proves."""
    return load("doctor_prd_prove", os.path.join(SKILLS, "prove", "scripts", "common.py"))


def settings():
    return load("doctor_prd_settings", os.path.join(PLUGIN_SCRIPTS, "settings.py"))


def reconcile():
    """lead-loop's reconcile.py. Its `.common` has the gaps and tracker readers."""
    return load("doctor_prd_reconcile", os.path.join(SKILLS, "lead-loop", "scripts", "reconcile.py"))


def read_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def read_text(path):
    try:
        with open(path, encoding="utf-8") as fh:
            return fh.read()
    except OSError:
        return ""


def git(root, *args):
    r = subprocess.run(["git", *args], cwd=root, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ""


def show_on_main(root, rel):
    r = subprocess.run(["git", "show", f"origin/main:{rel}"], cwd=root, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def main_commit(root):
    return git(root, "rev-parse", "--short", "origin/main")


def last_commit(root, rel):
    out = git(root, "log", "-1", "--format=%H %cs", "--", rel)
    if not out:
        return None, None
    sha, day = out.split()
    return sha, day


def commits_after(root, sha, rel, leave_out=None):
    """Commits after `sha` that touch `rel`. `leave_out` is a folder whose commits do not count."""
    paths = [rel] + ([f":(exclude){leave_out}"] if leave_out else [])
    out = git(root, "rev-list", "--count", f"{sha}..HEAD", "--", *paths)
    return int(out) if out else 0


def days_since(day_text, today):
    if not day_text:
        return None
    try:
        day = datetime.date.fromisoformat(str(day_text)[:10])
    except ValueError:
        return None
    return (today - day).days


def md_table(text, first_header):
    """Rows of the first markdown table whose header starts with `| <first_header> |`."""
    lines = text.splitlines()
    for i, line in enumerate(lines):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if line.startswith("|") and cells and cells[0] == first_header:
            heads = cells
            rows = []
            for row in lines[i + 2:]:
                if not row.startswith("|"):
                    break
                vals = [c.strip() for c in row.strip().strip("|").split("|")]
                rows.append(dict(zip(heads, vals)))
            return rows
    return []
