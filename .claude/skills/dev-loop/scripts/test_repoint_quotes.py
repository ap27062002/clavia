#!/usr/bin/env python3
"""Planted faults for repoint_quotes.py. Run: python3 test_repoint_quotes.py"""
import os
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "fixtures", "taskboard.product-book.json")
import subprocess
import sys
import tempfile

SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "repoint_quotes.py")


def setup(root, book, files):
    for rel, text in files.items():
        p = os.path.join(root, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, "w").write(text)
    os.makedirs(os.path.join(root, "prd"), exist_ok=True)
    open(os.path.join(root, "prd", "page.md"), "w").write(book)


def run(root, *extra):
    return subprocess.run([sys.executable, SCRIPT, "--book", os.path.join(root, "prd"),
                           "--entities", os.path.join(root, "ent"), *extra], capture_output=True, text=True)


with tempfile.TemporaryDirectory() as r:
    setup(r, 'src be:entities/WF/abc_7.json "refuse the delete" end\n',
          {"ent/WF/abc_8.json": "a\nb\nc\nd\nrefuse the delete here\n"})
    assert run(r).returncode == 1, "planted: old file gone, quote not moved yet -> report must fail"
    assert run(r, "--fix").returncode == 0
    page = open(os.path.join(r, "prd", "page.md")).read()
    assert 'be:entities/WF/abc_8.json "refuse the delete"' in page, page
    print("ok  planted: quote moves to the newest file and its new line")

with tempfile.TemporaryDirectory() as r:
    setup(r, 'src be:entities/WF/abc_7.json "old wording" end\n', {"ent/WF/abc_8.json": "new wording\n"})
    res = run(r, "--fix")
    assert res.returncode == 1 and "CHANGED" in res.stdout, "planted: words gone from new code must be flagged"
    assert "abc_7.json" in open(os.path.join(r, "prd", "page.md")).read(), "a changed quote is never rewritten"
    print("ok  planted: quote whose words left the code is flagged, not rewritten")

with tempfile.TemporaryDirectory() as r:
    setup(r, 'src be:entities/WF/abc_8.json "x" end\n', {"ent/WF/abc_8.json": "x\n"})
    assert run(r).returncode == 0, "a quote on an existing file is left alone"
    print("ok  quote on an existing file is untouched")

with tempfile.TemporaryDirectory() as r:
    # planted: two items' citations are both stale (their old file is gone). --scope names only
    # one of them (as sync_items.py --only would for this run's own batch) -- the other item's
    # citation must be left exactly as it was, even though its old file is also missing, because
    # this run never synced a fresh copy of it and has no business judging what its newest is.
    setup(r, 'a be:entities/WF/mine_7.json "refuse the delete" end\n'
             'b be:entities/WF/shared_7.json "shared thing" end\n',
          {"ent/WF/mine_8.json": "a\nb\nc\nd\nrefuse the delete here\n",
           "ent/WF/shared_9.json": "w\nx\ny\nshared thing here\n"})
    res = run(r, "--fix", "--scope", "mine")
    assert res.returncode == 0, res.stdout + res.stderr
    page = open(os.path.join(r, "prd", "page.md")).read()
    assert 'be:entities/WF/mine_8.json "refuse the delete"' in page, page
    assert 'be:entities/WF/shared_7.json "shared thing"' in page, \
        "planted: an out-of-scope item's citation must not move, even though its old file is gone too"
    print("ok  planted: --scope leaves an unscoped item's stale citation untouched")
import json  # noqa: E402

with tempfile.TemporaryDirectory() as r:
    # planted (#203): the old file is in git, then one_version.py deletes it. The quote still matches the new
    # file, so it moves, and the sentence above it may be false now. --fix writes source-changes.json with the
    # file and how many lines changed, so check.py R50 can list the rows to read again.
    setup(r, 'src be:entities/WF/abc_7.json "refuse the delete" end\n',
          {"ent/WF/abc_7.json": "a\nrefuse the delete here\n"})
    git = ["git", "-C", os.path.join(r, "ent")]
    subprocess.run(git + ["init", "-q"], check=True)
    subprocess.run(git + ["add", "."], check=True)
    subprocess.run(git + ["-c", "user.email=t@t", "-c", "user.name=t", "commit", "-qm", "v7"], check=True)
    os.remove(os.path.join(r, "ent/WF/abc_7.json"))
    open(os.path.join(r, "ent/WF/abc_8.json"), "w").write("b\nrefuse the delete here\nc\n")
    work = os.path.join(r, "work")
    os.makedirs(work)
    open(os.path.join(work, "source-changes.json"), "w").write(json.dumps({
        "changes": {"be:entities/WF/abc_6.json": {"was": "be:entities/WF/abc_5.json", "lines_changed": 1},
                    "be:entities/WF/other_2.json": {"was": "be:entities/WF/other_1.json", "lines_changed": 9}},
        "read": [{"row": "other.r.x", "source": "be:entities/WF/other_2.json"},
                 {"row": "abc.r.x", "source": "be:entities/WF/abc_6.json"}]}))
    assert run(r, "--fix", "--work", work).returncode == 0
    got = json.load(open(os.path.join(work, "source-changes.json")))
    assert got["changes"]["be:entities/WF/abc_8.json"] == {"was": "be:entities/WF/abc_7.json", "lines_changed": 3}, got
    assert "be:entities/WF/abc_6.json" not in got["changes"], "an item moved again keeps only its newest entry"
    assert "be:entities/WF/other_2.json" in got["changes"], "an earlier run's file not read yet stays"
    assert got["read"] == [{"row": "other.r.x", "source": "be:entities/WF/other_2.json"}], got["read"]
    print("ok  planted: a moved quote's file goes to source-changes.json, with its lines changed")
print("all repoint_quotes tests passed")
