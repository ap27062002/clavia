"""Tests for check_findings_folder.py, with a planted fault: the old single findings file
re-added beside the findings folder, as a stale branch does when it merges."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check_findings_folder as c  # noqa: E402

errs = []


def check(name, ok):
    print(("ok   " if ok else "FAIL ") + name)
    if not ok:
        errs.append(name)


def app(work="work", folder=True, old=False):
    root = Path(tempfile.mkdtemp(prefix="findings-home-"))
    (root / "product-book.json").write_text(json.dumps({"folders": {"work": work}}))
    if folder:
        (root / work / "findings").mkdir(parents=True)
        (root / work / "findings" / "part-1.md").write_text("- F-1 · open\n")
    if old:
        (root / work).mkdir(parents=True, exist_ok=True)
        (root / work / "findings.md").write_text("- F-2 · new line in the old home\n")
    return root


def run(root):
    env = dict(os.environ, PRODUCT_BOOK_SETTINGS=str(root / "product-book.json"))
    return subprocess.run([sys.executable, str(HERE / "check_findings_folder.py")], cwd=root,
                          capture_output=True, text=True, env=env)


r = run(app())
check("the folder alone passes", r.returncode == 0 and "one home" in r.stdout)
r = run(app(old=True))
check("planted: findings.md beside findings/ fails", r.returncode == 1)
check("planted: the message says to move its lines into the folder and delete it",
      "findings.md" in r.stdout and "Move its new lines" in r.stdout and "delete" in r.stdout)
r = run(app(work="book-work", old=True))
check("planted: the work folder comes from the settings", r.returncode == 1 and "book-work" in r.stdout)
r = run(app(folder=False, old=True))
check("an app that still has only the old file is not failed", r.returncode == 0)
check("problem() finds it from a given work folder", c.problem(str(app(old=True) / "work")) is not None)
template = (HERE.parent / "templates" / "pr-check.yml").read_text()
check("the PR check runs it", "python3 .claude/scripts/check_findings_folder.py" in template)

sys.exit(1 if errs else 0)
