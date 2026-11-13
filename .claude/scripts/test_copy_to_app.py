"""Tests for copy_to_app.py: the copy is complete, the check passes on it, and a hand edit,
a removed file and an added file are each caught."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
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
    r = run_script([sys.executable, str(app / ".claude/scripts/copy_to_app.py"), "--check"],
                       capture_output=True, text=True)
    check("the copied script checks its own repo", r.returncode == 0)

    # a copied skill finds its scripts through <plugin> = .claude/
    r = run_script([sys.executable, "-c", "import sys; sys.path.insert(0, '.claude/skills/dev-loop/scripts'); "
                        "import atlas_common; print('ok')"], cwd=app, capture_output=True, text=True,
                       env=dict(os.environ, PRODUCT_BOOK_SETTINGS=str(HERE.parent / "examples/new-app.product-book.json")))
    check("a copied skill's script imports settings from .claude/scripts", r.stdout.strip() == "ok")

    # PLANTED FAULT: an app repo in git, with its copy in .claude/skills and no skills/ at the root.
    # The version stamp must hash the copy, not an empty <app>/skills (e3b0c442 is the hash of no files).
    git = ["git", "-C", str(app), "-c", "user.name=t", "-c", "user.email=t@t"]
    subprocess.run(git + ["init", "-q"], check=True)
    subprocess.run(git + ["add", "-A"], check=True)
    subprocess.run(git + ["commit", "-q", "-m", "copy"], check=True)
    r = run_script([sys.executable, str(app / ".claude/skills/check-today/scripts/skill_version.py"), "now"],
                       cwd=app, capture_output=True, text=True)
    sys.path.insert(0, str(HERE.parent / "skills/check-today/scripts"))
    import skill_version  # noqa: E402
    want = skill_version.files_hash(str(app / ".claude/skills"))
    check("PLANTED FAULT caught: a copy's version stamp hashes .claude/skills and names its commit",
          r.stdout.strip().endswith(f"files:{want}") and want != "e3b0c442" and "git:none" not in r.stdout)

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

# the product-book part of CLAUDE.md
with tempfile.TemporaryDirectory() as tmp:
    app = Path(tmp)
    md = app / "CLAUDE.md"
    md.write_text("# Taskboard\n\nOur own rule.\n")
    _, record = copy_to_app.write_copy(app)
    text = md.read_text()
    check("the app's own CLAUDE.md text is kept", text.startswith("# Taskboard\n\nOur own rule.\n"))
    check("the product-book part is added with the plugin's version",
          copy_to_app.CLAUDE_MD_START in text and "from product-book %s" % record["version"] in text)
    check("a fresh copy with its CLAUDE.md part passes the check", copy_to_app.check_copy(app) == [])
    md.write_text(text + "\nA rule added later.\n")
    copy_to_app.write_copy(app)
    again = md.read_text()
    check("copying again replaces the part, does not add a second one, and keeps text after it",
          again.count(copy_to_app.CLAUDE_MD_START) == 1 and again.endswith("A rule added later.\n"))
    md.write_text(again.replace("The book decides.", "The book suggests."))
    check("PLANTED FAULT caught: the CLAUDE.md part edited by hand",
          any("CLAUDE.md" in p and "edited" in p for p in copy_to_app.check_copy(app)))
    md.write_text("# Taskboard\n")
    check("PLANTED FAULT caught: the CLAUDE.md part removed",
          any("CLAUDE.md" in p and "missing" in p for p in copy_to_app.check_copy(app)))

with tempfile.TemporaryDirectory() as tmp:
    copy_to_app.write_copy(Path(tmp))
    check("a repo with no CLAUDE.md gets one holding only the part",
          (Path(tmp) / "CLAUDE.md").read_text().startswith(copy_to_app.CLAUDE_MD_START))

template = (HERE.parent / copy_to_app.CLAUDE_MD_TEMPLATE).read_text()
check("the CLAUDE.md part names no single app", not re.search(r"Legal|Marketwise|Clavia|\bLB-|\bMAR-", template))


def step_script(workflow, name):
    """The `run: |` block of the step called name, as the shell gets it."""
    lines = workflow.splitlines()
    start = next(n for n, ln in enumerate(lines) if ln.strip() == "- name: " + name)
    i = next(n for n in range(start, len(lines)) if lines[n].strip() == "run: |")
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
code, out = run_parse_step({"app/page.ts": "<<<<<<<< HEAD:app/page.ts\nx\n========\ny\n>>>>>>>> b:app/old.ts\n"})
check("PLANTED FAULT caught: the longer markers of a rename conflict in a code file",
      code == 1 and "page.ts" in out and "conflict marker" in out)
code, out = run_parse_step({"notes.md": "<<<<<<x\n=====\n"})
check("a line with fewer than 7 marker characters is not a conflict marker", code == 0)


# The sample app Taskboard, with a real copy of the skills. Its check.py stands in for the real one: on
# main it fails nothing. A skills update brings K99, which fails one item; a narrowed run finds no page
# that quotes check.py, so it checks nothing and passes, as the real narrowed run does on a skills update.
book_step = step_script((HERE.parent / "templates/pr-check.yml").read_text(),
                        "The book check, on the whole book when the skills change")
CHECK = ".claude/skills/write-prd/book/scripts/check.py"
CHECK_TODAY = "print('K01 block 0')\n"
CHECK_WITH_K99 = ("import sys\n"
                  "if '--changed-since' in sys.argv:\n    print('K99 block 0'); sys.exit(0)\n"
                  "print('K01 block 0'); print('K99 block 1 tasks.md'); sys.exit(1)\n")
CHECK_WITH_K99_WARNING = "print('K01 block 0'); print('K99 warn 1 tasks.md')\n"


def run_book_step(files):
    """Run the PR check's book step in the sample app, for a PR that writes these files."""
    with tempfile.TemporaryDirectory() as tmp:
        git = ["git", "-c", "user.name=t", "-c", "user.email=t@t", "-C", tmp]
        subprocess.run(git + ["init", "-q"], check=True)
        copy_to_app.write_copy(Path(tmp))
        base = {"product-book.json": '{"folders": {"book": "prd"}}\n', CHECK: CHECK_TODAY, "prd/tasks.md": "# Tasks\n"}
        for rel, body in base.items():
            Path(tmp, rel).parent.mkdir(parents=True, exist_ok=True)
            Path(tmp, rel).write_text(body)
        subprocess.run(git + ["add", "-A"], check=True)
        subprocess.run(git + ["commit", "-qm", "base"], check=True)
        subprocess.run(git + ["update-ref", "refs/remotes/origin/main", "HEAD"], check=True)
        for rel, body in files.items():
            Path(tmp, rel).write_text(body)
        subprocess.run(git + ["commit", "-qam", "pr"], check=True)
        r = subprocess.run(["bash", "-e", "-c", book_step], cwd=tmp, capture_output=True, text=True,
                           env=dict(os.environ, RUNNER_TEMP=tmp + "/runner"))
        return r.returncode, r.stdout + r.stderr


