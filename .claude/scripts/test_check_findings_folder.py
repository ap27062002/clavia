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



def git(root, *args):
    subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *args], cwd=root, check=True, capture_output=True)


def app_with_history(base_text, new_text):
    """The sample app as a repo: main holds base_text, and a branch adds new_text."""
    root = app()
    findings = root / "work" / "findings"
    (findings / "part-2.md").write_text(base_text)
    git(root, "init", "-q", "-b", "main")
    git(root, "add", ".")
    git(root, "commit", "-qm", "base")
    git(root, "branch", "base-branch")
    (findings / "part-3.md").write_text(new_text)
    git(root, "add", ".")
    git(root, "commit", "-qm", "branch")
    return root


def run_base(root, *more):
    env = dict(os.environ, PRODUCT_BOOK_SETTINGS=str(root / "product-book.json"))
    env.pop("GITHUB_BASE_REF", None)
    return subprocess.run([sys.executable, str(HERE / "check_findings_folder.py"), "--base", "base-branch", *more],
                          cwd=root, capture_output=True, text=True, env=env)


OLD_TWICE = "- **bug** F-2026-01-01-1 · One.\n- **gap** F-2026-01-01-1 · Two.\n"
r = run_base(app_with_history("- **bug** F-2026-01-01-2 · First.\n", "- **gap** F-2026-01-01-2 · Second.\n"))
check("planted new-id-used-twice: a branch that reuses an id fails and names the id",
      r.returncode == 1 and "F-2026-01-01-2 is used 2 times" in r.stdout and "add_finding.py" in r.stdout)
r = run_base(app_with_history(OLD_TWICE, "- **bug** F-2026-01-01-3 · A new one.\n"))
check("an id already used twice at the base does not fail, and is counted for a person",
      r.returncode == 0 and "1 ids were already used" in r.stdout)
r = run_base(app_with_history(OLD_TWICE, "- **bug** F-2026-01-01-3 · A new one.\n"), "--list-old")
check("--list-old prints each old id and its files", "old: F-2026-01-01-1: part-2.md, part-2.md" in r.stdout)
r = run_base(app_with_history(OLD_TWICE, "- **stale** F-2026-01-01-1 · Three.\n"))
check("planted old-id-used-again: a third use of an old id fails", r.returncode == 1 and "used 3 times" in r.stdout)
root = app()
(root / "work" / "findings" / "part-2.md").write_text(OLD_TWICE)
r = run(root)
check("planted no-base: with nothing to compare with, an id used twice fails and says so",
      r.returncode == 1 and "no base to compare with" in r.stdout)
root = app()
(root / "work" / "findings" / "part-2.md").write_text("- **bug** F-2026-01-01-1 · One.\n")
(root / "work" / "findings" / "logs").mkdir()
(root / "work" / "findings" / "logs" / "a.md").write_text("- **bug** F-2026-01-01-1 · A log names it.\n")
(root / "work" / "findings" / "README.md").write_text("- F-2026-01-01-1 · An example.\n")
r = run(root)
check("logs/ and README.md are not findings", r.returncode == 0)

sys.exit(1 if errs else 0)
