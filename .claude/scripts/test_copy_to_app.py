"""Tests for copy_to_app.py: the copy is complete, the check passes on it, and a hand edit,
a removed file and an added file are each caught."""
import json
import os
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

print("\nall copy_to_app tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