code, out = run_book_step({"prd/tasks.md": "# Tasks\nmore\n"})
check("a PR that changes only a page gets the narrowed book check", code == 0 and "whole book" not in out)
code, out = run_book_step({CHECK: CHECK_WITH_K99})
check("PLANTED FAULT caught: a skills update that adds blocking items fails the PR check",
      code == 1 and "K99 block 1" in out and "main: 0" in out)
code, out = run_book_step({CHECK: CHECK_WITH_K99_WARNING})
check("a skills update whose new check only warns passes the PR check",
      code == 0 and "blocks on 0 items on main and 0 here" in out)


# The gap list step runs scan-gaps' check only on a PR that changes <work>/gaps/. Its check.py stands
# in for the real one: it fails, as G14 does on a row closed by hand in gaps.json.
gaps_step = step_script((HERE.parent / "templates/pr-check.yml").read_text(), "The gap list is what join.py builds")
GAPS_CHECK = ".claude/skills/scan-gaps/scripts/check.py"


def run_gaps_step(files):
    """Run the PR check's gap list step in the sample app, for a PR that writes these files."""
    with tempfile.TemporaryDirectory() as tmp:
        git = ["git", "-c", "user.name=t", "-c", "user.email=t@t", "-C", tmp]
        subprocess.run(git + ["init", "-q"], check=True)
        copy_to_app.write_copy(Path(tmp))
        base = {"product-book.json": '{"folders": {"book": "prd", "work": "prd-work"}}\n',
                GAPS_CHECK: "import sys\nprint('G14 block 1 ' + sys.argv[1]); sys.exit(1)\n",
                "prd/tasks.md": "# Tasks\n", "prd-work/gaps/gaps.json": "{}\n"}
        for rel, body in base.items():
            Path(tmp, rel).parent.mkdir(parents=True, exist_ok=True)
            Path(tmp, rel).write_text(body)
        subprocess.run(git + ["add", "-A"], check=True)
        subprocess.run(git + ["commit", "-qm", "base"], check=True)
        subprocess.run(git + ["update-ref", "refs/remotes/origin/main", "HEAD"], check=True)
        for rel, body in files.items():
            Path(tmp, rel).write_text(body)
        subprocess.run(git + ["commit", "-qam", "pr"], check=True)
        r = subprocess.run(["bash", "-e", "-c", gaps_step], cwd=tmp, capture_output=True, text=True,
                           env=dict(os.environ, RUNNER_TEMP=tmp + "/runner"))
        return r.returncode, r.stdout + r.stderr


