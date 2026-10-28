"""Tests for copy_to_app.py: the copy is complete, the check passes on it, and a hand edit,
a removed file and an added file are each caught."""
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import copy_to_app  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


with tempfile.TemporaryDirectory() as tmp:
    app = Path(tmp)
    n, record = copy_to_app.write_copy(app)
    check("every skill folder is copied", (app / ".claude/skills/write-prd/SKILL.md").is_file()
          and (app / ".claude/skills/LINE.md").is_file())
    check("settings.py is copied, so <plugin>/scripts/settings.py works", (app / ".claude/scripts/settings.py").is_file())
    check("the record names the source repo", record["repo"] == "unify-apps/product-book")
    check("the record lists every copied file", n == len(record["files"]) and n > 100)
    check("no cache files are copied", not any("__pycache__" in f for f in record["files"]))
    check("a fresh copy passes the check", copy_to_app.check_copy(app) == [])

    # the copy's own script checks itself from inside the app repo, with no argument
    r = subprocess.run([sys.executable, str(app / ".claude/scripts/copy_to_app.py"), "--check"],
                       capture_output=True, text=True)
    check("the copied script checks its own repo", r.returncode == 0)

    # a copied skill finds its scripts through <plugin> = .claude/
    r = subprocess.run([sys.executable, "-c", "import sys; sys.path.insert(0, '.claude/skills/fix-group/scripts'); "
                        "import common; print('ok')"], cwd=app, capture_output=True, text=True,
                       env=dict(os.environ, PRODUCT_BOOK_SETTINGS=str(HERE.parent / "examples/new-app.product-book.json")))
    check("a copied skill's script imports settings from .claude/scripts", r.stdout.strip() == "ok")

    target = app / ".claude/skills/write-prd/SKILL.md"
    target.write_text(target.read_text() + "\nhand edit\n")
    check("PLANTED FAULT caught: a hand edit", any("edited by hand" in p for p in copy_to_app.check_copy(app)))
    target.unlink()
    check("PLANTED FAULT caught: a removed file", any("missing" in p for p in copy_to_app.check_copy(app)))
    (app / ".claude/skills/new-skill").mkdir()
    (app / ".claude/skills/new-skill/SKILL.md").write_text("x")
    check("PLANTED FAULT caught: a file added by hand", any("added by hand" in p for p in copy_to_app.check_copy(app)))

    copy_to_app.write_copy(app)
    check("copying again removes hand additions and passes", copy_to_app.check_copy(app) == []
          and not (app / ".claude/skills/new-skill").exists())

with tempfile.TemporaryDirectory() as tmp:
    check("PLANTED FAULT caught: a repo with no copy", copy_to_app.check_copy(Path(tmp)) != [])


def step_script(workflow, name):
    """The `run: |` block of the step called name, as the shell gets it."""
    lines = workflow.splitlines()
    i = next(n for n, ln in enumerate(lines) if ln.strip() == "- name: " + name) + 1
    indent = len(lines[i]) - len(lines[i].lstrip())
    block = []
    for ln in lines[i + 1:]:
        if ln.strip() and len(ln) - len(ln.lstrip()) <= indent:
            break
        block.append(ln)
    return "\n".join(ln[indent + 2:] for ln in block) + "\n"


with tempfile.TemporaryDirectory() as tmp:
    app = Path(tmp)
    copy_to_app.write_copy(app)
    wf = app / ".github/workflows/product-book-check.yml"
    check("the PR check is placed in the app's .github/workflows", wf.is_file())
    text = wf.read_text()
    named = sorted(set(re.findall(r"\.claude/[\w./-]+\.py", text)))
    check("every script the PR check runs is in the copy: %s" % ", ".join(named),
          len(named) >= 3 and all((app / p).is_file() for p in named))
    check("the PR check narrows the book check to this PR", "--changed-since origin/main" in text)
    wf.write_text(text + "\n# hand edit\n")
    check("PLANTED FAULT caught: the PR check edited by hand",
          any("edited by hand: .github/workflows/product-book-check.yml" in p for p in copy_to_app.check_copy(app)))

script = step_script((HERE.parent / "templates/pr-check.yml").read_text(), "Changed files parse, with no conflict markers")


def run_parse_step(files):
    """Run the PR check's parse step in a repo whose PR adds these files over origin/main."""
    with tempfile.TemporaryDirectory() as tmp:
        git = ["git", "-c", "user.name=t", "-c", "user.email=t@t", "-C", tmp]
        subprocess.run(git + ["init", "-q"], check=True)
        Path(tmp, "README.md").write_text("base\n")
        subprocess.run(git + ["add", "-A"], check=True)
        subprocess.run(git + ["commit", "-qm", "base"], check=True)
        subprocess.run(git + ["update-ref", "refs/remotes/origin/main", "HEAD"], check=True)
        for rel, body in files.items():
            Path(tmp, rel).parent.mkdir(parents=True, exist_ok=True)
            Path(tmp, rel).write_text(body)
        subprocess.run(git + ["add", "-A"], check=True)
        subprocess.run(git + ["commit", "-qm", "pr"], check=True)
        r = subprocess.run(["bash", "-e", "-c", script], cwd=tmp, capture_output=True, text=True,
                           env=dict(os.environ, RUNNER_TEMP=tmp))
        return r.returncode, r.stdout + r.stderr


EXPORT = "backend/entities/WORKFLOW_DEFINITION/6abd3f3718428644f7fef5d3_13.json"
code, out = run_parse_step({EXPORT: '{"a": 1}\n', "notes.md": "fine\n"})
check("the parse step passes a PR of valid files", code == 0)
code, out = run_parse_step({EXPORT: '{\n<<<<<<< HEAD\n"a": 1\n=======\n"a": 2\n>>>>>>> branch\n}\n'})
check("PLANTED FAULT caught: an export file with conflict markers", code == 1 and "conflict marker" in out)
code, out = run_parse_step({EXPORT: '{"a": 1,}\n'})
check("PLANTED FAULT caught: an export file that is not valid JSON", code == 1 and "not valid JSON" in out)
code, out = run_parse_step({"app/page.ts": "<<<<<<< HEAD\nx\n>>>>>>> b\n"})
check("PLANTED FAULT caught: conflict markers in a code file", code == 1 and "page.ts" in out)

print("\nall copy_to_app tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