code, out = run_gaps_step({"prd-work/gaps/gaps.json": '{"rows": []}\n'})
check("PLANTED FAULT caught: a PR that changes the gap list runs the gap list check",
      code == 1 and "G14 block 1 prd-work/gaps" in out)
code, out = run_gaps_step({"prd/tasks.md": "# Tasks\nmore\n"})
check("a PR that does not change the gap list skips the gap list check", code == 0 and "G14" not in out)

# The copy brings the Taskboard book up to the new skills: sources lose their line numbers, and a check
# that is new to the book and fails it is listed, so it warns. The real check.py runs on the sample book.
FIXTURES = HERE.parent / "skills/write-prd/book/scripts/fixtures"


def taskboard_app(tmp):
    app = Path(tmp)
    app.mkdir()
    (app / "product-book.json").write_text('{"folders": {"book": "prd", "work": "prd-work", "as_built": "prd-as-built"}}\n')
    shutil.copytree(FIXTURES / "sample-book", app / "prd")
    shutil.copytree(FIXTURES / "sample-book", app / "prd-as-built")
    shutil.copytree(FIXTURES / "sample-src", app / "sample-src")
    (app / "prd-work").mkdir()
    copy_to_app.write_copy(app)
    return app


def edit(path, old, new):
    text = path.read_text()
    assert old in text, (path, old)
    path.write_text(text.replace(old, new, 1))


with tempfile.TemporaryDirectory() as tmp:
    main = taskboard_app(Path(tmp) / "main")
    app = taskboard_app(Path(tmp) / "app")
    scripts = app / ".claude" / copy_to_app.BOOK_SCRIPTS
    first = copy_to_app.run_book_check(scripts, app / "prd")
    check("the sample book blocks on nothing", sum(copy_to_app.blocking(first).values()) == 0)
    page = app / "prd/part-1-work/task/create.md"
    edit(page, 'app:server/tasks.py "project is archived"', 'app:server/tasks.py:3 "project is archived"')
    (app / "prd-work/today.md").write_text('The code: app:server/tasks.py:3 "project is archived".\n')
    built_page = app / "prd-as-built/part-1-work/task/create.md"
    edit(built_page, 'app:server/tasks.py "project is archived"', 'app:server/tasks.py:3 "project is archived"')
    edit(app / "prd/part-2-labels/label/delete.md", "rules: [label.delete.r.untag]", "rules: []")
    (app / "prd/generated/action-index.md").write_text("built by an older copy of the skills\n")
    before = {cid: v for cid, v in first.items() if cid != "K22"}   # the old copy had no K22
    new = copy_to_app.bring_book_up(app, before)
    check("the copy builds the built pages again, so a page an older copy built does not block K36",
          "older copy" not in (app / "prd/generated/action-index.md").read_text()
          and copy_to_app.blocking(copy_to_app.run_book_check(scripts, app / "prd")).get("K36", 0) == 0)
    check("the copy drops the line number from a source in the book and in the work folder",
          'app:server/tasks.py "project is archived"' in page.read_text()
          and "tasks.py:3" not in (app / "prd-work/today.md").read_text())
    # #275: scan-gaps reads the as-built book row by row with the book, so a source with a line number left there
    # did not match the book's clean source, and one code site gave two rows
    check("the copy drops the line number from a source in the as-built book too",
          'app:server/tasks.py "project is archived"' in built_page.read_text() and "tasks.py:3" not in built_page.read_text())
    known = json.loads((app / "prd/known-faults.json").read_text())
    check("a check new to the book that fails it is listed with its count, so it warns",
          new == ["K22"] and known.get("K22") == 2)
    rose, on_main, here = copy_to_app.rises(main, app)
    check("the PR check passes a copy whose only new faults are a listed new check",
          rose == [] and on_main == 0 and here == 0)
    edit(app / "prd/part-1-work/task/complete.md", "rules: [task.complete.r.cancel-reminder]", "rules: []")
    rose, _, _ = copy_to_app.rises(main, app)
    check("PLANTED FAULT caught: a listed check above its count blocks the PR check",
          [r.split()[0] for r in rose] == ["K22"])
    edit(app / "prd/part-1-work/task/complete.md", "rules: []", "rules: [task.complete.r.cancel-reminder]")
    edit(page, 'app:server/tasks.py "project is archived"', 'app:server/tasks.py "a sentence not there"')
    rose, _, _ = copy_to_app.rises(main, app)
    r = run_script([sys.executable, str(app / ".claude/scripts/copy_to_app.py"), "--no-worse-than", str(main)],
                       capture_output=True, text=True)
    check("PLANTED FAULT caught: an old check that fails more items than on main blocks the PR check",
          [x.split()[0] for x in rose] == ["K24"] and r.returncode == 1 and "K24 block 1" in r.stderr)


# An app with no as-built book (and no work folder) sets them to null or "". The copy reads that as not set,
# as settings.folder() does, and upgrades only the book.
with tempfile.TemporaryDirectory() as tmp:
    app = taskboard_app(Path(tmp) / "app")
    (app / "product-book.json").write_text('{"folders": {"book": "prd", "work": "", "as_built": null}}\n')
    check("a folder set to null or \"\" is not set",
          copy_to_app.app_folders(app, ("book", "work", "as_built")) == (app / "prd", None, None))
    try:
        copy_to_app.bring_book_up(app, copy_to_app.run_book_check(app / ".claude" / copy_to_app.BOOK_SCRIPTS, app / "prd"))
        ran = True
    except TypeError:
        ran = False
    check("PLANTED FAULT caught: the copy runs on an app whose as-built folder is null", ran)


# K88 got stricter, so it became K89 (README, "Changing a skill"). A book that copies a product, and listed K88 or
# had it at 0, gets K89 as a warning and is not refused. K90 is new too.
with tempfile.TemporaryDirectory() as tmp:
    main = taskboard_app(Path(tmp) / "main")
    app = taskboard_app(Path(tmp) / "app")
    scripts = app / ".claude" / copy_to_app.BOOK_SCRIPTS
    for book in (main / "prd", app / "prd"):
        edit(book / "README.md", "| pm | ../sample-src/pm |\n", "| pm | ../sample-src/pm |\n| mk | ../sample-src/pm |\n")
        edit(book / "decisions/dec.2026-01-20.pm-is-the-reference.md", "reference: [pm]", "reference: [pm, mk]")
    (main / "prd/known-faults.json").write_text('{"K88": 40, "K89": 40}\n')
    (app / "prd/known-faults.json").write_text('{"K88": 40}\n')
    edit(app / "prd/screens/index.md", "| Mark done | each task card |", "| Mark done | q.archive-while-sending |")
    first = copy_to_app.run_book_check(scripts, app / "prd")
    before = {cid: v for cid, v in first.items() if cid not in ("K89", "K90")}   # the old copy had K88 only
    new = copy_to_app.bring_book_up(app, before)
    known = json.loads((app / "prd/known-faults.json").read_text())
    check("K89 and K90 are new to a book that listed K88: the copy lists them, so they warn, and forgets K88",
          new == ["K89", "K90"] and known.get("K89", 0) > 0 and known.get("K90") == 1 and "K88" not in known)
    rose, _, _ = copy_to_app.rises(main, app)
    check("the PR check passes the copy of a book whose K88 became K89", rose == [])


merge_step = step_script((HERE.parent / ".github/workflows/copy-to-apps.yml").read_text(), "Merge the PR")


def run_merge_step(runs):
    """Run the copy Action's merge step with a stand-in gh. `runs` is the product-book check's
    workflow runs on the PR's commit, as GitHub's API returns them, or None for a gh error."""
    with tempfile.TemporaryDirectory() as tmp:
        gh = Path(tmp, "gh")
        if runs is None:
            api = 'echo "gh: Resource not accessible by personal access token (HTTP 403)" >&2; exit 1'
        else:
            # apply the step's own --jq to the stand-in answer, as gh does
            api = ('while [ $# -gt 0 ]; do [ "$1" = --jq ] && { jq -r "$2" %s; exit; }; shift; done'
                   % Path(tmp, "runs.json"))
            Path(tmp, "runs.json").write_text(json.dumps({"workflow_runs": runs}))
        gh.write_text("#!/bin/sh\necho \"$*\" >> %s/calls\n"
                      "if [ \"$1\" = api ]; then %s; fi\nexit 0\n" % (tmp, api))
        gh.chmod(0o755)
        r = subprocess.run(["bash", "-e", "-c", merge_step], capture_output=True, text=True, timeout=60,
                           env=dict(os.environ, PATH=tmp + os.pathsep + os.environ["PATH"],
                                    PR="7", SHA="abc123", REPO="example/taskboard", GH_TOKEN="x"))
        calls = Path(tmp, "calls").read_text()
        return r.returncode, "pr merge" in calls, r.stdout + r.stderr


passed = {"status": "completed", "conclusion": "success"}
failed = {"status": "completed", "conclusion": "failure"}
# the check runs twice on one commit: when the PR opens and when its body is edited
code, merged, out = run_merge_step([passed, passed])
check("the copy PR merges once both runs of the app's product-book check passed", code == 0 and merged)
code, merged, out = run_merge_step([passed, failed])
check("PLANTED FAULT caught: the copy PR is not merged when one run of the app's product-book check fails",
      code == 1 and not merged and "product-book check failed" in out)
code, merged, out = run_merge_step(None)
check("PLANTED FAULT caught: a gh error stops the merge step at once and shows gh's own words",
      code == 1 and not merged and "HTTP 403" in out and "Actions permission" in out)

# The copy lists a new check as a warning only for write-prd's book check (BOOK_SCRIPTS). README once said every
# new check id warns first in an app book; decide-cases C14 and write-proofs P29 block at once. The README must
# name each skill whose check.py the app's PR check runs, and say a new check of any other skill blocks at once.
pr_check = (HERE.parent / "templates" / "pr-check.yml").read_text()
ran = sorted(set(re.findall(r"\.claude/skills/([\w-]+)/(?:[\w-]+/)*check\.py", pr_check)))
changing = (HERE.parent / "README.md").read_text().split("## Changing a skill", 1)[1].split("\n## ", 1)[0]
check("the app's PR check runs write-prd's and scan-gaps' check.py, and no other skill's",
      ran == ["scan-gaps", "write-prd"] and copy_to_app.BOOK_SCRIPTS.startswith("skills/write-prd/"))
check("PLANTED FAULT caught: README says a new check of another skill blocks at once, and names each skill the PR "
      "check runs", "blocks at once" in changing and all(s in changing for s in ran))

print("\nall copy_to_app tests passed" if not errs else "\nFAILED: %s" % errs)
sys.exit(1 if errs else 0)
